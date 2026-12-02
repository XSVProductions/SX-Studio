"use strict";(()=>{var Rd=Object.defineProperty;var Ad=(s,t,e)=>t in s?Rd(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var A=(s,t,e)=>Ad(s,typeof t!="symbol"?t+"":t,e);var An={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Cn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ih=0,Nl=1,Lh=2;var hr=1,Dh=2,Cs=3,Xi=0,ii=1,Ue=2,qn=0,Pn=1,In=2,Ul=3,Bl=4,Fh=5;var Yn=100,Nh=101,Uh=102,Bh=103,Oh=104,Hh=200,zh=201,kh=202,Gh=203,Ol=204,Hl=205,Vh=206,Wh=207,Xh=208,qh=209,Yh=210,Zh=211,Kh=212,$h=213,Jh=214,so=0,ro=1,oo=2,xs=3,ao=4,lo=5,co=6,ho=7,zl=0,jh=1,Qh=2,gi=0,kl=1,Gl=2,Vl=3,Wl=4,Xl=5,ur=6,ql=7;var Yl=300,Zn=301,Ps=302,Uo=303,Bo=304,Pi=1e3,Ke=1001,uo=1002,pe=1003,tu=1004;var dr=1005;var me=1006,Oo=1007;var ki=1008;var Je=1009,Zl=1010,Kl=1011,Is=1012,Ho=1013,pi=1014,xi=1015,mi=1016,zo=1017,ko=1018,Kn=1020,$l=35902,Jl=35899,jl=1021,Ql=1022,we=1023,Mi=1026,un=1027,Go=1028,Vo=1029,Ln=1030,Wo=1031;var Xo=1033,fr=33776,pr=33777,mr=33778,gr=33779,qo=35840,Yo=35841,Zo=35842,Ko=35843,$o=36196,Jo=37492,jo=37496,Qo=37488,ta=37489,xr=37490,ea=37491,ia=37808,na=37809,sa=37810,ra=37811,oa=37812,aa=37813,la=37814,ca=37815,ha=37816,ua=37817,da=37818,fa=37819,pa=37820,ma=37821,ga=36492,xa=36494,va=36495,ya=36283,_a=36284,vr=36285,ba=36286;var Zs=2300,fo=2301,io=2302,Rl=2303,Al=2400,Cl=2401,Pl=2402;var Ma=3200;var Sa=0,eu=1,dn="",De="srgb",Wi="srgb-linear",Ks="linear",de="srgb";var no=7680;var iu=519,nu=512,su=513,ru=514,tc=515,ou=516,au=517,ec=518,ic=519,lu=35044,Gi=35048;var yr="300 es",Ci=2e3,vs=2001;function Cd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Pd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function $s(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cu(){let s=$s("canvas");return s.style.display="block",s}var Qc={},ys=null;function nc(...s){let t="THREE."+s.shift();ys?ys("log",t,...s):console.log(t,...s)}function hu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=hu(s);let t="THREE."+s.shift();if(ys)ys("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Bt(...s){s=hu(s);let t="THREE."+s.shift();if(ys)ys("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Xs(...s){let t=s.join(" ");t in Qc||(Qc[t]=!0,Ft(...s))}function uu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var du={[so]:so,[oo]:co,[ao]:ao,[xs]:lo,[ro]:ro,[co]:oo,[ho]:ho,[lo]:xs},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],th=1234567,qs=Math.PI/180,_s=180/Math.PI;function Ls(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[s&255]+ai[s>>8&255]+ai[s>>16&255]+ai[s>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function sc(s,t){return(s%t+t)%t}function Id(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Ld(s,t,e){return s!==t?(e-s)/(t-s):0}function Ys(s,t,e){return(1-e)*s+e*t}function Dd(s,t,e,i){return Ys(s,t,1-Math.exp(-e*i))}function Fd(s,t=1){return t-Math.abs(sc(s,t*2)-t)}function Nd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Ud(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Bd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Od(s,t){return s+Math.random()*(t-s)}function Hd(s){return s*(.5-Math.random())}function zd(s){s!==void 0&&(th=s);let t=th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kd(s){return s*qs}function Gd(s){return s*_s}function Vd(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Wd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function rc(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xd(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),d=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),m=o((i-t)/2);switch(n){case"XYX":s.set(a*d,c*h,c*u,a*l);break;case"YZY":s.set(c*u,a*d,c*h,a*l);break;case"ZXZ":s.set(c*h,c*u,a*d,a*l);break;case"XZX":s.set(a*d,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*d,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*d,a*l);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function oc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fu(s,t){if(t.constructor===Float32Array)return s;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function pu(s,t){if(t.constructor===Float32Array)return s;let e=oc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var te={DEG2RAD:qs,RAD2DEG:_s,generateUUID:Ls,clamp:Qt,euclideanModulo:sc,mapLinear:Id,inverseLerp:Ld,lerp:Ys,damp:Dd,pingpong:Fd,smoothstep:Nd,smootherstep:Ud,randInt:Bd,randFloat:Od,randFloatSpread:Hd,seededRandom:zd,degToRad:kd,radToDeg:Gd,isPowerOfTwo:Vd,ceilPowerOfTwo:Wd,floorPowerOfTwo:rc,setQuaternionFromProperEuler:Xd,normalize:pu,denormalize:fu},uc=class uc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uc.prototype.isVector2=!0;var Rt=uc,oe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],d=i[n+2],h=i[n+3],u=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(h!==v||c!==u||l!==f||d!==m){let g=c*u+l*f+d*m+h*v;g<0&&(u=-u,f=-f,m=-m,v=-v,g=-g);let p=1-a;if(g<.9995){let y=Math.acos(g),E=Math.sin(y);p=Math.sin(p*y)/E,a=Math.sin(a*y)/E,c=c*p+u*a,l=l*p+f*a,d=d*p+m*a,h=h*p+v*a}else{c=c*p+u*a,l=l*p+f*a,d=d*p+m*a,h=h*p+v*a;let y=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=y,l*=y,d*=y,h*=y}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],d=i[n+3],h=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+d*h+c*f-l*u,t[e+1]=c*m+d*u+l*h-a*f,t[e+2]=l*m+d*f+a*u-c*h,t[e+3]=d*m-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),d=a(n/2),h=a(r/2),u=c(i/2),f=c(n/2),m=c(r/2);switch(o){case"XYZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"YZX":this._x=u*d*h+l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h-u*f*m;break;case"XZY":this._x=u*d*h-l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h+u*f*m;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=i+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(o-n)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-n)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=i*d+o*a+n*l-r*c,this._y=n*d+o*c+r*a-i*l,this._z=r*d+o*l+i*c-n*a,this._w=o*d-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dc=class dc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),d=2*(a*e-r*n),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*d,this.y=i+c*d+a*l-r*h,this.z=n+c*h+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ol.copy(this).projectOnVector(t),this.sub(ol)}reflect(t){return this.sub(ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dc.prototype.isVector3=!0;var L=dc,ol=new L,eh=new oe,fc=class fc{constructor(t,e,i,n,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=n,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],f=i[5],m=i[8],v=n[0],g=n[3],p=n[6],y=n[1],E=n[4],b=n[7],w=n[2],_=n[5],x=n[8];return r[0]=o*v+a*y+c*w,r[3]=o*g+a*E+c*_,r[6]=o*p+a*b+c*x,r[1]=l*v+d*y+h*w,r[4]=l*g+d*E+h*_,r[7]=l*p+d*b+h*x,r[2]=u*v+f*y+m*w,r[5]=u*g+f*E+m*_,r[8]=u*p+f*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-i*r*d+i*a*c+n*r*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*o-a*l,u=a*c-d*r,f=l*r-o*c,m=e*h+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=h*v,t[1]=(n*l-d*i)*v,t[2]=(a*i-n*o)*v,t[3]=u*v,t[4]=(d*e-n*c)*v,t[5]=(n*r-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Xs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(t,e)),this}rotate(t){return Xs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-t)),this}translate(t,e){return Xs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};fc.prototype.isMatrix3=!0;var Ot=fc,al=new Ot,ih=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let s={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(n.r=sn(n.r),n.g=sn(n.g),n.b=sn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(n.r=gs(n.r),n.g=gs(n.g),n.b=gs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===dn?Ks:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Wi]:{primaries:t,whitePoint:i,transfer:Ks,toXYZ:ih,fromXYZ:nh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:t,whitePoint:i,transfer:de,toXYZ:ih,fromXYZ:nh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:De}}}),s}var ne=qd();function sn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var is,po=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{is===void 0&&(is=$s("canvas")),is.width=t.width,is.height=t.height;let n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=is}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=sn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(sn(e[i]/255)*255):e[i]=sn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Yd=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(ll(n[o].image)):r.push(ll(n[o]))}else r=ll(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function ll(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?po.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var Zd=0,cl=new L,di=class s extends Oi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ke,n=Ke,r=me,o=ki,a=we,c=Je,l=s.DEFAULT_ANISOTROPY,d=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Ls(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pi:t.x=t.x-Math.floor(t.x);break;case Ke:t.x=t.x<0?0:1;break;case uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pi:t.y=t.y-Math.floor(t.y);break;case Ke:t.y=t.y<0?0:1;break;case uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=Yl;di.DEFAULT_ANISOTROPY=1;var pc=class pc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,b=(f+1)/2,w=(p+1)/2,_=(d+u)/4,x=(h+v)/4,M=(m+g)/4;return E>b&&E>w?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=_/i,r=x/i):b>w?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=_/n,r=M/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=x/r,n=M/r),this.set(i,n,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};pc.prototype.isVector4=!0;var ce=pc,mo=class extends Oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:me,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new di({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:me,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends mo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Js=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=pe,this.minFilter=pe,this.wrapR=Ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=pe,this.minFilter=pe,this.wrapR=Ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var No=class No{constructor(t,e,i,n,r,o,a,c,l,d,h,u,f,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,d,h,u,f,m,v,g)}set(t,e,i,n,r,o,a,c,l,d,h,u,f,m,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new No().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),o=1/ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*d,f=o*h,m=a*d,v=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+m*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*d,f=c*h,m=l*d,v=l*h;e[0]=u+v*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=f*a-m,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*d,f=c*h,m=l*d,v=l*h;e[0]=u-v*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*d,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*d,f=o*h,m=a*d,v=a*h;e[0]=c*d,e[4]=m*l-f,e[8]=u*l+v,e[1]=c*h,e[5]=v*l+u,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,m=a*c,v=a*l;e[0]=c*d,e[4]=v-u*h,e[8]=m*h+f,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+m,e[10]=u-v*h}else if(t.order==="XZY"){let u=o*c,f=o*l,m=a*c,v=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+v,e[5]=o*d,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kd,t,$d)}lookAt(t,e,i){let n=this.elements;return _i.subVectors(t,e),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),mn.crossVectors(i,_i),mn.lengthSq()===0&&(Math.abs(i.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),mn.crossVectors(i,_i)),mn.normalize(),Dr.crossVectors(_i,mn),n[0]=mn.x,n[4]=Dr.x,n[8]=_i.x,n[1]=mn.y,n[5]=Dr.y,n[9]=_i.y,n[2]=mn.z,n[6]=Dr.z,n[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],f=i[13],m=i[2],v=i[6],g=i[10],p=i[14],y=i[3],E=i[7],b=i[11],w=i[15],_=n[0],x=n[4],M=n[8],P=n[12],R=n[1],D=n[5],N=n[9],G=n[13],I=n[2],F=n[6],H=n[10],k=n[14],K=n[3],B=n[7],Z=n[11],$=n[15];return r[0]=o*_+a*R+c*I+l*K,r[4]=o*x+a*D+c*F+l*B,r[8]=o*M+a*N+c*H+l*Z,r[12]=o*P+a*G+c*k+l*$,r[1]=d*_+h*R+u*I+f*K,r[5]=d*x+h*D+u*F+f*B,r[9]=d*M+h*N+u*H+f*Z,r[13]=d*P+h*G+u*k+f*$,r[2]=m*_+v*R+g*I+p*K,r[6]=m*x+v*D+g*F+p*B,r[10]=m*M+v*N+g*H+p*Z,r[14]=m*P+v*G+g*k+p*$,r[3]=y*_+E*R+b*I+w*K,r[7]=y*x+E*D+b*F+w*B,r[11]=y*M+E*N+b*H+w*Z,r[15]=y*P+E*G+b*k+w*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15],y=c*f-l*u,E=a*f-l*h,b=a*u-c*h,w=o*f-l*d,_=o*u-c*d,x=o*h-a*d;return e*(v*y-g*E+p*b)-i*(m*y-g*w+p*_)+n*(m*E-v*w+p*x)-r*(m*b-v*_+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],d=t[10];return e*(o*d-a*l)-i*(r*d-a*c)+n*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=e*a-i*o,E=e*c-n*o,b=e*l-r*o,w=i*c-n*a,_=i*l-r*a,x=n*l-r*c,M=d*v-h*m,P=d*g-u*m,R=d*p-f*m,D=h*g-u*v,N=h*p-f*v,G=u*p-f*g,I=y*G-E*N+b*D+w*R-_*P+x*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/I;return t[0]=(a*G-c*N+l*D)*F,t[1]=(n*N-i*G-r*D)*F,t[2]=(v*x-g*_+p*w)*F,t[3]=(u*_-h*x-f*w)*F,t[4]=(c*R-o*G-l*P)*F,t[5]=(e*G-n*R+r*P)*F,t[6]=(g*b-m*x-p*E)*F,t[7]=(d*x-u*b+f*E)*F,t[8]=(o*N-a*R+l*M)*F,t[9]=(i*R-e*N-r*M)*F,t[10]=(m*_-v*b+p*y)*F,t[11]=(h*b-d*_-f*y)*F,t[12]=(a*P-o*D-c*M)*F,t[13]=(e*D-i*P+n*M)*F,t[14]=(v*E-m*w-g*y)*F,t[15]=(d*w-h*E+u*y)*F,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,d*a+i,d*c-n*o,0,l*c-n*a,d*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,h=a+a,u=r*l,f=r*d,m=r*h,v=o*d,g=o*h,p=a*h,y=c*l,E=c*d,b=c*h,w=i.x,_=i.y,x=i.z;return n[0]=(1-(v+p))*w,n[1]=(f+b)*w,n[2]=(m-E)*w,n[3]=0,n[4]=(f-b)*_,n[5]=(1-(u+p))*_,n[6]=(g+y)*_,n[7]=0,n[8]=(m+E)*x,n[9]=(g-y)*x,n[10]=(1-(u+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=ns.set(n[0],n[1],n[2]).length(),a=ns.set(n[4],n[5],n[6]).length(),c=ns.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Ni.copy(this);let l=1/o,d=1/a,h=1/c;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=d,Ni.elements[5]*=d,Ni.elements[6]*=d,Ni.elements[8]*=h,Ni.elements[9]*=h,Ni.elements[10]*=h,e.setFromRotationMatrix(Ni),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,n,r,o,a=Ci,c=!1){let l=this.elements,d=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),m,v;if(c)m=r/(o-r),v=o*r/(o-r);else if(a===Ci)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===vs)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ci,c=!1){let l=this.elements,d=2/(e-t),h=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),m,v;if(c)m=1/(o-r),v=o/(o-r);else if(a===Ci)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===vs)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};No.prototype.isMatrix4=!0;var Yt=No,ns=new L,Ni=new Yt,Kd=new L(0,0,0),$d=new L(1,1,1),mn=new L,Dr=new L,_i=new L,sh=new Yt,rh=new oe,Si=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],d=n[9],h=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jd=0,oh=new L,ss=new oe,ji=new Yt,Fr=new L,Os=new L,jd=new L,Qd=new oe,ah=new L(1,0,0),lh=new L(0,1,0),ch=new L(0,0,1),hh={type:"added"},tf={type:"removed"},rs={type:"childadded",child:null},hl={type:"childremoved",child:null},Me=class s extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Si,i=new oe,n=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Ot}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(ah,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return oh.copy(t).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ah,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fr.copy(t):Fr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Os,Fr,this.up):ji.lookAt(Fr,Os,this.up),this.quaternion.setFromRotationMatrix(ji),n&&(ji.extractRotation(n.matrixWorld),ss.setFromRotationMatrix(ji),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),rs.child=t,this.dispatchEvent(rs),rs.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tf),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Me.DEFAULT_UP=new L(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var se=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},ef={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new se;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function ul(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ne.workingColorSpace){if(t=sc(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ul(o,r,t+1/3),this.g=ul(o,r,t),this.b=ul(o,r,t-1/3)}return ne.colorSpaceToWorking(this,n),this}setStyle(t,e=De){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let i=mu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sn(t.r),this.g=sn(t.g),this.b=sn(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return ne.workingToColorSpace(li.copy(this),t),Math.round(Qt(li.r*255,0,255))*65536+Math.round(Qt(li.g*255,0,255))*256+Math.round(Qt(li.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(li.copy(this),e);let i=li.r,n=li.g,r=li.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case i:c=(n-r)/h+(n<r?6:0);break;case n:c=(r-i)/h+2;break;case r:c=(i-n)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=De){ne.workingToColorSpace(li.copy(this),t);let e=li.r,i=li.g,n=li.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(Nr);let i=Ys(gn.h,Nr.h,e),n=Ys(gn.s,Nr.s,e),r=Ys(gn.l,Nr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new Ut;Ut.NAMES=mu;var js=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Hi=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new L,Qi=new L,dl=new L,tn=new L,os=new L,as=new L,uh=new L,fl=new L,pl=new L,ml=new L,gl=new ce,xl=new ce,vl=new ce,_n=class s{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ui.subVectors(t,e),n.cross(Ui);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ui.subVectors(n,e),Qi.subVectors(i,e),dl.subVectors(t,e);let o=Ui.dot(Ui),a=Ui.dot(Qi),c=Ui.dot(dl),l=Qi.dot(Qi),d=Qi.dot(dl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-a*d)*u,m=(o*d-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,tn)===null?!1:tn.x>=0&&tn.y>=0&&tn.x+tn.y<=1}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,tn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,tn.x),c.addScaledVector(o,tn.y),c.addScaledVector(a,tn.z),c)}static getInterpolatedAttribute(t,e,i,n,r,o){return gl.setScalar(0),xl.setScalar(0),vl.setScalar(0),gl.fromBufferAttribute(t,e),xl.fromBufferAttribute(t,i),vl.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(gl,r.x),o.addScaledVector(xl,r.y),o.addScaledVector(vl,r.z),o}static isFrontFacing(t,e,i,n){return Ui.subVectors(i,e),Qi.subVectors(t,e),Ui.cross(Qi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ui.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;os.subVectors(n,i),as.subVectors(r,i),fl.subVectors(t,i);let c=os.dot(fl),l=as.dot(fl);if(c<=0&&l<=0)return e.copy(i);pl.subVectors(t,n);let d=os.dot(pl),h=as.dot(pl);if(d>=0&&h<=d)return e.copy(n);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return o=c/(c-d),e.copy(i).addScaledVector(os,o);ml.subVectors(t,r);let f=os.dot(ml),m=as.dot(ml);if(m>=0&&f<=m)return e.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(i).addScaledVector(as,a);let g=d*m-f*h;if(g<=0&&h-d>=0&&f-m>=0)return uh.subVectors(r,n),a=(h-d)/(h-d+(f-m)),e.copy(n).addScaledVector(uh,a);let p=1/(g+v+u);return o=v*p,a=u*p,e.copy(i).addScaledVector(os,o).addScaledVector(as,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ur.copy(i.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Br.subVectors(this.max,Hs),ls.subVectors(t.a,Hs),cs.subVectors(t.b,Hs),hs.subVectors(t.c,Hs),xn.subVectors(cs,ls),vn.subVectors(hs,cs),On.subVectors(ls,hs);let e=[0,-xn.z,xn.y,0,-vn.z,vn.y,0,-On.z,On.y,xn.z,0,-xn.x,vn.z,0,-vn.x,On.z,0,-On.x,-xn.y,xn.x,0,-vn.y,vn.x,0,-On.y,On.x,0];return!yl(e,ls,cs,hs,Br)||(e=[1,0,0,0,1,0,0,0,1],!yl(e,ls,cs,hs,Br))?!1:(Or.crossVectors(xn,vn),e=[Or.x,Or.y,Or.z],yl(e,ls,cs,hs,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(en),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},en=[new L,new L,new L,new L,new L,new L,new L,new L],Bi=new L,Ur=new Ii,ls=new L,cs=new L,hs=new L,xn=new L,vn=new L,On=new L,Hs=new L,Br=new L,Or=new L,Hn=new L;function yl(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Hn.fromArray(s,r);let a=n.x*Math.abs(Hn.x)+n.y*Math.abs(Hn.y)+n.z*Math.abs(Hn.z),c=t.dot(Hn),l=e.dot(Hn),d=i.dot(Hn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var He=new L,Hr=new Rt,nf=0,Fe=class extends Oi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lu,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=t!==void 0?oc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pu(t,this.array)}};var Qs=class extends Fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var tr=class extends Fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends Fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},sf=new Ii,zs=new L,_l=new L,rn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(zs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(_l)),this.expandByPoint(zs.copy(t.center).sub(_l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rf=0,Ai=new Yt,bl=new Me,us=new L,bi=new Ii,ks=new Ii,Ze=new L,he=class s extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cd(t)?tr:Qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(bi.min,ks.min),bi.expandByPoint(Ze),Ze.addVectors(bi.max,ks.max),bi.expandByPoint(Ze)):(bi.expandByPoint(ks.min),bi.expandByPoint(ks.max))}bi.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Ze.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(t,l),Ze.add(us)),n=Math.max(n,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Fe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new L,c[P]=new L;let d=new L,h=new L,u=new L,f=new Rt,m=new Rt,v=new Rt,g=new L,p=new L;function y(P,R,D){l[P]=l[R]=l[D]=1,d.fromBufferAttribute(i,P),h.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),h.sub(d),u.sub(d),m.sub(f),v.sub(f);let N=1/(m.x*v.y-v.x*m.y);isFinite(N)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(N),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(N),a[P].add(g),a[R].add(g),a[D].add(g),c[P].add(p),c[R].add(p),c[D].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,R=E.length;P<R;++P){let D=E[P],N=D.start,G=D.count;for(let I=N,F=N+G;I<F;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new L,w=new L,_=new L,x=new L;function M(P){_.fromBufferAttribute(n,P),x.copy(_);let R=a[P];b.copy(R),b.sub(_.multiplyScalar(_.dot(R))).normalize(),w.crossVectors(x,R);let N=w.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,N)}for(let P=0,R=i.count;P<R;++P)l[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new L,r=new L,o=new L,a=new L,c=new L,l=new L,d=new L,h=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),d.subVectors(o,r),h.subVectors(n,r),d.cross(h),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),a.add(d),c.add(d),l.add(d),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),h.subVectors(n,r),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d),f=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*d;for(let p=0;p<d;p++)u[m++]=l[f++]}return new Fe(u,d,h)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,h=l.length;d<h;d++){let u=l[d],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(n[c]=d,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let d=n[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ml=new L,of=new L,af=new Ot,ui=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ml.subVectors(i,e).cross(of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ml),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||af.getNormalMatrix(t),n=this.coplanarPoint(Ml).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lf=0,on=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=Pn,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Hl,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ui().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var nn=new L,Sl=new L,zr=new L,kr=new L,bn=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(nn.copy(this.origin).addScaledVector(this.direction,e),nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Sl.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),kr.copy(this.origin).sub(Sl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(zr),a=kr.dot(this.direction),c=-kr.dot(zr),l=kr.lengthSq(),d=Math.abs(1-o*o),h,u,f,m;if(d>0)if(h=o*c-a,u=o*a-c,m=r*d,h>=0)if(u>=-m)if(u<=m){let v=1/d;h*=v,u*=v,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Sl).addScaledVector(zr,u),f}intersectSphere(t,e){if(t.radius<0)return null;nn.subVectors(t.center,this.origin);let i=nn.dot(this.direction),n=nn.dot(nn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,nn)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,d=a.z,h=t.x-o.x,u=t.y-o.y,f=t.z-o.z,m=e.x-o.x,v=e.y-o.y,g=e.z-o.z,p=i.x-o.x,y=i.y-o.y,E=i.z-o.z,b=Math.abs(c),w=Math.abs(l),_=Math.abs(d),x,M,P,R,D,N,G,I,F,H,k,K;if(b>=w&&b>=_?(P=c,N=h,F=m,K=p,c>=0?(x=l,M=d,R=u,D=f,G=v,I=g,H=y,k=E):(x=d,M=l,R=f,D=u,G=g,I=v,H=E,k=y)):w>=_?(P=l,N=u,F=v,K=y,l>=0?(x=d,M=c,R=f,D=h,G=g,I=m,H=E,k=p):(x=c,M=d,R=h,D=f,G=m,I=g,H=p,k=E)):(P=d,N=f,F=g,K=E,d>=0?(x=c,M=l,R=h,D=u,G=m,I=v,H=p,k=y):(x=l,M=c,R=u,D=h,G=v,I=m,H=y,k=p)),P===0)return null;let B=x/P,Z=M/P,$=1/P,ot=R-B*N,bt=D-Z*N,V=G-B*F,st=I-Z*F,lt=H-B*K,mt=k-Z*K,nt=lt*st-mt*V,At=ot*mt-bt*lt,Vt=V*bt-st*ot;if(n){if(nt<0||At<0||Vt<0)return null}else if((nt<0||At<0||Vt<0)&&(nt>0||At>0||Vt>0))return null;let Ct=nt+At+Vt;if(Ct===0)return null;let Wt=$*(nt*N+At*F+Vt*K);return(Ct>0?Wt<0:Wt>0)?null:this.at(Wt/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class extends on{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dh=new Yt,zn=new bn,Gr=new rn,fh=new L,Vr=new L,Wr=new L,Xr=new L,El=new L,qr=new L,ph=new L,Yr=new L,W=class extends Me{constructor(t=new he,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],h=r[c];d!==0&&(El.fromBufferAttribute(h,t),o?qr.addScaledVector(El,d):qr.addScaledVector(El.sub(e),d))}e.add(qr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(r),zn.copy(t.ray).recast(t.near),!(Gr.containsPoint(zn.origin)===!1&&(zn.intersectSphere(Gr,fh)===null||zn.origin.distanceToSquared(fh)>(t.far-t.near)**2))&&(dh.copy(r).invert(),zn.copy(t.ray).applyMatrix4(dh),!(i.boundingBox!==null&&zn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zn)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),E=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,w=E;b<w;b+=3){let _=a.getX(b),x=a.getX(b+1),M=a.getX(b+2);n=Zr(this,p,t,i,l,d,h,_,x,M),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=a.getX(g),E=a.getX(g+1),b=a.getX(g+2);n=Zr(this,o,t,i,l,d,h,y,E,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let g=u[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),E=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,w=E;b<w;b+=3){let _=b,x=b+1,M=b+2;n=Zr(this,p,t,i,l,d,h,_,x,M),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){let y=g,E=g+1,b=g+2;n=Zr(this,o,t,i,l,d,h,y,E,b),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function cf(s,t,e,i,n,r,o,a){let c;if(t.side===ii?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===Xi,a),c===null)return null;Yr.copy(a),Yr.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Yr);return l<e.near||l>e.far?null:{distance:l,point:Yr.clone(),object:s}}function Zr(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,Vr),s.getVertexPosition(c,Wr),s.getVertexPosition(l,Xr);let d=cf(s,t,e,i,Vr,Wr,Xr,ph);if(d){let h=new L;_n.getBarycoord(ph,Vr,Wr,Xr,h),n&&(d.uv=_n.getInterpolatedAttribute(n,a,c,l,h,new Rt)),r&&(d.uv1=_n.getInterpolatedAttribute(r,a,c,l,h,new Rt)),o&&(d.normal=_n.getInterpolatedAttribute(o,a,c,l,h,new L),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new L,materialIndex:0};_n.getNormal(Vr,Wr,Xr,u.normal),d.face=u,d.barycoord=h}return d}var Ei=class extends di{constructor(t=null,e=1,i=1,n,r,o,a,c,l=pe,d=pe,h,u){super(null,o,a,c,l,d,n,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class extends Fe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new Yt,mh=new Yt,Kr=[],gh=new Ii,hf=new Yt,Gs=new W,Vs=new rn,an=class extends W{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,hf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ds),gh.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(gh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ds),Vs.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(i),t.ray.intersectsSphere(Vs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ds),mh.multiplyMatrices(i,ds),Gs.matrixWorld=mh,Gs.raycast(t,Kr);for(let o=0,a=Kr.length;o<a;o++){let c=Kr[o];c.instanceId=r,c.object=this,e.push(c)}Kr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ei(new Float32Array(n*this.count),n,this.count,Go,xi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kn=new rn,uf=new Rt(.5,.5),$r=new L,Mn=class{constructor(t=new ui,e=new ui,i=new ui,n=new ui,r=new ui,o=new ui){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],f=r[7],m=r[8],v=r[9],g=r[10],p=r[11],y=r[12],E=r[13],b=r[14],w=r[15];if(n[0].setComponents(l-o,f-d,p-m,w-y).normalize(),n[1].setComponents(l+o,f+d,p+m,w+y).normalize(),n[2].setComponents(l+a,f+h,p+v,w+E).normalize(),n[3].setComponents(l-a,f-h,p-v,w-E).normalize(),i)n[4].setComponents(c,u,g,b).normalize(),n[5].setComponents(l-c,f-u,p-g,w-b).normalize();else if(n[4].setComponents(l-c,f-u,p-g,w-b).normalize(),e===Ci)n[5].setComponents(l+c,f+u,p+g,w+b).normalize();else if(e===vs)n[5].setComponents(c,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kn)}intersectsSprite(t){kn.center.set(0,0,0);let e=uf.distanceTo(t.center);return kn.radius=.7071067811865476+e,kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(kn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if($r.x=n.normal.x>0?t.max.x:t.min.x,$r.y=n.normal.y>0?t.max.y:t.min.y,$r.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xh=new Yt,xo=class s{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Mn),i[n].setFromProjectionMatrix(xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Mn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var ei=class extends on{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},vo=new L,yo=new L,vh=new Yt,Ws=new bn,Jr=new rn,Tl=new L,yh=new L,$e=class extends Me{constructor(t=new he,e=new ei){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)vo.fromBufferAttribute(e,n-1),yo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=vo.distanceTo(yo);t.setAttribute("lineDistance",new Jt(i,1))}else Ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jr.copy(i.boundingSphere),Jr.applyMatrix4(n),Jr.radius+=r,t.ray.intersectsSphere(Jr)===!1)return;vh.copy(n).invert(),Ws.copy(t.ray).applyMatrix4(vh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=l){let p=d.getX(v),y=d.getX(v+1),E=jr(this,t,Ws,c,p,y,v);E&&e.push(E)}if(this.isLineLoop){let v=d.getX(m-1),g=d.getX(f),p=jr(this,t,Ws,c,v,g,m-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=f,g=m-1;v<g;v+=l){let p=jr(this,t,Ws,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=jr(this,t,Ws,c,m-1,f,m-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function jr(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(vo.fromBufferAttribute(a,n),yo.fromBufferAttribute(a,r),e.distanceSqToSegment(vo,yo,Tl,yh)>i)return;Tl.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Tl);if(!(l<t.near||l>t.far))return{distance:l,point:yh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var _h=new L,bh=new L,Li=class extends $e{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)_h.fromBufferAttribute(e,n),bh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+_h.distanceTo(bh);t.setAttribute("lineDistance",new Jt(i,1))}else Ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var er=class extends di{constructor(t=[],e=Zn,i,n,r,o,a,c,l,d){super(t,e,i,n,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ti=class extends di{constructor(t,e,i,n,r,o,a,c,l){super(t,e,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends di{constructor(t,e,i=pi,n,r,o,a=pe,c=pe,l,d=Mi,h=1){if(d!==Mi&&d!==un)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,n,r,o,a,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ir=class extends wi{constructor(t,e=pi,i=Zn,n,r,o=pe,a=pe,c,l=Mi){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,n,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},nr=class extends di{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Mt=class s extends he{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],h=[],u=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,n,o,2),m("x","z","y",1,-1,t,i,-e,n,o,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(h,2));function m(v,g,p,y,E,b,w,_,x,M,P){let R=b/x,D=w/M,N=b/2,G=w/2,I=_/2,F=x+1,H=M+1,k=0,K=0,B=new L;for(let Z=0;Z<H;Z++){let $=Z*D-G;for(let ot=0;ot<F;ot++){let bt=ot*R-N;B[v]=bt*y,B[g]=$*E,B[p]=I,l.push(B.x,B.y,B.z),B[v]=0,B[g]=0,B[p]=_>0?1:-1,d.push(B.x,B.y,B.z),h.push(ot/x),h.push(1-Z/M),k+=1}}for(let Z=0;Z<M;Z++)for(let $=0;$<x;$++){let ot=u+$+F*Z,bt=u+$+F*(Z+1),V=u+($+1)+F*(Z+1),st=u+($+1)+F*Z;c.push(ot,bt,st),c.push(bt,V,st),K+=6}a.addGroup(f,K,P),f+=K,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sr=class s extends he{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,d=new Rt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let f=i+h/e*n;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},It=class s extends he{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let d=[],h=[],u=[],f=[],m=0,v=[],g=i/2,p=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(f,2));function y(){let b=new L,w=new L,_=0,x=(e-t)/i;for(let M=0;M<=r;M++){let P=[],R=M/r,D=R*(e-t)+t;for(let N=0;N<=n;N++){let G=N/n,I=G*c+a,F=Math.sin(I),H=Math.cos(I);w.x=D*F,w.y=-R*i+g,w.z=D*H,h.push(w.x,w.y,w.z),b.set(F,x,H).normalize(),u.push(b.x,b.y,b.z),f.push(G,1-R),P.push(m++)}v.push(P)}for(let M=0;M<n;M++)for(let P=0;P<r;P++){let R=v[P][M],D=v[P+1][M],N=v[P+1][M+1],G=v[P][M+1];(t>0||P!==0)&&(d.push(R,D,G),_+=3),(e>0||P!==r-1)&&(d.push(D,N,G),_+=3)}l.addGroup(p,_,0),p+=_}function E(b){let w=m,_=new Rt,x=new L,M=0,P=b===!0?t:e,R=b===!0?1:-1;for(let N=1;N<=n;N++)h.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),m++;let D=m;for(let N=0;N<=n;N++){let I=N/n*c+a,F=Math.cos(I),H=Math.sin(I);x.x=P*H,x.y=g*R,x.z=P*F,h.push(x.x,x.y,x.z),u.push(0,R,0),_.x=F*.5+.5,_.y=H*.5*R+.5,f.push(_.x,_.y),m++}for(let N=0;N<n;N++){let G=w+N,I=D+N;b===!0?d.push(I,I+1,G):d.push(I+1,I,G),M+=3}l.addGroup(p,M,b===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ln=class s extends It{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_o=class s extends he{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),l(i),d(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let E=new L,b=new L,w=new L;for(let _=0;_<e.length;_+=3)f(e[_+0],E),f(e[_+1],b),f(e[_+2],w),c(E,b,w,y)}function c(y,E,b,w){let _=w+1,x=[];for(let M=0;M<=_;M++){x[M]=[];let P=y.clone().lerp(b,M/_),R=E.clone().lerp(b,M/_),D=_-M;for(let N=0;N<=D;N++)N===0&&M===_?x[M][N]=P:x[M][N]=P.clone().lerp(R,N/D)}for(let M=0;M<_;M++)for(let P=0;P<2*(_-M)-1;P++){let R=Math.floor(P/2);P%2===0?(u(x[M][R+1]),u(x[M+1][R]),u(x[M][R])):(u(x[M][R+1]),u(x[M+1][R+1]),u(x[M+1][R]))}}function l(y){let E=new L;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(y),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function d(){let y=new L;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let b=g(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(b,1-w)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let E=o[y+0],b=o[y+2],w=o[y+4],_=Math.max(E,b,w),x=Math.min(E,b,w);_>.9&&x<.1&&(E<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,E){let b=y*3;E.x=t[b+0],E.y=t[b+1],E.z=t[b+2]}function m(){let y=new L,E=new L,b=new L,w=new L,_=new Rt,x=new Rt,M=new Rt;for(let P=0,R=0;P<r.length;P+=9,R+=6){y.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),_.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),M.set(o[R+4],o[R+5]),w.copy(y).add(E).add(b).divideScalar(3);let D=g(w);v(_,R+0,y,D),v(x,R+2,E,D),v(M,R+4,b,D)}}function v(y,E,b,w){w<0&&y.x===1&&(o[E]=y.x-1),b.x===0&&b.z===0&&(o[E]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Sn=class s extends _o{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ge=class s extends he{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,d=c+1,h=t/a,u=e/c,f=[],m=[],v=[],g=[];for(let p=0;p<d;p++){let y=p*u-o;for(let E=0;E<l;E++){let b=E*h-r;m.push(b,-y,0),v.push(0,0,1),g.push(E/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let E=y+l*p,b=y+l*(p+1),w=y+1+l*(p+1),_=y+1+l*p;f.push(E,b,_),f.push(b,w,_)}this.setIndex(f),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Gn=class s extends he{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],c=[],l=[],d=[],h=t,u=(e-t)/n,f=new L,m=new Rt;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){let p=r+g/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,d.push(m.x,m.y)}h+=u}for(let v=0;v<n;v++){let g=v*(i+1);for(let p=0;p<i;p++){let y=p+g,E=y,b=y+i+1,w=y+i+2,_=y+1;a.push(E,b,_),a.push(b,w,_)}}this.setIndex(a),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var En=class s extends he{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,d=[],h=new L,u=new L,f=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let y=[],E=p/i,b=o+E*a,w=t*Math.cos(b),_=Math.sqrt(t*t-w*w),x=0;p===0&&o===0?x=.5/e:p===i&&c===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let P=M/e,R=n+P*r;h.x=-_*Math.cos(R),h.y=w,h.z=_*Math.sin(R),m.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),g.push(P+x,1-E),y.push(l++)}d.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){let E=d[p][y+1],b=d[p][y],w=d[p+1][y],_=d[p+1][y+1];(p!==0||o>0)&&f.push(E,b,_),(p!==i-1||c<Math.PI)&&f.push(b,w,_)}this.setIndex(f),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zi=class s extends he{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],d=[],h=[],u=new L,f=new L,m=new L;for(let v=0;v<=i;v++){let g=o+v/i*a;for(let p=0;p<=n;p++){let y=p/n*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),m.subVectors(f,u).normalize(),d.push(m.x,m.y,m.z),h.push(p/n),h.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=n;g++){let p=(n+1)*v+g-1,y=(n+1)*(v-1)+g-1,E=(n+1)*(v-1)+g,b=(n+1)*v+g;c.push(p,y,b),c.push(y,E,b)}this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function $n(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Mh(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Mh(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ci(s){let t={};for(let e=0;e<s.length;e++){let i=$n(s[e]);for(let n in i)t[n]=i[n]}return t}function Mh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function df(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ac(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var gu={clone:$n,merge:ci},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ne=class extends on{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$n(t.uniforms),this.uniformsGroups=df(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ut().setHex(n.value);break;case"v2":this.uniforms[i].value=new Rt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new L().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ce().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bo=class extends Ne{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},cn=class extends on{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Es=class extends on{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ma,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mo=class extends on{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Qr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Tn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},So=class extends Tn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cl:r=t,a=2*e-i;break;case Pl:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Cl:o=t,c=2*i-e;break;case Pl:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-e)/(n-e),v=m*m,g=v*m,p=-u*g+2*u*v-u*m,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*m+1,E=(-1-f)*g+(1.5+f)*v+.5*m,b=f*g-f*v;for(let w=0;w!==a;++w)r[w]=p*o[d+w]+y*o[l+w]+E*o[c+w]+b*o[h+w];return r}},Eo=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(i-e)/(n-e),h=1-d;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*d;return r}},To=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},wo=class extends Tn{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this.inTangents,h=this.outTangents;if(!d||!h){let m=(i-e)/(n-e),v=1-m;for(let g=0;g!==a;++g)r[g]=o[l+g]*v+o[c+g]*m;return r}let u=a*2,f=t-1;for(let m=0;m!==a;++m){let v=o[l+m],g=o[c+m],p=f*u+m*2,y=h[p],E=h[p+1],b=t*u+m*2,w=d[b],_=d[b+1],x=gf(i,e,y,w,n);r[m]=xu(x,v,E,_,g)}return r}};function xu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function mf(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function gf(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=xu(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let c=mf(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Ri=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fs(e,this.TimeBufferType),this.values=fs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fs(t.times,Array),values:fs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Qr(t.settings)&&(i.settings={inTangents:fs(t.settings.inTangents,Array),outTangents:fs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zs:e=this.InterpolantFactoryMethodDiscrete;break;case fo:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break;case Rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Qr(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Qr(this.settings)&&(Eh(this.settings.inTangents,t),Eh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Bt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Bt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&Pd(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){Bt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===io,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(n)c=!0;else{let h=a*i,u=h-i,f=h+i;for(let m=0;m!==i;++m){let v=e[h+m];if(v!==e[u+m]||v!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Qr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Eh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=fo;var wn=class extends Ri{constructor(t,e,i){super(t,e,i)}};wn.prototype.ValueTypeName="bool";wn.prototype.ValueBufferType=Array;wn.prototype.DefaultInterpolation=Zs;wn.prototype.InterpolantFactoryMethodLinear=void 0;wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};Ro.prototype.ValueTypeName="color";var Ao=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};Ao.prototype.ValueTypeName="number";var Co=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let d=l+a;l!==d;l+=4)oe.slerpFlat(r,0,o,l-a,o,l,c);return r}},rr=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Co(this.times,this.values,this.getValueSize(),t)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rn=class extends Ri{constructor(t,e,i){super(t,e,i)}};Rn.prototype.ValueTypeName="string";Rn.prototype.ValueBufferType=Array;Rn.prototype.DefaultInterpolation=Zs;Rn.prototype.InterpolantFactoryMethodLinear=void 0;Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Ri{constructor(t,e,i,n){super(t,e,i,n)}};Po.prototype.ValueTypeName="vector";var Io=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){a++,r===!1&&n.onStart!==void 0&&n.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,n.onProgress!==void 0&&n.onProgress(d,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(d){n.onError!==void 0&&n.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vu=new Io,Lo=class{constructor(t){this.manager=t!==void 0?t:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=class extends Me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},or=class extends Ts{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wl=new Yt,Th=new L,wh=new L,Do=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=Je,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mn,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(wl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;t.coordinateSystem===vs||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},to=new L,eo=new oe,Vi=new L,ar=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(to,eo,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,Vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(to,eo,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yn=new L,Rh=new Rt,Ah=new Rt,Ge=class extends ar{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yn.x,yn.y).multiplyScalar(-t/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yn.x,yn.y).multiplyScalar(-t/yn.z)}getViewSize(t,e){return this.getViewBounds(t,Rh,Ah),e.subVectors(Ah,Rh)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vn=class extends ar{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Il=class extends Do{constructor(){super(new Vn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wn=class extends Ts{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Il}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},lr=class extends Ts{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var ws=class extends he{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ps=-90,ms=1,Rs=class extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ge(ps,ms,t,e);n.layers=this.layers,this.add(n);let r=new Ge(ps,ms,t,e);r.layers=this.layers,this.add(r);let o=new Ge(ps,ms,t,e);o.layers=this.layers,this.add(o);let a=new Ge(ps,ms,t,e);a.layers=this.layers,this.add(a);let c=new Ge(ps,ms,t,e);c.layers=this.layers,this.add(c);let l=new Ge(ps,ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===vs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Fo=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var lc="\\[\\]\\.:\\/",xf=new RegExp("["+lc+"]","g"),cc="[^"+lc+"]",vf="[^"+lc.replace("\\.","")+"]",yf=/((?:WC+[\/:])*)/.source.replace("WC",cc),_f=/(WCOD+)?/.source.replace("WCOD",vf),bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),Mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),Sf=new RegExp("^"+yf+_f+bf+Mf+"$"),Ef=["material","materials","bones","map"],Ll=class{constructor(t,e,i){let n=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(t){let e=Sf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Ef.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Ll;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sv=new Float32Array(1);var Ch=new Yt,hn=class{constructor(t,e,i=0,n=1/0){this.ray=new bn(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Bt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ch.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(t,e=!0,i=[]){return Dl(t,this,i,e),i.sort(Ph),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Dl(t[n],this,i,e);return i.sort(Ph),i}};function Ph(s,t){return s.distance-t.distance}function Dl(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Dl(r[o],t,e,!0)}}var As=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var mc=class mc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};mc.prototype.isMatrix2=!0;var Fl=mc;var cr=class extends Li{constructor(t=10,e=10,i=4473924,n=8947848){i=new Ut(i),n=new Ut(n);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let u=0,f=0,m=-a;u<=e;u++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let v=u===r?i:n;v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3}let d=new he;d.setAttribute("position",new Jt(c,3)),d.setAttribute("color",new Jt(l,3));let h=new ei({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Xn=class extends Oi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function hc(s,t,e,i){let n=Tf(i);switch(e){case jl:return s*t;case Go:return s*t/n.components*n.byteLength;case Vo:return s*t/n.components*n.byteLength;case Ln:return s*t*2/n.components*n.byteLength;case Wo:return s*t*2/n.components*n.byteLength;case Ql:return s*t*3/n.components*n.byteLength;case we:return s*t*4/n.components*n.byteLength;case Xo:return s*t*4/n.components*n.byteLength;case fr:case pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Yo:case Ko:return Math.max(s,16)*Math.max(t,8)/4;case qo:case Zo:return Math.max(s,8)*Math.max(t,8)/2;case $o:case Jo:case Qo:case ta:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jo:case xr:case ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case sa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case oa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case aa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ca:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ha:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ua:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case da:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case fa:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case pa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ma:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ga:case xa:case va:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ya:case _a:return Math.ceil(s/4)*Math.ceil(t/4)*8;case vr:case ba:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tf(s){switch(s){case Je:case Zl:return{byteLength:1,components:1};case Is:case Kl:case mi:return{byteLength:2,components:1};case zo:case ko:return{byteLength:2,components:4};case pi:case Ho:case xi:return{byteLength:4,components:1};case $l:case Jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zu(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Rf(s){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,h=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let d=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let v=h[f];s.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}var Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cf=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uf=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Gf=`#ifdef USE_BUMPMAP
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jf=`#define PI 3.141592653589793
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
} // validated`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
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
}`,mp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yp=`#ifdef USE_ENVMAP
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
#endif`,_p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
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
#endif`,Tp=`uniform sampler2D dfgLUT;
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
}`,wp=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,Op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dm=`float getShadowMask() {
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
}`,fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Am=`uniform sampler2D t2D;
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform float backgroundBlurriness;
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Nm=`#define DISTANCE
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
}`,Um=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#define LAMBERT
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
}`,Km=`#define PHONG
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
}`,$m=`#define PHONG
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
}`,Jm=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,Qm=`#define TOON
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
}`,t0=`#define TOON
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
}`,e0=`uniform float size;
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
}`,i0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,r0=`uniform float rotation;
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
}`,o0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Af,alphahash_pars_fragment:Cf,alphamap_fragment:Pf,alphamap_pars_fragment:If,alphatest_fragment:Lf,alphatest_pars_fragment:Df,aomap_fragment:Ff,aomap_pars_fragment:Nf,batching_pars_vertex:Uf,batching_vertex:Bf,begin_vertex:Of,beginnormal_vertex:Hf,bsdfs:zf,iridescence_fragment:kf,bumpmap_pars_fragment:Gf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:Xf,clipping_planes_vertex:qf,color_fragment:Yf,color_pars_fragment:Zf,color_pars_vertex:Kf,color_vertex:$f,common:Jf,defaultnormal_vertex:jf,displacementmap_pars_vertex:Qf,displacementmap_vertex:tp,emissivemap_fragment:ep,emissivemap_pars_fragment:ip,colorspace_fragment:np,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:op,envmap_pars_fragment:ap,envmap_pars_vertex:lp,envmap_physical_pars_fragment:yp,envmap_vertex:cp,fog_vertex:hp,fog_pars_vertex:up,fog_fragment:dp,fog_pars_fragment:fp,gradientmap_pars_fragment:pp,lightmap_pars_fragment:mp,lights_lambert_fragment:gp,lights_lambert_pars_fragment:xp,lights_pars_begin:vp,lights_toon_fragment:_p,lights_toon_pars_fragment:bp,lights_phong_fragment:Mp,lights_phong_pars_fragment:Sp,lights_physical_fragment:Ep,lights_physical_pars_fragment:Tp,lights_fragment_begin:wp,lights_fragment_maps:Rp,lights_fragment_end:Ap,lightprobes_pars_fragment:Cp,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Lp,logdepthbuf_vertex:Dp,map_fragment:Fp,map_pars_fragment:Np,map_particle_fragment:Up,map_particle_pars_fragment:Bp,metalnessmap_fragment:Op,metalnessmap_pars_fragment:Hp,morphinstance_vertex:zp,morphcolor_vertex:kp,morphnormal_vertex:Gp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Wp,normal_fragment_begin:Xp,normal_fragment_maps:qp,normal_pars_fragment:Yp,normal_pars_vertex:Zp,normal_vertex:Kp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:tm,opaque_fragment:em,packing:im,premultiplied_alpha_fragment:nm,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:om,roughnessmap_fragment:am,roughnessmap_pars_fragment:lm,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:hm,shadowmap_vertex:um,shadowmask_pars_fragment:dm,skinbase_vertex:fm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:xm,specularmap_pars_fragment:vm,tonemapping_fragment:ym,tonemapping_pars_fragment:_m,transmission_fragment:bm,transmission_pars_fragment:Mm,uv_pars_fragment:Sm,uv_pars_vertex:Em,uv_vertex:Tm,worldpos_vertex:wm,background_vert:Rm,background_frag:Am,backgroundCube_vert:Cm,backgroundCube_frag:Pm,cube_vert:Im,cube_frag:Lm,depth_vert:Dm,depth_frag:Fm,distance_vert:Nm,distance_frag:Um,equirect_vert:Bm,equirect_frag:Om,linedashed_vert:Hm,linedashed_frag:zm,meshbasic_vert:km,meshbasic_frag:Gm,meshlambert_vert:Vm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:qm,meshnormal_vert:Ym,meshnormal_frag:Zm,meshphong_vert:Km,meshphong_frag:$m,meshphysical_vert:Jm,meshphysical_frag:jm,meshtoon_vert:Qm,meshtoon_frag:t0,points_vert:e0,points_frag:i0,shadow_vert:n0,shadow_frag:s0,sprite_vert:r0,sprite_frag:o0},_t={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Yi={basic:{uniforms:ci([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ci([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ci([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ci([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ci([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ut(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ci([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ci([_t.points,_t.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ci([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ci([_t.common,_t.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ci([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ci([_t.sprite,_t.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:ci([_t.common,_t.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:ci([_t.lights,_t.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Yi.physical={uniforms:ci([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Ea={r:0,b:0,g:0},a0=new Yt,ku=new Ot;ku.set(-1,0,0,0,1,0,0,0,1);function l0(s,t,e,i,n,r){let o=new Ut(0),a=n===!0?0:1,c,l,d=null,h=0,u=null;function f(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let b=y.backgroundBlurriness>0;E=t.get(E,b)}return E}function m(y){let E=!1,b=f(y);b===null?g(o,a):b&&b.isColor&&(g(b,1),E=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(y,E){let b=f(E);b&&b.isCubeTexture?(l===void 0&&(l=new W(new Mt(1,1,1),new Ne({name:"BackgroundCubeMaterial",uniforms:$n(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ku),l.material.toneMapped=ne.getTransfer(b.colorSpace)!==de,(d!==b||h!==b.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=b,h=b.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new W(new ge(2,2),new Ne({name:"BackgroundMaterial",uniforms:$n(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=ne.getTransfer(b.colorSpace)!==de,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||h!==b.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=b,h=b.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,E){y.getRGB(Ea,ac(s)),e.buffers.color.setClear(Ea.r,Ea.g,Ea.b,E,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,E=1){o.set(y),a=E,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:m,addToRenderList:v,dispose:p}}function c0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,o=!1;function a(D,N,G,I,F){let H=!1,k=h(D,I,G,N);r!==k&&(r=k,l(r.object)),H=f(D,I,G,F),H&&m(D,I,G,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,b(D,N,G,I),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return s.createVertexArray()}function l(D){return s.bindVertexArray(D)}function d(D){return s.deleteVertexArray(D)}function h(D,N,G,I){let F=I.wireframe===!0,H=i[N.id];H===void 0&&(H={},i[N.id]=H);let k=D.isInstancedMesh===!0?D.id:0,K=H[k];K===void 0&&(K={},H[k]=K);let B=K[G.id];B===void 0&&(B={},K[G.id]=B);let Z=B[F];return Z===void 0&&(Z=u(c()),B[F]=Z),Z}function u(D){let N=[],G=[],I=[];for(let F=0;F<e;F++)N[F]=0,G[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:I,object:D,attributes:{},index:null}}function f(D,N,G,I){let F=r.attributes,H=N.attributes,k=0,K=G.getAttributes();for(let B in K)if(K[B].location>=0){let $=F[B],ot=H[B];if(ot===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(ot=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(ot=D.instanceColor)),$===void 0||$.attribute!==ot||ot&&$.data!==ot.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function m(D,N,G,I){let F={},H=N.attributes,k=0,K=G.getAttributes();for(let B in K)if(K[B].location>=0){let $=H[B];$===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let ot={};ot.attribute=$,$&&$.data&&(ot.data=$.data),F[B]=ot,k++}r.attributes=F,r.attributesNum=k,r.index=I}function v(){let D=r.newAttributes;for(let N=0,G=D.length;N<G;N++)D[N]=0}function g(D){p(D,0)}function p(D,N){let G=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;G[D]=1,I[D]===0&&(s.enableVertexAttribArray(D),I[D]=1),F[D]!==N&&(s.vertexAttribDivisor(D,N),F[D]=N)}function y(){let D=r.newAttributes,N=r.enabledAttributes;for(let G=0,I=N.length;G<I;G++)N[G]!==D[G]&&(s.disableVertexAttribArray(G),N[G]=0)}function E(D,N,G,I,F,H,k){k===!0?s.vertexAttribIPointer(D,N,G,F,H):s.vertexAttribPointer(D,N,G,I,F,H)}function b(D,N,G,I){v();let F=I.attributes,H=G.getAttributes(),k=N.defaultAttributeValues;for(let K in H){let B=H[K];if(B.location>=0){let Z=F[K];if(Z===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let $=Z.normalized,ot=Z.itemSize,bt=t.get(Z);if(bt===void 0)continue;let V=bt.buffer,st=bt.type,lt=bt.bytesPerElement,mt=st===s.INT||st===s.UNSIGNED_INT||Z.gpuType===Ho;if(Z.isInterleavedBufferAttribute){let nt=Z.data,At=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,Vt=Z.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let Ct=0;Ct<B.locationSize;Ct++)p(B.location+Ct,nt.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ct=0;Ct<B.locationSize;Ct++)g(B.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,V);for(let Ct=0;Ct<B.locationSize;Ct++)E(B.location+Ct,ot/B.locationSize,st,$,At*lt,(Vt+ot/B.locationSize*Ct)*lt,mt)}else{if(Z.isInstancedBufferAttribute){for(let nt=0;nt<B.locationSize;nt++)p(B.location+nt,Z.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let nt=0;nt<B.locationSize;nt++)g(B.location+nt);s.bindBuffer(s.ARRAY_BUFFER,V);for(let nt=0;nt<B.locationSize;nt++)E(B.location+nt,ot/B.locationSize,st,$,ot*lt,ot/B.locationSize*nt*lt,mt)}}else if(k!==void 0){let $=k[K];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(B.location,$);break;case 3:s.vertexAttrib3fv(B.location,$);break;case 4:s.vertexAttrib4fv(B.location,$);break;default:s.vertexAttrib1fv(B.location,$)}}}}y()}function w(){P();for(let D in i){let N=i[D];for(let G in N){let I=N[G];for(let F in I){let H=I[F];for(let k in H)d(H[k].object),delete H[k];delete I[F]}}delete i[D]}}function _(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let G in N){let I=N[G];for(let F in I){let H=I[F];for(let k in H)d(H[k].object),delete H[k];delete I[F]}}delete i[D.id]}function x(D){for(let N in i){let G=i[N];for(let I in G){let F=G[I];if(F[D.id]===void 0)continue;let H=F[D.id];for(let k in H)d(H[k].object),delete H[k];delete F[D.id]}}}function M(D){for(let N in i){let G=i[N],I=D.isInstancedMesh===!0?D.id:0,F=G[I];if(F!==void 0){for(let H in F){let k=F[H];for(let K in k)d(k[K].object),delete k[K];delete F[H]}delete G[I],Object.keys(G).length===0&&delete i[N]}}}function P(){R(),o=!0,r!==n&&(r=n,l(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function h0(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,d){d!==0&&(s.drawArraysInstanced(i,c,l,d),e.update(l,i,d))}function a(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let f=0;f<d;f++)u+=l[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function u0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==we&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Je&&x!==xi&&!M&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(Ft("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),_=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:b,maxSamples:w,samples:_}}function d0(s){let t=this,e=null,i=0,n=!1,r=!1,o=new ui,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||n;return n=u,i=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!n||m===null||m.length===0||r&&!g)r?d(null):l();else{let y=r?0:i,E=y*4,b=p.clippingState||null;c.value=b,b=d(m,u,E,f);for(let w=0;w!==E;++w)b[w]=e[w];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,m){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,b=f;E!==v;++E,b+=4)o.copy(h[E]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Mr=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new er(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Mt(5,5,5),r=new Ne({name:"CubemapFromEquirect",uniforms:$n(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:qn});r.uniforms.tEquirect.value=e;let o=new W(n,r),a=e.minFilter;return e.minFilter===ki&&(e.minFilter=me),new Rs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},yu=256,f0=3,p0=20,Gu=256,Vu=16,m0=3,g0=new L,x0=new Ut,Fs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new W(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=g0}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(x0));let g=new Rs(i,n,d);return g.position.copy(a),g.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=m,t.background=v,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yu,rc(t))}_fromTexture(t,e){t.mapping===Zn||t.mapping===Ps?this._setSize(t.image.length===0?yu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=_u(t,!1,!1),i=Math.log2(t)-f0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_u(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Zn||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v0(),this._integrationMaterial=y0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vu);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-m0)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Gu*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function _u(s,t,e){return new Mr(s,{minFilter:ki,generateMipmaps:t,type:mi,colorSpace:Wi,depthBuffer:e})}function Sr(s,t,e){return new Ne({name:s,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:ii,blending:qn,depthTest:!1,depthWrite:!1})}function v0(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gu}u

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
	`)}function y0(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vu}},`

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
	`)}function _0(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p0}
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
	`)}function bu(){return Sr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Mu(){return Sr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function b0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Uo||f===Bo)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new Mr(m.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Uo||f===Bo,v=f===Zn||f===Ps;if(m||v){let g=e.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Fs(s)),g=m?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return m&&y&&y.height>0||v&&y&&c(y)?(i===null&&(i=new Fs(s)),g=m?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function a(u,f){return f===Uo?u.mapping=Zn:f===Bo&&(u.mapping=Ps),u}function c(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function M0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Xs("WebGLRenderer: "+i+" extension not supported."),n}}}function S0(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(m=>delete n[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete n[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,v){return n[v.id]!==void 0||(v.addEventListener("dispose",a),n[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function d(m){let v=m.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function h(m){let v=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let y=v!==null?v.array.length:g.array.length/3-1,E=g.count>=65535?tr:Qs,b=new E(Math.ceil(y/3)*6,1),w=b.array;if(v!==null){let x=v.array;p=v.version;for(let M=0,P=0;M<y;M+=3){let R=x[M+0],D=x[M+1],N=x[M+2];w[P++]=R,w[P++]=D,w[P++]=D,w[P++]=N,w[P++]=N,w[P++]=R}}else{p=g.version;for(let x=0,M=0;x<y;x+=3){let P=x+0,R=x+1,D=x+2;w[M++]=P,w[M++]=R,w[M++]=R,w[M++]=D,w[M++]=D,w[M++]=P}}b.version=p;let _=r.get(m);_&&t.remove(_),r.set(m,b)}function u(m){let v=r.get(m);if(v){let g=m.index;g!==null&&v.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(let m in n){let v=n[m].deref();v!==void 0&&c(v)}}return{get:l,update:d,getWireframeAttribute:u,dispose:f}}function E0(s,t,e){let i;function n(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){s.drawElements(i,u,r,h*o),e.update(u,i,1)}function l(h,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,h*o,f),e.update(u,i,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,i,1)}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function T0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Bt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function w0(s,t,e){let i=new WeakMap,n=new ce;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(a);if(u===void 0||u.count!==h){let P=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let b=a.attributes.position.count*E,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let _=new Float32Array(b*w*4*h),x=new Js(_,b,w,h);x.type=xi,x.needsUpdate=!0;let M=E*4;for(let R=0;R<h;R++){let D=g[R],N=p[R],G=y[R],I=b*w*4*R;for(let F=0;F<D.count;F++){let H=F*M;f===!0&&(n.fromBufferAttribute(D,F),_[I+H+0]=n.x,_[I+H+1]=n.y,_[I+H+2]=n.z,_[I+H+3]=0),m===!0&&(n.fromBufferAttribute(N,F),_[I+H+4]=n.x,_[I+H+5]=n.y,_[I+H+6]=n.z,_[I+H+7]=0),v===!0&&(n.fromBufferAttribute(G,F),_[I+H+8]=n.x,_[I+H+9]=n.y,_[I+H+10]=n.z,_[I+H+11]=G.itemSize===4?n.w:1)}}u={count:h,texture:x,size:new Rt(b,w)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function R0(s,t,e,i,n){let r=new WeakMap;function o(l){let d=n.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function a(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var A0={[kl]:"LINEAR_TONE_MAPPING",[Gl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[Wl]:"ACES_FILMIC_TONE_MAPPING",[ur]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function C0(s,t,e,i,n,r){let o=new Ie(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,d=new he;d.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let h=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new W(d,h),f=new Vn(-1,1,1,-1,0,1),m=null,v=null,g=!1,p,y=null,E=[],b=!1;this.setSize=function(w,_){o.setSize(w,_),a!==null&&a.setSize(w,_),c!==null&&c.setSize(w,_);for(let x=0;x<E.length;x++){let M=E[x];M.setSize&&M.setSize(w,_)}},this.setEffects=function(w){E=w,b=E.length>0&&E[0].isRenderPass===!0;let _=o.width,x=o.height;E.length>0&&a===null&&(a=new Ie(_,x,{type:mi,depthBuffer:!1,stencilBuffer:!1}),c=new Ie(_,x,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&E.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new wi(_,x),r===!0&&(l.format=un,l.type=Kn)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<E.length;P++){let R=E[P];R.setSize&&R.setSize(_,x),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(w,_){if(g||w.toneMapping===gi&&E.length===0)return!1;if(y=_,_!==null){let x=_.width,M=_.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return b===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=gi,!0},this.hasRenderPass=function(){return b},this.end=function(w,_){w.toneMapping=p,g=!0;let x=o,M=a;for(let P=0;P<E.length;P++){let R=E[P];R.enabled!==!1&&(R.render(w,M,x,_),R.needsSwap!==!1&&(x=M,M=M===a?c:a))}if(m!==w.outputColorSpace||v!==w.toneMapping){m=w.outputColorSpace,v=w.toneMapping,h.defines={},ne.getTransfer(m)===de&&(h.defines.SRGB_TRANSFER="");let P=A0[v];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,w.setRenderTarget(y),w.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var Wu=new di,Xu=new wi(1,1),qu=new ir(1),Yu=new Js,Zu=new go,Ku=new er,Su=[],Eu=[],Tu=new Float32Array(16),wu=new Float32Array(9),Ru=new Float32Array(4);function Ns(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Su[n];if(r===void 0&&(r=new Float32Array(n),Su[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ve(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ra(s,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function P0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function I0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function L0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function D0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function F0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Ru.set(i),s.uniformMatrix2fv(this.addr,!1,Ru),We(e,i)}}function N0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;wu.set(i),s.uniformMatrix3fv(this.addr,!1,wu),We(e,i)}}function U0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,i))return;Tu.set(i),s.uniformMatrix4fv(this.addr,!1,Tu),We(e,i)}}function B0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function O0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function H0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function k0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function G0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function V0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function W0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function Aa(s){return s.version===0&&(s.compareFunction=ic,s.needsUpdate=!0),s}function X0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Aa(Xu):r=Wu,e.setTexture2D(t||r,n)}function q0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Zu,n)}function Y0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Aa(qu):r=Ku,e.setTextureCube(t||r,n)}function Z0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Yu,n)}function K0(s){switch(s){case 5126:return P0;case 35664:return I0;case 35665:return L0;case 35666:return D0;case 35674:return F0;case 35675:return N0;case 35676:return U0;case 5124:case 35670:return B0;case 35667:case 35671:return O0;case 35668:case 35672:return H0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return G0;case 36295:return V0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return Z0}}function $0(s,t){s.uniform1fv(this.addr,t)}function J0(s,t){let e=Ns(t,this.size,2);s.uniform2fv(this.addr,e)}function j0(s,t){let e=Ns(t,this.size,3);s.uniform3fv(this.addr,e)}function Q0(s,t){let e=Ns(t,this.size,4);s.uniform4fv(this.addr,e)}function tg(s,t){let e=Ns(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function eg(s,t){let e=Ns(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ig(s,t){let e=Ns(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ng(s,t){s.uniform1iv(this.addr,t)}function sg(s,t){s.uniform2iv(this.addr,t)}function rg(s,t){s.uniform3iv(this.addr,t)}function og(s,t){s.uniform4iv(this.addr,t)}function ag(s,t){s.uniform1uiv(this.addr,t)}function lg(s,t){s.uniform2uiv(this.addr,t)}function cg(s,t){s.uniform3uiv(this.addr,t)}function hg(s,t){s.uniform4uiv(this.addr,t)}function ug(s,t,e){let i=this.cache,n=t.length,r=Ra(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Aa(Xu):o=Wu;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function dg(s,t,e){let i=this.cache,n=t.length,r=Ra(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Zu,r[o])}function fg(s,t,e){let i=this.cache,n=t.length,r=Ra(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Aa(qu):o=Ku;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function pg(s,t,e){let i=this.cache,n=t.length,r=Ra(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Yu,r[o])}function mg(s){switch(s){case 5126:return $0;case 35664:return J0;case 35665:return j0;case 35666:return Q0;case 35674:return tg;case 35675:return eg;case 35676:return ig;case 5124:case 35670:return ng;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return ag;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}var vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=K0(e.type)}},yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mg(e.type)}},_c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},gc=/(\w+)(\])?(\[|\.)?/g;function Au(s,t){s.seq.push(t),s.map[t.id]=t}function gg(s,t,e){let i=s.name,n=i.length;for(gc.lastIndex=0;;){let r=gc.exec(i),o=gc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){Au(e,l===void 0?new vc(a,s,t):new yc(a,s,t));break}else{let h=e.map[a];h===void 0&&(h=new _c(a),Au(e,h)),e=h}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);gg(a,c,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Cu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var xg=37297,vg=0;function yg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Pu=new Ot;function _g(s){ne._getMatrix(Pu,ne.workingColorSpace,s);let t=`mat3( ${Pu.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case Ks:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Iu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+yg(s.getShaderSource(t),a)}else return r}function bg(s,t){let e=_g(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mg={[kl]:"Linear",[Gl]:"Reinhard",[Vl]:"Cineon",[Wl]:"ACESFilmic",[ur]:"AgX",[ql]:"Neutral",[Xl]:"Custom"};function Sg(s,t){let e=Mg[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ta=new L;function Eg(){ne.getLuminanceCoefficients(Ta);let s=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function wg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Rg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function br(s){return s!==""}function Lu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Du(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(s){return s.replace(Ag,Cg)}function Cg(s,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bc(e)}var Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fu(s){return s.replace(Pg,Ig)}function Ig(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Nu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Lg={[hr]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function Dg(s){return Lg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fg={[Ps]:"ENVMAP_MODE_REFRACTION"};function Ng(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Fg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ug={[zl]:"ENVMAP_BLENDING_MULTIPLY",[jh]:"ENVMAP_BLENDING_MIX",[Qh]:"ENVMAP_BLENDING_ADD"};function Bg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ug[s.combine]||"ENVMAP_BLENDING_NONE"}function Og(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Dg(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ng(e),h=Bg(e),u=Tg(e),f=wg(r),m=n.createProgram(),v,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(br).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(br).join(`
`),g.length>0&&(g+=`
`)):(v=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),g=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?$t.tonemapping_pars_fragment:"",e.toneMapping!==gi?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,bg("linearToOutputTexel",e.outputColorSpace),Eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),o=bc(o),o=Lu(o,e),o=Du(o,e),a=bc(a),a=Lu(a,e),a=Du(a,e),o=Fu(o),a=Fu(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===yr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=p+v+o,E=p+g+a,b=Cu(n,n.VERTEX_SHADER,y),w=Cu(n,n.FRAGMENT_SHADER,E);n.attachShader(m,b),n.attachShader(m,w),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function _(R){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(m)||"",N=n.getShaderInfoLog(b)||"",G=n.getShaderInfoLog(w)||"",I=D.trim(),F=N.trim(),H=G.trim(),k=!0,K=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,m,b,w);else{let B=Iu(n,b,"vertex"),Z=Iu(n,w,"fragment");Bt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+B+`
`+Z)}else I!==""?Ft("WebGLProgram: Program Info Log:",I):(F===""||H==="")&&(K=!1);K&&(R.diagnostics={runnable:k,programLog:I,vertexShader:{log:F,prefix:v},fragmentShader:{log:H,prefix:g}})}n.deleteShader(b),n.deleteShader(w),x=new Ds(n,m),M=Rg(n,m)}let x;this.getUniforms=function(){return x===void 0&&_(this),x};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(m,xg)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=w,this}var Hg=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sc(t),e.set(t,i)),i}},Sc=class{constructor(t){this.id=Hg++,this.code=t,this.usedTimes=0}};function zg(s){return s===Ln||s===xr||s===vr}function kg(s,t,e,i,n,r){let o=new Ms,a=new Mc,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,M,P,R,D,N){let G=R.fog,I=D.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||F,H),K=u[x.type],B=i.precision;x.precision!==null&&(B=i.getMaxPrecision(x.precision),B!==x.precision&&Ft("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let Z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=Z!==void 0?Z.length:0,ot=0;I.morphAttributes.position!==void 0&&(ot=1),I.morphAttributes.normal!==void 0&&(ot=2),I.morphAttributes.color!==void 0&&(ot=3);let bt,V,st,lt;if(K){let yt=Yi[K];bt=yt.vertexShader,V=yt.fragmentShader}else{bt=x.vertexShader,V=x.fragmentShader;let yt=a.getVertexShaderStage(x),fe=a.getFragmentShaderStage(x);a.update(x,yt,fe),st=yt.id,lt=fe.id}let mt=s.getRenderTarget(),nt=s.state.buffers.depth.getReversed(),At=D.isInstancedMesh===!0,Vt=D.isBatchedMesh===!0,Ct=!!x.map,Wt=!!x.matcap,Zt=!!k,Gt=Zt&&k.isPMREMTexture===!0,Pe=!!x.aoMap,Xt=!!x.lightMap,jt=!!x.bumpMap&&x.wireframe===!1,re=!!x.normalMap,si=!!x.displacementMap,xe=!!x.emissiveMap,ze=!!x.metalnessMap,Qe=!!x.roughnessMap,Be=x.anisotropy>0,z=x.clearcoat>0,Se=x.diffuseRoughness>0,ve=x.dispersion>0,Te=x.retroreflectivity>0,vt=x.iridescence>0,ke=x.sheen>0,Nt=x.transmission>0,zt=Be&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,S=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,rt=Se&&!!x.diffuseRoughnessMap,it=vt&&!!x.iridescenceMap,ht=vt&&!!x.iridescenceThicknessMap,gt=ke&&!!x.sheenColorMap,Q=ke&&!!x.sheenRoughnessMap,tt=!!x.specularMap,dt=!!x.specularColorMap,U=!!x.specularIntensityMap,et=Nt&&!!x.transmissionMap,j=Nt&&!!x.thicknessMap,ft=!!x.gradientMap,ct=!!x.alphaMap,ut=x.alphaTest>0,Lt=!!x.alphaHash,Kt=!!x.extensions,at=gi;x.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(at=s.toneMapping);let Dt=Gt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,qt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:bt,fragmentShader:V,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:Vt,batchingColor:Vt&&D._colorsTexture!==null,instancing:At,instancingColor:At&&D.instanceColor!==null,instancingMorph:At&&D.morphTexture!==null,outputColorSpace:mt===null?s.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:Wt,envMap:Zt,envMapMode:Zt&&k.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Dt.length-1:null,envMapSize:Gt?Dt[0].width:null,aoMap:Pe,lightMap:Xt,bumpMap:jt,normalMap:re,displacementMap:si,emissiveMap:xe,normalMapObjectSpace:re&&x.normalMapType===eu,normalMapTangentSpace:re&&x.normalMapType===Sa,packedNormalMap:re&&x.normalMapType===Sa&&zg(x.normalMap.format),metalnessMap:ze,roughnessMap:Qe,anisotropy:Be,anisotropyMap:zt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:Se,diffuseRoughnessMap:rt,dispersion:ve,retroreflection:Te,iridescence:vt,iridescenceMap:it,iridescenceThicknessMap:ht,sheen:ke,sheenColorMap:gt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:dt,specularIntensityMap:U,transmission:Nt,transmissionMap:et,thicknessMap:j,gradientMap:ft,opaque:x.transparent===!1&&x.blending===Pn&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:ut,alphaHash:Lt,combine:x.combine,mapUv:Ct&&f(x.map.channel),aoMapUv:Pe&&f(x.aoMap.channel),lightMapUv:Xt&&f(x.lightMap.channel),bumpMapUv:jt&&f(x.bumpMap.channel),normalMapUv:re&&f(x.normalMap.channel),displacementMapUv:si&&f(x.displacementMap.channel),emissiveMapUv:xe&&f(x.emissiveMap.channel),metalnessMapUv:ze&&f(x.metalnessMap.channel),roughnessMapUv:Qe&&f(x.roughnessMap.channel),anisotropyMapUv:zt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:dt&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:et&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:ct&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(re||Be),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!I.attributes.uv&&(Ct||ct),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:nt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ot,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:N.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&ne.getTransfer(x.map.colorSpace)===de,decodeVideoTextureEmissive:xe&&x.emissiveMap.isVideoTexture===!0&&ne.getTransfer(x.emissiveMap.colorSpace)===de,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ue,flipSided:x.side===ii,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||Vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)M.push(P),M.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(M,x),p(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function g(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function p(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=u[x.type],P;if(M){let R=Yi[M];P=gu.clone(R.uniforms)}else P=x.uniforms;return P}function E(x,M){let P=d.get(M);return P!==void 0?++P.usedTimes:(P=new Og(s,M,x,n),l.push(P),d.set(M,P)),P}function b(x){if(--x.usedTimes===0){let M=l.indexOf(x);l[M]=l[l.length-1],l.pop(),d.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function _(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:w,programs:l,dispose:_}}function Gg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Vg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Uu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,v,g,p){let y=s[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:p},s[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=g,y.group=p),t++,y}function c(u,f,m,v,g,p,y){y.reversedDepth===!0&&(g=-g);let E=a(u,f,m,v,g,p);m.transmission>0?i.push(E):m.transparent===!0?n.push(E):e.push(E)}function l(u,f,m,v,g,p){let y=a(u,f,m,v,g,p);m.transmission>0?i.unshift(y):m.transparent===!0?n.unshift(y):e.unshift(y)}function d(u,f){e.length>1&&e.sort(u||Vg),i.length>1&&i.sort(f||Uu),n.length>1&&n.sort(f||Uu)}function h(){for(let u=t,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:h,sort:d}}function Wg(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Bu,s.set(i,[o])):n>=r.length?(o=new Bu,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Xg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Ut};break;case"SpotLight":e={position:new L,direction:new L,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function qg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Yg=0;function Zg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Kg(s){let t=new Xg,e=qg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let n=new L,r=new Yt,o=new Yt;function a(l){let d=0,h=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,E=0,b=0,w=0,_=0,x=0,M=0,P=0,R=0;l.sort(Zg);for(let N=0,G=l.length;N<G;N++){let I=l[N],F=I.color,H=I.intensity,k=I.distance,K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ln?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=F.r*H,h+=F.g*H,u+=F.b*H;else if(I.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(I.sh.coefficients[B],H);R++}else if(I.isSunLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,$=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=K;let ot=Z.getViewportCount();for(let bt=0;bt<ot;bt++)i.sunShadowMatrix[v+bt]=Z.getMatrix(bt),i.sunShadowCascade[v+bt]=Z._cascadeData[bt];v+=ot,m++}i.sun[f]=B,f++}else if(I.isDirectionalLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,$=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=K,i.directionalShadowMatrix[g]=I.shadow.matrix,w++}i.directional[g]=B,g++}else if(I.isSpotLight){let B=t.get(I);B.position.setFromMatrixPosition(I.matrixWorld),B.color.copy(F).multiplyScalar(H),B.distance=k,B.coneCos=Math.cos(I.angle),B.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),B.decay=I.decay,i.spot[y]=B;let Z=I.shadow;if(I.map&&(i.spotLightMap[M]=I.map,M++,Z.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[y]=Z.matrix,I.castShadow){let $=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=K,x++}y++}else if(I.isRectAreaLight){let B=t.get(I);B.color.copy(F).multiplyScalar(H),B.halfWidth.set(I.width*.5,0,0),B.halfHeight.set(0,I.height*.5,0),i.rectArea[E]=B,E++}else if(I.isPointLight){let B=t.get(I);if(B.color.copy(I.color).multiplyScalar(I.intensity),B.distance=I.distance,B.decay=I.decay,I.castShadow){let Z=I.shadow,$=e.get(I);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=K,i.pointShadowMatrix[p]=I.shadow.matrix,_++}i.point[p]=B,p++}else if(I.isHemisphereLight){let B=t.get(I);B.skyColor.copy(I.color).multiplyScalar(H),B.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[b]=B,b++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let D=i.hash;(D.sunLength!==f||D.directionalLength!==g||D.pointLength!==p||D.spotLength!==y||D.rectAreaLength!==E||D.hemiLength!==b||D.numSunShadows!==m||D.numDirectionalShadows!==w||D.numPointShadows!==_||D.numSpotShadows!==x||D.numSpotMaps!==M||D.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=y,i.rectArea.length=E,i.point.length=p,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,D.sunLength=f,D.directionalLength=g,D.pointLength=p,D.spotLength=y,D.rectAreaLength=E,D.hemiLength=b,D.numSunShadows=m,D.numDirectionalShadows=w,D.numPointShadows=_,D.numSpotShadows=x,D.numSpotMaps=M,D.numLightProbes=R,i.version=Yg++)}function c(l,d){let h=0,u=0,f=0,m=0,v=0,g=0,p=d.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let b=l[y];if(b.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),h++}else if(b.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(p),u++}else if(b.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(b.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function Ou(s){let t=new Kg(s),e=[],i=[],n=[];function r(h){d.camera=h,e.length=0,i.length=0,n.length=0}function o(h){h.isLightProbeGrid?n.push(h):e.push(h)}function a(h){i.push(h)}function c(){t.setup(e),n.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function $g(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Ou(s),t.set(n,[a])):r>=o.length?(a=new Ou(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jg=`uniform sampler2D shadow_pass;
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
}`,Qg=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],tx=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Hu=new Yt,_r=new L,xc=new L;function ex(s,t,e){let i=new Mn,n=new Rt,r=new Rt,o=new ce,a=new Es,c=new Mo,l={},d=e.maxTextureSize,h={[Xi]:ii,[ii]:Xi,[Ue]:Ue},u=new Ne({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Jg,fragmentShader:jg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new he;m.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new W(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let p=this.type;this.render=function(_,x,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Dh&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),N=s.state;N.setBlending(qn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let G=p!==this.type;G&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(F=>F.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,F=_.length;I<F;I++){let H=_[I],k=H.shadow;if(k===void 0){Ft("WebGLShadowMap:",H,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let K=k.getFrameExtents();n.multiply(K),r.copy(k.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(r.x=Math.floor(d/K.x),n.x=r.x*K.x,k.mapSize.x=r.x),n.y>d&&(r.y=Math.floor(d/K.y),n.y=r.y*K.y,k.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Cs){if(H.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ie(n.x,n.y,{format:Ln,type:mi,minFilter:me,magFilter:me,generateMipmaps:!1}),k.map.texture.name=H.name+".shadowMap",k.map.depthTexture=new wi(n.x,n.y,xi),k.map.depthTexture.name=H.name+".shadowMapDepth",k.map.depthTexture.format=Mi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=pe,k.map.depthTexture.magFilter=pe}else H.isPointLight?(k.map=new Mr(n.x),k.map.depthTexture=new ir(n.x,pi)):(k.map=new Ie(n.x,n.y),k.map.depthTexture=new wi(n.x,n.y,pi)),k.map.depthTexture.name=H.name+".shadowMap",k.map.depthTexture.format=Mi,this.type===hr?(k.map.depthTexture.compareFunction=B?ec:tc,k.map.depthTexture.minFilter=me,k.map.depthTexture.magFilter=me):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=pe,k.map.depthTexture.magFilter=pe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let Z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();H.isPointLight!==!0&&k.updateMatrices(H,M);let $=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let ot=0;ot<Z;ot++){let bt=k.getCamera(ot);if(H.isPointLight){let V=k.camera,st=k.matrix,lt=H.distance||V.far;lt!==V.far&&(V.far=lt,V.updateProjectionMatrix()),_r.setFromMatrixPosition(H.matrixWorld),V.position.copy(_r),xc.copy(V.position),xc.add(Qg[ot]),V.up.copy(tx[ot]),V.lookAt(xc),V.updateMatrixWorld(),st.makeTranslation(-_r.x,-_r.y,-_r.z),Hu.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Hu,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,ot),s.clear();else{ot===0&&(s.setRenderTarget(k.map),s.clear());let V=k.getViewport(ot);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),N.viewport(o)}i=k.getFrustum(ot),b(x,M,bt,H,$,this.type)}k.isPointLightShadow!==!0&&this.type===Cs&&y(k,M),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(P,R,D)};function y(_,x){let M=t.update(v);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null?_.mapPass=new Ie(n.x,n.y,{format:Ln,type:mi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(x,null,M,u,v,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value.set(_.map.width,_.map.height),f.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(x,null,M,f,v,null)}function E(_,x,M,P){let R=null,D=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(D!==void 0)R=D;else if(R=M.isPointLight===!0?c:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=R.uuid,G=x.uuid,I=l[N];I===void 0&&(I={},l[N]=I);let F=I[G];F===void 0&&(F=R.clone(),I[G]=F,x.addEventListener("dispose",w)),R=F}if(R.visible=x.visible,R.wireframe=x.wireframe,P===Cs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=s.properties.get(R);N.light=M}return R}function b(_,x,M,P,R,D){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&D===Cs)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let I=t.update(_),F=_.material;if(Array.isArray(F)){let H=I.groups;for(let k=0,K=H.length;k<K;k++){let B=H[k],Z=F[B.materialIndex];if(Z&&Z.visible){let $=E(_,Z,P,D);_.onBeforeShadow(s,_,x,M,I,$,B),s.renderBufferDirect(M,null,I,$,_,B),_.onAfterShadow(s,_,x,M,I,$,B)}}}else if(F.visible){let H=E(_,F,P,D);_.onBeforeShadow(s,_,x,M,I,H,null),s.renderBufferDirect(M,null,I,H,_,null),_.onAfterShadow(s,_,x,M,I,H,null)}}let G=_.children;for(let I=0,F=G.length;I<F;I++)b(G[I],x,M,P,R,D)}function w(_){_.target.removeEventListener("dispose",w);for(let M in l){let P=l[M],R=_.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function ix(s,t){function e(){let U=!1,et=new ce,j=null,ft=new ce(0,0,0,0);return{setMask:function(ct){j!==ct&&!U&&(s.colorMask(ct,ct,ct,ct),j=ct)},setLocked:function(ct){U=ct},setClear:function(ct,ut,Lt,Kt,at){at===!0&&(ct*=Kt,ut*=Kt,Lt*=Kt),et.set(ct,ut,Lt,Kt),ft.equals(et)===!1&&(s.clearColor(ct,ut,Lt,Kt),ft.copy(et))},reset:function(){U=!1,j=null,ft.set(-1,0,0,0)}}}function i(){let U=!1,et=!1,j=null,ft=null,ct=null;return{setReversed:function(ut){if(et!==ut){let Lt=t.get("EXT_clip_control");ut?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),et=ut;let Kt=ct;ct=null,this.setClear(Kt)}},getReversed:function(){return et},setTest:function(ut){ut?nt(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(ut){j!==ut&&!U&&(s.depthMask(ut),j=ut)},setFunc:function(ut){if(et&&(ut=du[ut]),ft!==ut){switch(ut){case so:s.depthFunc(s.NEVER);break;case ro:s.depthFunc(s.ALWAYS);break;case oo:s.depthFunc(s.LESS);break;case xs:s.depthFunc(s.LEQUAL);break;case ao:s.depthFunc(s.EQUAL);break;case lo:s.depthFunc(s.GEQUAL);break;case co:s.depthFunc(s.GREATER);break;case ho:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=ut}},setLocked:function(ut){U=ut},setClear:function(ut){ct!==ut&&(ct=ut,et&&(ut=1-ut),s.clearDepth(ut))},reset:function(){U=!1,j=null,ft=null,ct=null,et=!1}}}function n(){let U=!1,et=null,j=null,ft=null,ct=null,ut=null,Lt=null,Kt=null,at=null;return{setTest:function(Dt){U||(Dt?nt(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(Dt){et!==Dt&&!U&&(s.stencilMask(Dt),et=Dt)},setFunc:function(Dt,qt,yt){(j!==Dt||ft!==qt||ct!==yt)&&(s.stencilFunc(Dt,qt,yt),j=Dt,ft=qt,ct=yt)},setOp:function(Dt,qt,yt){(ut!==Dt||Lt!==qt||Kt!==yt)&&(s.stencilOp(Dt,qt,yt),ut=Dt,Lt=qt,Kt=yt)},setLocked:function(Dt){U=Dt},setClear:function(Dt){at!==Dt&&(s.clearStencil(Dt),at=Dt)},reset:function(){U=!1,et=null,j=null,ft=null,ct=null,ut=null,Lt=null,Kt=null,at=null}}}let r=new e,o=new i,a=new n,c={},l=new WeakMap,d={},h={},u={},f=new WeakMap,m=[],v=null,g=!1,p=null,y=null,E=null,b=null,w=null,_=null,x=null,M=new Ut(0,0,0),P=0,R=!1,D=null,N=null,G=null,I=null,F=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=K>=1):B.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=K>=2);let Z=null,$={},ot=s.getParameter(s.SCISSOR_BOX),bt=s.getParameter(s.VIEWPORT),V=new ce().fromArray(ot),st=new ce().fromArray(bt);function lt(U,et,j,ft){let ct=new Uint8Array(4),ut=s.createTexture();s.bindTexture(U,ut),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Lt=0;Lt<j;Lt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(et+Lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ut}let mt={};mt[s.TEXTURE_2D]=lt(s.TEXTURE_2D,s.TEXTURE_2D,1),mt[s.TEXTURE_CUBE_MAP]=lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[s.TEXTURE_2D_ARRAY]=lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),mt[s.TEXTURE_3D]=lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(s.DEPTH_TEST),o.setFunc(xs),jt(!1),re(Nl),nt(s.CULL_FACE),Pe(qn);function nt(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function At(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function Vt(U,et){return u[U]!==et?(s.bindFramebuffer(U,et),u[U]=et,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=et),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=et),!0):!1}function Ct(U,et){let j=m,ft=!1;if(U){j=f.get(et),j===void 0&&(j=[],f.set(et,j));let ct=U.textures;if(j.length!==ct.length||j[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Lt=ct.length;ut<Lt;ut++)j[ut]=s.COLOR_ATTACHMENT0+ut;j.length=ct.length,ft=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ft=!0);ft&&s.drawBuffers(j)}function Wt(U){return v!==U?(s.useProgram(U),v=U,!0):!1}let Zt={[Yn]:s.FUNC_ADD,[Nh]:s.FUNC_SUBTRACT,[Uh]:s.FUNC_REVERSE_SUBTRACT};Zt[Bh]=s.MIN,Zt[Oh]=s.MAX;let Gt={[Hh]:s.ZERO,[zh]:s.ONE,[kh]:s.SRC_COLOR,[Ol]:s.SRC_ALPHA,[Yh]:s.SRC_ALPHA_SATURATE,[Xh]:s.DST_COLOR,[Vh]:s.DST_ALPHA,[Gh]:s.ONE_MINUS_SRC_COLOR,[Hl]:s.ONE_MINUS_SRC_ALPHA,[qh]:s.ONE_MINUS_DST_COLOR,[Wh]:s.ONE_MINUS_DST_ALPHA,[Zh]:s.CONSTANT_COLOR,[Kh]:s.ONE_MINUS_CONSTANT_COLOR,[$h]:s.CONSTANT_ALPHA,[Jh]:s.ONE_MINUS_CONSTANT_ALPHA};function Pe(U,et,j,ft,ct,ut,Lt,Kt,at,Dt){if(U===qn){g===!0&&(At(s.BLEND),g=!1);return}if(g===!1&&(nt(s.BLEND),g=!0),U!==Fh){if(U!==p||Dt!==R){if((y!==Yn||w!==Yn)&&(s.blendEquation(s.FUNC_ADD),y=Yn,w=Yn),Dt)switch(U){case Pn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFunc(s.ONE,s.ONE);break;case Ul:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Bt("WebGLState: Invalid blending: ",U);break}else switch(U){case Pn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case In:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ul:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",U);break}E=null,b=null,_=null,x=null,M.set(0,0,0),P=0,p=U,R=Dt}return}ct=ct||et,ut=ut||j,Lt=Lt||ft,(et!==y||ct!==w)&&(s.blendEquationSeparate(Zt[et],Zt[ct]),y=et,w=ct),(j!==E||ft!==b||ut!==_||Lt!==x)&&(s.blendFuncSeparate(Gt[j],Gt[ft],Gt[ut],Gt[Lt]),E=j,b=ft,_=ut,x=Lt),(Kt.equals(M)===!1||at!==P)&&(s.blendColor(Kt.r,Kt.g,Kt.b,at),M.copy(Kt),P=at),p=U,R=!1}function Xt(U,et){U.side===Ue?At(s.CULL_FACE):nt(s.CULL_FACE);let j=U.side===ii;et&&(j=!j),jt(j),U.blending===Pn&&U.transparent===!1?Pe(qn):Pe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ft=U.stencilWrite;a.setTest(ft),ft&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function jt(U){D!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),D=U)}function re(U){U!==Ih?(nt(s.CULL_FACE),U!==N&&(U===Nl?s.cullFace(s.BACK):U===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),N=U}function si(U){U!==G&&(k&&s.lineWidth(U),G=U)}function xe(U,et,j){U?(nt(s.POLYGON_OFFSET_FILL),(I!==et||F!==j)&&(I=et,F=j,o.getReversed()&&(et=-et,j=-j),s.polygonOffset(et,j))):At(s.POLYGON_OFFSET_FILL)}function ze(U){U?nt(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function Qe(U){U===void 0&&(U=s.TEXTURE0+H-1),Z!==U&&(s.activeTexture(U),Z=U)}function Be(U,et,j){j===void 0&&(Z===null?j=s.TEXTURE0+H-1:j=Z);let ft=$[j];ft===void 0&&(ft={type:void 0,texture:void 0},$[j]=ft),(ft.type!==U||ft.texture!==et)&&(Z!==j&&(s.activeTexture(j),Z=j),s.bindTexture(U,et||mt[U]),ft.type=U,ft.texture=et)}function z(){let U=$[Z];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Se(){try{s.compressedTexImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function ve(){try{s.compressedTexImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function Te(){try{s.texSubImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function vt(){try{s.texSubImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function ke(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function Nt(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function zt(){try{s.texStorage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function C(){try{s.texStorage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function S(){try{s.texImage2D(...arguments)}catch(U){Bt("WebGLState:",U)}}function q(){try{s.texImage3D(...arguments)}catch(U){Bt("WebGLState:",U)}}function rt(U){return h[U]!==void 0?h[U]:s.getParameter(U)}function it(U,et){h[U]!==et&&(s.pixelStorei(U,et),h[U]=et)}function ht(U){V.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),V.copy(U))}function gt(U){st.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),st.copy(U))}function Q(U,et){let j=l.get(et);j===void 0&&(j=new WeakMap,l.set(et,j));let ft=j.get(U);ft===void 0&&(ft=s.getUniformBlockIndex(et,U.name),s.uniformBlockBinding(et,ft,ft),j.set(U,ft))}function tt(U,et,j){let ct=l.get(et).get(U);c[ct]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ct,j),c[ct]=j)}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},h={},Z=null,$={},u={},c={},f=new WeakMap,m=[],v=null,g=!1,p=null,y=null,E=null,b=null,w=null,_=null,x=null,M=new Ut(0,0,0),P=0,R=!1,D=null,N=null,G=null,I=null,F=null,V.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:At,bindFramebuffer:Vt,drawBuffers:Ct,useProgram:Wt,setBlending:Pe,setMaterial:Xt,setFlipSided:jt,setCullFace:re,setLineWidth:si,setPolygonOffset:xe,setScissorTest:ze,activeTexture:Qe,bindTexture:Be,unbindTexture:z,compressedTexImage2D:Se,compressedTexImage3D:ve,texImage2D:S,texImage3D:q,pixelStorei:it,getParameter:rt,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:zt,texStorage3D:C,texSubImage2D:Te,texSubImage3D:vt,compressedTexSubImage2D:ke,compressedTexSubImage3D:Nt,scissor:ht,viewport:gt,reset:dt}}function nx(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,d=new WeakMap,h=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,S){return g?new OffscreenCanvas(C,S):$s("canvas")}function y(C,S,q){let rt=1,it=zt(C);if((it.width>q||it.height>q)&&(rt=q/Math.max(it.width,it.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ht=Math.floor(rt*it.width),gt=Math.floor(rt*it.height);u===void 0&&(u=p(ht,gt));let Q=S?p(ht,gt):u;return Q.width=ht,Q.height=gt,Q.getContext("2d").drawImage(C,0,0,ht,gt),Ft("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ht+"x"+gt+")."),Q}else return"data"in C&&Ft("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function E(C){return C.generateMipmaps}function b(C){s.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(C,S,q,rt,it,ht=!1){if(C!==null){if(s[C]!==void 0)return s[C];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let gt;rt&&(gt=t.get("EXT_texture_norm16"),gt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===s.RED&&(q===s.FLOAT&&(Q=s.R32F),q===s.HALF_FLOAT&&(Q=s.R16F),q===s.UNSIGNED_BYTE&&(Q=s.R8),q===s.UNSIGNED_SHORT&&gt&&(Q=gt.R16_EXT),q===s.SHORT&&gt&&(Q=gt.R16_SNORM_EXT)),S===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.R8UI),q===s.UNSIGNED_SHORT&&(Q=s.R16UI),q===s.UNSIGNED_INT&&(Q=s.R32UI),q===s.BYTE&&(Q=s.R8I),q===s.SHORT&&(Q=s.R16I),q===s.INT&&(Q=s.R32I)),S===s.RG&&(q===s.FLOAT&&(Q=s.RG32F),q===s.HALF_FLOAT&&(Q=s.RG16F),q===s.UNSIGNED_BYTE&&(Q=s.RG8),q===s.UNSIGNED_SHORT&&gt&&(Q=gt.RG16_EXT),q===s.SHORT&&gt&&(Q=gt.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RG8UI),q===s.UNSIGNED_SHORT&&(Q=s.RG16UI),q===s.UNSIGNED_INT&&(Q=s.RG32UI),q===s.BYTE&&(Q=s.RG8I),q===s.SHORT&&(Q=s.RG16I),q===s.INT&&(Q=s.RG32I)),S===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),q===s.UNSIGNED_INT&&(Q=s.RGB32UI),q===s.BYTE&&(Q=s.RGB8I),q===s.SHORT&&(Q=s.RGB16I),q===s.INT&&(Q=s.RGB32I)),S===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),q===s.UNSIGNED_INT&&(Q=s.RGBA32UI),q===s.BYTE&&(Q=s.RGBA8I),q===s.SHORT&&(Q=s.RGBA16I),q===s.INT&&(Q=s.RGBA32I)),S===s.RGB&&(q===s.UNSIGNED_SHORT&&gt&&(Q=gt.RGB16_EXT),q===s.SHORT&&gt&&(Q=gt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),S===s.RGBA){let tt=ht?Ks:ne.getTransfer(it);q===s.FLOAT&&(Q=s.RGBA32F),q===s.HALF_FLOAT&&(Q=s.RGBA16F),q===s.UNSIGNED_BYTE&&(Q=tt===de?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&gt&&(Q=gt.RGBA16_EXT),q===s.SHORT&&gt&&(Q=gt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(C,S){let q;return C?S===null||S===pi||S===Kn?q=s.DEPTH24_STENCIL8:S===xi?q=s.DEPTH32F_STENCIL8:S===Is&&(q=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===pi||S===Kn?q=s.DEPTH_COMPONENT24:S===xi?q=s.DEPTH_COMPONENT32F:S===Is&&(q=s.DEPTH_COMPONENT16),q}function M(C,S){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==pe&&C.minFilter!==me?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function P(C){let S=new WeakRef(C);i.get(C).__ref=S,m.add(S),v.register(C,S,S)}function R(C){let S=i.get(C).__ref;S!==void 0&&(m.delete(S),v.unregister(S))}function D(C){G(C.target)}function N(C){I(C.target)}function G(C){C.removeEventListener("dispose",D),R(C),H(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&h.delete(C)}function I(C){C.removeEventListener("dispose",N),R(C),K(C)}function F(){for(let C of m){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?I(S):G(S))}m.clear(),h.clear()}function H(C){let S=i.get(C);if(S.__webglInit===void 0)return;let q=C.source,rt=f.get(q);if(rt){let it=rt[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(C),Object.keys(rt).length===0&&f.delete(q)}i.remove(C)}function k(C){let S=i.get(C);s.deleteTexture(S.__webglTexture);let q=C.source,rt=f.get(q);delete rt[S.__cacheKey],o.memory.textures--}function K(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&G(q),C.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(S.__webglFramebuffer[it]))for(let ht=0;ht<S.__webglFramebuffer[it].length;ht++)s.deleteFramebuffer(S.__webglFramebuffer[it][ht]);else s.deleteFramebuffer(S.__webglFramebuffer[it]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[it])}else{if(Array.isArray(S.__webglFramebuffer))for(let it=0;it<S.__webglFramebuffer.length;it++)s.deleteFramebuffer(S.__webglFramebuffer[it]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let it=0;it<S.__webglColorRenderbuffer.length;it++)S.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[it]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let rt=C.textures;for(let it=0,ht=rt.length;it<ht;it++){let gt=i.get(rt[it]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),o.memory.textures--),i.remove(rt[it])}i.remove(C)}let B=0;function Z(){B=0}function $(){return B}function ot(C){B=C}function bt(){let C=B;return C>=n.maxTextures&&Ft("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),B+=1,C}function V(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function st(C,S){let q=i.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let rt=C.image;if(rt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Xt(q,C,S);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+S)}function lt(C,S){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){Xt(q,C,S);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+S)}function mt(C,S){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){Xt(q,C,S);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+S)}function nt(C,S){let q=i.get(C);if(C.version>0&&q.__version!==C.version){jt(q,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+S)}let At={[Pi]:s.REPEAT,[Ke]:s.CLAMP_TO_EDGE,[uo]:s.MIRRORED_REPEAT},Vt={[pe]:s.NEAREST,[tu]:s.NEAREST_MIPMAP_NEAREST,[dr]:s.NEAREST_MIPMAP_LINEAR,[me]:s.LINEAR,[Oo]:s.LINEAR_MIPMAP_NEAREST,[ki]:s.LINEAR_MIPMAP_LINEAR},Ct={[nu]:s.NEVER,[ic]:s.ALWAYS,[su]:s.LESS,[tc]:s.LEQUAL,[ru]:s.EQUAL,[ec]:s.GEQUAL,[ou]:s.GREATER,[au]:s.NOTEQUAL};function Wt(C,S){if(S.type===xi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===me||S.magFilter===Oo||S.magFilter===dr||S.magFilter===ki||S.minFilter===me||S.minFilter===Oo||S.minFilter===dr||S.minFilter===ki)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,At[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,At[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,At[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Vt[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Vt[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ct[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pe||S.minFilter!==dr&&S.minFilter!==ki||S.type===xi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Zt(C,S){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",D),P(S));let rt=S.source,it=f.get(rt);it===void 0&&(it={},f.set(rt,it));let ht=V(S);if(ht!==C.__cacheKey){it[ht]===void 0&&(it[ht]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),it[ht].usedTimes++;let gt=it[C.__cacheKey];gt!==void 0&&(it[C.__cacheKey].usedTimes--,gt.usedTimes===0&&k(S)),C.__cacheKey=ht,C.__webglTexture=it[ht].texture}return q}function Gt(C,S,q){return Math.floor(Math.floor(C/q)/S)}function Pe(C,S,q,rt){let ht=C.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,q,rt,S.data);else{ht.sort((U,et)=>U.start-et.start);let gt=0;for(let U=1;U<ht.length;U++){let et=ht[gt],j=ht[U],ft=et.start+et.count,ct=Gt(j.start,S.width,4),ut=Gt(et.start,S.width,4);j.start<=ft+1&&ct===ut&&Gt(j.start+j.count-1,S.width,4)===ct?et.count=Math.max(et.count,j.start+j.count-et.start):(++gt,ht[gt]=j)}ht.length=gt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),dt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let U=0,et=ht.length;U<et;U++){let j=ht[U],ft=Math.floor(j.start/4),ct=Math.ceil(j.count/4),ut=ft%S.width,Lt=Math.floor(ft/S.width),Kt=ct,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(s.TEXTURE_2D,0,ut,Lt,Kt,at,q,rt,S.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt)}}function Xt(C,S,q){let rt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=s.TEXTURE_3D);let it=Zt(C,S),ht=S.source;e.bindTexture(rt,C.__webglTexture,s.TEXTURE0+q);let gt=i.get(ht);if(ht.version!==gt.__version||it===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let at=ne.getPrimaries(ne.workingColorSpace),Dt=S.colorSpace===dn?null:ne.getPrimaries(S.colorSpace),qt=S.colorSpace===dn||at===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let tt=y(S.image,!1,n.maxTextureSize);tt=Nt(S,tt);let dt=r.convert(S.format,S.colorSpace),U=r.convert(S.type),et=_(S.internalFormat,dt,U,S.normalized,S.colorSpace,S.isVideoTexture);Wt(rt,S);let j,ft=S.mipmaps,ct=S.isVideoTexture!==!0,ut=gt.__version===void 0||it===!0,Lt=ht.dataReady,Kt=M(S,tt);if(S.isDepthTexture)et=x(S.format===un,S.type),ut&&(ct?e.texStorage2D(s.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,dt,U,null));else if(S.isDataTexture)if(ft.length>0){ct&&ut&&e.texStorage2D(s.TEXTURE_2D,Kt,et,ft[0].width,ft[0].height);for(let at=0,Dt=ft.length;at<Dt;at++)j=ft[at],ct?Lt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,dt,U,j.data):e.texImage2D(s.TEXTURE_2D,at,et,j.width,j.height,0,dt,U,j.data);S.generateMipmaps=!1}else ct?(ut&&e.texStorage2D(s.TEXTURE_2D,Kt,et,tt.width,tt.height),Lt&&Pe(S,tt,dt,U)):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,dt,U,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ct&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,et,ft[0].width,ft[0].height,tt.depth);for(let at=0,Dt=ft.length;at<Dt;at++)if(j=ft[at],S.format!==we)if(dt!==null)if(ct){if(Lt)if(S.layerUpdates.size>0){let qt=hc(j.width,j.height,S.format,S.type);for(let yt of S.layerUpdates){let fe=j.data.subarray(yt*qt/j.data.BYTES_PER_ELEMENT,(yt+1)*qt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,yt,j.width,j.height,1,dt,fe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,tt.depth,dt,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,et,j.width,j.height,tt.depth,0,j.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Lt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,tt.depth,dt,U,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,et,j.width,j.height,tt.depth,0,dt,U,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ct&&ut&&e.texStorage2D(s.TEXTURE_2D,Kt,et,ft[0].width,ft[0].height);for(let at=0,Dt=ft.length;at<Dt;at++)j=ft[at],S.format!==we?dt!==null?ct?Lt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,dt,j.data):e.compressedTexImage2D(s.TEXTURE_2D,at,et,j.width,j.height,0,j.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Lt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,dt,U,j.data):e.texImage2D(s.TEXTURE_2D,at,et,j.width,j.height,0,dt,U,j.data)}else if(S.isDataArrayTexture)if(ct){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,et,tt.width,tt.height,tt.depth),Lt)if(S.layerUpdates.size>0){let at=hc(tt.width,tt.height,S.format,S.type);for(let Dt of S.layerUpdates){let qt=tt.data.subarray(Dt*at/tt.data.BYTES_PER_ELEMENT,(Dt+1)*at/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Dt,tt.width,tt.height,1,dt,U,qt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,U,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,dt,U,tt.data);else if(S.isData3DTexture)ct?(ut&&e.texStorage3D(s.TEXTURE_3D,Kt,et,tt.width,tt.height,tt.depth),Lt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,U,tt.data)):e.texImage3D(s.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,dt,U,tt.data);else if(S.isFramebufferTexture){if(ut)if(ct)e.texStorage2D(s.TEXTURE_2D,Kt,et,tt.width,tt.height);else{let at=tt.width,Dt=tt.height;for(let qt=0;qt<Kt;qt++)e.texImage2D(s.TEXTURE_2D,qt,et,at,Dt,0,dt,U,null),at>>=1,Dt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),tt.parentNode!==at){at.appendChild(tt),h.add(S),at.onpaint=Dt=>{let qt=Dt.changedElements;for(let yt of h)qt.includes(yt.image)&&(yt.needsUpdate=!0)},at.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let qt=s.RGBA,yt=s.RGBA,fe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,qt,yt,fe,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ft.length>0){if(ct&&ut){let at=zt(ft[0]);e.texStorage2D(s.TEXTURE_2D,Kt,et,at.width,at.height)}for(let at=0,Dt=ft.length;at<Dt;at++)j=ft[at],ct?Lt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,dt,U,j):e.texImage2D(s.TEXTURE_2D,at,et,dt,U,j);S.generateMipmaps=!1}else if(ct){if(ut){let at=zt(tt);e.texStorage2D(s.TEXTURE_2D,Kt,et,at.width,at.height)}Lt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt,U,tt)}else e.texImage2D(s.TEXTURE_2D,0,et,dt,U,tt);E(S)&&S.mipmapsAutoUpdate===!0&&b(rt),gt.__version=ht.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function jt(C,S,q){if(S.image.length!==6)return;let rt=Zt(C,S),it=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+q);let ht=i.get(it);if(it.version!==ht.__version||rt===!0){e.activeTexture(s.TEXTURE0+q);let gt=ne.getPrimaries(ne.workingColorSpace),Q=S.colorSpace===dn?null:ne.getPrimaries(S.colorSpace),tt=S.colorSpace===dn||gt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let dt=S.isCompressedTexture||S.image[0].isCompressedTexture,U=S.image[0]&&S.image[0].isDataTexture,et=[];for(let yt=0;yt<6;yt++)!dt&&!U?et[yt]=y(S.image[yt],!0,n.maxCubemapSize):et[yt]=U?S.image[yt].image:S.image[yt],et[yt]=Nt(S,et[yt]);let j=et[0],ft=r.convert(S.format,S.colorSpace),ct=r.convert(S.type),ut=_(S.internalFormat,ft,ct,S.normalized,S.colorSpace),Lt=S.isVideoTexture!==!0,Kt=ht.__version===void 0||rt===!0,at=it.dataReady,Dt=M(S,j);Wt(s.TEXTURE_CUBE_MAP,S);let qt;if(S.isDepthTexture){if(ut=x(S.format===un,S.type),Kt)if(Lt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,j.width,j.height);else for(let yt=0;yt<6;yt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,j.width,j.height,0,ft,ct,null)}else if(dt){Lt&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,ut,j.width,j.height);for(let yt=0;yt<6;yt++){qt=et[yt].mipmaps;for(let fe=0;fe<qt.length;fe++){let qe=qt[fe];S.format!==we?ft!==null?Lt?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,fe,0,0,qe.width,qe.height,ft,qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,fe,ut,qe.width,qe.height,0,qe.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,fe,0,0,qe.width,qe.height,ft,ct,qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,fe,ut,qe.width,qe.height,0,ft,ct,qe.data)}}}else{if(qt=S.mipmaps,Lt&&Kt){qt.length>0&&Dt++;let yt=zt(et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Dt,ut,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(U){Lt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,et[yt].width,et[yt].height,ft,ct,et[yt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,et[yt].width,et[yt].height,0,ft,ct,et[yt].data);for(let fe=0;fe<qt.length;fe++){let fn=qt[fe].image[yt].image;Lt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,fe+1,0,0,fn.width,fn.height,ft,ct,fn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,fe+1,ut,fn.width,fn.height,0,ft,ct,fn.data)}}else{Lt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,ft,ct,et[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ut,ft,ct,et[yt]);for(let fe=0;fe<qt.length;fe++){let qe=qt[fe];Lt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,fe+1,0,0,ft,ct,qe.image[yt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+yt,fe+1,ut,ft,ct,qe.image[yt])}}}E(S)&&S.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),ht.__version=it.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function re(C,S,q,rt,it,ht){let gt=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),tt=_(q.internalFormat,gt,Q,q.normalized,q.colorSpace),dt=i.get(S),U=i.get(q);if(U.__renderTarget=S,!dt.__hasExternalTextures){let et=Math.max(1,S.width>>ht),j=Math.max(1,S.height>>ht);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,ht,tt,et,j,S.depth,0,gt,Q,null):e.texImage2D(it,ht,tt,et,j,0,gt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,it,U.__webglTexture,0,Te(S)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,it,U.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function si(C,S,q){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){let rt=S.depthTexture,it=rt&&rt.isDepthTexture?rt.type:null,ht=x(S.stencilBuffer,it),gt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;vt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(S),ht,S.width,S.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(S),ht,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ht,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,C)}else{let rt=S.textures;for(let it=0;it<rt.length;it++){let ht=rt[it],gt=r.convert(ht.format,ht.colorSpace),Q=r.convert(ht.type),tt=_(ht.internalFormat,gt,Q,ht.normalized,ht.colorSpace);vt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te(S),tt,S.width,S.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te(S),tt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,tt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xe(C,S,q){let rt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(S.depthTexture);it.__renderTarget=S;let ht=rt?S.depthTexture.image[0]:S.depthTexture.image;(!it.__webglTexture||ht.width!==S.width||ht.height!==S.height)&&(ht.width=S.width,ht.height=S.height,S.depthTexture.needsUpdate=!0),rt?nt(S.depthTexture,0):st(S.depthTexture,0);let gt=it.__webglTexture,Q=Te(S),tt=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,dt=S.depthTexture.format===un?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===Mi)vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,tt,gt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,dt,tt,gt,0);else if(S.depthTexture.format===un)vt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,tt,gt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,dt,tt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(C){let S=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){let it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",it)};rt.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=rt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let rt=0;rt<6;rt++)xe(S.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?xe(S.__webglFramebuffer[0],C,0):xe(S.__webglFramebuffer,C,0);else if(q){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=s.createRenderbuffer(),si(S.__webglDepthbuffer[rt],C,!1);else{let it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ht)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),si(S.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(C,S,q){let rt=i.get(C);S!==void 0&&re(rt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&ze(C)}function Be(C){let S=C.texture,q=i.get(C),rt=i.get(S);C.addEventListener("dispose",N),P(C);let it=C.textures,ht=C.isWebGLCubeRenderTarget===!0,gt=it.length>1;if(gt||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=S.version,o.memory.textures++),ht){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let tt=0;tt<S.mipmaps.length;tt++)q.__webglFramebuffer[Q][tt]=s.createFramebuffer()}else q.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)q.__webglFramebuffer[Q]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(gt)for(let Q=0,tt=it.length;Q<tt;Q++){let dt=i.get(it[Q]);dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&vt(C)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let tt=it[Q];q.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let dt=r.convert(tt.format,tt.colorSpace),U=r.convert(tt.type),et=_(tt.internalFormat,dt,U,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),j=Te(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,et,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),si(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)re(q.__webglFramebuffer[Q][tt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else re(q.__webglFramebuffer[Q],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);E(S)?b(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let Q=0,tt=it.length;Q<tt;Q++){let dt=it[Q],U=i.get(dt),et=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,U.__webglTexture),Wt(et,dt),re(q.__webglFramebuffer,C,dt,s.COLOR_ATTACHMENT0+Q,et,0),E(dt)&&b(et)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,rt.__webglTexture),Wt(Q,S),S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)re(q.__webglFramebuffer[tt],C,S,s.COLOR_ATTACHMENT0,Q,tt);else re(q.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,Q,0);E(S)?b(Q):S.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ze(C)}function z(C){let S=C.textures;for(let q=0,rt=S.length;q<rt;q++){let it=S[q];if(E(it)&&it.mipmapsAutoUpdate===!0){let ht=w(C),gt=i.get(it).__webglTexture;e.bindTexture(ht,gt),b(ht),e.unbindTexture()}}}let Se=[];function ve(C){if(C.samples>0){if(vt(C)===!1){let S=C.textures,q=C.width,rt=C.height,it=s.COLOR_BUFFER_BIT,ht=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=i.get(C),Q=S.length>1;if(Q)for(let dt=0;dt<S.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<S.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let U=i.get(S[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,q,rt,0,0,q,rt,it,s.NEAREST),c===!0&&(Se.length=0,Se.push(s.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Se.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let dt=0;dt<S.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let U=i.get(S[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,U,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Te(C){return Math.min(n.maxSamples,C.samples)}function vt(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ke(C){let S=o.render.frame;d.get(C)!==S&&(d.set(C,S),C.update())}function Nt(C,S){let q=C.colorSpace,rt=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Wi&&q!==dn&&(ne.getTransfer(q)===de?(rt!==we||it!==Je)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",q)),S}function zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=bt,this.resetTextureUnits=Z,this.getTextureUnits=$,this.setTextureUnits=ot,this.setTexture2D=st,this.setTexture2DArray=lt,this.setTexture3D=mt,this.setTextureCube=nt,this.rebindTextures=Qe,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=re,this.useMultisampledRTT=vt,this.dispose=F}function sx(s,t){function e(i,n=dn){let r,o=ne.getTransfer(n);if(i===Je)return s.UNSIGNED_BYTE;if(i===zo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ko)return s.UNSIGNED_SHORT_5_5_5_1;if(i===$l)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Jl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zl)return s.BYTE;if(i===Kl)return s.SHORT;if(i===Is)return s.UNSIGNED_SHORT;if(i===Ho)return s.INT;if(i===pi)return s.UNSIGNED_INT;if(i===xi)return s.FLOAT;if(i===mi)return s.HALF_FLOAT;if(i===jl)return s.ALPHA;if(i===Ql)return s.RGB;if(i===we)return s.RGBA;if(i===Mi)return s.DEPTH_COMPONENT;if(i===un)return s.DEPTH_STENCIL;if(i===Go)return s.RED;if(i===Vo)return s.RED_INTEGER;if(i===Ln)return s.RG;if(i===Wo)return s.RG_INTEGER;if(i===Xo)return s.RGBA_INTEGER;if(i===fr||i===pr||i===mr||i===gr)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qo||i===Yo||i===Zo||i===Ko)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$o||i===Jo||i===jo||i===Qo||i===ta||i===xr||i===ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$o||i===Jo)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qo)return r.COMPRESSED_R11_EAC;if(i===ta)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xr)return r.COMPRESSED_RG11_EAC;if(i===ea)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ia||i===na||i===sa||i===ra||i===oa||i===aa||i===la||i===ca||i===ha||i===ua||i===da||i===fa||i===pa||i===ma)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ia)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===na)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ra)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===aa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===la)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ca)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ha)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ua)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===da)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ma)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ga||i===xa||i===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ga)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ya||i===_a||i===vr||i===ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ya)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ox=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new nr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ne({vertexShader:rx,fragmentShader:ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new W(new ge(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends Oi{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",g=new Ec,p={},y=e.getContextAttributes(),E=null,b=null,w=[],_=[],x=new Rt,M=null,P=null,R=new Ge;R.viewport=new ce;let D=new Ge;D.viewport=new ce;let N=[R,D],G=new Fo,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let st=w[V];return st===void 0&&(st=new Ss,w[V]=st),st.getTargetRaySpace()},this.getControllerGrip=function(V){let st=w[V];return st===void 0&&(st=new Ss,w[V]=st),st.getGripSpace()},this.getHand=function(V){let st=w[V];return st===void 0&&(st=new Ss,w[V]=st),st.getHandSpace()};function H(V){let st=_.indexOf(V.inputSource);if(st===-1)return;let lt=w[st];lt!==void 0&&(lt.update(V.inputSource,V.frame,l||o),lt.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",K);for(let V=0;V<w.length;V++){let st=_[V];st!==null&&(_[V]=null,w[V].disconnect(st))}I=null,F=null,g.reset();for(let V in p)delete p[V];if(t.setRenderTarget(E),f=null,u=null,h=null,n=null,b=null,bt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),P!==null){let V=P.camera;V.fov=P.fov,V.zoom=P.zoom,V.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(n,e)),h},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(V){if(n=V,n!==null){if(E=t.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",k),n.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,mt=null,nt=null;y.depth&&(nt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=y.stencil?un:Mi,mt=y.stencil?Kn:pi);let At={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(At),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ie(u.textureWidth,u.textureHeight,{format:we,type:Je,depthTexture:new wi(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,lt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Ie(f.framebufferWidth,f.framebufferHeight,{format:we,type:Je,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),bt.setContext(n),bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(V){for(let st=0;st<V.removed.length;st++){let lt=V.removed[st],mt=_.indexOf(lt);mt>=0&&(_[mt]=null,w[mt].disconnect(lt))}for(let st=0;st<V.added.length;st++){let lt=V.added[st],mt=_.indexOf(lt);if(mt===-1){for(let At=0;At<w.length;At++)if(At>=_.length){_.push(lt),mt=At;break}else if(_[At]===null){_[At]=lt,mt=At;break}if(mt===-1)break}let nt=w[mt];nt&&nt.connect(lt)}}function B(V,st){st===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(st.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(n===null)return;let st=V.near,lt=V.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),G.near=D.near=R.near=st,G.far=D.far=R.far=lt,(I!==G.near||F!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,F=G.far),G.layers.mask=V.layers.mask|6,R.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let mt=V.parent,nt=G.cameras;B(G,mt);for(let At=0;At<nt.length;At++)B(nt[At],mt);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&V.isPerspectiveCamera&&(P={camera:V,fov:V.fov,zoom:V.zoom}),Z(V,G,mt)};function Z(V,st,lt){lt===null?V.matrix.copy(st.matrixWorld):(V.matrix.copy(lt.matrixWorld),V.matrix.invert(),V.matrix.multiply(st.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=_s*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(V){return p[V]};let $=null;function ot(V,st){if(d=st.getViewerPose(l||o),m=st,d!==null){let lt=d.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let mt=!1;lt.length!==G.cameras.length&&(G.cameras.length=0,mt=!0);for(let Ct=0;Ct<lt.length;Ct++){let Wt=lt[Ct],Zt=null;if(f!==null)Zt=f.getViewport(Wt);else{let Pe=h.getViewSubImage(u,Wt);Zt=Pe.viewport,Ct===0&&(t.setRenderTargetTextures(b,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(b))}let Gt=N[Ct];Gt===void 0&&(Gt=new Ge,Gt.layers.enable(Ct),Gt.viewport=new ce,N[Ct]=Gt),Gt.matrix.fromArray(Wt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Wt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Ct===0&&(G.matrix.copy(Gt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),mt===!0&&G.cameras.push(Gt)}let nt=n.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Ct=h.getDepthInformation(lt[0]);Ct&&Ct.isValid&&Ct.texture&&g.init(Ct,n.renderState)}if(nt&&nt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let Ct=0;Ct<lt.length;Ct++){let Wt=lt[Ct].camera;if(Wt){let Zt=p[Wt];Zt||(Zt=new nr,p[Wt]=Zt);let Gt=h.getCameraImage(Wt);Zt.sourceTexture=Gt}}}}for(let lt=0;lt<w.length;lt++){let mt=_[lt],nt=w[lt];mt!==null&&nt!==void 0&&nt.update(mt,st,l||o)}$&&$(V,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}let bt=new zu;bt.setAnimationLoop(ot),this.setAnimationLoop=function(V){$=V},this.dispose=function(){}}},ax=new Yt,$u=new Ot;$u.set(-1,0,0,0,1,0,0,0,1);function lx(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ac(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function n(g,p,y,E,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,b)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ii&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ii&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=t.get(p),E=y.envMap,b=y.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply($u),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ii&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function cx(s,t,e,i){let n={},r={};function o(y,E){let b=E.program;i.uniformBlockBinding(y,b,n[y.id])}function a(y,E){let b=n[y.id];b===void 0&&(m(y),b=c(y),n[y.id]=b,y.addEventListener("dispose",g));let w=E.program;i.updateUBOMapping(y,w);let _=t.render.frame;r[y.id]!==_&&(l(y),r[y.id]=_)}function c(y){let E=s.createBuffer(),b=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,b,w),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function l(y){let E=n[y.id],b=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let _=0,x=b.length;_<x;_++){let M=b[_];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)d(M[P],_,P,w);else d(M,_,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,E,b,w){if(u(y,E,b,w)===!0){let _=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let P=0;P<x.length;P++){let R=x[P],D=v(R,!0);h(R,y.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,y.__data)}}function h(y,E,b){typeof y=="number"||typeof y=="boolean"?E[b]=y:y.isMatrix3?(E[b]=y.elements[0],E[b+1]=y.elements[1],E[b+2]=y.elements[2],E[b+3]=0,E[b+4]=y.elements[3],E[b+5]=y.elements[4],E[b+6]=y.elements[5],E[b+7]=0,E[b+8]=y.elements[6],E[b+9]=y.elements[7],E[b+10]=y.elements[8],E[b+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-b),b):y.toArray(E,b)}function u(y,E,b,w){let _=y.value,x=E+"_"+b;if(Array.isArray(_)){w[x]===void 0&&(w[x]=[]);let M=w[x],P=!1;for(let R=0;R<_.length;R++)f(_[R],M,R)===!0&&(P=!0);return P}return f(_,w,x)}function f(y,E,b){if(E[b]===void 0)return typeof y=="number"||typeof y=="boolean"?E[b]=y:ArrayBuffer.isView(y)?E[b]=y.slice():E[b]=y.clone(),!0;{let w=E[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return E[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function m(y){let E=y.uniforms,b=0,w=16;for(let x=0,M=E.length;x<M;x++){let P=Array.isArray(E[x])?E[x]:[E[x]];for(let R=0,D=P.length;R<D;R++){let N=P[R],G=Array.isArray(N.value)?N.value:[N.value],I=Array.isArray(E[x])||Array.isArray(N.value),F=b;for(let k=0,K=G.length;k<K;k++){let B=G[k],Z=v(B,I),$=b%w,ot=$%Z.boundary,bt=$+ot;b+=ot,bt!==0&&w-bt<Z.storage&&(b+=w-bt),k===0&&(F=b),b+=Z.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((b-F)/Float32Array.BYTES_PER_ELEMENT),N.__offset=F}}let _=b%w;return _>0&&(b+=w-_),y.__size=b,y.__cache={},this}function v(y,E){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let E=y.target;E.removeEventListener("dispose",g),s.deleteBuffer(n[E.id]),delete n[E.id],delete r[E.id]}function p(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:o,update:a,dispose:p}}var hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function ux(){return qi===null&&(qi=new Ei(hx,16,16,Ln,mi),qi.name="DFG_LUT",qi.minFilter=me,qi.magFilter=me,qi.wrapS=Ke,qi.wrapT=Ke,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var wa=class{constructor(t={}){let{canvas:e=cu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Je}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let v=f,g=new Set([Xo,Wo,Vo]),p=new Set([Je,pi,Is,Kn,zo,ko]),y=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},w=null,_=null,x=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,G=null,I=null,F=null;this._outputColorSpace=De;let H=0,k=0,K=null,B=-1,Z=null,$=new ce,ot=new ce,bt=null,V=new Ut(0),st=0,lt=e.width,mt=e.height,nt=1,At=null,Vt=null,Ct=new ce(0,0,lt,mt),Wt=new ce(0,0,lt,mt),Zt=!1,Gt=new Mn,Pe=new xo,Xt=!1,jt=!1,re=new Yt,si=new L,xe=new ce,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function Be(){return K===null?nt:1}let z=i;function Se(T,O){return e.getContext(T,O)}let ve,Te,vt,ke,Nt,zt,C,S,q,rt,it,ht,gt,Q,tt,dt,U,et,j,ft,ct,ut,Lt;try{let T={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Dt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){let O="webgl2";if(z=Se(O,T),z===null)throw Se(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Bt("WebGLRenderer: "+T.message),T}function Kt(){ve=new M0(z),ve.init(),ct=new sx(z,ve),Te=new u0(z,ve,t,ct),vt=new ix(z,ve),Te.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),G=z.createFramebuffer(),I=z.createFramebuffer(),F=z.createFramebuffer(),ke=new T0(z),Nt=new Gg,zt=new nx(z,ve,vt,Nt,Te,ct,ke),C=new b0(R),S=new Rf(z),ut=new c0(z,S),q=new S0(z,S,ke,ut),rt=new R0(z,q,S,ut,ke),et=new w0(z,Te,zt),tt=new d0(Nt),it=new kg(R,C,ve,Te,ut,tt),ht=new lx(R,Nt),gt=new Wg,Q=new $g(ve),U=new l0(R,C,vt,rt,m,c),dt=new ex(R,rt,Te),Lt=new cx(z,ke,Te,vt),j=new h0(z,ve,ke),ft=new E0(z,ve,ke),ke.programs=it.programs,R.capabilities=Te,R.extensions=ve,R.properties=Nt,R.renderLists=gt,R.shadowMap=dt,R.state=vt,R.info=ke}v!==Je&&(P=new C0(v,e.width,e.height,a,n,r));let at=new Tc(R,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=ve.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ve.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(T){T!==void 0&&(nt=T,this.setSize(lt,mt,!1))},this.getSize=function(T){return T.set(lt,mt)},this.setSize=function(T,O,J=!0){if(at.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=T,mt=O,e.width=Math.floor(T*nt),e.height=Math.floor(O*nt),J===!0&&(e.style.width=T+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(lt*nt,mt*nt).floor()},this.setDrawingBufferSize=function(T,O,J){lt=T,mt=O,nt=J,e.width=Math.floor(T*J),e.height=Math.floor(O*J),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===Je){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(Ct)},this.setViewport=function(T,O,J,X){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,O,J,X),vt.viewport($.copy(Ct).multiplyScalar(Be()).round())},this.getScissor=function(T){return T.copy(Wt)},this.setScissor=function(T,O,J,X){T.isVector4?Wt.set(T.x,T.y,T.z,T.w):Wt.set(T,O,J,X),vt.scissor(ot.copy(Wt).multiplyScalar(Be()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(T){vt.setScissorTest(Zt=T)},this.setOpaqueSort=function(T){At=T},this.setTransparentSort=function(T){Vt=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,J=!0){let X=0;if(T){let Y=!1;if(K!==null){let xt=K.texture.format;Y=g.has(xt)}if(Y){let xt=K.texture.type,Et=p.has(xt),pt=U.getClearColor(),St=U.getClearAlpha(),Pt=pt.r,kt=pt.g,ee=pt.b;Et?(y[0]=Pt,y[1]=kt,y[2]=ee,y[3]=St,z.clearBufferuiv(z.COLOR,0,y)):(E[0]=Pt,E[1]=kt,E[2]=ee,E[3]=St,z.clearBufferiv(z.COLOR,0,E))}else X|=z.COLOR_BUFFER_BIT}O&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),N=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Dt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),U.dispose(),gt.dispose(),Q.dispose(),zt.dispose(),Nt.dispose(),C.dispose(),rt.dispose(),q.dispose(),ut.dispose(),Lt.dispose(),it.dispose(),at.dispose(),at.removeEventListener("sessionstart",Vc),at.removeEventListener("sessionend",Wc),Nn.stop()};function Dt(T){T.preventDefault(),nc("WebGLRenderer: Context Lost."),D=!0}function qt(){nc("WebGLRenderer: Context Restored."),D=!1;let T=ke.autoReset,O=dt.enabled,J=dt.autoUpdate,X=dt.needsUpdate,Y=dt.type;Kt(),ke.autoReset=T,dt.enabled=O,dt.autoUpdate=J,dt.needsUpdate=X,dt.type=Y}function yt(T){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function fe(T){let O=T.target;O.removeEventListener("dispose",fe),qe(O)}function qe(T){fn(T),Nt.remove(T)}function fn(T){let O=Nt.get(T).programs;O!==void 0&&(O.forEach(function(J){it.releaseProgram(J)}),T.isShaderMaterial&&it.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,J,X,Y,xt){O===null&&(O=ze);let Et=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,pt=Ed(T,O,J,X,Y);vt.setMaterial(X,Et);let St=J.index,Pt=1;if(X.wireframe===!0){if(St=q.getWireframeAttribute(J),St===void 0)return;Pt=2}let kt=J.drawRange,ee=J.attributes.position,Tt=kt.start*Pt,ie=(kt.start+kt.count)*Pt;xt!==null&&(Tt=Math.max(Tt,xt.start*Pt),ie=Math.min(ie,(xt.start+xt.count)*Pt)),St!==null?(Tt=Math.max(Tt,0),ie=Math.min(ie,St.count)):ee!=null&&(Tt=Math.max(Tt,0),ie=Math.min(ie,ee.count));let Oe=ie-Tt;if(Oe<0||Oe===1/0)return;ut.setup(Y,X,pt,J,St);let be,ye=j;if(St!==null&&(be=S.get(St),ye=ft,ye.setIndex(be)),Y.isMesh)X.wireframe===!0?(vt.setLineWidth(X.wireframeLinewidth*Be()),ye.setMode(z.LINES)):ye.setMode(z.TRIANGLES);else if(Y.isLine){let ri=X.linewidth;ri===void 0&&(ri=1),vt.setLineWidth(ri*Be()),Y.isLineSegments?ye.setMode(z.LINES):Y.isLineLoop?ye.setMode(z.LINE_LOOP):ye.setMode(z.LINE_STRIP)}else Y.isPoints?ye.setMode(z.POINTS):Y.isSprite&&ye.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))ye.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ri=Y._multiDrawStarts,wt=Y._multiDrawCounts,hi=Y._multiDrawCount,le=St?S.get(St).bytesPerElement:1,Un=Nt.get(X).currentProgram.getUniforms();for(let oi=0;oi<hi;oi++)Un.setValue(z,"_gl_DrawID",oi),ye.render(ri[oi]/le,wt[oi])}else if(Y.isInstancedMesh)ye.renderInstances(Tt,Oe,Y.count);else if(J.isInstancedBufferGeometry){let ri=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,wt=Math.min(J.instanceCount,ri);ye.renderInstances(Tt,Oe,wt)}else ye.render(Tt,Oe)};function Gc(T,O,J,X){N!==null&&T.isNodeMaterial&&N.setObject(X,T),Xt===!0&&tt.setState(T,J,!1),T.transparent===!0&&T.side===Ue&&T.forceSinglePass===!1?(T.side=ii,T.needsUpdate=!0,Bs(T,O,X),T.side=Xi,T.needsUpdate=!0,Bs(T,O,X),T.side=Ue):Bs(T,O,X)}this.compile=function(T,O,J=null){J===null&&(J=T),N!==null&&N.renderStart(T,O,J),_=Q.get(J),_.init(O),M.push(_),J.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),T!==J&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(_.pushLight(Y),Y.castShadow&&_.pushShadow(Y))}),_.setupLights(),N!==null&&N.updateLights(_.state.lightsArray),jt=this.localClippingEnabled,Xt=tt.init(this.clippingPlanes,jt),Xt===!0&&tt.setGlobalState(this.clippingPlanes,O),N!==null&&dt.render(_.state.shadowsArray,J,O);let X=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let xt=Y.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){let pt=xt[Et];Gc(pt,J,O,Y),X.add(pt)}else Gc(xt,J,O,Y),X.add(xt)}),_=M.pop(),N!==null&&N.renderEnd(),X},this.compileAsync=function(T,O,J=null){let X=this.compile(T,O,J);return new Promise(Y=>{function xt(){if(X.forEach(function(Et){let St=Nt.get(Et).currentProgram;(St===void 0||St.isReady())&&X.delete(Et)}),X.size===0){Y(T);return}setTimeout(xt,10)}ve.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let sl=null;function Md(T){sl&&sl(T)}function Vc(){Nn.stop()}function Wc(){Nn.start()}let Nn=new zu;Nn.setAnimationLoop(Md),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(T){sl=T,at.setAnimationLoop(T),T===null?Nn.stop():Nn.start()},at.addEventListener("sessionstart",Vc),at.addEventListener("sessionend",Wc),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(T,O);let J=at.enabled===!0&&at.isPresenting===!0,X=P!==null&&(K===null||J)&&P.begin(R,K);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(O),O=at.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,K),_=Q.get(T,M.length),_.init(O),_.state.textureUnits=zt.getTextureUnits(),M.push(_),re.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Pe.setFromArrayCamera(O):Gt.setFromProjectionMatrix(re,Ci,O.reversedDepth),jt=this.localClippingEnabled,Xt=tt.init(this.clippingPlanes,jt),w=gt.get(T,x.length),w.init(),x.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&rl(Et,O,-1/0,R.sortObjects)}rl(T,O,0,R.sortObjects),w.finish(),N!==null&&N.updateLights(_.state.lightsArray),R.sortObjects===!0&&w.sort(At,Vt),Qe=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Qe&&U.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),Xt===!0&&tt.beginShadows();let Y=_.state.shadowsArray;if(dt.render(Y,T,O),Xt===!0&&tt.endShadows(),(X&&P.hasRenderPass())===!1){let Et=w.opaque,pt=w.transmissive;if(_.setupLights(),O.isArrayCamera){let St=O.cameras;if(pt.length>0)for(let Pt=0,kt=St.length;Pt<kt;Pt++){let ee=St[Pt];qc(Et,pt,T,ee)}Qe&&U.render(T);for(let Pt=0,kt=St.length;Pt<kt;Pt++){let ee=St[Pt];Xc(w,T,ee,ee.viewport)}}else pt.length>0&&qc(Et,pt,T,O),Qe&&U.render(T),Xc(w,T,O)}K!==null&&k===0&&(zt.updateMultisampleRenderTarget(K),zt.updateRenderTargetMipmap(K)),X&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),ut.resetDefaultState(),B=-1,Z=null,M.pop(),M.length>0?(_=M[M.length-1],zt.setTextureUnits(_.state.textureUnits),Xt===!0&&tt.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,N!==null&&N.renderEnd()};function rl(T,O,J,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){let Et=O.isArrayCamera?Pe:Gt;if(!T.frustumCulled||T.intersectsFrustum(Et)){X&&xe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(re);let pt=rt.update(T),St=T.material;St.visible&&w.push(T,pt,St,J,xe.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Et=O.isArrayCamera?Pe:Gt;if(!T.frustumCulled||T.intersectsFrustum(Et)){let pt=rt.update(T),St=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),xe.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),xe.copy(pt.boundingSphere.center)),xe.applyMatrix4(T.matrixWorld).applyMatrix4(re)),Array.isArray(St)){let Pt=pt.groups;for(let kt=0,ee=Pt.length;kt<ee;kt++){let Tt=Pt[kt],ie=St[Tt.materialIndex];ie&&ie.visible&&w.push(T,pt,ie,J,xe.z,Tt,O)}}else St.visible&&w.push(T,pt,St,J,xe.z,null,O)}}}let xt=T.children;for(let Et=0,pt=xt.length;Et<pt;Et++)rl(xt[Et],O,J,X)}function Xc(T,O,J,X){let{opaque:Y,transmissive:xt,transparent:Et}=T;_.setupLightsView(J),Xt===!0&&tt.setGlobalState(R.clippingPlanes,J),X&&vt.viewport($.copy(X)),Y.length>0&&Ir(Y,O,J),xt.length>0&&Ir(xt,O,J),Et.length>0&&Ir(Et,O,J),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function qc(T,O,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[X.id]===void 0){let Tt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[X.id]=new Ie(1,1,{generateMipmaps:!0,type:Tt?mi:Je,minFilter:ki,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let xt=_.state.transmissionRenderTarget[X.id],Et=X.viewport||$;xt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),St=R.getActiveCubeFace(),Pt=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(V),st=R.getClearAlpha(),st<1&&R.setClearColor(16777215,.5),R.clear(),Qe&&U.render(J);let kt=R.toneMapping;R.toneMapping=gi;let ee=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),_.setupLightsView(X),Xt===!0&&tt.setGlobalState(R.clippingPlanes,X),Ir(T,J,X),zt.updateMultisampleRenderTarget(xt),zt.updateRenderTargetMipmap(xt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ie=0,Oe=O.length;ie<Oe;ie++){let be=O[ie],{object:ye,geometry:ri,material:wt,group:hi}=be;if(wt.side===Ue&&ye.layers.test(X.layers)){let le=wt.side;wt.side=ii,wt.needsUpdate=!0,Yc(ye,J,X,ri,wt,hi),wt.side=le,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(zt.updateMultisampleRenderTarget(xt),zt.updateRenderTargetMipmap(xt))}R.setRenderTarget(pt,St,Pt),R.setClearColor(V,st),ee!==void 0&&(X.viewport=ee),R.toneMapping=kt}function Ir(T,O,J){let X=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,xt=T.length;Y<xt;Y++){let Et=T[Y],{object:pt,geometry:St,group:Pt}=Et,kt=Et.material;kt.allowOverride===!0&&X!==null&&(kt=X),pt.layers.test(J.layers)&&Yc(pt,O,J,St,kt,Pt)}}function Yc(T,O,J,X,Y,xt){N!==null&&Y.isNodeMaterial&&N.setObject(T,Y),T.onBeforeRender(R,O,J,X,Y,xt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(R,O,J,X,T,xt),Y.transparent===!0&&Y.side===Ue&&Y.forceSinglePass===!1?(Y.side=ii,Y.needsUpdate=!0,R.renderBufferDirect(J,O,X,Y,T,xt),Y.side=Xi,Y.needsUpdate=!0,R.renderBufferDirect(J,O,X,Y,T,xt),Y.side=Ue):R.renderBufferDirect(J,O,X,Y,T,xt),T.onAfterRender(R,O,J,X,Y,xt)}function Zc(T){let O=0;for(let J of T)J.texture!==null&&O++;return O}function Bs(T,O,J){O.isScene!==!0&&(O=ze);let X=Nt.get(T),Y=_.state.lights,xt=_.state.shadowsArray,Et=Y.state.version,pt=it.getParameters(T,Y.state,xt,O,J,_.state.lightProbeGridArray),St=it.getProgramCacheKey(pt),Pt=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let kt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=C.get(T.envMap||X.environment,kt),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Pt===void 0&&(T.addEventListener("dispose",fe),Pt=new Map,X.programs=Pt,X.programVariants=new Map);let ee=Pt.get(St);if(ee!==void 0){if(X.currentProgram===ee&&X.lightsStateVersion===Et)return $c(T,pt),ee}else pt.uniforms=it.getUniforms(T),N!==null&&T.isNodeMaterial&&N.build(T,J,pt),T.onBeforeCompile(pt,R),ee=it.acquireProgram(pt,St),Pt.set(St,ee),X.uniforms=pt.uniforms;let Tt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=tt.uniform),$c(T,pt),X.needsLights=wd(T),X.lightsStateVersion=Et,X.needsLights&&(Tt.ambientLightColor.value=Y.state.ambient,Tt.lightProbe.value=Y.state.probe,Tt.sunLights.value=Y.state.sun,Tt.sunLightShadows.value=Y.state.sunShadow,Tt.directionalLights.value=Y.state.directional,Tt.directionalLightShadows.value=Y.state.directionalShadow,Tt.spotLights.value=Y.state.spot,Tt.spotLightShadows.value=Y.state.spotShadow,Tt.rectAreaLights.value=Y.state.rectArea,Tt.ltc_1.value=Y.state.rectAreaLTC1,Tt.ltc_2.value=Y.state.rectAreaLTC2,Tt.pointLights.value=Y.state.point,Tt.pointLightShadows.value=Y.state.pointShadow,Tt.hemisphereLights.value=Y.state.hemi,Tt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Tt.sunShadowCascade.value=Y.state.sunShadowCascade,Tt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Tt.spotLightMatrix.value=Y.state.spotLightMatrix,Tt.spotLightMap.value=Y.state.spotLightMap,Tt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Zc(_.state.lightProbeGridArray),X.currentProgram=ee,X.uniformsList=null,ee}function Sd(T,O,J,X,Y){let xt=Nt.get(T),Et=xt.currentProgram.id+","+X+","+Y,pt=xt.programVariants.get(Et);return pt===void 0?(pt=Bs(T,O,J),xt.programVariants.set(Et,pt)):(xt.currentProgram=pt,xt.uniformsList=null,xt.outputColorSpace=X,xt.toneMapping=Y),pt}function Kc(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Ds.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function $c(T,O){let J=Nt.get(T);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function Ed(T,O,J,X,Y){O.isScene!==!0&&(O=ze),zt.resetTextureUnits();let xt=O.fog,Et=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,pt=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ne.workingColorSpace,St=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Pt=C.get(X.envMap||Et,St),kt=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ee=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!J.morphAttributes.position,ie=!!J.morphAttributes.normal,Oe=!!J.morphAttributes.color,be=gi;X.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(be=R.toneMapping);let ye=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ri=ye!==void 0?ye.length:0,wt=Nt.get(X),hi=_.state.lights;if(Xt===!0&&(jt===!0||T!==Z)){let Ae=T===Z&&X.id===B;tt.setState(X,T,Ae)}let le=!1,Un=!1;X.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==hi.state.version||Y.isBatchedMesh&&wt.batching===!1||!Y.isBatchedMesh&&wt.batching===!0||Y.isBatchedMesh&&wt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&wt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&wt.instancing===!1||!Y.isInstancedMesh&&wt.instancing===!0||Y.isSkinnedMesh&&wt.skinning===!1||!Y.isSkinnedMesh&&wt.skinning===!0||Y.isInstancedMesh&&wt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&wt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&wt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&wt.instancingMorph===!1&&Y.morphTexture!==null||wt.envMap!==Pt||X.fog===!0&&wt.fog!==xt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==tt.numPlanes||wt.numIntersection!==tt.numIntersection)||wt.vertexAlphas!==kt||wt.vertexTangents!==ee||wt.morphTargets!==Tt||wt.morphNormals!==ie||wt.morphColors!==Oe||wt.morphTargetsCount!==ri||wt.numLightProbeGrids!==Zc(_.state.lightProbeGridArray)?le=!0:(wt.outputColorSpace!==pt||wt.toneMapping!==be)&&(Un=!0):(le=!0,wt.__version=X.version);let oi=wt.currentProgram;(le===!0||Un===!0)&&(oi=Un===!0?Sd(X,O,Y,pt,be):Bs(X,O,Y),N&&X.isNodeMaterial&&N.onUpdateProgram(X,oi,wt));let Lr=!1,pn=!1,Bn=!1,ae=oi.getUniforms(),ti=wt.uniforms;if(vt.useProgram(oi.program)&&(Lr=!0,pn=!0,Bn=!0),X.id!==B&&(B=X.id,pn=!0),Lr||Z!==T){vt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ae.setValue(z,"projectionMatrix",T.projectionMatrix),ae.setValue(z,"viewMatrix",T.matrixWorldInverse);let Ye=ae.map.cameraPosition;Ye!==void 0&&Ye.setValue(z,si.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&ae.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ae.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),Z!==T&&(Z=T,pn=!0,Bn=!0)}if(wt.needsLights&&(hi.state.sunShadowMap.length>0&&ae.setValue(z,"sunShadowMap",hi.state.sunShadowMap,zt),hi.state.directionalShadowMap.length>0&&ae.setValue(z,"directionalShadowMap",hi.state.directionalShadowMap,zt),hi.state.spotShadowMap.length>0&&ae.setValue(z,"spotShadowMap",hi.state.spotShadowMap,zt),hi.state.pointShadowMap.length>0&&ae.setValue(z,"pointShadowMap",hi.state.pointShadowMap,zt)),Y.isSkinnedMesh){ae.setOptional(z,Y,"bindMatrix"),ae.setOptional(z,Y,"bindMatrixInverse");let Ae=Y.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ae.setValue(z,"boneTexture",Ae.boneTexture,zt))}Y.isBatchedMesh&&(ae.setOptional(z,Y,"batchingTexture"),ae.setValue(z,"batchingTexture",Y._matricesTexture,zt),ae.setOptional(z,Y,"batchingIdTexture"),ae.setValue(z,"batchingIdTexture",Y._indirectTexture,zt),ae.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ae.setValue(z,"batchingColorTexture",Y._colorsTexture,zt));let Fi=J.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&et.update(Y,J,oi),(pn||wt.receiveShadow!==Y.receiveShadow)&&(wt.receiveShadow=Y.receiveShadow,ae.setValue(z,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null&&(ti.envMapIntensity.value=O.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=ux()),pn){if(ae.setValue(z,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&Td(ti,Bn),xt&&X.fog===!0&&ht.refreshFogUniforms(ti,xt),ht.refreshMaterialUniforms(ti,X,nt,mt,_.state.transmissionRenderTarget[T.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Ae=b,Ye=0;for(let Ji of _.state.lightProbeGridArray)Ji.texture!==null&&(Ae.textures[Ye]=Ji.texture,Ae.min[Ye]=Ji.boundingBox.min,Ae.max[Ye]=Ji.boundingBox.max,Ae.resolution[Ye]=Ji.resolution,Ye++);for(let Ji in Ae)Ae[Ji].length=Ye;ti.probesSH.value=Ae.textures,ti.probesMin.value=Ae.min,ti.probesMax.value=Ae.max,ti.probesResolution.value=Ae.resolution}Ds.upload(z,Kc(wt),ti,zt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ds.upload(z,Kc(wt),ti,zt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ae.setValue(z,"center",Y.center),ae.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ae.setValue(z,"normalMatrix",Y.normalMatrix),ae.setValue(z,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Ae=X.uniformsGroups;for(let Ye=0,Ji=Ae.length;Ye<Ji;Ye++){let jc=Ae[Ye];Lt.update(jc,oi),Lt.bind(jc,oi)}}return oi}function Td(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function wd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(T,O,J){let X=Nt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Nt.get(T.texture).__webglTexture=O,Nt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let J=Nt.get(T);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,J=0){K=T,H=O,k=J;let X=null,Y=!1,xt=!1;if(T){let pt=Nt.get(T);if(pt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(z.FRAMEBUFFER,pt.__webglFramebuffer),$.copy(T.viewport),ot.copy(T.scissor),bt=T.scissorTest,vt.viewport($),vt.scissor(ot),vt.setScissorTest(bt),B=-1;return}else if(pt.__webglFramebuffer===void 0)zt.setupRenderTarget(T);else if(pt.__hasExternalTextures)zt.rebindTextures(T,Nt.get(T.texture).__webglTexture,Nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let kt=T.depthTexture;if(pt.__boundDepthTexture!==kt){if(kt!==null&&Nt.has(kt)&&(T.width!==kt.image.width||T.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(T)}}let St=T.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(xt=!0);let Pt=Nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pt[O])?X=Pt[O][J]:X=Pt[O],Y=!0):T.samples>0&&zt.useMultisampledRTT(T)===!1?X=Nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Pt)?X=Pt[J]:X=Pt,$.copy(T.viewport),ot.copy(T.scissor),bt=T.scissorTest}else $.copy(Ct).multiplyScalar(nt).floor(),ot.copy(Wt).multiplyScalar(nt).floor(),bt=Zt;if(J!==0&&(X=G),vt.bindFramebuffer(z.FRAMEBUFFER,X)&&vt.drawBuffers(T,X),vt.viewport($),vt.scissor(ot),vt.setScissorTest(bt),Y){let pt=Nt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,pt.__webglTexture,J)}else if(xt){let pt=O;for(let St=0;St<T.textures.length;St++){let Pt=Nt.get(T.textures[St]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+St,Pt.__webglTexture,J,pt)}}else if(T!==null&&J!==0){let pt=Nt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pt.__webglTexture,J)}B=-1};function Jc(T){let O=Nt.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Te.textureFormatReadable(T.format),O.__typeReadable=Te.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,J,X,Y,xt,Et,pt=0){if(!(T&&T.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St){vt.bindFramebuffer(z.FRAMEBUFFER,St);try{let Pt=T.textures[pt],kt=Pt.format,ee=Pt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);let Tt=Jc(Pt);if(Tt.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&J>=0&&J<=T.height-Y&&z.readPixels(O,J,X,Y,ct.convert(kt),ct.convert(ee),xt)}finally{let Pt=K!==null?Nt.get(K).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,O,J,X,Y,xt,Et,pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(St=St[Et],Array.isArray(St)&&(St=St[0])),St)if(O>=0&&O<=T.width-X&&J>=0&&J<=T.height-Y){vt.bindFramebuffer(z.FRAMEBUFFER,St);let Pt=T.textures[pt],kt=Pt.format,ee=Pt.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+pt);let Tt=Jc(Pt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ie),z.bufferData(z.PIXEL_PACK_BUFFER,xt.byteLength,z.STREAM_READ),z.readPixels(O,J,X,Y,ct.convert(kt),ct.convert(ee),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Oe=K!==null?Nt.get(K).__webglFramebuffer:null;vt.bindFramebuffer(z.FRAMEBUFFER,Oe);let be=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await uu(z,be,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ie),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ie),z.deleteSync(be),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,J=0){let X=Math.pow(2,-J),Y=Math.floor(T.image.width*X),xt=Math.floor(T.image.height*X),Et=O!==null?O.x:0,pt=O!==null?O.y:0;zt.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Et,pt,Y,xt),vt.unbindTexture()},this.copyTextureToTexture=function(T,O,J=null,X=null,Y=0,xt=0){let Et,pt,St,Pt,kt,ee,Tt,ie,Oe,be=T.isCompressedTexture?T.mipmaps[xt]:T.image;if(J!==null)Et=J.max.x-J.min.x,pt=J.max.y-J.min.y,St=J.isBox3?J.max.z-J.min.z:1,Pt=J.min.x,kt=J.min.y,ee=J.isBox3?J.min.z:0;else{let ae=Math.pow(2,-Y);Et=Math.floor(be.width*ae),pt=Math.floor(be.height*ae),T.isDataArrayTexture?St=be.depth:T.isData3DTexture?St=Math.floor(be.depth*ae):St=1,Pt=0,kt=0,ee=0}X!==null?(Tt=X.x,ie=X.y,Oe=X.z):(Tt=0,ie=0,Oe=0);let ye=ct.convert(O.format),ri=ct.convert(O.type),wt;O.isData3DTexture?(zt.setTexture3D(O,0),wt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(zt.setTexture2DArray(O,0),wt=z.TEXTURE_2D_ARRAY):(zt.setTexture2D(O,0),wt=z.TEXTURE_2D),vt.activeTexture(z.TEXTURE0),vt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),vt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),vt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let hi=vt.getParameter(z.UNPACK_ROW_LENGTH),le=vt.getParameter(z.UNPACK_IMAGE_HEIGHT),Un=vt.getParameter(z.UNPACK_SKIP_PIXELS),oi=vt.getParameter(z.UNPACK_SKIP_ROWS),Lr=vt.getParameter(z.UNPACK_SKIP_IMAGES);vt.pixelStorei(z.UNPACK_ROW_LENGTH,be.width),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be.height),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Pt),vt.pixelStorei(z.UNPACK_SKIP_ROWS,kt),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,ee);let pn=T.isDataArrayTexture||T.isData3DTexture,Bn=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let ae=Nt.get(T),ti=Nt.get(O),Fi=Nt.get(ae.__renderTarget),Ae=Nt.get(ti.__renderTarget);vt.bindFramebuffer(z.READ_FRAMEBUFFER,Fi.__webglFramebuffer),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ye=0;Ye<St;Ye++)pn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(T).__webglTexture,Y,ee+Ye),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(O).__webglTexture,xt,Oe+Ye)),z.blitFramebuffer(Pt,kt,Pt+Et,kt+pt,Tt,ie,Tt+Et,ie+pt,z.DEPTH_BUFFER_BIT,z.NEAREST);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||Nt.has(T)){let ae=Nt.get(T),ti=Nt.get(O);vt.bindFramebuffer(z.READ_FRAMEBUFFER,I),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Fi=0;Fi<St;Fi++)pn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ae.__webglTexture,Y,ee+Fi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ae.__webglTexture,Y),Bn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ti.__webglTexture,xt,Oe+Fi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ti.__webglTexture,xt),Y!==0?z.blitFramebuffer(Pt,kt,Pt+Et,kt+pt,Tt,ie,Tt+Et,ie+pt,z.COLOR_BUFFER_BIT,z.NEAREST):Bn?z.copyTexSubImage3D(wt,xt,Tt,ie,Oe+Fi,Pt,kt,Et,pt):z.copyTexSubImage2D(wt,xt,Tt,ie,Pt,kt,Et,pt);vt.bindFramebuffer(z.READ_FRAMEBUFFER,null),vt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Bn?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(wt,xt,Tt,ie,Oe,Et,pt,St,ye,ri,be.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(wt,xt,Tt,ie,Oe,Et,pt,St,ye,be.data):z.texSubImage3D(wt,xt,Tt,ie,Oe,Et,pt,St,ye,ri,be):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xt,Tt,ie,Et,pt,ye,ri,be.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xt,Tt,ie,be.width,be.height,ye,be.data):z.texSubImage2D(z.TEXTURE_2D,xt,Tt,ie,Et,pt,ye,ri,be);vt.pixelStorei(z.UNPACK_ROW_LENGTH,hi),vt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,le),vt.pixelStorei(z.UNPACK_SKIP_PIXELS,Un),vt.pixelStorei(z.UNPACK_SKIP_ROWS,oi),vt.pixelStorei(z.UNPACK_SKIP_IMAGES,Lr),xt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(wt),vt.unbindTexture()},this.initRenderTarget=function(T){Nt.get(T).__webglFramebuffer===void 0&&zt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?zt.setTextureCube(T,0):T.isData3DTexture?zt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?zt.setTexture2DArray(T,0):zt.setTexture2D(T,0),vt.unbindTexture()},this.resetState=function(){H=0,k=0,K=null,vt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Jn={off:0,light:.22,medium:.56,heavy:.96};function ju(s){return s<=.02?"off":s<=.38?"light":s<=.76?"medium":"heavy"}function ni(s){return`${s.fixtureId}:${s.member}`}function jn(){return{panRad:0,tiltRad:0,dimmer:0,colorA:[1,1,1],colorB:[1,1,1],splitMix:0,goboSlot:0,goboAngle:0,goboRpm:0,prismFacets:1,prismSpread:0,prismAngle:0,prismRpm:0,prismLinear:!1,zoomRad:16*Math.PI/180,focus:0,frost:0,strobeHz:0,strobeOn:!0}}function dx(s){return!Number.isFinite(s)||s<=0?12:s>100?Math.min(32,Math.pow(s/1e3,.72)*1.45):s}function Rc(s){let t=s.scene,e=new Map;for(let o of t.models)e.set(o.id,o);let i=[],n=[];for(let o of t.structures){let[a,c,l]=o.size;if(o.kind==="truss"||o.kind==="pipe"||o.kind==="totem"){let d=o.kind==="totem"||c>a&&c>l,h=d?"vertical":a>=l?"x":"z",u=d?c:Math.max(a,l),f=d?Math.max(a,l):o.kind==="pipe"?.06:Math.max(.12,Math.min(c,Math.min(a,l)));i.push({id:o.id,name:o.name,kind:o.kind,position:[...o.position],rotation:[...o.rotation],length:Math.max(.5,u),orientation:h,size:f})}else{let d=o.kind==="booth"?"dj_booth":o.kind==="stage"?"stage":o.kind==="table"?Math.abs(a-l)<.15?"table_round":"table_rect":"speaker",[h,u,f,m]=o.rotation,v=Math.atan2(2*(m*u+h*f),1-2*(u*u+f*f));n.push({id:o.id,name:o.name,kind:d,position:[...o.position],rotationY:v,width:Math.max(.1,a),height:Math.max(.05,c),depth:Math.max(.1,l)})}}let r=t.fixtures.map(o=>{let a=e.get(o.modelId),c=o.address>0?o.address:0,l=c>0?Math.floor((c-1)/512)+1:0,d=c>0?(c-1)%512+1:0,h=a?.category??"moving_head";return{fixtureId:o.fixtureId,member:o.member,name:o.name,modelId:o.modelId,dmxAddress:d||void 0,universe:l||void 0,category:h,position:[...o.position],rotation:[...o.rotation],mount:"world",panRangeDeg:a?.panRangeDeg??540,tiltRangeDeg:a?.tiltRangeDeg??270,minBeamDeg:a?.minBeamDeg??6,maxBeamDeg:a?.maxBeamDeg??28,maxFlux:dx(a?.maxFlux??14),rangeM:a?.rangeM??16,castsShadow:a?.castsShadow??!0,throwsLight:a?.throwsLight??!0,hiddenByRig:!o.visible,pixelCount:a?.pixelCount??1,physical:a?{widthM:a.size[0],heightM:a.size[1],depthM:a.size[2],source:a.source}:void 0}});return{venueId:t.venueId,rigId:t.rigId,name:t.name,generation:s.generation,revision:s.sceneRevision,patchRevision:s.patchRevision,room:{...t.room},trusses:i,props:n,focusPoints:t.focusPoints.map(o=>({id:o.id,name:o.name,position:[...o.position]})),cameras:t.cameras.map(o=>({...o,position:[...o.position],target:[...o.target]})),fixtures:r,modelsById:e,diagnostics:[...t.diagnostics]}}var fx=1515608147,px=1,wc=32,Qu=64,mx=8192,Ju=65535;var gx=4;function xx(s){if(s.byteLength<wc)return null;let t=new DataView(s);if(t.getUint32(0,!0)!==fx)return null;let i=t.getUint16(4,!0);if(i!==px)return null;let n=t.getUint16(6,!0),r=t.getUint32(8,!0),o=t.getFloat64(12,!0),a=t.getUint16(20,!0),c=t.getUint32(22,!0),l=t.getUint32(26,!0),d=t.getUint16(30,!0);return d!==Qu||a>mx||s.byteLength!==wc+a*d?null:{version:i,flags:n,sequence:r,clockMs:o,fixtureCount:a,generation:c,patchRevision:l,stride:d}}function td(s){let t=xx(s);if(!t)return null;let e=new DataView(s),i=new Array(t.fixtureCount);for(let n=0;n<t.fixtureCount;n++){let r=wc+n*Qu,o=e.getUint8(r+49),a=o&15,c=a>=2?Math.min(8,a):1,l=(o&128)!==0,d=e.getUint8(r+50),h=c>=2?d>0?d*.25:l?14:10:0,u=c>=2?e.getInt8(r+51):0;i[n]={slotIndex:n,flags:e.getUint32(r+0,!0),panDeg:e.getFloat32(r+4,!0),tiltDeg:e.getFloat32(r+8,!0),dimmer:e.getFloat32(r+12,!0),c0:e.getFloat32(r+16,!0),c1:e.getFloat32(r+20,!0),c2:e.getFloat32(r+24,!0),white:e.getFloat32(r+28,!0),amber:e.getFloat32(r+32,!0),uv:e.getFloat32(r+36,!0),beamAngleDeg:e.getFloat32(r+40,!0),wheel1Id:e.getUint16(r+44,!0),wheel2Id:e.getUint16(r+46,!0),shutterMode:e.getUint8(r+48),strobeRateHz:e.getFloat32(r+52,!0),openDuty:e.getFloat32(r+56,!0),shutterAnchorMs:e.getUint32(r+60,!0),prismFacets:c,prismLinear:l,prismSpreadDeg:h,prismRpm:u}}return{header:t,records:i}}function Zi(s){return s<0?0:s>1?1:s}function ed(s,t,e){let i=t?.mixer??"rgb",n=1,r=1,o=1;i==="rgb"?(n=Zi(s.c0+s.white*.92+s.amber*1+s.uv*.35),r=Zi(s.c1+s.white*.92+s.amber*.55+s.uv*.05),o=Zi(s.c2+s.white*.92+s.uv*.95)):i==="cmy"&&(n=Zi(1-s.c0+s.white*.35+s.amber*.45),r=Zi(1-s.c1+s.white*.35+s.amber*.2),o=Zi(1-s.c2+s.white*.35+s.uv*.45));let a=[n,r,o],c=[n,r,o],l=0;if(t&&s.wheel1Id!==Ju){let E=t.wheel1.find(b=>b.id===s.wheel1Id);E&&(a=[n*E.colorA[0],r*E.colorA[1],o*E.colorA[2]],c=[n*E.colorB[0],r*E.colorB[1],o*E.colorB[2]],l=Zi(E.splitMix))}if(t&&s.wheel2Id!==Ju){let E=t.wheel2.find(b=>b.id===s.wheel2Id);E&&(a=[a[0]*E.colorA[0],a[1]*E.colorA[1],a[2]*E.colorA[2]],c=[c[0]*E.colorB[0],c[1]*E.colorB[1],c[2]*E.colorB[2]],l=Math.max(l,Zi(E.splitMix)))}let d=!0,h=Zi(s.dimmer),u=Zi(s.openDuty>0?s.openDuty:.35);if((s.flags&gx)!==0)h=0,d=!1;else if(s.shutterMode===1)d=!1;else if(s.shutterMode===2&&s.strobeRateHz>.05)d=Math.max(0,(e-s.shutterAnchorMs)*.001)*s.strobeRateHz%1<u;else if(s.shutterMode===3&&s.strobeRateHz>.05){let b=Math.max(0,(e-s.shutterAnchorMs)*.001)*s.strobeRateHz%1,w=b<.5?b*2:(1-b)*2;h*=.15+.85*w,d=!0}else if(s.shutterMode===4&&s.strobeRateHz>.05){let E=Math.max(0,(e-s.shutterAnchorMs)*.001),b=Math.floor(E*s.strobeRateHz),w=Math.sin((b+1)*12.9898+s.slotIndex*78.233)*43758.5453;d=w-Math.floor(w)<u}let f=s.beamAngleDeg>.5?s.beamAngleDeg:t?.minBeamDeg??16,m=s.prismFacets!==void 0&&s.prismFacets>=2?Math.min(8,Math.round(s.prismFacets)):1,v=m>=2?!!s.prismLinear:!1,g=m>=2?s.prismSpreadDeg&&s.prismSpreadDeg>0?s.prismSpreadDeg:v?14:10:0,p=m>=2?s.prismRpm??0:0,y=m>=2&&Math.abs(p)>.01?e*.001*(p*Math.PI*2/60)%(Math.PI*2):0;return{panRad:s.panDeg*Math.PI/180,tiltRad:s.tiltDeg*Math.PI/180,dimmer:h,colorA:a,colorB:c,splitMix:l,goboSlot:0,goboAngle:0,goboRpm:0,prismFacets:m,prismSpread:g*Math.PI/180,prismAngle:y,prismRpm:p,prismLinear:v,zoomRad:Math.max(1.5,Math.min(140,f))*Math.PI/180,focus:0,frost:0,strobeHz:s.shutterMode===2?s.strobeRateHz:0,strobeOn:d,shutterMode:s.shutterMode,openDuty:u,shutterAnchorMs:s.shutterAnchorMs}}var vx=new Set(["home","top","front","side","fit"]),yx=new Set(["auto","lite","balanced","ultra"]),id=new Set(["off","light","medium","heavy"]),_x=new Set(["off","name","id","address","selected"]),bx=new Set(["live","setup"]),Mx=new Set(["select","move","rotate","aim"]),nd=new Set(["hung","upright","floor","side","world"]);function Ac(s){return Array.isArray(s)&&s.length===3&&typeof s[0]=="number"&&typeof s[1]=="number"&&typeof s[2]=="number"&&Number.isFinite(s[0])&&Number.isFinite(s[1])&&Number.isFinite(s[2])}function sd(s){return Array.isArray(s)&&s.length===4&&typeof s[0]=="number"&&typeof s[1]=="number"&&typeof s[2]=="number"&&typeof s[3]=="number"&&Number.isFinite(s[0])&&Number.isFinite(s[1])&&Number.isFinite(s[2])&&Number.isFinite(s[3])}function Sx(s,t,e,i,n){return!i||i===e||s!==i?!1:n&&n!=="null"?t===n:!0}var Ca=class{constructor(){A(this,"handlers",new Set);A(this,"onMessageBound");A(this,"disposed",!1);this.onMessageBound=t=>{this.disposed||Sx(t.source,t.origin,window,window.parent,window.location.origin)&&this.handleRawInbound(t.data)},window.addEventListener("message",this.onMessageBound),window.sxViz={...window.sxViz??{},receive:t=>{this.disposed||this.handleRawInbound(t)}}}onMessage(t){return this.handlers.add(t),()=>{this.handlers.delete(t)}}send(t){if(this.disposed)return;let e=JSON.stringify(t);try{let i=window.chrome?.webview;if(i&&typeof i.postMessage=="function"){i.postMessage(e);return}let n=window.webkit?.messageHandlers?.sx;if(n&&typeof n.postMessage=="function"){n.postMessage(e);return}if(window.parent&&typeof window.parent.postMessage=="function"&&window.parent!==window){let r=window.location.origin&&window.location.origin!=="null"?window.location.origin:"*";window.parent.postMessage(e,r)}}catch(i){console.error("[sxViz] bridge send failed:",i)}}sendError(t){this.send({type:"error",message:t})}dispose(){this.disposed=!0,window.removeEventListener("message",this.onMessageBound),this.handlers.clear()}handleRawInbound(t){let e=t;if(typeof t=="string"){let n=t.trim();if(!n.startsWith("{"))return;try{e=JSON.parse(n)}catch(r){this.sendError(`Invalid JSON message: ${String(r)}`);return}}let i=Ex(e);if(i)for(let n of this.handlers)try{n(i)}catch(r){this.sendError(`Bridge handler error: ${String(r)}`)}}};function Ex(s){if(!s||typeof s!="object")return null;let t=s,e=t.type;if(typeof e!="string")return null;switch(e){case"active.set":return typeof t.active!="boolean"?null:{type:"active.set",active:t.active};case"view.options":{let i={type:"view.options"};if(typeof t.tier=="string"&&yx.has(t.tier)&&(i.tier=t.tier),typeof t.fpsCap=="number"&&Number.isFinite(t.fpsCap)&&(i.fpsCap=Math.max(0,Math.min(120,t.fpsCap))),typeof t.haze=="number"&&Number.isFinite(t.haze))i.haze=Math.max(0,Math.min(1,t.haze));else if(typeof t.haze=="string"&&id.has(t.haze)){let n=t.haze;i.hazePreset=n,i.haze=Jn[n]}if(typeof t.hazePreset=="string"&&id.has(t.hazePreset)){let n=t.hazePreset;i.hazePreset=n,i.haze=Jn[n]}return typeof t.ambient=="number"&&Number.isFinite(t.ambient)&&(i.ambient=Math.max(0,Math.min(1,t.ambient))),typeof t.exposure=="number"&&Number.isFinite(t.exposure)&&(i.exposure=Math.max(.2,Math.min(3,t.exposure))),typeof t.labels=="boolean"&&(i.labels=t.labels),typeof t.labelMode=="string"&&_x.has(t.labelMode)&&(i.labelMode=t.labelMode),typeof t.lineMode=="boolean"&&(i.lineMode=t.lineMode),i}case"camera.preset":{if(typeof t.name=="string"){let i=t.name.trim();if(vx.has(i)||i.length>0&&i.length<=64&&/^[a-zA-Z0-9 _-]+$/.test(i))return{type:"camera.preset",name:i}}return null}case"select.set":{if(!Array.isArray(t.ids))return null;let i=[];for(let n of t.ids)if(n&&typeof n=="object"&&typeof n.fixtureId=="string"){let r=n,o=typeof r.member=="number"&&Number.isFinite(r.member)?Math.max(0,Math.floor(r.member)):0;i.push({fixtureId:r.fixtureId,member:o})}return{type:"select.set",ids:i}}case"mode.set":return typeof t.mode=="string"&&bx.has(t.mode)?{type:"mode.set",mode:t.mode}:null;case"tool.set":return typeof t.tool=="string"&&Mx.has(t.tool)?{type:"tool.set",tool:t.tool}:null;case"scene":return t.version===1&&t.scene&&typeof t.scene=="object"?{type:"scene.load",envelope:t}:null;case"scene.load":{if(t.envelope&&typeof t.envelope=="object")return{type:"scene.load",envelope:t.envelope};if(t.scene&&typeof t.scene=="object"){let i=t.scene;if(i.type==="scene"&&i.version===1&&i.scene)return{type:"scene.load",envelope:i};if(i.room&&Array.isArray(i.fixtures))return{type:"scene.load",scene:t.scene,revision:typeof t.revision=="number"?t.revision:void 0,patchRevision:typeof t.patchRevision=="number"?t.patchRevision:void 0}}return null}case"scene.patch":{let i=[];if(Array.isArray(t.fixtures))for(let n of t.fixtures){if(!n||typeof n!="object")continue;let r=n;if(typeof r.fixtureId!="string")continue;let o={fixtureId:r.fixtureId,member:typeof r.member=="number"&&Number.isFinite(r.member)?Math.max(0,Math.floor(r.member)):0};Ac(r.position)&&(o.position=r.position),sd(r.rotation)&&(o.rotation=r.rotation),typeof r.mount=="string"&&nd.has(r.mount)&&(o.mount=r.mount),(typeof r.parentId=="string"||r.parentId===null)&&(o.parentId=r.parentId),typeof r.distanceAlongM=="number"&&Number.isFinite(r.distanceAlongM)&&(o.distanceAlongM=r.distanceAlongM),typeof r.hiddenByRig=="boolean"&&(o.hiddenByRig=r.hiddenByRig),typeof r.throwsLight=="boolean"&&(o.throwsLight=r.throwsLight),typeof r.locked=="boolean"&&(o.locked=r.locked),i.push(o)}return{type:"scene.patch",revision:typeof t.revision=="number"?t.revision:void 0,room:t.room&&typeof t.room=="object"?t.room:void 0,fixtures:i}}case"preview.ghost":{if(!Array.isArray(t.items))return null;let i=[];for(let n of t.items){if(!n||typeof n!="object")continue;let r=n;if(!Ac(r.position)||!sd(r.rotation))continue;let o=typeof r.mount=="string"&&nd.has(r.mount)?r.mount:"hung";i.push({label:typeof r.label=="string"?r.label:void 0,position:r.position,rotation:r.rotation,mount:o})}return{type:"preview.ghost",items:i}}case"stream.open":return typeof t.streamPath!="string"||t.streamPath.length===0?null:{type:"stream.open",version:typeof t.version=="number"?t.version:1,streamPath:t.streamPath};case"stream.close":return{type:"stream.close"};case"aim.set":{if(typeof t.enabled!="boolean")return null;let i={type:"aim.set",enabled:t.enabled};return t.target===null?i.target=null:Ac(t.target)&&(i.target=t.target),typeof t.aimPath=="string"&&t.aimPath.startsWith("/")&&(i.aimPath=t.aimPath),i}default:return null}}var Tx=`
uniform mat4 uTextureMatrix;
varying vec4 vReflUv;
varying vec3 vWorldPos;

void main() {
  vec4 worldPos = modelMatrix * vec4( position, 1.0 );
  vWorldPos = worldPos.xyz;
  vReflUv = uTextureMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,wx=`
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
`,Pa=class{constructor(t){A(this,"mesh");A(this,"tier","balanced");A(this,"halfFloatSupported");A(this,"renderTarget",null);A(this,"material");A(this,"virtualCamera",new Ge);A(this,"reflectorPlane",new ui);A(this,"normal",new L);A(this,"reflectorWorldPosition",new L);A(this,"cameraWorldPosition",new L);A(this,"rotationMatrix",new Yt);A(this,"lookAtPosition",new L(0,0,-1));A(this,"clipPlane",new ce);A(this,"view",new L);A(this,"target",new L);A(this,"q",new ce);A(this,"textureMatrix",new Yt);A(this,"dummyTex");this.halfFloatSupported=t,this.dummyTex=new Ei(new Uint8Array([0,0,0,255]),1,1,we),this.dummyTex.needsUpdate=!0,this.material=new Ne({vertexShader:Tx,fragmentShader:wx,uniforms:{uReflectionMap:{value:this.dummyTex},uTextureMatrix:{value:this.textureMatrix},uTexelSize:{value:new Rt(1/512,1/512)},uDanceRect:{value:new ce(0,0,4.25,4.25)},uDanceStrength:{value:.44},uOuterStrength:{value:.14}},transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1});let e=new ge(18,24);this.mesh=new W(e,this.material),this.mesh.rotation.x=-Math.PI*.5,this.mesh.position.y=.008,this.mesh.renderOrder=2,this.mesh.name="FloorReflectionOverlay",this.mesh.visible=!1}isEnabled(){return this.tier!=="lite"&&this.renderTarget!==null}setTier(t){this.tier=t,this.rebuildTarget()}setRoom(t){let e=this.mesh.geometry;this.mesh.geometry=new ge(t.width,t.length),e.dispose();let i=t.danceFloorOffsetX??0,n=t.danceFloorOffsetZ??0,r=Math.max(0,t.danceFloorWidth*.5),o=Math.max(0,t.danceFloorLength*.5);this.material.uniforms.uDanceRect.value.set(i,n,r,o)}forceRebuild(){this.rebuildTarget()}render(t,e,i,n=[]){if(this.tier==="lite"||!this.renderTarget){this.mesh.visible=!1;return}if(i.updateMatrixWorld(),this.mesh.updateMatrixWorld(),this.reflectorWorldPosition.setFromMatrixPosition(this.mesh.matrixWorld),this.cameraWorldPosition.setFromMatrixPosition(i.matrixWorld),this.rotationMatrix.extractRotation(this.mesh.matrixWorld),this.normal.set(0,0,1).applyMatrix4(this.rotationMatrix),this.view.subVectors(this.reflectorWorldPosition,this.cameraWorldPosition),this.view.dot(this.normal)>0||this.cameraWorldPosition.y<=.04){this.mesh.visible=!1;return}this.view.reflect(this.normal).negate(),this.view.add(this.reflectorWorldPosition),this.rotationMatrix.extractRotation(i.matrixWorld),this.lookAtPosition.set(0,0,-1).applyMatrix4(this.rotationMatrix),this.lookAtPosition.add(this.cameraWorldPosition),this.target.subVectors(this.reflectorWorldPosition,this.lookAtPosition),this.target.reflect(this.normal).negate(),this.target.add(this.reflectorWorldPosition),this.virtualCamera.position.copy(this.view),this.virtualCamera.up.set(0,1,0).applyMatrix4(this.rotationMatrix),this.virtualCamera.up.reflect(this.normal),this.virtualCamera.lookAt(this.target),this.virtualCamera.near=i.near,this.virtualCamera.far=i.far,this.virtualCamera.fov=i.fov,this.virtualCamera.aspect=i.aspect,this.virtualCamera.updateMatrixWorld(),this.virtualCamera.projectionMatrix.copy(i.projectionMatrix),this.virtualCamera.projectionMatrix.elements[8]*=-1,this.virtualCamera.projectionMatrix.elements[12]*=-1,this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(this.virtualCamera.projectionMatrix),this.textureMatrix.multiply(this.virtualCamera.matrixWorldInverse),this.textureMatrix.multiply(this.mesh.matrixWorld),this.reflectorPlane.setFromNormalAndCoplanarPoint(this.normal,this.reflectorWorldPosition),this.reflectorPlane.applyMatrix4(this.virtualCamera.matrixWorldInverse),this.clipPlane.set(this.reflectorPlane.normal.x,this.reflectorPlane.normal.y,this.reflectorPlane.normal.z,this.reflectorPlane.constant);let r=this.virtualCamera.projectionMatrix;this.q.x=(Math.sign(this.clipPlane.x)+r.elements[8])/r.elements[0],this.q.y=(Math.sign(this.clipPlane.y)+r.elements[9])/r.elements[5],this.q.z=-1,this.q.w=(1+r.elements[10])/r.elements[14];let o=this.clipPlane.dot(this.q);Math.abs(o)>1e-6&&(this.clipPlane.multiplyScalar(2/o),r.elements[2]=this.clipPlane.x,r.elements[6]=this.clipPlane.y,r.elements[10]=this.clipPlane.z+1-.004,r.elements[14]=this.clipPlane.w);let a=n.map(d=>d.visible);for(let d of n)d.visible=!1;this.mesh.visible=!1;let c=t.getRenderTarget(),l=t.toneMapping;t.toneMapping=gi,t.setRenderTarget(this.renderTarget),t.setViewport(0,0,this.renderTarget.width,this.renderTarget.height),t.clear(!0,!0,!1),t.render(e,this.virtualCamera),t.toneMapping=l,t.setRenderTarget(c);for(let d=0;d<n.length;d++)n[d].visible=a[d];this.mesh.visible=!0}dispose(){this.disposeTarget(),this.mesh.geometry.dispose(),this.material.dispose(),this.dummyTex.dispose()}rebuildTarget(){if(this.disposeTarget(),this.tier==="lite"){this.mesh.visible=!1,this.material.uniforms.uReflectionMap.value=this.dummyTex;return}let t=this.tier==="ultra"?768:512,e=this.halfFloatSupported?mi:Je;this.renderTarget=new Ie(t,t,{type:e,format:we,minFilter:me,magFilter:me,depthBuffer:!0,stencilBuffer:!1}),this.material.uniforms.uReflectionMap.value=this.renderTarget.texture,this.material.uniforms.uTexelSize.value.set(1/t,1/t),this.material.uniforms.uDanceStrength.value=this.tier==="ultra"?.36:.32,this.material.uniforms.uOuterStrength.value=this.tier==="ultra"?.1:.08}disposeTarget(){this.renderTarget&&(this.renderTarget.dispose(),this.renderTarget=null)}};var Ia=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`,Rx=`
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
`,Ax=`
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
`,Cx=`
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
`,Px=`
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
`,La=class{constructor(t){A(this,"tier","balanced");A(this,"width",1);A(this,"height",1);A(this,"exposure",1.12);A(this,"halfFloatSupported",!0);A(this,"hdrTarget",null);A(this,"hdrDepthTex",null);A(this,"volTarget",null);A(this,"bloomDownTargets",[]);A(this,"bloomUpTargets",[]);A(this,"quadScene",new Hi);A(this,"quadCamera",new Vn(-1,1,1,-1,0,1));A(this,"quadGeo",new ge(2,2));A(this,"quadMesh");A(this,"brightMat");A(this,"downMat");A(this,"upMat");A(this,"compositeMat");A(this,"dummyTex");this.halfFloatSupported=t,this.dummyTex=new Ei(new Uint8Array([0,0,0,255]),1,1,we),this.dummyTex.needsUpdate=!0,this.brightMat=new Ne({vertexShader:Ia,fragmentShader:Rx,uniforms:{uInput:{value:this.dummyTex},uVolumetric:{value:this.dummyTex},uUseVolumetric:{value:0},uThreshold:{value:.82},uKnee:{value:.45}},depthTest:!1,depthWrite:!1}),this.downMat=new Ne({vertexShader:Ia,fragmentShader:Ax,uniforms:{uInput:{value:this.dummyTex},uTexelSize:{value:new Rt(1,1)}},depthTest:!1,depthWrite:!1}),this.upMat=new Ne({vertexShader:Ia,fragmentShader:Cx,uniforms:{uInput:{value:this.dummyTex},uHigher:{value:this.dummyTex},uTexelSize:{value:new Rt(1,1)},uBlend:{value:.85}},depthTest:!1,depthWrite:!1}),this.compositeMat=new Ne({vertexShader:Ia,fragmentShader:Px,uniforms:{uScene:{value:this.dummyTex},uBloom:{value:this.dummyTex},uVolumetric:{value:this.dummyTex},uVolTexelSize:{value:new Rt(1/640,1/400)},uUseVolumetric:{value:0},uBloomStrength:{value:.34},uExposure:{value:this.exposure}},depthTest:!1,depthWrite:!1}),this.quadMesh=new W(this.quadGeo,this.compositeMat),this.quadMesh.frustumCulled=!1,this.quadScene.add(this.quadMesh)}setExposure(t){this.exposure=Math.max(.2,Math.min(3,t)),this.compositeMat.uniforms.uExposure.value=this.exposure}setTier(t,e,i){let n=t!==this.tier||e!==this.width||i!==this.height;this.tier=t,this.width=Math.max(2,Math.floor(e)),this.height=Math.max(2,Math.floor(i)),n&&this.rebuildTargets()}forceRebuild(t,e){this.width=Math.max(2,Math.floor(t)),this.height=Math.max(2,Math.floor(e)),this.rebuildTargets()}resize(t,e){let i=Math.max(2,Math.floor(t)),n=Math.max(2,Math.floor(e));i===this.width&&n===this.height||(this.width=i,this.height=n,this.tier!=="lite"&&this.rebuildTargets())}render(t,e,i,n){if(this.tier==="lite"||!this.hdrTarget||this.bloomDownTargets.length===0){t.toneMapping=ur,t.toneMappingExposure=this.exposure*1.45,t.setRenderTarget(null),t.setViewport(0,0,t.domElement.width/t.getPixelRatio(),t.domElement.height/t.getPixelRatio()),t.clear(!0,!0,!1),t.render(e,i);return}t.toneMapping=gi,t.setRenderTarget(this.hdrTarget),t.setViewport(0,0,this.hdrTarget.width,this.hdrTarget.height),t.clear(!0,!0,!1),t.render(e,i);let r=!1;this.tier==="ultra"&&this.volTarget&&this.hdrDepthTex&&(n.renderUltraPass(t,i,this.volTarget,this.hdrDepthTex),r=!0),this.brightMat.uniforms.uInput.value=this.hdrTarget.texture,this.brightMat.uniforms.uVolumetric.value=r?this.volTarget.texture:this.dummyTex,this.brightMat.uniforms.uUseVolumetric.value=r?1:0,this.renderPass(t,this.brightMat,this.bloomDownTargets[0]);for(let c=1;c<this.bloomDownTargets.length;c++){let l=this.bloomDownTargets[c-1],d=this.bloomDownTargets[c];this.downMat.uniforms.uInput.value=l.texture,this.downMat.uniforms.uTexelSize.value.set(1/l.width,1/l.height),this.renderPass(t,this.downMat,d)}let o=this.bloomDownTargets.length-1,a=this.bloomDownTargets[o].texture;for(let c=o-1;c>=0;c--){let l=this.bloomDownTargets[c],d=this.bloomUpTargets[c],h=c===o-1?this.bloomDownTargets[o]:this.bloomUpTargets[c+1];this.upMat.uniforms.uInput.value=h.texture,this.upMat.uniforms.uHigher.value=l.texture,this.upMat.uniforms.uTexelSize.value.set(1/h.width,1/h.height),this.renderPass(t,this.upMat,d),a=d.texture}this.compositeMat.uniforms.uScene.value=this.hdrTarget.texture,this.compositeMat.uniforms.uBloom.value=a,this.compositeMat.uniforms.uVolumetric.value=r?this.volTarget.texture:this.dummyTex,r&&this.volTarget&&this.compositeMat.uniforms.uVolTexelSize.value.set(1/this.volTarget.width,1/this.volTarget.height),this.compositeMat.uniforms.uUseVolumetric.value=r?1:0,this.compositeMat.uniforms.uBloomStrength.value=this.tier==="ultra"?.42:.32,this.compositeMat.uniforms.uExposure.value=this.exposure*1.45,this.renderPass(t,this.compositeMat,null)}dispose(){this.disposeTargets(),this.quadGeo.dispose(),this.brightMat.dispose(),this.downMat.dispose(),this.upMat.dispose(),this.compositeMat.dispose(),this.dummyTex.dispose()}renderPass(t,e,i){if(this.quadMesh.material=e,t.setRenderTarget(i),i)t.setViewport(0,0,i.width,i.height);else{let n=t.getPixelRatio();t.setViewport(0,0,t.domElement.width/n,t.domElement.height/n)}t.render(this.quadScene,this.quadCamera)}rebuildTargets(){if(this.disposeTargets(),this.tier==="lite")return;let t=this.halfFloatSupported?mi:Je;this.tier==="ultra"&&(this.hdrDepthTex=new wi(this.width,this.height),this.hdrDepthTex.format=Mi,this.hdrDepthTex.type=pi,this.hdrDepthTex.minFilter=pe,this.hdrDepthTex.magFilter=pe);let e={type:t,format:we,minFilter:me,magFilter:me,depthBuffer:!0,stencilBuffer:!1};if(this.hdrDepthTex&&(e.depthTexture=this.hdrDepthTex),this.hdrTarget=new Ie(this.width,this.height,e),this.tier==="ultra"){let o=Math.max(2,Math.floor(this.width*.5)),a=Math.max(2,Math.floor(this.height*.5));this.volTarget=new Ie(o,a,{type:t,format:we,minFilter:me,magFilter:me,depthBuffer:!1,stencilBuffer:!1})}let i=this.tier==="ultra"?7:5,n=Math.max(2,Math.floor(this.width*.5)),r=Math.max(2,Math.floor(this.height*.5));for(let o=0;o<i;o++)this.bloomDownTargets.push(new Ie(n,r,{type:t,format:we,minFilter:me,magFilter:me,depthBuffer:!1,stencilBuffer:!1})),o<i-1&&this.bloomUpTargets.push(new Ie(n,r,{type:t,format:we,minFilter:me,magFilter:me,depthBuffer:!1,stencilBuffer:!1})),n=Math.max(2,Math.floor(n*.5)),r=Math.max(2,Math.floor(r*.5))}disposeTargets(){this.hdrDepthTex&&(this.hdrDepthTex.dispose(),this.hdrDepthTex=null),this.hdrTarget&&(this.hdrTarget.dispose(),this.hdrTarget=null),this.volTarget&&(this.volTarget.dispose(),this.volTarget=null);for(let t of this.bloomDownTargets)t.dispose();for(let t of this.bloomUpTargets)t.dispose();this.bloomDownTargets.length=0,this.bloomUpTargets.length=0}};var Da=["open","dots","star","tunnel","bars","breakup","triangle","spiral","rings","grid"],Us=2048,Dn=8,Er=Us/Dn,Fa=class{constructor(t=4){A(this,"texture");A(this,"canvas");A(this,"ctx");this.canvas=document.createElement("canvas"),this.canvas.width=Us,this.canvas.height=Us;let e=this.canvas.getContext("2d");if(!e)throw new Error("Could not create 2D canvas context for GoboAtlas");this.ctx=e,this.drawStockGobos(),this.texture=new Ti(this.canvas),this.texture.flipY=!1,this.texture.generateMipmaps=!0,this.texture.minFilter=ki,this.texture.magFilter=me,this.texture.wrapS=Ke,this.texture.wrapT=Ke,this.texture.anisotropy=Math.min(4,t),this.texture.needsUpdate=!0}getSlotRect(t){if(t<=0||t>=Dn*Dn)return{u0:0,v0:0,uSize:0,vSize:0};let e=t%Dn,i=Math.floor(t/Dn),n=10/Us,r=1/Dn;return{u0:e*r+n,v0:i*r+n,uSize:r-n*2,vSize:r-n*2}}matchSlotByName(t){let e=t.toLowerCase();for(let i=1;i<Da.length;i++)if(e.includes(Da[i]))return i;return 0}dispose(){this.texture.dispose()}drawStockGobos(){let t=this.ctx;t.fillStyle="#000000",t.fillRect(0,0,Us,Us);for(let e=0;e<Da.length;e++){let i=e%Dn,n=Math.floor(e/Dn),r=i*Er,o=n*Er,a=r+Er*.5,c=o+Er*.5,l=Er*.41;switch(t.save(),t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.clip(),t.fillStyle="#ffffff",t.strokeStyle="#ffffff",Da[e]){case"open":{t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.fill();break}case"dots":{this.fillCircle(t,a,c,l*.14);for(let d=0;d<8;d++){let h=d/8*Math.PI*2;this.fillCircle(t,a+Math.cos(h)*l*.68,c+Math.sin(h)*l*.68,l*.13)}for(let d=0;d<4;d++){let h=d/4*Math.PI*2+Math.PI*.25;this.fillCircle(t,a+Math.cos(h)*l*.36,c+Math.sin(h)*l*.36,l*.1)}break}case"star":{t.beginPath();for(let h=0;h<16;h++){let u=h%2===0?l*.94:l*.34,f=h/16*Math.PI*2-Math.PI*.5,m=a+Math.cos(f)*u,v=c+Math.sin(f)*u;h===0?t.moveTo(m,v):t.lineTo(m,v)}t.closePath(),t.fill();break}case"tunnel":{let d=[.24,.48,.72,.9];for(let h=0;h<d.length;h++){let u=l*d[h],f=6+h*2;t.lineWidth=l*.095;for(let m=0;m<f;m++){let v=m/f*Math.PI*2+h*.25,g=v+Math.PI*2/(f*1.85);t.beginPath(),t.arc(a,c,u,v,g),t.stroke()}}break}case"bars":{let h=l*2/9;for(let u=0;u<5;u++){let f=a-l+u*h*2;t.fillRect(f,c-l,h*.92,l*2)}break}case"breakup":{let d=1337,h=()=>(d=d*16807%2147483647,(d-1)/2147483646);for(let u=0;u<34;u++){let f=h()*Math.PI*2,m=Math.sqrt(h())*l*.82,v=l*(.07+h()*.13);t.save(),t.translate(a+Math.cos(f)*m,c+Math.sin(f)*m),t.rotate(h()*Math.PI),t.beginPath(),t.ellipse(0,0,v*1.4,v*.7,0,0,Math.PI*2),t.fill(),t.restore()}break}case"triangle":{for(let d=0;d<3;d++){let h=d/3*Math.PI*2-Math.PI*.5,u=a+Math.cos(h)*l*.44,f=c+Math.sin(h)*l*.44;t.beginPath();for(let m=0;m<3;m++){let v=h+m/3*Math.PI*2,g=u+Math.cos(v)*l*.34,p=f+Math.sin(v)*l*.34;m===0?t.moveTo(g,p):t.lineTo(g,p)}t.closePath(),t.fill()}break}case"spiral":{for(let h=0;h<6;h++){let u=h/6*Math.PI*2;t.beginPath(),t.moveTo(a,c),t.quadraticCurveTo(a+Math.cos(u+.45)*l*.55,c+Math.sin(u+.45)*l*.55,a+Math.cos(u+.12)*l*.94,c+Math.sin(u+.12)*l*.94),t.lineTo(a+Math.cos(u+.44)*l*.94,c+Math.sin(u+.44)*l*.94),t.quadraticCurveTo(a+Math.cos(u+.72)*l*.55,c+Math.sin(u+.72)*l*.55,a,c),t.closePath(),t.fill()}break}case"rings":{t.lineWidth=l*.1;for(let d of[.22,.5,.78])t.beginPath(),t.arc(a,c,l*d,0,Math.PI*2),t.stroke();break}case"grid":{let h=l*1.6,u=h/4,f=u*.24;for(let m=0;m<4;m++)for(let v=0;v<4;v++)t.fillRect(a-h*.5+v*u+f*.5,c-h*.5+m*u+f*.5,u-f,u-f);break}}t.restore()}}fillCircle(t,e,i,n){t.beginPath(),t.arc(e,i,n,0,Math.PI*2),t.fill()}};var Ki=16,Cc=4,Na=class{constructor(){A(this,"matrices",[]);A(this,"tilesRedrawnThisFrame",0);A(this,"target",null);A(this,"depthTexture",null);A(this,"fallbackDepthTex");A(this,"shadowCamera",new Ge(45,1,.25,25));A(this,"depthMaterial",new Es({depthPacking:Ma}));A(this,"cache",[]);A(this,"tmpTarget",new L);A(this,"tmpUp",new L);A(this,"tmpMatrix",new Yt);A(this,"atlasSize",0);A(this,"enabled",!1);A(this,"maxTilesPerFrame",6);let t=new Uint8Array([255,255,255,255]);this.fallbackDepthTex=new Ei(t,1,1,we),this.fallbackDepthTex.needsUpdate=!0;for(let e=0;e<Ki;e++)this.matrices.push(new Yt),this.cache.push({pos:new L,dir:new L(0,-1,0),fovRad:.5,rangeM:15,sceneVersion:-1,valid:!1})}setTier(t){let e=t==="ultra"?4096:t==="balanced"?2048:0;this.maxTilesPerFrame=t==="ultra"?10:6,!(e===this.atlasSize&&this.enabled===e>0)&&(this.disposeTarget(),this.atlasSize=e,this.enabled=e>0,this.enabled&&(this.depthTexture=new wi(e,e),this.depthTexture.format=Mi,this.depthTexture.type=pi,this.depthTexture.minFilter=pe,this.depthTexture.magFilter=pe,this.depthTexture.generateMipmaps=!1,this.target=new Ie(e,e,{minFilter:pe,magFilter:pe,depthBuffer:!0,stencilBuffer:!1,depthTexture:this.depthTexture})),this.invalidateAll())}isEnabled(){return this.enabled&&this.target!==null}getTexture(){return this.depthTexture??this.fallbackDepthTex}getTexelSize(){return this.atlasSize>0?1/this.atlasSize:1}invalidateAll(){for(let t of this.cache)t.valid=!1}update(t,e,i,n,r){if(this.tilesRedrawnThisFrame=0,!this.enabled||!this.target)return 0;let o=[];for(let g of i){if(!g.active||g.slotIndex<0||g.slotIndex>=Ki)continue;let p=this.cache[g.slotIndex];(!p.valid||g.dirty||p.sceneVersion!==n||p.pos.distanceToSquared(g.position)>1e-4||p.dir.distanceToSquared(g.direction)>5e-4||Math.abs(p.fovRad-g.fovRad)>.002||Math.abs(p.rangeM-g.rangeM)>.05)&&o.push(g)}if(o.length===0)return 0;let a=t.getRenderTarget(),c=t.autoClear,l=e.overrideMaterial,d=new ce;t.getViewport(d);let h=new ce;t.getScissor(h);let u=t.getScissorTest(),f=[];for(let g of r)f.push(g.visible),g.visible=!1;t.setRenderTarget(this.target),t.autoClear=!1,e.overrideMaterial=this.depthMaterial;let m=this.atlasSize/Cc,v=Math.min(o.length,this.maxTilesPerFrame);for(let g=0;g<v;g++){let p=o[g],y=p.slotIndex,E=y%Cc,b=Math.floor(y/Cc),w=te.clamp(te.radToDeg(p.fovRad)*1.15,8,130);this.shadowCamera.fov=w,this.shadowCamera.aspect=1,this.shadowCamera.near=.25,this.shadowCamera.far=Math.max(4,p.rangeM+1),this.shadowCamera.position.copy(p.position),this.tmpUp.crossVectors(p.direction,p.right).normalize(),this.tmpUp.lengthSq()<.01&&this.tmpUp.set(0,1,0),this.shadowCamera.up.copy(this.tmpUp),this.tmpTarget.copy(p.position).add(p.direction),this.shadowCamera.lookAt(this.tmpTarget),this.shadowCamera.updateProjectionMatrix(),this.shadowCamera.updateMatrixWorld(!0),this.tmpMatrix.multiplyMatrices(this.shadowCamera.projectionMatrix,this.shadowCamera.matrixWorldInverse),this.matrices[y].copy(this.tmpMatrix);let _=E*m,x=b*m;t.setScissorTest(!0),t.setScissor(_,x,m,m),t.setViewport(_,x,m,m),t.clear(!1,!0,!1),t.render(e,this.shadowCamera);let M=this.cache[y];M.pos.copy(p.position),M.dir.copy(p.direction),M.fovRad=p.fovRad,M.rangeM=p.rangeM,M.sceneVersion=n,M.valid=!0,this.tilesRedrawnThisFrame++}t.setScissorTest(u),t.setScissor(h),t.setViewport(d),e.overrideMaterial=l,t.autoClear=c,t.setRenderTarget(a);for(let g=0;g<r.length;g++)r[g].visible=f[g];return this.tilesRedrawnThisFrame}dispose(){this.disposeTarget(),this.fallbackDepthTex.dispose(),this.depthMaterial.dispose()}disposeTarget(){this.depthTexture&&(this.depthTexture.dispose(),this.depthTexture=null),this.target&&(this.target.dispose(),this.target=null)}};var Ix=`
varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;
`,Lx=`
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
`,Dx=`
uniform sampler2D uStageLightState;
uniform int uStageLightCount;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Ki}];
uniform float uShadowsEnabled;
uniform float uShadowTexelSize;

varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;

float sxSampleShadowTile( int tileIndex, vec3 worldPos, vec3 worldNormal, vec3 lightDir ) {
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${Ki} ) {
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
`,Fx=`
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
`;function rd(s,t){s.userData.sxStagePatched||(s.userData.sxStagePatched=!0,s.customProgramCacheKey=()=>"sx_stage_pbr_v1",s.onBeforeCompile=e=>{e.uniforms.uStageLightState=t.uStageLightState,e.uniforms.uStageLightCount=t.uStageLightCount,e.uniforms.uGoboAtlas=t.uGoboAtlas,e.uniforms.uShadowAtlas=t.uShadowAtlas,e.uniforms.uShadowMatrices=t.uShadowMatrices,e.uniforms.uShadowsEnabled=t.uShadowsEnabled,e.uniforms.uShadowTexelSize=t.uShadowTexelSize,e.vertexShader=Ix+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Lx}`),e.fragmentShader=Dx+e.fragmentShader.replace("#include <lights_fragment_end>",Fx)},s.needsUpdate=!0)}var Di=64,Pc=8;function Nx(s){let t=.15707963,e=Math.max(.013,Math.min(1.25,s)),i=t/e;return te.clamp(Math.pow(i,.72),.42,3.2)}var Ua=class{constructor(t=4){A(this,"stateTexture");A(this,"goboAtlas");A(this,"shadowAtlas");A(this,"uniforms");A(this,"activeSlots",[]);A(this,"stateData");A(this,"shadowEntries",[]);A(this,"activeLightCount",0);this.stateData=new Float32Array(Pc*Di*4),this.stateTexture=new Ei(this.stateData,Pc,Di,we,xi),this.stateTexture.minFilter=pe,this.stateTexture.magFilter=pe,this.stateTexture.wrapS=Ke,this.stateTexture.wrapT=Ke,this.stateTexture.generateMipmaps=!1,this.stateTexture.needsUpdate=!0,this.goboAtlas=new Fa(t),this.shadowAtlas=new Na,this.uniforms={uStageLightState:{value:this.stateTexture},uStageLightCount:{value:0},uGoboAtlas:{value:this.goboAtlas.texture},uShadowAtlas:{value:this.shadowAtlas.getTexture()},uShadowMatrices:{value:this.shadowAtlas.matrices},uShadowsEnabled:{value:0},uShadowTexelSize:{value:1}}}setTier(t){this.shadowAtlas.setTier(t),this.uniforms.uShadowAtlas.value=this.shadowAtlas.getTexture(),this.uniforms.uShadowsEnabled.value=this.shadowAtlas.isEnabled()?1:0,this.uniforms.uShadowTexelSize.value=this.shadowAtlas.getTexelSize()}patchMaterials(t){for(let e of t)rd(e,this.uniforms)}getActiveLightCount(){return this.activeLightCount}update(t,e,i,n,r,o){this.activeSlots.length=0,this.shadowEntries.length=0;let a=i.length>Di?i.slice().sort((h,u)=>{let f=h.currentState.strobeOn?h.currentState.dimmer:0;return(u.currentState.strobeOn?u.currentState.dimmer:0)-f}):i,c=0,l=0;for(let h of a){if(l>=Di)break;let u=h.currentState,f=u.strobeOn?u.dimmer:0,m=te.clamp(u.zoomRad*.5,.013,1.25),v=Math.min(1.32,m+u.frost*.18),g=te.clamp((.14-m)/.12,0,1),p=te.lerp(.76,.86,g),y=v*te.lerp(p,.28,u.frost),E=Math.cos(v),b=Math.cos(y),w=Nx(v),_=f*h.spec.maxFlux,x=_*te.clamp(Math.pow(.15707963/Math.max(v,.016),.72),.65,3.8),M=-1;h.spec.castsShadow&&c<Ki&&(M=c++,this.shadowEntries.push({slotIndex:M,position:h.worldPos,direction:h.worldDir,right:h.worldRight,fovRad:v*2+(u.prismFacets>1.5?u.prismSpread*2:0),rangeM:h.spec.rangeM,active:f>.005&&h.spec.throwsLight,dirty:h.poseDirty}));let P=this.goboAtlas.getSlotRect(u.goboSlot),R=te.clamp(u.focus*3.8+u.frost*3.2,0,5.5),D=0;h.spec.throwsLight&&(D|=1),u.strobeOn&&(D|=2),o&&(D|=4),u.prismLinear&&(D|=8);let N=u.colorA[0],G=u.colorA[1],I=u.colorA[2];if(u.pixels&&u.pixels.length>0){N=0,G=0,I=0;for(let K of u.pixels)N+=K[0],G+=K[1],I+=K[2];let k=1/u.pixels.length;N*=k,G*=k,I*=k}let F=l*Pc*4,H=this.stateData;H[F+0]=h.worldPos.x,H[F+1]=h.worldPos.y,H[F+2]=h.worldPos.z,H[F+3]=x,H[F+4]=h.worldDir.x,H[F+5]=h.worldDir.y,H[F+6]=h.worldDir.z,H[F+7]=E,H[F+8]=h.worldRight.x,H[F+9]=h.worldRight.y,H[F+10]=h.worldRight.z,H[F+11]=b,H[F+12]=N,H[F+13]=G,H[F+14]=I,H[F+15]=u.splitMix,H[F+16]=u.colorB[0],H[F+17]=u.colorB[1],H[F+18]=u.colorB[2],H[F+19]=R,H[F+20]=P.u0,H[F+21]=P.v0,H[F+22]=P.uSize,H[F+23]=P.vSize,H[F+24]=u.goboAngle,H[F+25]=u.prismFacets,H[F+26]=u.prismSpread,H[F+27]=u.prismAngle,H[F+28]=M,H[F+29]=h.spec.rangeM,H[F+30]=u.frost,H[F+31]=D,f>.005&&this.activeSlots.push({slotIndex:l,fixture:h,intensity:_,collimationGain:w,lensRadiusM:h.lensRadiusM,outerAngleRad:v,innerAngleRad:y,colorA:[N,G,I],colorB:[u.colorB[0],u.colorB[1],u.colorB[2]],splitMix:u.splitMix,rangeM:h.spec.rangeM,goboSlot:u.goboSlot,goboAngle:u.goboAngle,prismFacets:u.prismFacets,prismSpread:u.prismSpread,prismAngle:u.prismAngle,prismLinear:!!u.prismLinear,shadowTile:M,frost:u.frost,focusLod:R}),h.poseDirty=!1,l++}this.activeLightCount=l,this.uniforms.uStageLightCount.value=l,this.stateTexture.needsUpdate=!0;let d=this.shadowAtlas.update(t,e,this.shadowEntries,n,r);return this.uniforms.uShadowAtlas.value=this.shadowAtlas.getTexture(),this.uniforms.uShadowsEnabled.value=this.shadowAtlas.isEnabled()?1:0,this.uniforms.uShadowTexelSize.value=this.shadowAtlas.getTexelSize(),d}dispose(){this.stateTexture.dispose(),this.goboAtlas.dispose(),this.shadowAtlas.dispose()}};var Qn=384;function Ux(s,t,e,i,n,r){let o=e>1.5?Math.max(2,Math.min(8,Math.round(e))):1;if(o<=1||i<=1e-4)return[{dir:[s[0],s[1],s[2]],right:[t[0],t[1],t[2]]}];let a=s[1]*t[2]-s[2]*t[1],c=s[2]*t[0]-s[0]*t[2],l=s[0]*t[1]-s[1]*t[0],d=Math.hypot(a,c,l)||1;a/=d,c/=d,l/=d;let h=Math.tan(Math.min(.95,i)),u=[];for(let f=0;f<o;f++){let m,v;if(r){let M=o>1?f/(o-1)*2-1:0;m=Math.cos(n)*M*h,v=Math.sin(n)*M*h}else{let M=n+f/o*Math.PI*2;m=Math.cos(M)*h,v=Math.sin(M)*h}let g=s[0]+t[0]*m+a*v,p=s[1]+t[1]*m+c*v,y=s[2]+t[2]*m+l*v,E=Math.hypot(g,p,y)||1;g/=E,p/=E,y/=E;let b=c*y-l*p,w=l*g-a*y,_=a*p-c*g,x=Math.hypot(b,w,_);x<1e-4&&(b=t[0],w=t[1],_=t[2],x=Math.hypot(b,w,_)||1),b/=x,w/=x,_/=x,u.push({dir:[g,p,y],right:[b,w,_]})}return u}var Bx=`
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
`,Ox=`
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
`,Hx=`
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
`,zx=`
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
`,kx=`
out vec3 vWorldPos;
out vec4 vClipPos;

void main() {
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  vWorldPos = wp.xyz;
  vClipPos = projectionMatrix * viewMatrix * wp;
  gl_Position = vClipPos;
}
`,Gx=`
precision highp float;
precision highp sampler2D;

uniform sampler2D uStageLightState;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Ki}];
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
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${Ki} ) {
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
`,Ba=class{constructor(t){A(this,"group",new se);A(this,"ultraScene",new Hi);A(this,"shaftGeo");A(this,"shaftMat");A(this,"shaftMesh");A(this,"attrOriginLen");A(this,"attrDirLens");A(this,"attrRightEndR");A(this,"attrColorA");A(this,"attrColorB");A(this,"attrParams");A(this,"flareGeo");A(this,"flareMat");A(this,"flareMesh");A(this,"flareTexture");A(this,"attrFlarePosScale");A(this,"attrFlareColorAlpha");A(this,"attrFlareDirAngle");A(this,"ultraPool",[]);A(this,"closedConeGeo");A(this,"lineSegments");A(this,"linePositions");A(this,"lineColors");A(this,"roomMin",new L(-9,0,-12));A(this,"roomMax",new L(9,4.5,12));A(this,"roomDiagM",30.5);A(this,"tier","balanced");A(this,"haze",.55);A(this,"lineMode",!1);A(this,"tmpQuat",new oe);A(this,"tmpZ",new L(0,0,1));A(this,"tmpEnd",new L);A(this,"tmpInvProj",new Yt);A(this,"tmpInvView",new Yt);this.group.name="VolumetricBeams";let e=new It(1,1,1,16,1,!0);e.translate(0,-.5,0),e.rotateX(-Math.PI*.5),this.shaftGeo=new ws,this.shaftGeo.index=e.index,this.shaftGeo.attributes.position=e.attributes.position,this.shaftGeo.instanceCount=0,this.attrOriginLen=new fi(new Float32Array(Qn*4),4),this.attrDirLens=new fi(new Float32Array(Qn*4),4),this.attrRightEndR=new fi(new Float32Array(Qn*4),4),this.attrColorA=new fi(new Float32Array(Qn*4),4),this.attrColorB=new fi(new Float32Array(Qn*4),4),this.attrParams=new fi(new Float32Array(Qn*4),4),this.attrOriginLen.setUsage(Gi),this.attrDirLens.setUsage(Gi),this.attrRightEndR.setUsage(Gi),this.attrColorA.setUsage(Gi),this.attrColorB.setUsage(Gi),this.attrParams.setUsage(Gi),this.shaftGeo.setAttribute("aOriginLen",this.attrOriginLen),this.shaftGeo.setAttribute("aDirLens",this.attrDirLens),this.shaftGeo.setAttribute("aRightEndR",this.attrRightEndR),this.shaftGeo.setAttribute("aColorA",this.attrColorA),this.shaftGeo.setAttribute("aColorB",this.attrColorB),this.shaftGeo.setAttribute("aParams",this.attrParams),this.shaftMat=new Ne({vertexShader:Bx,fragmentShader:Ox,uniforms:{uHaze:{value:this.haze},uTime:{value:0},uUseNoise:{value:1},uTierGain:{value:1},uRoomMin:{value:this.roomMin},uRoomMax:{value:this.roomMax}},transparent:!0,blending:In,depthWrite:!1,side:Xi}),this.shaftMesh=new W(this.shaftGeo,this.shaftMat),this.shaftMesh.visible=!1,this.shaftMesh.frustumCulled=!1,this.shaftMesh.renderOrder=20,this.group.add(this.shaftMesh),this.flareTexture=this.createFlareTexture();let i=new ge(1,1);this.flareGeo=new ws,this.flareGeo.index=i.index,this.flareGeo.attributes.position=i.attributes.position,this.flareGeo.attributes.uv=i.attributes.uv,this.flareGeo.instanceCount=0,this.attrFlarePosScale=new fi(new Float32Array(Di*4),4),this.attrFlareColorAlpha=new fi(new Float32Array(Di*4),4),this.attrFlareDirAngle=new fi(new Float32Array(Di*4),4),this.attrFlarePosScale.setUsage(Gi),this.attrFlareColorAlpha.setUsage(Gi),this.attrFlareDirAngle.setUsage(Gi),this.flareGeo.setAttribute("aFlarePosScale",this.attrFlarePosScale),this.flareGeo.setAttribute("aFlareColorAlpha",this.attrFlareColorAlpha),this.flareGeo.setAttribute("aFlareDirAngle",this.attrFlareDirAngle),this.flareMat=new Ne({vertexShader:Hx,fragmentShader:zx,uniforms:{uUltraFlare:{value:0}},transparent:!0,blending:In,depthTest:!0,depthWrite:!1}),this.flareMesh=new W(this.flareGeo,this.flareMat),this.flareMesh.visible=!1,this.flareMesh.frustumCulled=!1,this.flareMesh.renderOrder=25,this.group.add(this.flareMesh),this.closedConeGeo=this.createClosedBoundingConeGeometry(18);for(let o=0;o<Di;o++){let a=new Ne({glslVersion:yr,vertexShader:kx,fragmentShader:Gx,uniforms:{uStageLightState:t.uniforms.uStageLightState,uGoboAtlas:t.uniforms.uGoboAtlas,uShadowAtlas:t.uniforms.uShadowAtlas,uShadowMatrices:t.uniforms.uShadowMatrices,uShadowsEnabled:t.uniforms.uShadowsEnabled,uSceneDepth:{value:null},uInvProjection:{value:this.tmpInvProj},uInvView:{value:this.tmpInvView},uCameraNear:{value:.1},uCameraFar:{value:100},uLightSlot:{value:o},uLensRadius:{value:.075},uCollimation:{value:1},uHaze:{value:this.haze},uTime:{value:0},uRoomMin:{value:this.roomMin},uRoomMax:{value:this.roomMax}},transparent:!0,blending:In,depthTest:!1,depthWrite:!1,side:ii}),c=new W(this.closedConeGeo,a);c.visible=!1,c.frustumCulled=!1,this.ultraScene.add(c),this.ultraPool.push({ultraMesh:c,ultraMat:a})}this.linePositions=new Float32Array(Di*2*3),this.lineColors=new Float32Array(Di*2*3);let n=new he;n.setAttribute("position",new Fe(this.linePositions,3)),n.setAttribute("color",new Fe(this.lineColors,3));let r=new ei({vertexColors:!0,transparent:!0,opacity:.85,blending:In,depthWrite:!1});this.lineSegments=new Li(n,r),this.lineSegments.visible=!1,this.lineSegments.frustumCulled=!1,this.lineSegments.renderOrder=30,this.group.add(this.lineSegments)}setRoomBounds(t){this.roomMin.set(t.minX,t.minY,t.minZ),this.roomMax.set(t.maxX,t.maxY,t.maxZ);let e=t.maxX-t.minX,i=t.maxY-t.minY,n=t.maxZ-t.minZ;this.roomDiagM=Math.max(16,Math.hypot(e,i,n))}setTier(t){this.tier=t}setHaze(t){this.haze=Math.max(0,Math.min(1,t))}setLineMode(t){this.lineMode=t}getLastShaftInstanceCount(){return this.shaftGeo.instanceCount}setReflectionPass(t){if(this.tier==="ultra"){let e=!this.lineMode&&this.haze>.005&&this.shaftGeo.instanceCount>0;this.shaftMesh.visible=t&&e}}update(t,e){let i=this.tier==="ultra"&&!this.lineMode&&this.haze>.005,n=this.tier==="balanced"&&!this.lineMode&&this.haze>.005,r=this.tier==="lite"&&!this.lineMode&&this.haze>.005,o=0,a=0,c=0,l=this.attrOriginLen.array,d=this.attrDirLens.array,h=this.attrRightEndR.array,u=this.attrColorA.array,f=this.attrColorB.array,m=this.attrParams.array,v=this.attrFlarePosScale.array,g=this.attrFlareColorAlpha.array,p=this.attrFlareDirAngle.array,y=Math.min(36,this.roomDiagM+2.5),E=Math.max(4.6,this.roomMax.y-this.roomMin.y+1.2);for(let b=0;b<Di;b++){let w=this.ultraPool[b];if(b>=t.length){w.ultraMesh.visible=!1;continue}let _=t[b],x=_.fixture,M=x.spec.category==="uplight",P=x.spec.category==="strobe",R=x.spec.category==="pixel_bar",D=M?Math.min(_.rangeM,E):Math.min(Math.max(_.rangeM,18),y),N=_.prismFacets>1.5&&_.prismSpread>1e-4,G=Math.max(.03,_.lensRadiusM),I=Math.min(2.4,_.intensity*.12);if(this.lineMode){this.tmpEnd.copy(x.worldPos).addScaledVector(x.worldDir,D);let F=o*3;this.linePositions[F+0]=x.worldPos.x,this.linePositions[F+1]=x.worldPos.y,this.linePositions[F+2]=x.worldPos.z,this.linePositions[F+3]=this.tmpEnd.x,this.linePositions[F+4]=this.tmpEnd.y,this.linePositions[F+5]=this.tmpEnd.z;let H=Math.min(1,_.colorA[0]*1.4+.15),k=Math.min(1,_.colorA[1]*1.4+.15),K=Math.min(1,_.colorA[2]*1.4+.15);this.lineColors[F+0]=H,this.lineColors[F+1]=k,this.lineColors[F+2]=K,this.lineColors[F+3]=H*.3,this.lineColors[F+4]=k*.3,this.lineColors[F+5]=K*.3,o+=2}if(r||n||i){let F=P?.08:R?.07:M?.14:.34,H=te.clamp((.18-_.outerAngleRad)/.15,0,1),k=te.lerp(2.4,1.75,H),K=N?Ux([x.worldDir.x,x.worldDir.y,x.worldDir.z],[x.worldRight.x,x.worldRight.y,x.worldRight.z],_.prismFacets,_.prismSpread,_.prismAngle,_.prismLinear):[{dir:[x.worldDir.x,x.worldDir.y,x.worldDir.z],right:[x.worldRight.x,x.worldRight.y,x.worldRight.z]}],B=K.length,Z=B>1?1/Math.pow(B,.52):1,$=B>1?G*.65:G,ot=B>1?Math.min(1.1,_.outerAngleRad*.76):Math.min(1.22,_.outerAngleRad),bt=$+Math.tan(ot)*D,V=F*I*_.collimationGain*Z,st=n&&!N&&_.goboSlot>0?1:0;for(let lt=0;lt<B&&!(a>=Qn);lt++){let mt=K[lt],nt=a*4;l[nt+0]=x.worldPos.x,l[nt+1]=x.worldPos.y,l[nt+2]=x.worldPos.z,l[nt+3]=D,d[nt+0]=mt.dir[0],d[nt+1]=mt.dir[1],d[nt+2]=mt.dir[2],d[nt+3]=$,h[nt+0]=mt.right[0],h[nt+1]=mt.right[1],h[nt+2]=mt.right[2],h[nt+3]=bt,u[nt+0]=_.colorA[0],u[nt+1]=_.colorA[1],u[nt+2]=_.colorA[2],u[nt+3]=_.splitMix,f[nt+0]=_.colorB[0],f[nt+1]=_.colorB[1],f[nt+2]=_.colorB[2],f[nt+3]=V,m[nt+0]=k,m[nt+1]=st,m[nt+2]=_.goboAngle,m[nt+3]=_.collimationGain,a++}}if(!R&&!this.lineMode&&I>.05){let F=c*4,k=(P?1.05:this.tier==="ultra"?.92:this.tier==="balanced"?.62:.58)*Math.min(1.5,.58+I*.45);v[F+0]=x.worldPos.x,v[F+1]=x.worldPos.y,v[F+2]=x.worldPos.z,v[F+3]=k;let K=this.tier==="ultra"?1.05:this.tier==="balanced"?.62:.78,B=Math.min(1.45,(.32+I*.42)*K);g[F+0]=Math.min(1.8,_.colorA[0]*1.25+.16),g[F+1]=Math.min(1.8,_.colorA[1]*1.25+.16),g[F+2]=Math.min(1.8,_.colorA[2]*1.25+.16),g[F+3]=B,p[F+0]=x.worldDir.x,p[F+1]=x.worldDir.y,p[F+2]=x.worldDir.z,p[F+3]=_.outerAngleRad,c++}if(i&&!R){this.tmpQuat.setFromUnitVectors(this.tmpZ,x.worldDir);let F=N?_.prismSpread:0,H=Math.min(1.36,_.outerAngleRad+F+.025),k=G+Math.tan(H)*D,K=Math.max(k*1.08,G*3);w.ultraMesh.visible=!0,w.ultraMesh.position.copy(x.worldPos).addScaledVector(x.worldDir,-.12),w.ultraMesh.quaternion.copy(this.tmpQuat),w.ultraMesh.scale.set(K,K,D+.16);let B=w.ultraMat.uniforms;B.uLightSlot.value=_.slotIndex,B.uLensRadius.value=G,B.uCollimation.value=_.collimationGain,B.uHaze.value=this.haze,B.uTime.value=e}else w.ultraMesh.visible=!1}if(this.shaftGeo.instanceCount=a,this.shaftMesh.visible=(r||n)&&a>0,a>0&&(this.attrOriginLen.needsUpdate=!0,this.attrDirLens.needsUpdate=!0,this.attrRightEndR.needsUpdate=!0,this.attrColorA.needsUpdate=!0,this.attrColorB.needsUpdate=!0,this.attrParams.needsUpdate=!0,this.shaftMat.uniforms.uHaze.value=this.haze,this.shaftMat.uniforms.uTime.value=e,this.shaftMat.uniforms.uUseNoise.value=n||i?1:0,this.shaftMat.uniforms.uTierGain.value=r?1.08:.92),this.flareGeo.instanceCount=c,this.flareMesh.visible=c>0,c>0&&(this.attrFlarePosScale.needsUpdate=!0,this.attrFlareColorAlpha.needsUpdate=!0,this.attrFlareDirAngle.needsUpdate=!0,this.flareMat.uniforms.uUltraFlare.value=this.tier==="ultra"?1:0),this.lineSegments.visible=this.lineMode&&o>0,this.lineSegments.visible){let b=this.lineSegments.geometry;b.setDrawRange(0,o),b.attributes.position.needsUpdate=!0,b.attributes.color.needsUpdate=!0}}renderUltraPass(t,e,i,n){this.tmpInvProj.copy(e.projectionMatrixInverse),this.tmpInvView.copy(e.matrixWorld);for(let c of this.ultraPool){if(!c.ultraMesh.visible)continue;let l=c.ultraMat.uniforms;l.uSceneDepth.value=n,l.uCameraNear.value=e.near,l.uCameraFar.value=e.far}let r=t.getRenderTarget(),o=t.getClearColor(new Ut),a=t.getClearAlpha();t.setRenderTarget(i),t.setViewport(0,0,i.width,i.height),t.setClearColor(0,0),t.clear(!0,!1,!1),t.render(this.ultraScene,e),t.setClearColor(o,a),t.setRenderTarget(r)}dispose(){this.shaftGeo.dispose(),this.shaftMat.dispose(),this.flareGeo.dispose(),this.flareMat.dispose(),this.flareTexture.dispose(),this.closedConeGeo.dispose(),this.lineSegments.geometry.dispose(),this.lineSegments.material.dispose();for(let t of this.ultraPool)t.ultraMat.dispose();this.ultraPool.length=0}createClosedBoundingConeGeometry(t){let e=new It(.25,1,1,t,1,!1);return e.translate(0,-.5,0),e.rotateX(-Math.PI*.5),e}createFlareTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let i=e.getContext("2d"),n=128*.5,r=i.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,"rgba(255,255,255,1.0)"),r.addColorStop(.16,"rgba(255,255,255,0.72)"),r.addColorStop(.45,"rgba(255,255,255,0.18)"),r.addColorStop(1,"rgba(255,255,255,0.0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let o=new Ti(e);return o.needsUpdate=!0,o}};var Oa=["Slow Look","Fast Sweep","Gobo & Prism","Strobe Burst","Pixel Bar Chase","Full White Stress"],Vx=6;function Tr(s,t,e){let i=new oe().setFromEuler(new Si(s,t,e,"YXZ"));return[i.x,i.y,i.z,i.w]}function od(){let s={width:18,length:24,height:4.5,danceFloorWidth:8.5,danceFloorLength:8.5},t=[{id:"truss_front",name:"Front Truss",position:[0,3.5,3.6],length:11.2,orientation:"x",size:.29},{id:"truss_back",name:"Back Truss",position:[0,3.5,-3.2],length:11.2,orientation:"x",size:.29},{id:"totem_left",name:"Left Totem",position:[-4.1,1.1,6.4],length:2.2,orientation:"vertical",size:.29},{id:"totem_right",name:"Right Totem",position:[4.1,1.1,6.4],length:2.2,orientation:"vertical",size:.29}],e=[],i=[0,0,0,1],n=3.5-.15,r=[-4.6,-1.65,1.65,4.6];for(let h=0;h<4;h++)e.push({fixtureId:`hybrid_${h+1}`,member:0,name:`Hybrid F${h+1}`,category:"moving_head",position:[r[h],n,3.6],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:28,maxFlux:16,rangeM:16,castsShadow:!0,throwsLight:!0});for(let h=0;h<4;h++)e.push({fixtureId:`hybrid_${h+5}`,member:0,name:`Hybrid B${h+1}`,category:"moving_head",position:[r[h],n,-3.2],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:28,maxFlux:16,rangeM:16,castsShadow:!0,throwsLight:!0});let o=[["wash_1","Wash FL",-3.15,3.6],["wash_2","Wash FR",3.15,3.6],["wash_3","Wash BL",-3.15,-3.2],["wash_4","Wash BR",3.15,-3.2]];for(let[h,u,f,m]of o)e.push({fixtureId:h,member:0,name:u,category:"wash",position:[f,n,m],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:240,minBeamDeg:18,maxBeamDeg:52,maxFlux:12,rangeM:13,castsShadow:!0,throwsLight:!0});let a=Tr(Math.PI,0,0);e.push({fixtureId:"totem_mh_1",member:0,name:"Totem Head L",category:"moving_head",position:[-4.1,2.22,6.4],rotation:a,mount:"upright",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:26,maxFlux:15,rangeM:16,castsShadow:!0,throwsLight:!0},{fixtureId:"totem_mh_2",member:0,name:"Totem Head R",category:"moving_head",position:[4.1,2.22,6.4],rotation:a,mount:"upright",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:26,maxFlux:15,rangeM:16,castsShadow:!0,throwsLight:!0});let c=Tr(.75,0,0);e.push({fixtureId:"strobe_1",member:0,name:"Strobe L",category:"strobe",position:[-.65,n-.08,3.6],rotation:c,mount:"hung",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:75,maxBeamDeg:75,maxFlux:22,rangeM:15,castsShadow:!1,throwsLight:!0},{fixtureId:"strobe_2",member:0,name:"Strobe R",category:"strobe",position:[.65,n-.08,3.6],rotation:c,mount:"hung",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:75,maxBeamDeg:75,maxFlux:22,rangeM:15,castsShadow:!1,throwsLight:!0});let l=Tr(Math.PI*.5+.14,0,0);e.push({fixtureId:"pixel_bar_1",member:0,name:"Pixel Bar 8",category:"pixel_bar",position:[0,1.54,9.54],rotation:l,mount:"upright",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:65,maxBeamDeg:65,maxFlux:9,rangeM:10,castsShadow:!1,throwsLight:!0,pixelCount:8});let d=[-7.2,-2.4,2.4,7.2];for(let h=0;h<4;h++)e.push({fixtureId:"uplight_wall",member:h,name:`Uplight L${h+1}`,category:"uplight",position:[-8.65,.01,d[h]],rotation:Tr(Math.PI,0,.14),mount:"floor",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:38,maxBeamDeg:38,maxFlux:7.5,rangeM:5.5,castsShadow:!1,throwsLight:!0});for(let h=0;h<4;h++)e.push({fixtureId:"uplight_wall",member:h+4,name:`Uplight R${h+1}`,category:"uplight",position:[8.65,.01,d[h]],rotation:Tr(Math.PI,0,-.14),mount:"floor",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:38,maxBeamDeg:38,maxFlux:7.5,rangeM:5.5,castsShadow:!1,throwsLight:!0});return{room:s,trusses:t,fixtures:e}}function wr(s,t,e){let i=new Ut().setHSL((s%1+1)%1,t,e);return[i.r,i.g,i.b]}var Ha=class{constructor(t){A(this,"states",new Map);A(this,"specs");A(this,"pinnedPhase",null);A(this,"currentPhase",0);this.specs=t;for(let e of t){let i=jn();e.category==="pixel_bar"&&(i.pixels=Array.from({length:e.pixelCount??8},()=>[0,0,0])),this.states.set(ni(e),i)}}setPinnedPhase(t){this.pinnedPhase=t}getCurrentPhase(){return this.currentPhase}getCurrentPhaseName(){return Oa[this.currentPhase]??"Slow Look"}update(t){let e=Oa.length,i=Math.floor(t/Vx)%e,n=this.pinnedPhase!==null?(this.pinnedPhase%e+e)%e:i;this.currentPhase=n;let r=0,o=0,a=0;for(let c of this.specs){let l=this.states.get(ni(c));if(l.strobeHz=0,l.strobeOn=!0,l.splitMix=0,l.goboSlot=0,l.goboRpm=0,l.prismFacets=1,l.prismSpread=0,l.prismRpm=0,l.prismLinear=!1,l.focus=0,l.frost=0,c.category==="moving_head"){let d=c.mount==="upright",h=d?a++:r++,u=c.position[0]>=0?1:-1,f=c.position[2]>=0?1:-1;if(n===0)l.dimmer=.82,l.zoomRad=te.degToRad(13),l.panRad=Math.sin(t*.42+h*.65)*.55,l.tiltRad=d?1.18+Math.sin(t*.35+h)*.18:f*.36+Math.cos(t*.38+h*.5)*.22,l.colorA=h%2===0?[1,.56,.14]:[.88,.14,.58],l.colorB=[1,.85,.45],l.splitMix=h%3===0?.4:0,l.goboSlot=h%2===0?1:0,l.goboRpm=5;else if(n===1)l.dimmer=.96,l.zoomRad=te.degToRad(4.5),l.panRad=Math.sin(t*2.4+h*.7)*1.05,l.tiltRad=d?1.25+Math.sin(t*4.8+h*.7)*.38:Math.sin(t*4.8+h*.7)*.68,l.colorA=h%2===0?[.08,.88,1]:[.16,.32,1];else if(n===2){l.dimmer=1,l.zoomRad=te.degToRad(7.5),l.panRad=u*.38+Math.sin(t*.5+h)*.28,l.tiltRad=d?1.32+Math.sin(t*.6+h)*.15:f*.42+Math.cos(t*.45+h)*.18,l.colorA=h%2===0?[.95,.2,.85]:[.15,.95,.72],l.colorB=[1,.72,.12],l.splitMix=.3,l.goboSlot=[2,3,7,1][h%4],l.goboRpm=(h%2===0?1:-1)*14;let m=h%2===1;l.prismLinear=m,l.prismFacets=m?6:8,l.prismSpread=te.degToRad(m?14:11),l.prismRpm=(h%2===0?-1:1)*10}else n===3?(l.dimmer=1,l.zoomRad=te.degToRad(10),l.panRad=u*.25*Math.sin(t*1.4+h),l.tiltRad=d?1.25:f*.35,l.colorA=[.78,.92,1],l.strobeHz=h%2===0?7.5:5):n===4?(l.dimmer=.72,l.zoomRad=te.degToRad(16),l.panRad=Math.sin(t*.7+h*.5)*.42,l.tiltRad=d?1.35:f*.3,l.colorA=wr(t*.18+h*.12,.9,.52),l.goboSlot=8,l.goboRpm=8):(l.dimmer=1,l.zoomRad=te.degToRad(18),l.panRad=Math.sin(t*.9+h*.6)*.5,l.tiltRad=d?1.26:f*.32+Math.cos(t*.9+h)*.2,l.colorA=[1,1,1],l.goboSlot=h%2===0?2:3,l.goboRpm=12,l.prismFacets=8,l.prismSpread=te.degToRad(10),l.prismRpm=-10)}else if(c.category==="wash"){let d=o++,h=c.position[2]>=0?1:-1;l.zoomRad=te.degToRad(44),l.frost=.55,l.panRad=0,l.tiltRad=h*.22,n===0?(l.dimmer=.75,l.colorA=d<2?[.95,.38,.18]:[.55,.16,.85]):n===1?(l.dimmer=.65,l.colorA=[.08,.32,.95]):n===2?(l.dimmer=.55,l.colorA=[.24,.12,.65]):n===3?(l.dimmer=.8,l.colorA=[.65,.8,1],l.strobeHz=6):n===4?(l.dimmer=.75,l.colorA=wr(t*.22+d*.25,.85,.5)):(l.dimmer=1,l.colorA=[1,1,1])}else if(c.category==="uplight"){l.zoomRad=te.degToRad(40),l.frost=.45;let d=c.member;if(n===0)l.dimmer=.85,l.colorA=[1,.42,.12];else if(n===1)l.dimmer=.85,l.colorA=[.06,.45,1];else if(n===2)l.dimmer=.78,l.colorA=[.58,.08,.82];else if(n===3)l.dimmer=.9,l.colorA=[.85,.92,1],l.strobeHz=8;else if(n===4){let h=.5+.5*Math.sin(t*4.5-d*.75);l.dimmer=.35+.65*h,l.colorA=wr(t*.28+d*.125,.95,.5)}else l.dimmer=1,l.colorA=[1,1,1]}else if(c.category==="strobe")l.zoomRad=te.degToRad(74),l.frost=.6,n===3?(l.dimmer=1,l.colorA=[1,.97,.95],l.strobeHz=c.fixtureId==="strobe_1"?11:9):n===5?(l.dimmer=1,l.colorA=[1,1,1]):(l.dimmer=0,l.colorA=[1,1,1]);else if(c.category==="pixel_bar"){l.zoomRad=te.degToRad(62),l.frost=.5;let d=c.pixelCount??8;if((!l.pixels||l.pixels.length!==d)&&(l.pixels=Array.from({length:d},()=>[0,0,0])),n===4){l.dimmer=1;let h=t*7.5%d;for(let u=0;u<d;u++){let f=Math.min(Math.abs(u-h),d-Math.abs(u-h)),m=Math.max(.18,Math.exp(-f*.85)),v=wr(t*.35+u/d,.96,.52);l.pixels[u][0]=v[0]*m,l.pixels[u][1]=v[1]*m,l.pixels[u][2]=v[2]*m}}else if(n===5){l.dimmer=1;for(let h=0;h<d;h++)l.pixels[h][0]=1,l.pixels[h][1]=1,l.pixels[h][2]=1}else if(n===3){l.dimmer=1,l.strobeHz=10;for(let h=0;h<d;h++)l.pixels[h][0]=.9,l.pixels[h][1]=.95,l.pixels[h][2]=1}else{l.dimmer=.85;for(let h=0;h<d;h++){let u=wr(t*.1+h*.08+n*.2,.85,.46);l.pixels[h][0]=u[0],l.pixels[h][1]=u[1],l.pixels[h][2]=u[2]}}}}return this.states}};var Wx=/iPhone|iPad|iPod|Android|Mobile/i,Xx=/SwiftShader|llvmpipe|Software|Basic Render|Microsoft Basic|WARP/i,qx=/Intel\(R\) HD Graphics [234]000|Intel GMA|Mali-4|Mali-T[67]|Adreno \(TM\) [234]\d\d|PowerVR SGX/i,Yx=/NVIDIA|GeForce|RTX|GTX|Quadro|Radeon Pro|Radeon RX|RX \d{3,4}|AMD Radeon\(TM\) RX|Apple M[1-9]|Intel\(R\) Arc/i;function ad(s,t){let e=Wx.test(t.userAgent||""),i=Xx.test(s.renderer||""),n=qx.test(s.renderer||""),r=Math.min(t.screenWidth??t.viewportWidth,t.screenHeight??t.viewportHeight),o=!!t.coarsePointer&&r<900,a=t.viewportWidth>0&&t.viewportWidth<500;return!s.webgl2||e||o||a||i||n||s.maxTextureUnits<16||!s.halfFloatRenderTarget?"lite":Yx.test(s.renderer||"")&&s.maxTextureSize>=8192?"ultra":"balanced"}var za=class{constructor(t,e,i){A(this,"canvas");A(this,"ctx");A(this,"bannerEl");A(this,"bannerTextEl");A(this,"spec",null);A(this,"selectedKeys",new Set);A(this,"labelsVisible",!0);A(this,"active",!1);A(this,"hits",[]);A(this,"onPick",null);A(this,"onClickBound");this.canvas=t;let n=t.getContext("2d");if(!n)throw new Error("Could not initialize 2D fallback canvas context");this.ctx=n,this.bannerEl=e,this.bannerTextEl=i,this.onClickBound=r=>this.handleClick(r),this.canvas.addEventListener("click",this.onClickBound)}setOnPick(t){this.onPick=t}setScene(t){this.spec=t}setSelection(t){this.selectedKeys=new Set(t.map(ni))}setLabelsVisible(t){this.labelsVisible=t}show(t){this.active=!0,this.canvas.style.display="block",this.bannerEl&&(this.bannerEl.style.display="flex"),this.bannerTextEl&&(this.bannerTextEl.textContent=`2D plan view active: ${t}`),this.resize()}hide(){this.active=!1,this.canvas.style.display="none",this.bannerEl&&(this.bannerEl.style.display="none")}isActive(){return this.active}resize(){let t=this.canvas.getBoundingClientRect(),e=Math.min(window.devicePixelRatio||1,2),i=Math.max(1,Math.floor(t.width*e)),n=Math.max(1,Math.floor(t.height*e));(this.canvas.width!==i||this.canvas.height!==n)&&(this.canvas.width=i,this.canvas.height=n)}render(t){if(!this.active||!this.spec)return;this.resize();let e=this.ctx,i=Math.min(window.devicePixelRatio||1,2),n=this.canvas.width/i,r=this.canvas.height/i;e.save(),e.scale(i,i),e.fillStyle="#0f131b",e.fillRect(0,0,n,r);let o=this.spec.room,a=42,c=Math.min((n-a*2)/o.width,(r-a*2)/o.length),l=n*.5,d=r*.5,h=(_,x)=>[l+_*c,d-x*c],[u,f]=h(-o.width*.5,o.length*.5),m=o.width*c,v=o.length*c;e.fillStyle="#171c26",e.strokeStyle="#3c4a62",e.lineWidth=2,e.fillRect(u,f,m,v),e.strokeRect(u,f,m,v),e.strokeStyle="rgba(255,255,255,0.05)",e.lineWidth=1,e.beginPath();for(let _=-Math.floor(o.width/2);_<=Math.floor(o.width/2);_+=2){let[x,M]=h(_,o.length*.5),[,P]=h(_,-o.length*.5);e.moveTo(x,M),e.lineTo(x,P)}for(let _=-Math.floor(o.length/2);_<=Math.floor(o.length/2);_+=2){let[x,M]=h(-o.width*.5,_),[P]=h(o.width*.5,_);e.moveTo(x,M),e.lineTo(P,M)}e.stroke();let[g,p]=h(-o.danceFloorWidth*.5,o.danceFloorLength*.5);if(e.fillStyle="#202736",e.strokeStyle="#4c5c78",e.lineWidth=1.5,e.fillRect(g,p,o.danceFloorWidth*c,o.danceFloorLength*c),e.strokeRect(g,p,o.danceFloorWidth*c,o.danceFloorLength*c),this.spec.props&&this.spec.props.length>0)for(let _ of this.spec.props){let[x,M]=h(_.position[0],_.position[2]);if(e.fillStyle=_.kind.startsWith("table")?"#354054":"#2b3447",e.strokeStyle="#4c5c78",e.lineWidth=1,_.kind==="table_round")e.beginPath(),e.arc(x,M,_.width*.5*c,0,Math.PI*2),e.fill(),e.stroke();else{let P=_.width*c,R=_.depth*c;e.fillRect(x-P*.5,M-R*.5,P,R),e.strokeRect(x-P*.5,M-R*.5,P,R)}}else{let[_,x]=h(0,o.length*.5-2.2);e.fillStyle="#2b3447",e.fillRect(_-1.5*c,x-.5*c,3*c,1*c),e.fillStyle="#8fa4c6",e.font="600 11px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("DJ / FRONT (+Z)",_,x)}if(this.spec.focusPoints&&this.spec.focusPoints.length>0){e.strokeStyle="#f59e0b",e.lineWidth=1.25;for(let _ of this.spec.focusPoints){let[x,M]=h(_.position[0],_.position[2]);e.beginPath(),e.arc(x,M,5,0,Math.PI*2),e.stroke()}}for(let _ of this.spec.trusses){let[x,M]=h(_.position[0],_.position[2]);if(e.strokeStyle="#7c8ca6",e.lineWidth=2,_.orientation==="x"){let P=_.length*.5*c,R=Math.max(5,_.size*c);e.strokeRect(x-P,M-R*.5,P*2,R)}else if(_.orientation==="z"){let P=_.length*.5*c,R=Math.max(5,_.size*c);e.strokeRect(x-R*.5,M-P,R,P*2)}else{let P=Math.max(8,_.size*c*1.4);e.strokeRect(x-P*.5,M-P*.5,P,P)}}this.hits=[];for(let _=0;_<this.spec.fixtures.length;_++){let x=this.spec.fixtures[_];if(x.hiddenByRig)continue;let M=ni(x),P=t.get(M),[R,D]=h(x.position[0],x.position[2]),N=this.selectedKeys.has(M),G=P&&P.strobeOn?P.dimmer:0,I=P?P.colorA:[1,1,1],F=Math.min(255,Math.round(Math.pow(I[0],1/2.2)*255)),H=Math.min(255,Math.round(Math.pow(I[1],1/2.2)*255)),k=Math.min(255,Math.round(Math.pow(I[2],1/2.2)*255));if(G>.02&&P){let B=P.panRad,Z=(x.category==="uplight"?1.8:4.5)*c,$=Math.max(.025,P.zoomRad*.5),ot=-Math.PI*.5+B,bt=P.prismFacets>1.5&&P.prismSpread>.005?Math.min(8,Math.round(P.prismFacets)):1,V=P.prismSpread,st=bt>1?Math.max(.02,$*.72):$,lt=.48*G/Math.pow(bt,.45);e.save();for(let mt=0;mt<bt;mt++){let nt=bt>1?(mt/(bt-1)*2-1)*V:0,At=ot+nt;e.beginPath(),e.moveTo(R,D),e.arc(R,D,Z,At-st,At+st),e.closePath();let Vt=e.createRadialGradient(R,D,2,R,D,Z);Vt.addColorStop(0,`rgba(${F}, ${H}, ${k}, ${lt.toFixed(3)})`),Vt.addColorStop(1,`rgba(${F}, ${H}, ${k}, 0)`),e.fillStyle=Vt,e.fill()}e.restore()}let K=x.category==="pixel_bar"?8:6.5;if(this.hits.push({spec:x,sx:R,sy:D,radius:K+6}),e.beginPath(),e.arc(R,D,K,0,Math.PI*2),e.fillStyle=G>.05?`rgb(${F}, ${H}, ${k})`:"#334055",e.fill(),e.lineWidth=N?2.5:1.25,e.strokeStyle=N?"#60a5fa":"#cbd5e1",e.stroke(),this.labelsVisible||N){let B=_%2===1&&x.category!=="uplight";e.fillStyle=N?"#93c5fd":"#c7d2e3",e.font="600 10px system-ui, sans-serif",e.textAlign="center",e.textBaseline=B?"top":"bottom",e.fillText(x.name,R,B?D+K+4:D-K-4)}}let y=4,E=y*c,b=20,w=r-20;e.strokeStyle="#94a3b8",e.lineWidth=2,e.beginPath(),e.moveTo(b,w),e.lineTo(b+E,w),e.stroke(),e.fillStyle="#94a3b8",e.font="11px system-ui, sans-serif",e.textAlign="left",e.textBaseline="bottom",e.fillText(`${y} m`,b,w-4),e.restore()}dispose(){this.canvas.removeEventListener("click",this.onClickBound)}handleClick(t){if(!this.active||!this.onPick)return;let e=this.canvas.getBoundingClientRect(),i=t.clientX-e.left,n=t.clientY-e.top,r=null,o=1/0;for(let a of this.hits){let c=i-a.sx,l=n-a.sy,d=c*c+l*l;d<=a.radius*a.radius&&d<o&&(r=a,o=d)}if(r){let a=t.shiftKey||t.ctrlKey||t.metaKey;this.onPick(r.spec.fixtureId,r.spec.member,a)}}};var Zx=6.5,Kx=6,ld=1e-4,ka=5e-4;function je(s){let t=[],e=0;for(let a of s){let c=a.index?a.toNonIndexed():a;c.getAttribute("normal")||c.computeVertexNormals();let l=c.getAttribute("position");l&&l.count>0&&(t.push(c),e+=l.count),c!==a&&a.dispose()}let i=new Float32Array(e*3),n=new Float32Array(e*3),r=0;for(let a of t){let c=a.getAttribute("position"),l=a.getAttribute("normal"),d=c.count;for(let h=0;h<d;h++){let u=(r+h)*3;i[u+0]=c.getX(h),i[u+1]=c.getY(h),i[u+2]=c.getZ(h),n[u+0]=l.getX(h),n[u+1]=l.getY(h),n[u+2]=l.getZ(h)}r+=d,a.dispose()}let o=new he;return o.setAttribute("position",new Fe(i,3)),o.setAttribute("normal",new Fe(n,3)),o}function Ht(s,t=0,e=0,i=0,n=0,r=0,o=0){return n!==0&&s.rotateX(n),r!==0&&s.rotateY(r),o!==0&&s.rotateZ(o),(t!==0||e!==0||i!==0)&&s.translate(t,e,i),s}function $x(s,t,e,i,n,r){let o=Math.min(.11,(t-s)*.28),a=Math.min(.11,(i-e)*.28),c=Math.min(.11,(r-n)*.28),l=[],d=(u,f,m,v,g,p)=>{l.push(u,f,m,v,g,p)};for(let u of[-1,1]){let f=u<0?s:t;for(let m of[-1,1]){let v=m<0?e:i;for(let g of[-1,1]){let p=g<0?n:r;d(f,v,p,f-u*o,v,p),d(f,v,p,f,v-m*a,p),d(f,v,p,f,v,p-g*c)}}}let h=new he;return h.setAttribute("position",new Jt(l,3)),h}var Ga=class{constructor(t){A(this,"group",new se);A(this,"fixtures",[]);A(this,"byKey",new Map);A(this,"labelsContainer");A(this,"selectedKeys",new Set);A(this,"labelMode","off");A(this,"setupMode",!1);A(this,"chassisMat");A(this,"accentMat");A(this,"clampMat");A(this,"lcdMat");A(this,"selectLineMat");A(this,"frontArrowMat");A(this,"fixtureGeometries",[]);A(this,"tmpPos",new L);A(this,"tmpDir",new L);A(this,"tmpRight",new L);A(this,"tmpProj",new L);A(this,"tmpColor",new Ut);this.group.name="FixtureRig",this.labelsContainer=t,this.chassisMat=new cn({color:2501430,roughness:.44,metalness:.34}),this.accentMat=new cn({color:4739686,roughness:.32,metalness:.68}),this.clampMat=new cn({color:12240084,roughness:.26,metalness:.84}),this.lcdMat=new Ce({color:3903096}),this.selectLineMat=new ei({color:10741301,transparent:!0,opacity:.95,depthTest:!1}),this.frontArrowMat=new Ce({color:10741301,side:Ue})}loadFixtures(t){this.clearFixtures();for(let e of t){let i=this.buildFixture(e);i.frontArrow.visible=this.setupMode,i.root.visible=!e.hiddenByRig,this.fixtures.push(i),this.byKey.set(i.key,i),this.group.add(i.root)}this.group.updateMatrixWorld(!0);for(let e of this.fixtures)this.syncWorldBasis(e,!0);this.refreshLabelText()}applyPosePatches(t){let e=!1;for(let i of t){let n=this.byKey.get(ni(i));n&&(i.position&&(n.spec.position=[...i.position],n.root.position.set(i.position[0],i.position[1],i.position[2]),e=!0),i.rotation&&(n.spec.rotation=[...i.rotation],n.root.quaternion.set(i.rotation[0],i.rotation[1],i.rotation[2],i.rotation[3]),e=!0),i.mount&&i.mount!==n.spec.mount&&(n.spec.mount=i.mount),i.parentId!==void 0&&(n.spec.parentId=i.parentId),i.distanceAlongM!==void 0&&(n.spec.distanceAlongM=i.distanceAlongM),i.hiddenByRig!==void 0&&(n.spec.hiddenByRig=i.hiddenByRig,n.root.visible=!i.hiddenByRig,e=!0),i.throwsLight!==void 0&&(n.spec.throwsLight=i.throwsLight),i.locked!==void 0&&(n.spec.locked=i.locked),n.poseDirty=!0)}if(e){this.group.updateMatrixWorld(!0);for(let i of this.fixtures)this.syncWorldBasis(i,!0)}}setSetupMode(t){this.setupMode=t;for(let e of this.fixtures)e.frontArrow.visible=t}setSelection(t){this.selectedKeys.clear();for(let e of t)this.selectedKeys.add(ni(e));for(let e of this.fixtures){let i=this.selectedKeys.has(e.key);e.selectionOutline.visible=i,e.labelEl&&e.labelEl.classList.toggle("selected",i)}}setLabelsVisible(t){this.setLabelMode(t?"name":"off")}setLabelMode(t){if(this.labelMode=t,this.refreshLabelText(),t==="off"&&this.labelsContainer)for(let e of this.fixtures)e.labelEl&&!this.selectedKeys.has(e.key)&&(e.labelEl.style.display="none")}setOverlaysVisibleForReflection(t){for(let e of this.fixtures)e.selectionOutline.visible=t&&this.selectedKeys.has(e.key),e.frontArrow.visible=t&&this.setupMode}getPickableObjects(){return this.fixtures.filter(t=>t.root.visible).map(t=>t.root)}getVisibleFixtures(){return this.fixtures.filter(t=>t.root.visible)}update(t,e,i=!1){let n=Math.min(Math.max(t,0),.1);for(let r of this.fixtures){if(!r.root.visible)continue;let o=e.get(r.key);if(!o)continue;let a=r.currentState,c=a.zoomRad,l=a.prismFacets,d=a.prismSpread,h=!!a.prismLinear;if(i||n===0)a.panRad=o.panRad,a.tiltRad=o.tiltRad,a.goboAngle=o.goboAngle,a.prismAngle=o.prismAngle;else{let f=Zx*n,m=o.panRad-a.panRad;a.panRad+=Math.abs(m)<=f?m:Math.sign(m)*f;let v=Kx*n,g=o.tiltRad-a.tiltRad;a.tiltRad+=Math.abs(g)<=v?g:Math.sign(g)*v,Math.abs(o.goboRpm)>.001?a.goboAngle+=o.goboRpm*Math.PI*2/60*n:a.goboAngle=o.goboAngle,Math.abs(o.prismRpm)>.001?a.prismAngle+=o.prismRpm*Math.PI*2/60*n:a.prismAngle=o.prismAngle}if(a.dimmer=o.dimmer,a.colorA[0]=o.colorA[0],a.colorA[1]=o.colorA[1],a.colorA[2]=o.colorA[2],a.colorB[0]=o.colorB[0],a.colorB[1]=o.colorB[1],a.colorB[2]=o.colorB[2],a.splitMix=o.splitMix,a.goboSlot=o.goboSlot,a.goboRpm=o.goboRpm,a.prismFacets=o.prismFacets,a.prismSpread=o.prismSpread,a.prismRpm=o.prismRpm,a.prismLinear=!!o.prismLinear,a.zoomRad=o.zoomRad,a.focus=o.focus,a.frost=o.frost,a.strobeHz=o.strobeHz,a.pixels=o.pixels,o.shutterMode===1)a.strobeOn=!1;else if(o.strobeHz>.1){let f=o.openDuty!==void 0&&o.openDuty>0?o.openDuty:.36;if(r.strobePhase=(r.strobePhase+o.strobeHz*n)%1,o.shutterMode===3){let m=r.strobePhase<.5?r.strobePhase*2:(1-r.strobePhase)*2;a.dimmer=o.dimmer*(.15+.85*m),a.strobeOn=!0}else a.strobeOn=r.strobePhase<f}else r.strobePhase=0,a.strobeOn=o.strobeOn;(r.spec.category==="moving_head"||r.spec.category==="wash")&&(r.yokeGroup.rotation.y=a.panRad,r.headGroup.rotation.x=-a.tiltRad);let u=a.strobeOn?a.dimmer:0;if(r.pixelMaterials.length>0)for(let f=0;f<r.pixelMaterials.length;f++){let m=a.pixels?.[f]??a.colorA;if(u>.005){let v=.14+u*2.8;this.tmpColor.setRGB(m[0]*v,m[1]*v,m[2]*v,Wi)}else this.tmpColor.setRGB(.035,.048,.072,Wi);r.pixelMaterials[f].color.copy(this.tmpColor)}else{if(u>.005){let f=.18+u*3.1,m=(a.colorA[0]*(1-a.splitMix)+a.colorB[0]*a.splitMix)*f,v=(a.colorA[1]*(1-a.splitMix)+a.colorB[1]*a.splitMix)*f,g=(a.colorA[2]*(1-a.splitMix)+a.colorB[2]*a.splitMix)*f;this.tmpColor.setRGB(m,v,g,Wi)}else this.tmpColor.setRGB(.035,.052,.082,Wi);r.lensMaterial.color.copy(this.tmpColor)}(Math.abs(a.zoomRad-c)>.001||a.prismFacets!==l||Math.abs(a.prismSpread-d)>.001||!!a.prismLinear!==h)&&(r.poseDirty=!0)}this.group.updateMatrixWorld(!0);for(let r of this.fixtures)r.root.visible&&this.syncWorldBasis(r,i)}updateLabels(t,e,i){if(!this.labelsContainer)return;let n=[];for(let o of this.fixtures){let a=o.labelEl;if(!a)continue;let c=this.selectedKeys.has(o.key);if(!(o.root.visible&&(c||this.labelMode!=="off"&&this.labelMode!=="selected"))){a.style.display="none";continue}if(this.tmpProj.copy(o.root.position),this.tmpProj.y+=.36,this.tmpProj.project(t),this.tmpProj.z>1||this.tmpProj.z<-1){a.style.display="none";continue}let d=(this.tmpProj.x*.5+.5)*e,h=(-this.tmpProj.y*.5+.5)*i;if(d<-80||d>e+80||h<-36||h>i+36){a.style.display="none";continue}let u=Math.min(200,Math.max(54,(a.textContent?.length??6)*6.4+18));n.push({el:a,x:d,y:h,w:u,h:22,selected:c,depth:this.tmpProj.z})}n.sort((o,a)=>o.selected!==a.selected?o.selected?-1:1:o.depth-a.depth);let r=[];for(let o of n){let a=o.y,c=o.w*.5;for(let l=0;l<5;l++){let d=o.x-c-3,h=o.x+c+3,u=a-o.h-2,f=a+2;if(!r.some(v=>d<v.x1&&h>v.x0&&u<v.y1&&f>v.y0)){r.push({x0:d,x1:h,y0:u,y1:f});break}a-=o.h+4}a=Math.max(24,Math.min(i-6,a)),o.el.style.display="block",o.el.style.left=`${o.x.toFixed(1)}px`,o.el.style.top=`${a.toFixed(1)}px`}}dispose(){this.clearFixtures(),this.chassisMat.dispose(),this.accentMat.dispose(),this.clampMat.dispose(),this.lcdMat.dispose(),this.selectLineMat.dispose(),this.frontArrowMat.dispose()}clearFixtures(){for(let t of this.fixtures){t.lensMaterial.dispose();for(let e of t.pixelMaterials)e.dispose();t.labelEl&&t.labelEl.remove(),this.group.remove(t.root)}for(let t of this.fixtureGeometries)t.dispose();this.fixtureGeometries.length=0,this.fixtures.length=0,this.byKey.clear()}refreshLabelText(){for(let t of this.fixtures)if(t.labelEl)if(this.labelMode==="id")t.labelEl.textContent=t.key;else if(this.labelMode==="address"&&t.spec.dmxAddress){let e=t.spec.universe??1;t.labelEl.textContent=`${t.spec.name} U${e}.${String(t.spec.dmxAddress).padStart(3,"0")}`}else t.labelEl.textContent=t.spec.name}trackGeo(t){return this.fixtureGeometries.push(t),t}buildFixture(t){let e=ni(t),i=new se;i.name=`Fixture_${e}`,i.position.set(t.position[0],t.position[1],t.position[2]),i.quaternion.set(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);let n=new se,r=new se,o=new se,a=new se,c=new Me;i.add(n),n.add(r),r.add(o),o.add(a),a.add(c);let l=t.physical,d=new Ce({color:922656,toneMapped:!1}),h=[],u,f=.072,m=-.18,v=.18,g=-.46,p=.04,y=-.16,E=.16;if(t.category==="moving_head"||t.category==="wash"){let R=t.category==="wash",D=l?.widthM??(R?.25:.3),N=l?.depthM??(R?.22:.26),G=l?.heightM??(R?.36:.48),I=G*(R?.26:.23),F=[];F.push(Ht(new Mt(D*.62,.018,.055),0,-.009,0)),F.push(Ht(new It(.032,.032,.036,10),0,.022,0,Math.PI*.5,0,0)),F.push(Ht(new Mt(.032,.028,.04),0,.005,0));for(let Xt of[-1,1]){let jt=Xt*(D*.5+.014),re=-(.018+I*.52);F.push(Ht(new It(.007,.007,N*.46,6),jt,re,0,Math.PI*.5,0,0)),F.push(Ht(new Mt(.018,.014,.016),Xt*(D*.5+.006),re,-N*.2)),F.push(Ht(new Mt(.018,.014,.016),Xt*(D*.5+.006),re,N*.2))}let H=new W(this.trackGeo(je(F)),this.clampMat);n.add(H);let k=[],K=I*.72,B=I*.28;k.push(Ht(new Mt(D,K,N),0,-(.018+K*.5),0)),k.push(Ht(new Mt(D*.9,B,N*.88),0,-(.018+K+B*.5),0));for(let Xt of[-1,1])for(let jt of[-1,1])k.push(Ht(new It(.018,.016,K*.94,6),Xt*(D*.5-.008),-(.018+K*.5),jt*(N*.5-.008)));let Z=new W(this.trackGeo(je(k)),this.chassisMat);r.add(Z);let $=this.trackGeo(new ge(D*.28,I*.34)),ot=new W($,this.lcdMat);ot.position.set(0,-(.018+K*.52),N*.5+.002),r.add(ot),o.position.y=-(.018+I);let bt=R?G*.44:G*.58,V=l?.lensRadiusM?l.lensRadiusM*1.24:R?Math.max(.092,D*.42):Math.max(.082,D*.33),st=Math.max(G*(R?.52:.56),bt*.56+.055),lt=Math.max(D*.46,V+.044),mt=.042,nt=.105,At=.078,Vt=[],Ct=[];Ct.push(Ht(new It(D*.27,D*.3,.024,16),0,-.012,0)),Vt.push(Ht(new Mt(lt*2+mt*.9,.044,nt),0,-.036,0));for(let Xt of[-1,1]){let jt=Xt*lt;Vt.push(Ht(new Mt(mt*1.15,st*.46,nt*.96),jt,-(.046+st*.23),0)),Vt.push(Ht(new Mt(mt,st*.54,At),jt,-(.046+st*.46+st*.27),0)),Vt.push(Ht(new It(At*.5,At*.5,mt,12),jt,-(.046+st),0,0,0,Math.PI*.5)),Ct.push(Ht(new Mt(.008,st*.62,At*.62),jt+Xt*(mt*.54),-(.046+st*.48),0)),Ct.push(Ht(new It(At*.34,At*.34,mt+.022,12),jt,-(.046+st),0,0,0,Math.PI*.5))}o.add(new W(this.trackGeo(je(Vt)),this.chassisMat),new W(this.trackGeo(je(Ct)),this.accentMat)),a.position.y=-(.046+st);let Wt=[],Zt=[];if(R){let Xt=bt*.64,jt=bt*.24,re=bt*.16;Wt.push(Ht(new It(V*.72,V*.94,jt,14),0,Xt*.5+jt*.5,0));for(let Se=0;Se<3;Se++)Zt.push(Ht(new It(V*(.86-Se*.06),V*(.86-Se*.06),.01,14),0,Xt*.5+jt*(.25+Se*.28),0));Wt.push(new It(V*.98,V*1.04,Xt,16)),Zt.push(Ht(new It(.026,.026,lt*2-mt,10),0,0,0,0,0,Math.PI*.5)),Zt.push(Ht(new It(V*1.03,V*1.06,re,16),0,-(Xt*.5+re*.45),0)),a.add(new W(this.trackGeo(je(Wt)),this.chassisMat),new W(this.trackGeo(je(Zt)),this.accentMat));let si=-(Xt*.5+re*.88),xe=l?.lensRadiusM??V*.86;f=xe;let ze=xe*.27,Qe=xe*.62,Be=[],z=()=>new En(ze,12,6,0,Math.PI*2,0,Math.PI*.42);Be.push(Ht(z(),0,si,0,Math.PI,0,0));for(let Se=0;Se<6;Se++){let ve=Se/6*Math.PI*2;Be.push(Ht(z(),Math.cos(ve)*Qe,si,Math.sin(ve)*Qe,Math.PI,0,0))}u=new W(this.trackGeo(je(Be)),d),a.add(u),c.position.set(0,si-ze*.35,0),c.rotation.x=Math.PI*.5}else{let Xt=bt*.28,jt=bt*.46,re=bt*.26,si=-jt*.5,xe=-(jt*.5+re);Wt.push(Ht(new It(V*.68,V*.96,Xt,14),0,jt*.5+Xt*.5,0));for(let Be=0;Be<4;Be++){let z=(Be+.5)/4,Se=V*(.98-z*.22);Zt.push(Ht(new It(Se,Se,.009,14),0,jt*.5+Xt*z,0))}Wt.push(new It(V,V*.97,jt,16)),Wt.push(new Mt(V*1.98,jt*.82,V*1.15)),Zt.push(Ht(new It(.024,.024,lt*2-mt,10),0,0,0,0,0,Math.PI*.5)),Wt.push(Ht(new It(V*.95,V*.88,re,16),0,si-re*.5,0)),Zt.push(Ht(new zi(V*.82,.013,8,20),0,xe+.004,0,Math.PI*.5,0,0)),Zt.push(Ht(new It(V*.92,V*.9,.022,16),0,xe+.014,0)),a.add(new W(this.trackGeo(je(Wt)),this.chassisMat),new W(this.trackGeo(je(Zt)),this.accentMat));let ze=l?.lensRadiusM??V*.78;f=ze;let Qe=Ht(new En(ze,18,8,0,Math.PI*2,0,Math.PI*.34),0,xe+ze*.54,0,Math.PI,0,0);u=new W(this.trackGeo(Qe),d),a.add(u),c.position.set(0,xe-.012,0),c.rotation.x=Math.PI*.5}let Gt=Math.max(lt+mt,D*.54),Pe=-(.018+I+.046+st+bt*.55);m=-Gt-.03,v=Gt+.03,g=Pe-.03,p=.045,y=-Math.max(N*.54,V)-.03,E=Math.max(N*.54,V)+.03}else if(t.category==="uplight"){let R=l?.widthM?l.widthM*.5:.115,D=l?.heightM??.165,N=[],G=[],I=[];N.push(Ht(new It(R*.88,R,D*.78,8),0,-(D*.39+.016),0)),G.push(Ht(new It(R*1.02,R*.98,D*.24,8),0,-(D*.88+.016),0));for(let $=0;$<3;$++)G.push(Ht(new It(R*(.82-$*.12),R*(.82-$*.12),.008,8),0,-(.02+$*.014),0));I.push(Ht(new Mt(R*2.28,.016,.036),0,-.008,0));for(let $ of[-1,1])I.push(Ht(new Mt(.014,D*.62,.032),$*(R+.014),-(D*.31+.008),0)),G.push(Ht(new It(.018,.018,.022,8),$*(R+.028),-(D*.55+.008),0,0,0,Math.PI*.5));a.add(new W(this.trackGeo(je(N)),this.chassisMat),new W(this.trackGeo(je(G)),this.accentMat),new W(this.trackGeo(je(I)),this.clampMat));let F=l?.lensRadiusM??R*.82;f=F;let H=F*.26,k=F*.58,K=-(D+.015),B=[],Z=()=>new It(H,H*.9,.008,10);B.push(Ht(Z(),0,K,0));for(let $=0;$<6;$++){let ot=$/6*Math.PI*2;B.push(Ht(Z(),Math.cos(ot)*k,K,Math.sin(ot)*k))}u=new W(this.trackGeo(je(B)),d),a.add(u),c.position.set(0,K-.008,0),c.rotation.x=Math.PI*.5,m=-(R+.045),v=R+.045,g=-(D+.03),p=.02,y=-(R+.03),E=R+.03}else if(t.category==="strobe"){let R=l?.widthM??.46,D=l?.depthM??.13,N=l?.heightM??.14,G=[],I=[],F=[];G.push(Ht(new Mt(R,D*.86,N),0,-(D*.43+.018),0));let H=6;for(let K=0;K<H;K++){let B=-R*.42+K/(H-1)*R*.84;I.push(Ht(new Mt(.012,.018,N*.88),B,-.014,0))}I.push(Ht(new Mt(R*1.02,D*.2,N*1.03),0,-(D*.92+.018),0)),F.push(Ht(new Mt(R+.06,.016,.034),0,-.008,0));for(let K of[-1,1])F.push(Ht(new Mt(.014,D*.6,.032),K*(R*.5+.024),-(D*.3+.008),0));a.add(new W(this.trackGeo(je(G)),this.chassisMat),new W(this.trackGeo(je(I)),this.accentMat),new W(this.trackGeo(je(F)),this.clampMat)),f=Math.max(R,N)*.34;let k=this.trackGeo(new ge(R*.9,N*.7));u=new W(k,d),u.position.y=-(D+.022),u.rotation.x=Math.PI*.5,a.add(u),c.position.set(0,-(D+.026),0),c.rotation.x=Math.PI*.5,m=-(R*.5+.04),v=R*.5+.04,g=-(D+.035),p=.02,y=-(N*.5+.03),E=N*.5+.03}else{let R=t.pixelCount??8,D=l?.widthM??1.08,N=l?.depthM??.1,G=l?.heightM??.1,I=[],F=[];I.push(Ht(new Mt(D,N*.88,G),0,-(N*.44+.012),0));for(let B of[-1,1])F.push(Ht(new Mt(.024,N*1.04,G*1.06),B*(D*.5),-(N*.5+.012),0)),F.push(Ht(new Mt(.04,.016,G*1.25),B*(D*.36),-.008,0));let H=(D-.06)/R;for(let B=0;B<=R;B++){let Z=-D*.5+.03+B*H;F.push(Ht(new Mt(.01,.016,G*.88),Z,-(N+.006),0))}a.add(new W(this.trackGeo(je(I)),this.chassisMat),new W(this.trackGeo(je(F)),this.accentMat));let k=this.trackGeo(new ge(H*.82,G*.72));for(let B=0;B<R;B++){let Z=new Ce({color:922656,toneMapped:!1});h.push(Z);let $=new W(k,Z),ot=-D*.5+.03+(B+.5)*H;$.position.set(ot,-(N+.012),0),$.rotation.x=Math.PI*.5,a.add($)}f=Math.max(N,G)*.6;let K=this.trackGeo(new ge(.01,.01));u=new W(K,d),u.visible=!1,a.add(u),c.position.set(0,-(N+.018),0),c.rotation.x=Math.PI*.5,m=-(D*.5+.03),v=D*.5+.03,g=-(N+.03),p=.02,y=-(G*.5+.03),E=G*.5+.03}let b=this.trackGeo(new ln(.06,.18,3));b.rotateX(Math.PI*.5);let w=new W(b,this.frontArrowMat);w.position.set(0,-.1,E+.14),w.visible=!1,i.add(w);let _=this.trackGeo($x(m,v,g,p,y,E)),x=new Li(_,this.selectLineMat);x.visible=!1,x.renderOrder=999,i.add(x);let M={fixtureId:t.fixtureId,member:t.member};i.traverse(R=>{R.userData.fixtureKey=M});let P=null;return this.labelsContainer&&(P=document.createElement("div"),P.className="viz-label",P.textContent=t.name,P.style.display="none",this.labelsContainer.appendChild(P)),{key:e,spec:t,root:i,mountGroup:n,baseGroup:r,yokeGroup:o,headGroup:a,frontArrow:w,lensMesh:u,lensMaterial:d,pixelMaterials:h,beamAnchor:c,selectionOutline:x,currentState:jn(),worldPos:new L,worldDir:new L(0,-1,0),worldRight:new L(1,0,0),lensRadiusM:f,strobePhase:0,poseDirty:!0,labelEl:P}}syncWorldBasis(t,e){let n=t.beamAnchor.matrixWorld.elements;this.tmpPos.set(n[12],n[13],n[14]),this.tmpDir.set(n[8],n[9],n[10]).normalize(),this.tmpRight.set(n[0],n[1],n[2]).normalize(),(e||t.worldPos.distanceToSquared(this.tmpPos)>ld*ld||t.worldDir.distanceToSquared(this.tmpDir)>ka*ka||t.worldRight.distanceToSquared(this.tmpRight)>ka*ka)&&(t.worldPos.copy(this.tmpPos),t.worldDir.copy(this.tmpDir),t.worldRight.copy(this.tmpRight),t.poseDirty=!0)}};var Va=.3048;function Ic(s){let t=new Fs(s);t.compileEquirectangularShader();let e=new Hi;e.background=new Ut(1448742);let i=[],n=[],r=(c,l,d,h,u)=>{let f=new ge(c,l),m=new Ce({color:u,side:Ue}),v=new W(f,m);v.position.set(d[0],d[1],d[2]),v.rotation.set(h[0],h[1],h[2]),e.add(v),i.push(f),n.push(m)};r(14,2.2,[0,7.5,3.2],[Math.PI*.5,0,0],14477047),r(14,2.2,[0,7.5,-3.2],[Math.PI*.5,0,0],13162736),r(9,5,[-8,3.8,5],[0,Math.PI*.35,0],15785668),r(9,5,[8,4.2,-5],[0,-Math.PI*.65,0],9352422),r(18,18,[0,-5.5,0],[-Math.PI*.5,0,0],2896706);let a=t.fromScene(e,.04).texture;for(let c of i)c.dispose();for(let c of n)c.dispose();return t.dispose(),a}var Wa=class{constructor(t){A(this,"group",new se);A(this,"stageMaterials",[]);A(this,"shadowCasters",[]);A(this,"sceneVersion",1);A(this,"room");A(this,"trusses",[]);A(this,"setupMode",!1);A(this,"contentGroup",new se);A(this,"ceilingRiggingGroup",new se);A(this,"setupGuidesGroup",new se);A(this,"ambientLight");A(this,"fillLight");A(this,"keyLight");A(this,"rimLight");A(this,"ceilingBounceLight");A(this,"disposables",[]);this.room={...t.room},this.group.name="VenueScene",this.contentGroup.name="VenueContent",this.ceilingRiggingGroup.name="VenueCeilingRigging",this.setupGuidesGroup.name="VenueSetupGuides",this.setupGuidesGroup.visible=!1,this.ambientLight=new or(10008292,3423050,.56),this.fillLight=new lr(2634308,.16),this.keyLight=new Wn(16773340,.68),this.keyLight.position.set(-10,14,-8),this.rimLight=new Wn(8170214,.42),this.rimLight.position.set(11,10,11),this.ceilingBounceLight=new Wn(7242923,.34),this.ceilingBounceLight.position.set(2,-10,-2),this.group.add(this.ambientLight,this.fillLight,this.keyLight,this.rimLight,this.ceilingBounceLight,this.contentGroup,this.ceilingRiggingGroup,this.setupGuidesGroup),this.rebuild(t)}rebuild(t){this.clearContent(),this.room={...t.room},this.trusses=t.trusses.map(i=>({...i,position:[...i.position],rotation:i.rotation?[...i.rotation]:void 0}));let e=Math.max(this.room.width,this.room.length,14);this.keyLight.position.set(-e*.55,Math.max(8,this.room.height*2.4),-e*.45),this.rimLight.position.set(e*.6,Math.max(7,this.room.height*1.9),e*.55),this.buildRoom(this.room),this.buildTrusses(this.trusses,this.room.height),t.props&&t.props.length>0?this.buildCustomProps(t.props):this.buildDefaultBanquetProps(this.room),this.buildSetupGuides(this.room,this.trusses,t.focusPoints??[]),this.setupGuidesGroup.visible=this.setupMode,this.sceneVersion++}setSetupMode(t){this.setupMode=t,this.setupGuidesGroup.visible=t}setCeilingRiggingVisible(t){this.ceilingRiggingGroup.visible=t}getRoom(){return this.room}getTrusses(){return this.trusses}getSetupGuidesGroup(){return this.setupGuidesGroup}getAimableObjects(){return[this.contentGroup]}getRoomBounds(){return{minX:-this.room.width*.5,maxX:this.room.width*.5,minY:0,maxY:this.room.height,minZ:-this.room.length*.5,maxZ:this.room.length*.5}}setAmbient(t){let e=Math.max(0,Math.min(1,t));this.ambientLight.intensity=.34+e*.94,this.fillLight.intensity=.16+e*.42,this.keyLight.intensity=.38+e*.94,this.rimLight.intensity=.24+e*.56,this.ceilingBounceLight.intensity=.22+e*.42}dispose(){this.clearContent(),this.ambientLight.dispose(),this.fillLight.dispose(),this.keyLight.dispose(),this.rimLight.dispose(),this.ceilingBounceLight.dispose()}clearContent(){this.contentGroup.clear(),this.ceilingRiggingGroup.clear(),this.setupGuidesGroup.clear();for(let t of this.disposables)t.dispose();this.disposables.length=0,this.stageMaterials.length=0,this.shadowCasters.length=0}track(t){return this.disposables.push(t),t}createStageMaterial(t){let e=this.track(new cn(t));return this.stageMaterials.push(e),e}createFeetGridFloorTexture(){let e=document.createElement("canvas");e.width=512,e.height=512;let i=e.getContext("2d");i.fillStyle="#252a34",i.fillRect(0,0,512,512);let n=512/2;i.fillStyle="rgba(255, 255, 255, 0.014)",i.fillRect(0,0,n,n),i.fillRect(n,n,n,n),i.fillStyle="rgba(0, 0, 0, 0.018)",i.fillRect(n,0,n,n),i.fillRect(0,n,n,n);let r=512/10;i.lineWidth=1;for(let c=1;c<10;c++){let l=Math.round(c*r)+.5,d=c===5;i.strokeStyle=d?"rgba(164, 186, 218, 0.14)":"rgba(150, 172, 204, 0.055)",i.beginPath(),i.moveTo(l,0),i.lineTo(l,512),i.stroke(),i.beginPath(),i.moveTo(0,l),i.lineTo(512,l),i.stroke()}i.strokeStyle="rgba(182, 206, 238, 0.24)",i.lineWidth=2,i.strokeRect(.5,.5,511,511),i.strokeStyle="rgba(205, 224, 248, 0.36)",i.lineWidth=2;let o=10;i.beginPath(),i.moveTo(0,0),i.lineTo(o,0),i.moveTo(0,0),i.lineTo(0,o),i.moveTo(512-o,0),i.lineTo(512,0),i.moveTo(0,512-o),i.lineTo(0,512),i.stroke();let a=this.track(new Ti(e));return a.wrapS=Pi,a.wrapT=Pi,a.colorSpace=De,a.anisotropy=8,a}createDanceFloorTexture(){let e=document.createElement("canvas");e.width=256,e.height=256;let i=e.getContext("2d");i.fillStyle="#1d222c",i.fillRect(0,0,256,256);let n=256/2;i.fillStyle="rgba(255, 255, 255, 0.016)",i.fillRect(0,0,n,n),i.fillRect(n,n,n,n),i.strokeStyle="rgba(140, 162, 194, 0.11)",i.lineWidth=1,i.strokeRect(.5,.5,255,255),i.beginPath(),i.moveTo(n+.5,0),i.lineTo(n+.5,256),i.moveTo(0,n+.5),i.lineTo(256,n+.5),i.stroke();let r=this.track(new Ti(e));return r.wrapS=Pi,r.wrapT=Pi,r.colorSpace=De,r.anisotropy=8,r}createWallTexture(){let i=document.createElement("canvas");i.width=256,i.height=256;let n=i.getContext("2d"),r=n.createLinearGradient(0,0,0,256);r.addColorStop(0,"#2a303d"),r.addColorStop(.68,"#323947"),r.addColorStop(.72,"#272d39"),r.addColorStop(1,"#202530"),n.fillStyle=r,n.fillRect(0,0,256,256);let o=4,a=256/o;n.strokeStyle="rgba(18, 22, 30, 0.28)",n.lineWidth=1.5;for(let d=0;d<o;d++){let h=Math.round(d*a)+.5;n.beginPath(),n.moveTo(h,0),n.lineTo(h,256),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.035)",n.beginPath(),n.moveTo(h+2,0),n.lineTo(h+2,256),n.stroke(),n.strokeStyle="rgba(18, 22, 30, 0.28)"}let c=Math.round(256*.7);n.fillStyle="rgba(20, 24, 32, 0.35)",n.fillRect(0,c-3,256,6),n.fillStyle="rgba(210, 224, 245, 0.08)",n.fillRect(0,c-4,256,1.5);let l=this.track(new Ti(i));return l.wrapS=Pi,l.wrapT=Ke,l.colorSpace=De,l.anisotropy=4,l}createCeilingTexture(){let e=document.createElement("canvas");e.width=256,e.height=256;let i=e.getContext("2d");i.fillStyle="#2d3546",i.fillRect(0,0,256,256);let n=8,r=256/n;for(let a=0;a<n;a++)i.fillStyle=a%2===0?"rgba(255, 255, 255, 0.03)":"rgba(0, 0, 0, 0.06)",i.fillRect(a*r,0,r,256);i.strokeStyle="rgba(14, 18, 26, 0.68)",i.lineWidth=8,i.strokeRect(4,4,248,248),i.strokeStyle="rgba(168, 194, 232, 0.16)",i.lineWidth=1.5,i.strokeRect(10,10,236,236);let o=this.track(new Ti(e));return o.wrapS=Pi,o.wrapT=Pi,o.colorSpace=De,o.anisotropy=4,o}buildFeetScaleRulers(t){let e=Math.round(t.width/Va),i=Math.round(t.length/Va),n=Math.max(e,i)>90?20:10,r=(c,l,d)=>{let f=document.createElement("canvas");f.width=1024,f.height=96;let m=f.getContext("2d");m.clearRect(0,0,1024,96),m.strokeStyle="rgba(176, 200, 232, 0.32)",m.lineWidth=2,m.beginPath(),m.moveTo(8,22),m.lineTo(1016,22),m.stroke();let v=l*.5,g=Math.ceil(-v/n)*n;m.font='600 22px system-ui, -apple-system, "Segoe UI", sans-serif',m.textAlign="center",m.textBaseline="top";for(let _=g;_<=v;_+=n){let M=(_+v)/Math.max(1,l)*1024;if(M<36||M>988)continue;let P=_===0;m.strokeStyle=P?"rgba(163, 230, 53, 0.72)":"rgba(186, 210, 240, 0.48)",m.lineWidth=P?3:2,m.beginPath(),m.moveTo(M,10),m.lineTo(M,34),m.stroke(),m.fillStyle=P?"rgba(190, 242, 100, 0.85)":"rgba(196, 214, 238, 0.65)";let R=P?`0 ft (${l} ft ${d})`:`${_} ft`;m.fillText(R,M,42)}let p=this.track(new Ti(f));p.colorSpace=De,p.anisotropy=4;let y=Math.min(.85,Math.max(.42,c*.036)),E=this.track(new ge(c,y)),b=this.track(new Ce({map:p,transparent:!0,opacity:.68,depthWrite:!1})),w=new W(E,b);return w.rotation.x=-Math.PI*.5,w.renderOrder=3,w},o=r(t.width,e,"wide");o.position.set(0,.009,-t.length*.5+.55),o.name="FloorScaleX",this.contentGroup.add(o);let a=r(t.length,i,"long");a.rotation.z=-Math.PI*.5,a.position.set(-t.width*.5+.55,.009,0),a.name="FloorScaleZ",this.contentGroup.add(a)}buildRoom(t){let{width:e,length:i,height:n,danceFloorWidth:r,danceFloorLength:o}=t,a=t.danceFloorOffsetX??0,c=t.danceFloorOffsetZ??0,l=10*Va,d=this.createFeetGridFloorTexture(),h=e/l,u=i/l;d.repeat.set(h,u),d.offset.set(.5-h*.5%1,.5-u*.5%1);let f=this.createStageMaterial({color:16777215,map:d,roughness:.56,metalness:.08}),m=this.track(new ge(e,i)),v=new W(m,f);if(v.rotation.x=-Math.PI*.5,v.name="BanquetFloor",this.contentGroup.add(v),this.buildFeetScaleRulers(t),r>.2&&o>.2){let V=4*Va,st=this.createDanceFloorTexture();st.repeat.set(Math.max(1,r/V),Math.max(1,o/V));let lt=this.createStageMaterial({color:16777215,map:st,roughness:.16,metalness:.16}),mt=this.track(new ge(r,o)),nt=new W(mt,lt);nt.rotation.x=-Math.PI*.5,nt.position.set(a,.005,c),nt.name="DanceFloor",this.contentGroup.add(nt);let At=this.createStageMaterial({color:9142898,roughness:.28,metalness:.72}),Vt=.09,Ct=.014,Wt=this.track(new Mt(r+Vt*2,Ct,Vt)),Zt=this.track(new Mt(Vt,Ct,o)),Gt=new W(Wt,At);Gt.position.set(a,Ct*.5,c+o*.5+Vt*.5);let Pe=new W(Wt,At);Pe.position.set(a,Ct*.5,c-(o*.5+Vt*.5));let Xt=new W(Zt,At);Xt.position.set(a-(r*.5+Vt*.5),Ct*.5,c);let jt=new W(Zt,At);jt.position.set(a+r*.5+Vt*.5,Ct*.5,c),this.contentGroup.add(Gt,Pe,Xt,jt)}if(t.stageWidth&&t.stageLength&&t.stageWidth>.3&&t.stageLength>.3){let V=t.stageHeight&&t.stageHeight>.05?t.stageHeight:.45,st=t.stageOffsetZ??i*.5-t.stageLength*.5-.15,lt=this.buildStageDeck(t.stageWidth,V,t.stageLength);lt.position.set(0,0,st),lt.name="RoomStage",this.contentGroup.add(lt),this.shadowCasters.push(lt)}let g=this.createWallTexture();g.repeat.set(Math.max(2,Math.round(e/3.2)),1);let p=this.createStageMaterial({color:16777215,map:g,roughness:.74,metalness:.04}),y=this.createWallTexture();y.repeat.set(Math.max(2,Math.round(i/3.2)),1);let E=this.createStageMaterial({color:16777215,map:y,roughness:.74,metalness:.04}),b=this.track(new ge(e,n)),w=new W(b,p);w.position.set(0,n*.5,i*.5),w.rotation.y=Math.PI,w.name="FrontWall";let _=new W(b,p);_.position.set(0,n*.5,-i*.5),_.name="BackWall";let x=this.track(new ge(i,n)),M=new W(x,E);M.position.set(-e*.5,n*.5,0),M.rotation.y=Math.PI*.5,M.name="LeftWall";let P=new W(x,E);P.position.set(e*.5,n*.5,0),P.rotation.y=-Math.PI*.5,P.name="RightWall",this.contentGroup.add(w,_,M,P);let R=this.createStageMaterial({color:1909292,roughness:.52,metalness:.22}),D=.14,N=.045,G=this.track(new Mt(e,D,N)),I=this.track(new Mt(N,D,i)),F=V=>{let st=new W(G,R);st.position.set(0,V,i*.5-N*.5);let lt=new W(G,R);lt.position.set(0,V,-i*.5+N*.5);let mt=new W(I,R);mt.position.set(-e*.5+N*.5,V,0);let nt=new W(I,R);nt.position.set(e*.5-N*.5,V,0),this.contentGroup.add(st,lt,mt,nt)};F(D*.5),F(n-D*.5);let H=this.createStageMaterial({color:4739168,roughness:.66,metalness:.06}),k=this.track(new Mt(.18,n,.34)),K=this.track(new Mt(.24,.26,.42)),B=Math.max(2,Math.min(8,Math.round(i/4.8)));for(let V=0;V<B;V++){let st=B===1?.5:V/(B-1),lt=-i*.4+st*(i*.8),mt=new W(k,H);mt.position.set(-e*.5+.09,n*.5,lt);let nt=new W(K,R);nt.position.set(-e*.5+.12,.13,lt);let At=new W(k,H);At.position.set(e*.5-.09,n*.5,lt);let Vt=new W(K,R);Vt.position.set(e*.5-.12,.13,lt),this.contentGroup.add(mt,nt,At,Vt),this.shadowCasters.push(mt,At)}let Z=this.createCeilingTexture();Z.repeat.set(Math.max(2,Math.round(e/3)),Math.max(2,Math.round(i/3)));let $=this.createStageMaterial({color:16777215,map:Z,roughness:.72,metalness:.14}),ot=this.track(new ge(e,i)),bt=new W(ot,$);bt.position.y=n,bt.rotation.x=Math.PI*.5,bt.name="Ceiling",this.contentGroup.add(bt),this.buildCeilingRigging(t)}buildCeilingRigging(t){let{width:e,length:i,height:n}=t;if(n<2.2)return;let r=this.createStageMaterial({color:3423567,roughness:.44,metalness:.58}),o=this.createStageMaterial({color:5003373,roughness:.34,metalness:.74}),a=new Me,c=Math.max(3,Math.min(10,Math.round(i/4.2))),l=.16,d=.11,h=this.track(new Mt(e-.12,l,d)),u=new an(h,r,c);for(let p=0;p<c;p++){let y=(p+.5)/c,E=-i*.5+y*i;a.position.set(0,n-l*.5-.01,E),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),u.setMatrixAt(p,a.matrix)}u.instanceMatrix.needsUpdate=!0,u.name="CeilingGirders",this.ceilingRiggingGroup.add(u);let f=Math.max(4,Math.min(12,Math.round(e/3))),m=.026,v=this.track(new It(m,m,i-.16,8,1));v.rotateX(Math.PI*.5);let g=new an(v,o,f);for(let p=0;p<f;p++){let y=(p+.5)/f,E=-e*.5+y*e;a.position.set(E,n-l-m-.01,0),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),g.setMatrixAt(p,a.matrix)}g.instanceMatrix.needsUpdate=!0,g.name="CeilingRiggingGrid",this.ceilingRiggingGroup.add(g)}buildTrusses(t,e){let i=this.createStageMaterial({color:13687012,roughness:.26,metalness:.82}),n=this.createStageMaterial({color:10135224,roughness:.32,metalness:.86}),r=this.createStageMaterial({color:2501686,roughness:.48,metalness:.65});for(let o of t){let a=o.kind==="pipe"?this.createRiggingPipeMesh(o,i,r,e):this.createBoxTrussMesh(o,i,n,r,e);a.name=o.name,this.contentGroup.add(a),this.shadowCasters.push(a)}}createRiggingPipeMesh(t,e,i,n){let r=new se;r.position.set(t.position[0],t.position[1],t.position[2]);let o=new se;t.rotation&&o.quaternion.set(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);let a=Math.max(.5,t.length),c=.025,l=this.track(new It(c,c,a,10,1));t.orientation==="x"?l.rotateZ(Math.PI*.5):t.orientation==="z"&&l.rotateX(Math.PI*.5);let d=new W(l,e);o.add(d);let h=this.track(new It(c*1.15,c*1.15,.03,10,1));t.orientation==="x"?h.rotateZ(Math.PI*.5):t.orientation==="z"&&h.rotateX(Math.PI*.5);for(let u of[-1,1]){let f=new W(h,i);t.orientation==="x"?f.position.x=u*a*.5:t.orientation==="z"?f.position.z=u*a*.5:f.position.y=u*a*.5,o.add(f)}return r.add(o),t.orientation!=="vertical"&&this.addWorldHoistDrops(r,t,.03,i,n,!1),r}createBoxTrussMesh(t,e,i,n,r){let o=new se;o.position.set(t.position[0],t.position[1],t.position[2]);let a=new se;t.rotation&&a.quaternion.set(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);let c=Math.max(.18,t.size),l=c*.5,d=Math.max(.018,Math.min(.028,c*.082)),h=d*.48,u=Math.max(.5,t.length),f=new se,m=this.track(new It(d,d,u,8,1));m.rotateZ(Math.PI*.5);let v=[[-l,-l],[-l,l],[l,-l],[l,l]];for(let[B,Z]of v){let $=new W(m,e);$.position.set(0,B,Z),f.add($)}let g=Math.max(4,Math.round(u/(c*1.12))),p=u/g,y=Math.hypot(p,c),E=this.track(new It(h,h,y,6,1)),b=new an(E,e,g*4),w=Math.max(1,Math.round(u/2)),_=[];for(let B=0;B<=w;B++)_.push(-u*.5+B/w*u);let x=this.track(new It(h*1.12,h*1.12,c,6,1)),M=new an(x,e,_.length*4),P=new Me,R=new L,D=new L,N=new L,G=new L,I=new L(0,1,0),F=new oe,H=0;for(let B=0;B<g;B++){let Z=-u*.5+B*p,$=Z+p,ot=B%2===0,bt=[[R.set(Z,l,ot?-l:l).clone(),D.set($,l,ot?l:-l).clone()],[R.set(Z,-l,ot?l:-l).clone(),D.set($,-l,ot?-l:l).clone()],[R.set(Z,ot?-l:l,l).clone(),D.set($,ot?l:-l,l).clone()],[R.set(Z,ot?l:-l,-l).clone(),D.set($,ot?-l:l,-l).clone()]];for(let[V,st]of bt)N.addVectors(V,st).multiplyScalar(.5),G.subVectors(st,V).normalize(),F.setFromUnitVectors(I,G),P.position.copy(N),P.quaternion.copy(F),P.scale.set(1,1,1),P.updateMatrix(),b.setMatrixAt(H++,P.matrix)}b.instanceMatrix.needsUpdate=!0,f.add(b);let k=0,K=[[new L(0,l,-l),new L(0,l,l)],[new L(0,-l,-l),new L(0,-l,l)],[new L(0,-l,l),new L(0,l,l)],[new L(0,-l,-l),new L(0,l,-l)]];for(let B of _)for(let[Z,$]of K)N.addVectors(Z,$).multiplyScalar(.5),N.x=B,G.subVectors($,Z).normalize(),F.setFromUnitVectors(I,G),P.position.copy(N),P.quaternion.copy(F),P.scale.set(1,1,1),P.updateMatrix(),M.setMatrixAt(k++,P.matrix);if(M.instanceMatrix.needsUpdate=!0,f.add(M),_.length>0){let B=this.track(new It(d*1.28,d*1.28,.075,8,1));B.rotateZ(Math.PI*.5);let Z=new an(B,i,_.length*4),$=0;for(let ot of _)for(let[bt,V]of v)P.position.set(ot,bt,V),P.quaternion.identity(),P.scale.set(1,1,1),P.updateMatrix(),Z.setMatrixAt($++,P.matrix);Z.instanceMatrix.needsUpdate=!0,f.add(Z)}if(t.orientation==="z")f.rotation.y=Math.PI*.5;else if(t.orientation==="vertical"){f.rotation.z=Math.PI*.5;let B=this.track(new Mt(.74,.028,.74)),Z=new W(B,n);Z.position.set(0,-u*.5+.014,0);let $=this.track(new Mt(.76,.01,.76)),ot=new W($,i);ot.position.set(0,-u*.5+.005,0);let bt=this.track(new Mt(.38,.022,.38)),V=new W(bt,n);V.position.set(0,u*.5+.011,0),a.add(Z,ot,V)}return a.add(f),o.add(a),t.orientation!=="vertical"&&this.addWorldHoistDrops(o,t,l,n,r,!0),o}addWorldHoistDrops(t,e,i,n,r,o){let a=Math.max(.08,r-(e.position[1]+i));if(a<=.09)return;let c=Math.max(.5,e.length),l=e.orientation==="z"?new L(0,0,1):new L(1,0,0);if(e.rotation){let f=new oe(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]);l.applyQuaternion(f)}let d=this.track(new It(.008,.008,a,6,1)),h=o?this.track(new It(.065,.065,.22,8,1)):null,u=c>=7?[-.42,0,.42]:[-.36,.36];for(let f of u){let m=l.clone().multiplyScalar(f*c),v=new W(d,n);if(v.position.set(m.x,i+a*.5+m.y,m.z),t.add(v),h&&a>.35){let g=new W(h,n);g.position.set(m.x,i+.14+m.y,m.z),t.add(g)}}}buildStageDeck(t,e,i){let n=new se,r=this.createStageMaterial({color:2369586,roughness:.58,metalness:.08}),o=this.createStageMaterial({color:1580068,roughness:.78,metalness:.06}),a=this.createStageMaterial({color:10135226,roughness:.28,metalness:.82}),c=Math.min(.11,e*.35),l=Math.max(.02,e-c),d=this.track(new Mt(t-.06,l,i-.06)),h=new W(d,o);h.position.y=l*.5,n.add(h);let u=this.track(new Mt(t,c,i)),f=new W(u,r);f.position.y=e-c*.5,n.add(f);let m=Math.min(.055,c*.65),v=.024,g=this.track(new Mt(t+v*2,m,v)),p=this.track(new Mt(v,m,i)),y=new W(g,a);y.position.set(0,e-m*.5,-i*.5-v*.5);let E=new W(g,a);E.position.set(0,e-m*.5,i*.5+v*.5);let b=new W(p,a);b.position.set(-t*.5-v*.5,e-m*.5,0);let w=new W(p,a);if(w.position.set(t*.5+v*.5,e-m*.5,0),n.add(y,E,b,w),e>=.32&&t>=2.2){let _=e>=.65?3:2,x=Math.min(1.6,t*.28),M=.3;for(let P=0;P<_;P++){let R=e*((_-P)/(_+1)),D=this.track(new Mt(x,R,M)),N=new W(D,r);N.position.set(0,R*.5,-i*.5-M*(P+.5));let G=this.track(new Mt(x+.01,.022,.022)),I=new W(G,a);I.position.set(0,R-.011,-i*.5-M*(P+1)),n.add(N,I)}}return n}buildDjBooth(t,e,i,n){let r=new se,o=this.createStageMaterial({color:1975086,roughness:.46,metalness:.18}),a=this.createStageMaterial({color:2896706,roughness:.32,metalness:.32}),c=this.createStageMaterial({color:9082797,roughness:.26,metalness:.78}),l=this.track(new Ce({color:6058900})),d=Math.max(.4,e-.06),h=this.track(new Mt(t,d,i)),u=new W(h,o);u.position.y=d*.5,r.add(u);let f=Math.max(4,Math.min(10,Math.round(t*2.5))),m=this.track(new Mt(.04,d*.76,.025));for(let x=0;x<f;x++){let M=f===1?.5:x/(f-1),P=-(t*.42)+M*(t*.84),R=new W(m,a);R.position.set(P,d*.48,-i*.5-.01),r.add(R)}let v=this.track(new Mt(t+.12,.06,i+.1)),g=new W(v,a);g.position.y=d+.03,r.add(g);let p=this.track(new Mt(t*.92,.036,.03)),y=new W(p,c);y.position.set(0,d-.08,-i*.5-.015),r.add(y);let E=this.track(new Mt(t*.88,.014,.015)),b=new W(E,l);b.position.set(0,d-.01,-i*.5-.01),r.add(b);let w=this.track(new Mt(Math.min(1.1,t*.42),.055,Math.min(.45,i*.5))),_=new W(w,o);if(_.position.set(0,d+.085,.02),r.add(_),n){let x=t*.5+.72,M=this.track(new Mt(.52,.62,.56)),P=this.track(new It(.018,.018,.75,8,1)),R=this.track(new Mt(.38,.62,.36)),D=this.track(new Mt(.34,.54,.02)),N=this.createStageMaterial({color:3291463,roughness:.42,metalness:.62});for(let G of[-1,1]){let I=G*x,F=new W(M,o);F.position.set(I,.31,.04);let H=new W(P,c);H.position.set(I,.62+.375,.04);let k=new W(R,o);k.position.set(I,.62+.75+.31,.04);let K=new W(D,N);K.position.set(I,.62+.75+.31,.04-.185),r.add(F,H,k,K)}}return r}buildTable(t,e,i,n,r,o){let a=new se;if(t){let c=e*.5,l=this.track(new It(c*.94,c*1,i-.04,22,1)),d=new W(l,r);d.position.y=(i-.04)*.5;let h=this.track(new It(c,c*.98,.05,22,1)),u=new W(h,o);u.position.y=i-.025,a.add(d,u)}else{let c=this.track(new Mt(e-.04,i-.04,n-.04)),l=new W(c,r);l.position.y=(i-.04)*.5;let d=this.track(new Mt(e,.05,n)),h=new W(d,o);h.position.y=i-.025,a.add(l,h)}return a}buildCustomProps(t){let e=this.createStageMaterial({color:2238258,roughness:.48,metalness:.18}),i=this.createStageMaterial({color:5002340,roughness:.84,metalness:.02}),n=this.createStageMaterial({color:6055288,roughness:.72,metalness:.04});for(let r of t){let o;if(r.kind==="stage")o=this.buildStageDeck(r.width,r.height,r.depth),o.position.set(r.position[0],r.position[1],r.position[2]);else if(r.kind==="dj_booth")o=this.buildDjBooth(r.width,r.height,r.depth,!1),o.position.set(r.position[0],r.position[1],r.position[2]);else if(r.kind==="table_round"||r.kind==="table_rect")o=this.buildTable(r.kind==="table_round",r.width,r.height,r.depth,i,n),o.position.set(r.position[0],r.position[1],r.position[2]);else{let a=this.track(new Mt(r.width,r.height,r.depth)),c=new W(a,e);c.position.set(r.position[0],r.position[1]+r.height*.5,r.position[2]),o=c}r.rotationY&&(o.rotation.y=r.rotationY),o.name=r.name,this.contentGroup.add(o),this.shadowCasters.push(o)}}buildDefaultBanquetProps(t){let e=t.length*.5,i=!!(t.stageWidth&&t.stageLength),n=.36,r=Math.min(3.4,Math.max(2,t.length*.14)),o=Math.min(9.6,Math.max(4.4,t.width*.48)),a=e-r*.5-.18,c=0;if(!i&&t.length>=10&&t.width>=6){let m=this.buildStageDeck(o,n,r);m.position.set(0,0,a),m.name="DefaultStage",this.contentGroup.add(m),this.shadowCasters.push(m),c=n}let l=this.buildDjBooth(2.9,1.12,.92,!0);l.name="DjBooth",l.position.set(0,c,a-.12),this.contentGroup.add(l),this.shadowCasters.push(l);let d=this.createStageMaterial({color:2501688,roughness:.84,metalness:.02}),h=this.createStageMaterial({color:3357514,roughness:.72,metalness:.04}),u=Math.max(t.danceFloorWidth*.5+1.8,t.width*.36),f=[[-u,-4.5],[-u,1.5],[u,-4.5],[u,1.5]];for(let[m,v]of f){if(Math.abs(m)>t.width*.5-1.2||Math.abs(v)>t.length*.5-2.2)continue;let g=this.buildTable(!0,1.68,.76,1.68,d,h);g.position.set(m,0,v),this.contentGroup.add(g),this.shadowCasters.push(g)}if(t.length>=16){let m=this.buildTable(!1,2,.78,.82,d,h);m.position.set(0,0,-Math.min(7.8,t.length*.35)),this.contentGroup.add(m),this.shadowCasters.push(m)}}buildSetupGuides(t,e,i){let n=Math.ceil(Math.max(t.width,t.length)),r=new cr(n,n,8702998,3162202);r.position.y=.016,this.setupGuidesGroup.add(r);let o=this.track(new Ce({color:10741301,side:Ue})),a=this.track(new ge(.14,1.6)),c=new W(a,o);c.rotation.x=-Math.PI*.5,c.position.set(0,.022,.8);let l=this.track(new ln(.28,.55,3));l.rotateX(Math.PI*.5);let d=new W(l,o);d.position.set(0,.026,1.85),this.setupGuidesGroup.add(c,d);let h=this.track(new ei({color:3718648,transparent:!0,opacity:.8}));for(let u of e){if(u.orientation==="vertical")continue;let f=u.length*.5,m=u.orientation==="x"?new L(f,0,0):new L(0,0,f);u.rotation&&m.applyQuaternion(new oe(u.rotation[0],u.rotation[1],u.rotation[2],u.rotation[3]));let v=new L(u.position[0],u.position[1]-u.size*.5,u.position[2]),g=[v.clone().sub(m),v.clone().add(m)],p=this.track(new he().setFromPoints(g));this.setupGuidesGroup.add(new $e(p,h))}if(i.length>0){let u=this.track(new Gn(.18,.24,18)),f=this.track(new Ce({color:16096779,side:Ue}));for(let m of i){let v=new W(u,f);v.rotation.x=-Math.PI*.5,v.position.set(m.position[0],m.position[1]+.022,m.position[2]),this.setupGuidesGroup.add(v)}}}};var Jx=1e4,Xa=class{constructor(t){A(this,"callbacks");A(this,"socket",null);A(this,"heartbeatTimer",null);A(this,"active",!0);A(this,"wantsStream",!1);A(this,"closedManually",!1);A(this,"activeGeneration",null);A(this,"activePatchRevision",null);A(this,"latestSnapshot",null);A(this,"lastFrameReceivedMs",0);A(this,"currentSource","player");A(this,"lastClockMs",0);this.callbacks=t}getLastFrameAgeMs(){return this.lastFrameReceivedMs===0?-1:Math.max(0,Math.round(performance.now()-this.lastFrameReceivedMs))}getSourceName(){return this.currentSource}getActiveGeneration(){return this.activeGeneration}getLastClockMs(){return this.lastClockMs}isConnected(){return this.socket!==null&&this.socket.readyState===WebSocket.OPEN}open(t){if(this.closeSocketOnly(!0),this.wantsStream=!0,this.closedManually=!1,!this.active)return;let e;try{let n=new URL(t,window.location.origin);if(window.location.origin&&window.location.origin!=="null"&&n.origin!==window.location.origin){this.callbacks.onError("Rejected cross-origin visualiser stream path");return}n.protocol=n.protocol==="https:"?"wss:":"ws:",e=n.toString()}catch{this.callbacks.onError("Invalid visualiser stream path");return}this.callbacks.onStatus("connecting",this.currentSource);let i=new WebSocket(e);i.binaryType="arraybuffer",this.socket=i,i.onopen=()=>{this.socket===i&&(this.callbacks.onStatus("connected",this.currentSource),this.startHeartbeat())},i.onmessage=n=>{this.socket===i&&(n.data instanceof ArrayBuffer?this.handleBinarySnapshot(n.data):typeof n.data=="string"&&this.handleTextMessage(n.data))},i.onerror=()=>{this.socket===i&&this.callbacks.onError("Visualiser stream connection error")},i.onclose=()=>{this.socket===i&&(this.stopHeartbeat(),this.socket=null,this.callbacks.onStatus("disconnected",this.currentSource),!this.closedManually&&this.active&&this.wantsStream&&this.callbacks.onTicketNeeded())}}close(){this.wantsStream=!1,this.closeSocketOnly(!0),this.callbacks.onStatus("disconnected",this.currentSource)}setActive(t){this.active!==t&&(this.active=t,t?this.wantsStream&&!this.socket&&this.callbacks.onTicketNeeded():this.closeSocketOnly(!0))}takeLatestSnapshot(){let t=this.latestSnapshot;return t?(this.latestSnapshot=null,t):null}closeSocketOnly(t){if(this.closedManually=t,this.stopHeartbeat(),this.latestSnapshot=null,this.socket){let e=this.socket;this.socket=null;try{e.close()}catch{}}}startHeartbeat(){this.stopHeartbeat(),this.heartbeatTimer=window.setInterval(()=>{this.active&&this.socket&&this.socket.readyState===WebSocket.OPEN&&this.sendJson({type:"ping"})},Jx)}stopHeartbeat(){this.heartbeatTimer!==null&&(window.clearInterval(this.heartbeatTimer),this.heartbeatTimer=null)}handleTextMessage(t){let e;try{e=JSON.parse(t)}catch{this.callbacks.onError("Malformed JSON control frame on stream");return}let i=e.type;if(i==="hello"){typeof e.source=="string"&&(this.currentSource=e.source),this.callbacks.onStatus("connected",this.currentSource);return}if(i==="scene"&&e.version===1&&e.scene){let n=e;this.activeGeneration=n.generation,this.activePatchRevision=n.patchRevision,this.latestSnapshot=null,this.callbacks.onScene(n),this.sendJson({type:"scene.ack",generation:n.generation,patchRevision:n.patchRevision});return}if(i==="status"){let n=e.state,r=typeof e.message=="string"?e.message:void 0;(n==="idle"||n==="live"||n==="patchMismatch"||n==="outputLost")&&this.callbacks.onStatus(n,this.currentSource,r);return}i==="error"&&typeof e.message=="string"&&this.callbacks.onError(e.message)}handleBinarySnapshot(t){if(!this.active)return;let e=td(t);if(!e){this.callbacks.onError("Malformed binary visualiser snapshot");return}this.activeGeneration===null||e.header.generation!==this.activeGeneration||this.activePatchRevision!==null&&e.header.patchRevision!==this.activePatchRevision||(this.latestSnapshot=e,this.lastClockMs=e.header.clockMs,this.lastFrameReceivedMs=performance.now(),this.sendJson({type:"frame.ack",generation:e.header.generation,sequence:e.header.sequence}))}sendJson(t){if(!(!this.socket||this.socket.readyState!==WebSocket.OPEN))try{this.socket.send(JSON.stringify(t))}catch{}}};var Lc=3.2808399;function cd(s,t,e,i=540,n=270){let r=e[0]-s[0],o=e[1]-s[1],a=e[2]-s[2];if(Math.hypot(r,o,a)<1e-5)return{panRad:0,tiltRad:0,panDeg:0,tiltDeg:0,inRange:!0};let l=new oe(-t[0],-t[1],-t[2],t[3]).normalize(),d=new L(r,o,a).applyQuaternion(l),h=Math.hypot(d.x,d.z),u=h<1e-6?0:Math.atan2(d.x,d.z)*180/Math.PI,f=Math.atan2(h,-d.y)*180/Math.PI,m=u>0?u-180:u+180,v=-f,g=Math.max(1,i*.5),p=Math.max(1,n*.5),y=(_,x)=>Math.abs(_)<=g+.001&&Math.abs(x)<=p+.001,E=u,b=f,w=y(u,f);return y(m,v)&&(!w||Math.abs(m)<Math.abs(u))&&(E=m,b=v,w=!0),w||(E=Math.max(-g,Math.min(g,E)),b=Math.max(-p,Math.min(p,b))),{panRad:E*Math.PI/180,tiltRad:b*Math.PI/180,panDeg:E,tiltDeg:b,inRange:w}}function jx(s,t){let e=s.toLowerCase();return e.includes("floor")?"floor":e.includes("stage")?"stage":e.includes("wall")||e.includes("pilaster")?"wall":e.includes("ceiling")?"ceiling":e.includes("truss")||e.includes("totem")||e.includes("pipe")?"structure":e.includes("booth")||e.includes("table")||e.includes("speaker")?"prop":t[1]>.72?"floor":t[1]<-.72?"ceiling":"wall"}var qa=class{constructor(t,e,i,n){A(this,"group",new se);A(this,"canvas");A(this,"camera");A(this,"callbacks");A(this,"readoutEl");A(this,"raycaster",new hn);A(this,"ndc",new Rt);A(this,"reticleGroup",new se);A(this,"outerRing");A(this,"dropLine");A(this,"dropPositions",new Float32Array(6));A(this,"guideLines");A(this,"guidePositions",new Float32Array(384));A(this,"tmpNormMat",new Ot);A(this,"tmpNormal",new L);A(this,"tmpUp",new L(0,0,1));A(this,"tmpQuat",new oe);A(this,"enabled",!1);A(this,"activeTarget",null);A(this,"activeSurface","floor");A(this,"activePointerIds",new Set);A(this,"downPointerId",null);A(this,"downX",0);A(this,"downY",0);A(this,"hadMultiTouch",!1);A(this,"pulseTime",0);A(this,"onDownBound");A(this,"onUpBound");A(this,"onCancelBound");this.canvas=t,this.camera=e,this.readoutEl=i,this.callbacks=n,this.group.name="AimToolGroup";let r=new Ce({color:10741301,transparent:!0,opacity:.92,side:Ue,depthTest:!1}),o=new Ce({color:16252647,transparent:!0,opacity:.95,side:Ue,depthTest:!1});this.outerRing=new W(new Gn(.16,.21,32),r);let a=new W(new sr(.036,16),o),c=new Float32Array([-.32,0,0,-.1,0,0,.1,0,0,.32,0,0,0,-.32,0,0,-.1,0,0,.1,0,0,.32,0]),l=new he;l.setAttribute("position",new Fe(c,3));let d=new ei({color:10741301,transparent:!0,opacity:.92,depthTest:!1}),h=new Li(l,d);this.reticleGroup.add(this.outerRing,a,h),this.reticleGroup.renderOrder=998,this.reticleGroup.visible=!1,this.group.add(this.reticleGroup);let u=new he;u.setAttribute("position",new Fe(this.dropPositions,3));let f=new ei({color:10741301,transparent:!0,opacity:.45,depthTest:!0});this.dropLine=new $e(u,f),this.dropLine.visible=!1,this.group.add(this.dropLine);let m=new he;m.setAttribute("position",new Fe(this.guidePositions,3));let v=new ei({color:12513892,transparent:!0,opacity:.38,depthTest:!0});this.guideLines=new Li(m,v),this.guideLines.frustumCulled=!1,this.guideLines.visible=!1,this.group.add(this.guideLines),this.onDownBound=g=>this.handlePointerDown(g),this.onUpBound=g=>this.handlePointerUp(g),this.onCancelBound=g=>this.handlePointerCancel(g),this.canvas.addEventListener("pointerdown",this.onDownBound),this.canvas.addEventListener("pointerup",this.onUpBound),this.canvas.addEventListener("pointercancel",this.onCancelBound)}setEnabled(t){this.enabled=t,this.canvas.style.cursor=t?"crosshair":"",t?this.updateReadout():this.clearTarget()}isEnabled(){return this.enabled}getTarget(){return this.activeTarget?[...this.activeTarget]:null}setTarget(t,e=[0,1,0],i="floor"){if(!t){this.clearTarget();return}this.activeTarget=[t[0],t[1],t[2]],this.activeSurface=i,this.tmpNormal.set(e[0],e[1],e[2]).normalize(),this.tmpNormal.lengthSq()<1e-4&&this.tmpNormal.set(0,1,0),this.reticleGroup.position.set(t[0],t[1],t[2]).addScaledVector(this.tmpNormal,.02),this.tmpQuat.setFromUnitVectors(this.tmpUp,this.tmpNormal),this.reticleGroup.quaternion.copy(this.tmpQuat),this.reticleGroup.visible=!0,t[1]>.08?(this.dropPositions[0]=t[0],this.dropPositions[1]=t[1],this.dropPositions[2]=t[2],this.dropPositions[3]=t[0],this.dropPositions[4]=.015,this.dropPositions[5]=t[2],this.dropLine.geometry.attributes.position.needsUpdate=!0,this.dropLine.visible=!0):this.dropLine.visible=!1,this.refreshGuideLines(),this.updateReadout()}clearTarget(){this.activeTarget=null,this.reticleGroup.visible=!1,this.dropLine.visible=!1,this.guideLines.visible=!1,this.updateReadout()}update(t){if(!this.activeTarget)return;this.pulseTime+=t;let e=1+.09*Math.sin(this.pulseTime*4.5);this.outerRing.scale.set(e,e,1),this.refreshGuideLines()}raycastAtClientPoint(t,e){let i=this.canvas.getBoundingClientRect();if(i.width<=0||i.height<=0)return null;this.ndc.x=(t-i.left)/i.width*2-1,this.ndc.y=-((e-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let n=this.callbacks.getAimableObjects(),r=this.raycaster.intersectObjects(n,!0);for(let o of r){if(!(o.object instanceof W)||!o.object.visible)continue;let a=this.resolveNamedObject(o.object),c=a.toLowerCase();if(c.includes("floorscale")||c.includes("reflection")||c.includes("setupguides"))continue;let l=new L(0,1,0);o.face&&(this.tmpNormMat.getNormalMatrix(o.object.matrixWorld),l.copy(o.face.normal).applyMatrix3(this.tmpNormMat).normalize());let d=[Number(o.point.x.toFixed(3)),Number(Math.max(0,o.point.y).toFixed(3)),Number(o.point.z.toFixed(3))],h=[Number(l.x.toFixed(4)),Number(l.y.toFixed(4)),Number(l.z.toFixed(4))],u=jx(a,h);return{target:d,normal:h,surface:u,objectName:a}}return null}dispose(){this.canvas.removeEventListener("pointerdown",this.onDownBound),this.canvas.removeEventListener("pointerup",this.onUpBound),this.canvas.removeEventListener("pointercancel",this.onCancelBound),this.canvas.style.cursor="",this.group.traverse(t=>{(t instanceof W||t instanceof $e||t instanceof Li)&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}resolveNamedObject(t){let e=t;for(;e;){if(e.name&&e.name!=="VenueContent"&&e.name!=="VenueScene")return e.name;e=e.parent}return""}refreshGuideLines(){if(!this.activeTarget){this.guideLines.visible=!1;return}let t=this.callbacks.getSelectedFixtures(),e=Math.min(64,t.length);if(e===0){this.guideLines.visible=!1;return}let[i,n,r]=this.activeTarget;for(let o=0;o<e;o++){let a=t[o],c=o*6;this.guidePositions[c+0]=a.worldPos.x,this.guidePositions[c+1]=a.worldPos.y,this.guidePositions[c+2]=a.worldPos.z,this.guidePositions[c+3]=i,this.guidePositions[c+4]=n,this.guidePositions[c+5]=r}this.guideLines.geometry.setDrawRange(0,e*2),this.guideLines.geometry.attributes.position.needsUpdate=!0,this.guideLines.visible=!0}updateReadout(){if(!this.readoutEl)return;if(!this.enabled&&!this.activeTarget){this.readoutEl.style.display="none";return}let t=this.callbacks.getSelectedFixtures().length;if(this.readoutEl.style.display="block",!this.activeTarget){this.readoutEl.textContent=t>0?`Aim mode (${t} selected): click or tap floor, wall, or stage`:"Aim mode: select fixtures, then click or tap a surface to aim";return}let[e,i,n]=this.activeTarget,r=(e*Lc).toFixed(1),o=(i*Lc).toFixed(1),a=(n*Lc).toFixed(1),c=this.activeSurface[0].toUpperCase()+this.activeSurface.slice(1),l=t>0?`${t} head${t===1?"":"s"}`:"no heads selected";this.readoutEl.textContent=`Aim ${c}: ${r} ft, ${o} ft, ${a} ft (${l})`}handlePointerDown(t){if(!(t.button!==0&&t.pointerType==="mouse")){if(this.activePointerIds.add(t.pointerId),this.activePointerIds.size>1){this.hadMultiTouch=!0,this.downPointerId=null;return}this.hadMultiTouch=!1,this.downPointerId=t.pointerId,this.downX=t.clientX,this.downY=t.clientY}}handlePointerCancel(t){this.activePointerIds.delete(t.pointerId),this.downPointerId===t.pointerId&&(this.downPointerId=null)}handlePointerUp(t){this.activePointerIds.delete(t.pointerId);let e=this.downPointerId===t.pointerId;if(this.downPointerId=null,!e||this.hadMultiTouch||t.button!==0&&t.pointerType==="mouse")return;let i=Math.hypot(t.clientX-this.downX,t.clientY-this.downY),n=t.pointerType==="touch"?12:7;if(i>n||!(this.enabled||t.altKey&&t.pointerType==="mouse"))return;let o=this.canvas.getBoundingClientRect();if(o.width>0&&o.height>0&&!t.altKey&&(this.ndc.x=(t.clientX-o.left)/o.width*2-1,this.ndc.y=-((t.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.intersectObjects(this.callbacks.getFixtureObjects(),!0).filter(l=>l.object instanceof W&&l.object.visible).length>0))return;let a=this.raycastAtClientPoint(t.clientX,t.clientY);a&&(this.setTarget(a.target,a.normal,a.surface),this.callbacks.onAim(a,!0))}};function hd(s,t,e,i,n){return{version:1,target:[s[0],s[1],s[2]],fixtures:t.map(r=>({fixtureId:r.fixtureId,member:r.member})),commit:e,venueId:i??null,rigId:n??null}}var ud={type:"change"},Fc={type:"start"},fd={type:"end"},Ya=new bn,dd=new ui,Qx=Math.cos(70*te.DEG2RAD),Xe=new L,yi=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dc=1e-6,Za=class extends Xn{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:An.ROTATE,MIDDLE:An.DOLLY,RIGHT:An.PAN},this.touches={ONE:Cn.ROTATE,TWO:Cn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new oe,this._lastTargetPosition=new L,this._quat=new oe().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new As,this._sphericalDelta=new As,this._scale=1,this._panOffset=new L,this._rotateStart=new Rt,this._rotateEnd=new Rt,this._rotateDelta=new Rt,this._panStart=new Rt,this._panEnd=new Rt,this._panDelta=new Rt,this._dollyStart=new Rt,this._dollyEnd=new Rt,this._dollyDelta=new Rt,this._dollyDirection=new L,this._mouse=new Rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ev.bind(this),this._onPointerDown=tv.bind(this),this._onPointerUp=iv.bind(this),this._onContextMenu=cv.bind(this),this._onMouseWheel=rv.bind(this),this._onKeyDown=ov.bind(this),this._onTouchStart=av.bind(this),this._onTouchMove=lv.bind(this),this._onMouseDown=nv.bind(this),this._onMouseMove=sv.bind(this),this._interceptControlDown=hv.bind(this),this._interceptControlUp=uv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ue.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ud),this.update(),this.state=ue.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Xe.copy(e).sub(this.target),Xe.applyQuaternion(this._quat),this._spherical.setFromVector3(Xe),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=yi:i>Math.PI&&(i-=yi),n<-Math.PI?n+=yi:n>Math.PI&&(n-=yi),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xe.setFromSpherical(this._spherical),Xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Xe.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ya.origin.copy(this.object.position),Ya.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ya.direction))<Qx?this.object.lookAt(this.target):(dd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ya.intersectPlane(dd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Dc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dc||this._lastTargetPosition.distanceToSquared(this.target)>Dc?(this.dispatchEvent(ud),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yi/60*this.autoRotateSpeed*t:yi/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xe.setFromMatrixColumn(e,0),Xe.multiplyScalar(-t),this._panOffset.add(Xe)}_panUp(t,e){this.screenSpacePanning===!0?Xe.setFromMatrixColumn(e,1):(Xe.setFromMatrixColumn(e,0),Xe.crossVectors(this.object.up,Xe)),Xe.multiplyScalar(t),this._panOffset.add(Xe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;Xe.copy(n).sub(this.target);let r=Xe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=n/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/e.clientHeight),this._rotateUp(yi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yi*this._rotateDelta.x/e.clientHeight),this._rotateUp(yi*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,r=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function tv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ev(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function iv(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fd),this.state=ue.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function nv(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case An.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ue.DOLLY;break;case An.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ue.ROTATE}break;case An.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Fc)}function sv(s){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function rv(s){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(s.preventDefault(),this.dispatchEvent(Fc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(fd))}function ov(s){this.enabled!==!1&&this._handleKeyDown(s)}function av(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Cn.ROTATE:if(this.enableRotate===!1){this.state=ue.NONE;break}this._handleTouchStartRotate(s),this.state=ue.TOUCH_ROTATE;break;case Cn.PAN:if(this.enablePan===!1){this.state=ue.NONE;break}this._handleTouchStartPan(s),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case Cn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ue.TOUCH_DOLLY_PAN;break;case Cn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Fc)}function lv(s){switch(this._trackPointer(s),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ue.NONE}}function cv(s){this.enabled!==!1&&s.preventDefault()}function hv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function uv(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ka=class{constructor(t,e){A(this,"camera");A(this,"controls");A(this,"bounds",{minX:-9,maxX:9,minY:0,maxY:4.5,minZ:-12,maxZ:12});A(this,"transition",null);A(this,"namedCameras",[]);A(this,"tmpBox",new Ii);A(this,"tmpCenter",new L);A(this,"tmpSize",new L);A(this,"tmpDir",new L);this.camera=new Ge(50,Math.max(.1,e),.12,85),this.camera.position.set(0,3.2,-10.5),this.controls=new Za(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.1,this.controls.enablePan=!0,this.controls.screenSpacePanning=!0,this.controls.rotateSpeed=.72,this.controls.panSpeed=.75,this.controls.zoomSpeed=.9,this.controls.minDistance=1.2,this.controls.maxDistance=30,this.controls.maxPolarAngle=Math.PI*.495,this.controls.minPolarAngle=.04,this.controls.target.set(0,1.55,2.2),this.controls.addEventListener("start",()=>{this.transition=null}),this.controls.update()}setRoomBounds(t){this.bounds={...t};let e=Math.hypot(t.maxX-t.minX,t.maxZ-t.minZ);this.controls.maxDistance=Math.max(16,e*1.15),this.applyPreset("home",!1)}resize(t,e){this.camera.aspect=Math.max(.1,t/Math.max(1,e)),this.camera.updateProjectionMatrix()}setNamedCameras(t){this.namedCameras=t}applyNamedCamera(t,e=!0){let i=t.toLowerCase(),n=this.namedCameras.find(a=>a.id.toLowerCase()===i||a.name.toLowerCase()===i);if(!n)return!1;let r=new L(...n.position),o=new L(...n.target);return n.fovDeg>=15&&n.fovDeg<=100&&(this.camera.fov=n.fovDeg,this.camera.updateProjectionMatrix()),e?(this.transition={startPos:this.camera.position.clone(),endPos:r,startTarget:this.controls.target.clone(),endTarget:o,elapsed:0,duration:.36},!0):(this.transition=null,this.camera.position.copy(r),this.controls.target.copy(o),this.clampBounds(),this.controls.update(),!0)}applyPreset(t,e=!0,i){let n=this.bounds,r=n.maxX-n.minX,o=n.maxZ-n.minZ,a=n.maxY-n.minY,c=new L,l=new L;switch(t){case"home":{c.set(0,Math.min(a-.85,3.35),-o*.44),l.set(0,1.45,o*.1);break}case"top":{let d=Math.max(r,o);c.set(0,Math.max(14,d*.95),-.05),l.set(0,.2,0);break}case"front":{c.set(0,a*.48,-o*.47),l.set(0,a*.44,o*.2);break}case"side":{c.set(-r*.62,a*.56,0),l.set(0,a*.42,.5);break}case"fit":{if(i&&i.length>0){this.tmpBox.makeEmpty();for(let f of i)this.tmpBox.expandByObject(f);this.tmpBox.getCenter(this.tmpCenter),this.tmpBox.getSize(this.tmpSize);let d=Math.max(2,Math.hypot(this.tmpSize.x,this.tmpSize.y,this.tmpSize.z)*.55),h=te.degToRad(this.camera.fov),u=Math.min(this.controls.maxDistance*.85,d/Math.sin(h*.5)*1.15);this.tmpDir.subVectors(this.camera.position,this.controls.target).normalize(),this.tmpDir.lengthSq()<.01&&this.tmpDir.set(0,.35,-.93).normalize(),l.copy(this.tmpCenter),c.copy(this.tmpCenter).addScaledVector(this.tmpDir,u),c.y=Math.max(.8,c.y)}else c.set(-r*.36,a*.78,-o*.42),l.set(0,1.5,1);break}}if(!e){this.transition=null,this.camera.position.copy(c),this.controls.target.copy(l),this.clampBounds(),this.controls.update();return}this.transition={startPos:this.camera.position.clone(),endPos:c,startTarget:this.controls.target.clone(),endTarget:l,elapsed:0,duration:.36}}update(t){if(this.transition){this.transition.elapsed+=t;let e=Math.min(1,this.transition.elapsed/this.transition.duration),i=1-Math.pow(1-e,3);this.camera.position.lerpVectors(this.transition.startPos,this.transition.endPos,i),this.controls.target.lerpVectors(this.transition.startTarget,this.transition.endTarget,i),e>=1&&(this.transition=null)}this.controls.update(),this.clampBounds()}dispose(){this.controls.dispose()}clampBounds(){let t=this.bounds,e=.5;this.controls.target.x=te.clamp(this.controls.target.x,t.minX+e,t.maxX-e),this.controls.target.y=te.clamp(this.controls.target.y,t.minY+.1,t.maxY-.3),this.controls.target.z=te.clamp(this.controls.target.z,t.minZ+e,t.maxZ-e);let i=(t.maxX-t.minX)*.35,n=(t.maxZ-t.minZ)*.35;this.camera.position.x=te.clamp(this.camera.position.x,t.minX-i,t.maxX+i),this.camera.position.y=te.clamp(this.camera.position.y,t.minY+.3,Math.max(24,t.maxY*5)),this.camera.position.z=te.clamp(this.camera.position.z,t.minZ-n,t.maxZ+n)}};var dv=5,$a=class{constructor(t,e,i,n){A(this,"canvas");A(this,"camera");A(this,"getPickables");A(this,"onPick");A(this,"raycaster",new hn);A(this,"ndc",new Rt);A(this,"downX",0);A(this,"downY",0);A(this,"pointerDown",!1);A(this,"enabled",!0);A(this,"onPointerDownBound");A(this,"onPointerUpBound");this.canvas=t,this.camera=e,this.getPickables=i,this.onPick=n,this.onPointerDownBound=r=>{!this.enabled||r.button!==0||(this.pointerDown=!0,this.downX=r.clientX,this.downY=r.clientY)},this.onPointerUpBound=r=>{!this.enabled||!this.pointerDown||r.button!==0||(this.pointerDown=!1,r.altKey)||Math.hypot(r.clientX-this.downX,r.clientY-this.downY)>dv||this.pickAtClientCoords(r.clientX,r.clientY,r.shiftKey||r.ctrlKey||r.metaKey)},this.canvas.addEventListener("pointerdown",this.onPointerDownBound),this.canvas.addEventListener("pointerup",this.onPointerUpBound)}setEnabled(t){this.enabled=t}pickAtClientCoords(t,e,i){let n=this.canvas.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;this.ndc.x=(t-n.left)/n.width*2-1,this.ndc.y=-((e-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let r=this.raycaster.intersectObjects(this.getPickables(),!0);for(let o of r){if(!(o.object instanceof W)||!o.object.visible)continue;let a=this.findFixtureKey(o.object);if(a)return this.onPick(a.fixtureId,a.member,i),a}return null}dispose(){this.canvas.removeEventListener("pointerdown",this.onPointerDownBound),this.canvas.removeEventListener("pointerup",this.onPointerUpBound)}findFixtureKey(t){let e=t;for(;e;){let i=e.userData?.fixtureKey;if(i&&typeof i.fixtureId=="string")return i;e=e.parent}return null}};var ts=new hn,Le=new L,Fn=new L,Re=new oe,pd={X:new L(1,0,0),Y:new L(0,1,0),Z:new L(0,0,1)},Nc={type:"change"},md={type:"mouseDown",mode:null},gd={type:"mouseUp",mode:null},xd={type:"objectChange"},el=class extends Xn{constructor(t,e=null){super(void 0,e);let i=new Bc(this);this._root=i;let n=new Oc;this._gizmo=n,i.add(n);let r=new Hc;this._plane=r,i.add(r);let o=this;function a(E,b){let w=b;Object.defineProperty(o,E,{get:function(){return w!==void 0?w:b},set:function(_){w!==_&&(w=_,r[E]=_,n[E]=_,o.dispatchEvent({type:E+"-changed",value:_}),o.dispatchEvent(Nc))}}),o[E]=b,r[E]=b,n[E]=b}a("camera",t),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let c=new L,l=new L,d=new oe,h=new oe,u=new L,f=new oe,m=new L,v=new L,g=new L,p=0,y=new L;a("worldPosition",c),a("worldPositionStart",l),a("worldQuaternion",d),a("worldQuaternionStart",h),a("cameraPosition",u),a("cameraQuaternion",f),a("pointStart",m),a("pointEnd",v),a("rotationAxis",g),a("rotationAngle",p),a("eye",y),this._offset=new L,this._startNorm=new L,this._endNorm=new L,this._cameraScale=new L,this._parentPosition=new L,this._parentQuaternion=new oe,this._parentQuaternionInv=new oe,this._parentScale=new L,this._worldScaleStart=new L,this._worldQuaternionInv=new oe,this._worldScale=new L,this._positionStart=new L,this._quaternionStart=new oe,this._scaleStart=new L,this._getPointer=fv.bind(this),this._onPointerDown=mv.bind(this),this._onPointerHover=pv.bind(this),this._onPointerMove=gv.bind(this),this._onPointerUp=xv.bind(this),e!==null&&this.connect(e)}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(t){if(this.object===void 0||this.dragging===!0)return;t!==null&&ts.setFromCamera(t,this.camera);let e=Uc(this._gizmo.picker[this.mode],ts);e?this.axis=e.object.name:this.axis=null}pointerDown(t){if(!(this.object===void 0||this.dragging===!0||t!=null&&t.button!==0)&&this.axis!==null){t!==null&&ts.setFromCamera(t,this.camera);let e=Uc(this._plane,ts,!0);e&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(e.point).sub(this.worldPositionStart)),this.dragging=!0,md.mode=this.mode,this.dispatchEvent(md)}}pointerMove(t){let e=this.axis,i=this.mode,n=this.object,r=this.space;if(i==="scale"?r="local":(e==="E"||e==="XYZE"||e==="XYZ")&&(r="world"),n===void 0||e===null||this.dragging===!1||t!==null&&t.button!==-1)return;t!==null&&ts.setFromCamera(t,this.camera);let o=Uc(this._plane,ts,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),r==="local"&&e!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),e.indexOf("X")===-1&&(this._offset.x=0),e.indexOf("Y")===-1&&(this._offset.y=0),e.indexOf("Z")===-1&&(this._offset.z=0),r==="local"&&e!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),n.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(r==="local"&&(n.position.applyQuaternion(Re.copy(this._quaternionStart).invert()),e.search("X")!==-1&&(n.position.x=Math.round(n.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(n.position.y=Math.round(n.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(n.position.z=Math.round(n.position.z/this.translationSnap)*this.translationSnap),n.position.applyQuaternion(this._quaternionStart)),r==="world"&&(n.getWorldPosition(Le),e.search("X")!==-1&&(Le.x=Math.round(Le.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(Le.y=Math.round(Le.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(Le.z=Math.round(Le.z/this.translationSnap)*this.translationSnap),n.position.copy(n.parent.worldToLocal(Le)))),n.position.x=Math.max(this.minX,Math.min(this.maxX,n.position.x)),n.position.y=Math.max(this.minY,Math.min(this.maxY,n.position.y)),n.position.z=Math.max(this.minZ,Math.min(this.maxZ,n.position.z));else if(i==="scale"){if(e.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),Fn.set(a,a,a)}else Le.copy(this.pointStart),Fn.copy(this.pointEnd),Le.applyQuaternion(this._worldQuaternionInv),Fn.applyQuaternion(this._worldQuaternionInv),Fn.divide(Le),e.search("X")===-1&&(Fn.x=1),e.search("Y")===-1&&(Fn.y=1),e.search("Z")===-1&&(Fn.z=1);n.scale.copy(this._scaleStart).multiply(Fn),this.scaleSnap&&(e.search("X")!==-1&&(n.scale.x=Math.round(n.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Y")!==-1&&(n.scale.y=Math.round(n.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Z")!==-1&&(n.scale.z=Math.round(n.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(Le.setFromMatrixPosition(this.camera.matrixWorld)),c=!1;e==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(Le.copy(this.rotationAxis).cross(this.eye))*a):(e==="X"||e==="Y"||e==="Z")&&(this.rotationAxis.copy(pd[e]),Le.copy(pd[e]),r==="local"&&Le.applyQuaternion(this.worldQuaternion),Le.cross(this.eye),Le.length()===0?c=!0:this.rotationAngle=this._offset.dot(Le.normalize())*a),(e==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),r==="local"&&e!=="E"&&e!=="XYZE"?(n.quaternion.copy(this._quaternionStart),n.quaternion.multiply(Re.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),n.quaternion.copy(Re.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),n.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Nc),this.dispatchEvent(xd)}}pointerUp(t){t!==null&&t.button!==0||(this.dragging&&this.axis!==null&&(gd.mode=this.mode,this.dispatchEvent(gd)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(t){return this.object=t,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Nc),this.dispatchEvent(xd),this.pointStart.copy(this.pointEnd))}getRaycaster(){return ts}getMode(){return this.mode}setMode(t){this.mode=t}setTranslationSnap(t){this.translationSnap=t}setRotationSnap(t){this.rotationSnap=t}setScaleSnap(t){this.scaleSnap=t}setSize(t){this.size=t}setSpace(t){this.space=t}setColors(t,e,i,n){let r=this._gizmo.materialLib;r.xAxis.color.set(t),r.yAxis.color.set(e),r.zAxis.color.set(i),r.active.color.set(n),r.xAxisTransparent.color.set(t),r.yAxisTransparent.color.set(e),r.zAxisTransparent.color.set(i),r.activeTransparent.color.set(n),r.xAxis._color&&r.xAxis._color.set(t),r.yAxis._color&&r.yAxis._color.set(e),r.zAxis._color&&r.zAxis._color.set(i),r.active._color&&r.active._color.set(n),r.xAxisTransparent._color&&r.xAxisTransparent._color.set(t),r.yAxisTransparent._color&&r.yAxisTransparent._color.set(e),r.zAxisTransparent._color&&r.zAxisTransparent._color.set(i),r.activeTransparent._color&&r.activeTransparent._color.set(n)}};function fv(s){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:s.button};{let t=this.domElement.getBoundingClientRect(),e=this.viewport,i,n,r,o;return e!==null?(i=e.x,n=t.height-e.y-e.w,r=e.z,o=e.w):(i=0,n=0,r=t.width,o=t.height),{x:(s.clientX-t.left-i)/r*2-1,y:-(s.clientY-t.top-n)/o*2+1,button:s.button}}}function pv(s){if(this.enabled)switch(s.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(s));break}}function mv(s){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(s)),this.pointerDown(this._getPointer(s)))}function gv(s){this.enabled&&this.pointerMove(this._getPointer(s))}function xv(s){this.enabled&&(this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(s)))}function Uc(s,t,e){let i=t.intersectObject(s,!0);for(let n=0;n<i.length;n++)if(i[n].object.visible||e)return i[n];return!1}var Ja=new Si,_e=new L(0,1,0),vd=new L(0,0,0),yd=new Yt,ja=new oe,tl=new oe,$i=new L,il=new Yt,Cr=new L(1,0,0),es=new L(0,1,0),Pr=new L(0,0,1),Qa=new L,Rr=new L,Ar=new L,Bc=class extends Me{constructor(t){super(),this.isTransformControlsRoot=!0,this.controls=t,this.visible=!1}updateMatrixWorld(t){let e=this.controls;e.object!==void 0&&(e.object.updateMatrixWorld(),e.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):e.object.parent.matrixWorld.decompose(e._parentPosition,e._parentQuaternion,e._parentScale),e.object.matrixWorld.decompose(e.worldPosition,e.worldQuaternion,e._worldScale),e._parentQuaternionInv.copy(e._parentQuaternion).invert(),e._worldQuaternionInv.copy(e.worldQuaternion).invert()),e.camera.updateMatrixWorld(),e.camera.matrixWorld.decompose(e.cameraPosition,e.cameraQuaternion,e._cameraScale),e.camera.isOrthographicCamera?e.camera.getWorldDirection(e.eye).negate():e.eye.copy(e.cameraPosition).sub(e.worldPosition).normalize(),this.parent&&(il.copy(this.parent.matrixWorld).invert(),il.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(t)}dispose(){this.traverse(function(t){t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}},Oc=class extends Me{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let t=new Ce({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),e=new ei({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=t.clone();i.opacity=.15;let n=e.clone();n.opacity=.5;let r=t.clone();r.color.setHex(16711680);let o=t.clone();o.color.setHex(65280);let a=t.clone();a.color.setHex(255);let c=t.clone();c.color.setHex(16711680),c.opacity=.5;let l=t.clone();l.color.setHex(65280),l.opacity=.5;let d=t.clone();d.color.setHex(255),d.opacity=.5;let h=t.clone();h.opacity=.25;let u=t.clone();u.color.setHex(16776960),u.opacity=.25;let f=t.clone();f.color.setHex(16776960);let m=t.clone();m.color.setHex(7895160),this.materialLib={xAxis:r,yAxis:o,zAxis:a,active:f,xAxisTransparent:c,yAxisTransparent:l,zAxisTransparent:d,activeTransparent:u};let v=new It(0,.04,.1,12);v.translate(0,.05,0);let g=new Mt(.08,.08,.08);g.translate(0,.04,0);let p=new he;p.setAttribute("position",new Jt([0,0,0,1,0,0],3));let y=new It(.0075,.0075,.5,3);y.translate(0,.25,0);function E(F,H){let k=new zi(F,.0075,3,64,H*Math.PI*2);return k.rotateY(Math.PI/2),k.rotateX(Math.PI/2),k}function b(){let F=new he;return F.setAttribute("position",new Jt([0,0,0,1,1,1],3)),F}let w={X:[[new W(v,r),[.5,0,0],[0,0,-Math.PI/2]],[new W(v,r),[-.5,0,0],[0,0,Math.PI/2]],[new W(y,r),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new W(v,o),[0,.5,0]],[new W(v,o),[0,-.5,0],[Math.PI,0,0]],[new W(y,o)]],Z:[[new W(v,a),[0,0,.5],[Math.PI/2,0,0]],[new W(v,a),[0,0,-.5],[-Math.PI/2,0,0]],[new W(y,a),null,[Math.PI/2,0,0]]],XYZ:[[new W(new Sn(.1,0),h),[0,0,0]]],XY:[[new W(new Mt(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new W(new Mt(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new Mt(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]]},_={X:[[new W(new It(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new W(new It(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new W(new It(.2,0,.6,4),i),[0,.3,0]],[new W(new It(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new W(new It(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new W(new It(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new W(new Sn(.2,0),i)]],XY:[[new W(new Mt(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new W(new Mt(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new Mt(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},x={START:[[new W(new Sn(.01,2),n),null,null,null,"helper"]],END:[[new W(new Sn(.01,2),n),null,null,null,"helper"]],DELTA:[[new $e(b(),n),null,null,null,"helper"]],X:[[new $e(p,n),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new $e(p,n),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new $e(p,n),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},M={XYZE:[[new W(E(.5,1),m),null,[0,Math.PI/2,0]]],X:[[new W(E(.5,.5),r)]],Y:[[new W(E(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new W(E(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new W(E(.75,1),u),null,[0,Math.PI/2,0]]]},P={AXIS:[[new $e(p,n),[-1e3,0,0],null,[1e6,1,1],"helper"]]},R={XYZE:[[new W(new En(.25,10,8),i)]],X:[[new W(new zi(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new W(new zi(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new W(new zi(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new W(new zi(.75,.1,2,24),i)]]},D={X:[[new W(g,r),[.5,0,0],[0,0,-Math.PI/2]],[new W(y,r),[0,0,0],[0,0,-Math.PI/2]],[new W(g,r),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new W(g,o),[0,.5,0]],[new W(y,o)],[new W(g,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new W(g,a),[0,0,.5],[Math.PI/2,0,0]],[new W(y,a),[0,0,0],[Math.PI/2,0,0]],[new W(g,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new W(new Mt(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new W(new Mt(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new Mt(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new W(new Mt(.1,.1,.1),h)]]},N={X:[[new W(new It(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new W(new It(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new W(new It(.2,0,.6,4),i),[0,.3,0]],[new W(new It(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new W(new It(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new W(new It(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new W(new Mt(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new W(new Mt(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new W(new Mt(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new W(new Mt(.2,.2,.2),i),[0,0,0]]]},G={X:[[new $e(p,n),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new $e(p,n),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new $e(p,n),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function I(F){let H=new Me;for(let k in F)for(let K=F[k].length;K--;){let B=F[k][K][0].clone(),Z=F[k][K][1],$=F[k][K][2],ot=F[k][K][3],bt=F[k][K][4];B.name=k,B.tag=bt,Z&&B.position.set(Z[0],Z[1],Z[2]),$&&B.rotation.set($[0],$[1],$[2]),ot&&B.scale.set(ot[0],ot[1],ot[2]),B.updateMatrix();let V=B.geometry.clone();V.applyMatrix4(B.matrix),B.geometry=V,B.renderOrder=1/0,B.position.set(0,0,0),B.rotation.set(0,0,0),B.scale.set(1,1,1),H.add(B)}return H}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=I(w)),this.add(this.gizmo.rotate=I(M)),this.add(this.gizmo.scale=I(D)),this.add(this.picker.translate=I(_)),this.add(this.picker.rotate=I(R)),this.add(this.picker.scale=I(N)),this.add(this.helper.translate=I(x)),this.add(this.helper.rotate=I(P)),this.add(this.helper.scale=I(G)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(t){let i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:tl;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let n=[];n=n.concat(this.picker[this.mode].children),n=n.concat(this.gizmo[this.mode].children),n=n.concat(this.helper[this.mode].children);for(let r=0;r<n.length;r++){let o=n[r];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(Re.setFromEuler(Ja.set(0,0,0)),o.quaternion.copy(i).multiply(Re),Math.abs(_e.copy(Cr).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(Re.setFromEuler(Ja.set(0,0,Math.PI/2)),o.quaternion.copy(i).multiply(Re),Math.abs(_e.copy(es).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(Re.setFromEuler(Ja.set(0,Math.PI/2,0)),o.quaternion.copy(i).multiply(Re),Math.abs(_e.copy(Pr).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(Re.setFromEuler(Ja.set(0,Math.PI/2,0)),_e.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(yd.lookAt(vd,_e,es)),o.quaternion.multiply(Re),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),Le.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),Le.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(Le),o.visible=this.dragging):(o.quaternion.copy(i),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(_e.copy(Cr).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(_e.copy(es).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(_e.copy(Pr).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(_e.copy(Pr).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(_e.copy(Cr).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(_e.copy(es).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(ja.copy(i),_e.copy(this.eye).applyQuaternion(Re.copy(i).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(yd.lookAt(this.eye,vd,es)),o.name==="X"&&(Re.setFromAxisAngle(Cr,Math.atan2(-_e.y,_e.z)),Re.multiplyQuaternions(ja,Re),o.quaternion.copy(Re)),o.name==="Y"&&(Re.setFromAxisAngle(es,Math.atan2(_e.x,_e.z)),Re.multiplyQuaternions(ja,Re),o.quaternion.copy(Re)),o.name==="Z"&&(Re.setFromAxisAngle(Pr,Math.atan2(_e.y,_e.x)),Re.multiplyQuaternions(ja,Re),o.quaternion.copy(Re))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.visible=o.visible&&(o.name.indexOf("XY")===-1||this.showXY),o.visible=o.visible&&(o.name.indexOf("YZ")===-1||this.showYZ),o.visible=o.visible&&(o.name.indexOf("XZ")===-1||this.showXZ),o.visible=o.visible&&(o.name!=="E"||this.showE),o.visible=o.visible&&(o.name!=="XYZE"||this.showXYZE),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis?(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1):this.axis.split("").some(function(c){return o.name===c})&&(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1))}super.updateMatrixWorld(t)}},Hc=class extends W{constructor(){super(new ge(1e5,1e5,2,2),new Ce({visible:!1,wireframe:!0,side:Ue,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(t){let e=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(e="local"),Qa.copy(Cr).applyQuaternion(e==="local"?this.worldQuaternion:tl),Rr.copy(es).applyQuaternion(e==="local"?this.worldQuaternion:tl),Ar.copy(Pr).applyQuaternion(e==="local"?this.worldQuaternion:tl),_e.copy(Rr),this.mode){case"translate":case"scale":switch(this.axis){case"X":_e.copy(this.eye).cross(Qa),$i.copy(Qa).cross(_e);break;case"Y":_e.copy(this.eye).cross(Rr),$i.copy(Rr).cross(_e);break;case"Z":_e.copy(this.eye).cross(Ar),$i.copy(Ar).cross(_e);break;case"XY":$i.copy(Ar);break;case"YZ":$i.copy(Qa);break;case"XZ":_e.copy(Ar),$i.copy(Rr);break;case"XYZ":case"E":$i.set(0,0,0);break}break;default:$i.set(0,0,0)}$i.length()===0?this.quaternion.copy(this.cameraQuaternion):(il.lookAt(Le.set(0,0,0),$i,_e),this.quaternion.setFromRotationMatrix(il)),super.updateMatrixWorld(t)}};function vv(s,t,e,i=.65){let n=i,r=null;for(let h of t){if(h.orientation==="vertical"){let m=h.position[1]+h.length*.5+.02,v=Math.hypot(s[0]-h.position[0],s[1]-m,s[2]-h.position[2]);v<n&&(n=v,r={position:[h.position[0],m,h.position[2]],mount:"upright",parentId:h.id,distanceAlongM:0,snapped:!0});continue}let u=h.position[1]-h.size*.5,f=h.length*.5;if(h.orientation==="x"){let m=Math.max(h.position[0]-f,Math.min(h.position[0]+f,s[0])),v=Math.hypot(s[0]-m,s[1]-u,s[2]-h.position[2]);v<n&&(n=v,r={position:[m,u,h.position[2]],mount:"hung",parentId:h.id,distanceAlongM:m-(h.position[0]-f),snapped:!0})}else{let m=Math.max(h.position[2]-f,Math.min(h.position[2]+f,s[2])),v=Math.hypot(s[0]-h.position[0],s[1]-u,s[2]-m);v<n&&(n=v,r={position:[h.position[0],u,m],mount:"hung",parentId:h.id,distanceAlongM:m-(h.position[2]-f),snapped:!0})}}if(r)return r;let o=e.width*.5-.15,a=e.length*.5-.15,c=Math.max(-o,Math.min(o,s[0])),l=Math.max(-a,Math.min(a,s[2])),d=Math.max(.01,Math.min(e.height-.1,s[1]));return d<=.35?{position:[c,.01,l],mount:"floor",parentId:null,distanceAlongM:null,snapped:!0}:{position:[c,d,l],mount:"hung",parentId:null,distanceAlongM:null,snapped:!1}}var nl=class{constructor(t,e,i){A(this,"group",new se);A(this,"transformControls");A(this,"transformHelper");A(this,"ghostGroup",new se);A(this,"ghostMat");A(this,"ghostBodyGeo");A(this,"ghostArrowGeo");A(this,"callbacks");A(this,"mode","live");A(this,"tool","select");A(this,"attachedFixture",null);A(this,"trusses",[]);A(this,"room",{width:18,length:24,height:4.5,danceFloorWidth:8.5,danceFloorLength:8.5});A(this,"lastDragEmitMs",0);this.callbacks=i,this.group.name="SetupTools",this.transformControls=new el(t,e),this.transformControls.setSize(.75),this.transformControls.enabled=!1,this.transformHelper=this.transformControls.getHelper(),this.transformHelper.visible=!1,this.group.add(this.transformHelper),this.ghostMat=new Ce({color:3718648,transparent:!0,opacity:.45,wireframe:!1,depthWrite:!1}),this.ghostBodyGeo=new It(.11,.13,.34,10,1),this.ghostArrowGeo=new ln(.07,.22,3),this.ghostArrowGeo.rotateX(Math.PI*.5),this.group.add(this.ghostGroup),this.transformControls.addEventListener("dragging-changed",n=>{let r=!!n.value;if(this.callbacks.onDraggingChanged(r),!r&&this.attachedFixture){let o=this.buildPayload(this.attachedFixture,!0);this.callbacks.onCommit(o)}}),this.transformControls.addEventListener("objectChange",()=>{if(!this.attachedFixture)return;let n=performance.now();if(n-this.lastDragEmitMs<66)return;this.lastDragEmitMs=n;let r=this.buildPayload(this.attachedFixture,!0);this.callbacks.onDrag(r)})}setVenueContext(t,e){this.room={...t},this.trusses=e}setMode(t){this.mode=t,this.syncGizmoState()}setTool(t){this.tool=t,t==="move"?this.transformControls.setMode("translate"):t==="rotate"&&this.transformControls.setMode("rotate"),this.syncGizmoState()}attachFixture(t){this.attachedFixture=t&&!t.spec.locked?t:null,this.syncGizmoState()}setPreviewGhosts(t){this.ghostGroup.clear();for(let e of t){let i=new se;i.position.set(e.position[0],e.position[1],e.position[2]),i.quaternion.set(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]);let n=new W(this.ghostBodyGeo,this.ghostMat);n.position.y=e.mount==="hung"?-.18:.18;let r=new W(this.ghostArrowGeo,this.ghostMat);r.position.set(0,e.mount==="hung"?-.12:.12,.28),i.add(n,r),this.ghostGroup.add(i)}}dispose(){this.transformControls.detach(),this.transformControls.dispose(),this.ghostGroup.clear(),this.ghostMat.dispose(),this.ghostBodyGeo.dispose(),this.ghostArrowGeo.dispose()}syncGizmoState(){this.mode==="setup"&&(this.tool==="move"||this.tool==="rotate")&&this.attachedFixture!==null&&this.attachedFixture?(this.transformControls.attach(this.attachedFixture.root),this.transformHelper.visible=!0,this.transformControls.enabled=!0):(this.transformControls.detach(),this.transformHelper.visible=!1,this.transformControls.enabled=!1)}buildPayload(t,e){let i=t.root.position,n=[i.x,i.y,i.z],r=t.spec.mount,o=t.spec.parentId??null,a=t.spec.distanceAlongM??null;if(e&&this.tool==="move"){let l=vv(n,this.trusses,this.room);n=l.position,r=l.mount,o=l.parentId,a=l.distanceAlongM,t.root.position.set(n[0],n[1],n[2])}let c=t.root.quaternion;return t.poseDirty=!0,{fixtureId:t.spec.fixtureId,member:t.spec.member,position:n,rotation:[c.x,c.y,c.z,c.w],mount:r,parentId:o,distanceAlongM:a}}};var yv={lite:20,balanced:30,ultra:30},zc={lite:1.25,balanced:1.5,ultra:2};function _v(){let s=new URLSearchParams(window.location.search),t=s.get("host"),e="standalone";(t==="webview"||t==="iframe"||t==="window")&&(e=t);let i=s.get("tier"),n=i==="lite"||i==="balanced"||i==="ultra"||i==="auto"?i:"auto",r=s.get("mock")==="1"||e==="standalone",o=s.get("standalone")==="1"||e==="standalone"&&s.get("standalone")!=="0",a=s.get("hazeBar")!=="0",c=s.get("fpsCap"),l=c!==null?Number(c):NaN,d=Number.isFinite(l)&&l>=0?l:null;return{mock:r,requestedTier:n,host:e,standaloneHud:o,showHazeBar:a,initialFpsCap:d}}function bv(s){let t=String(s.getParameter(s.RENDERER)??"WebGL2"),e=s.getExtension("WEBGL_debug_renderer_info");if(e){let c=s.getParameter(e.UNMASKED_RENDERER_WEBGL);typeof c=="string"&&c.trim().length>0&&(t=c.trim())}let i=Number(s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS)??16),n=Number(s.getParameter(s.MAX_TEXTURE_SIZE)??4096),r=!!(s.getExtension("EXT_color_buffer_float")||s.getExtension("EXT_color_buffer_half_float")),o=s.getExtension("EXT_texture_filter_anisotropic"),a=o?Number(s.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)??1):1;return{webgl2:!0,renderer:t,maxTextureUnits:i,maxTextureSize:n,maxAnisotropy:a,halfFloatRenderTarget:r}}function _d(s){let t=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)").matches:!1;return ad(s,{userAgent:navigator.userAgent||"",viewportWidth:window.innerWidth||0,viewportHeight:window.innerHeight||0,screenWidth:window.screen?.width,screenHeight:window.screen?.height,coarsePointer:t})}function bd(s,t){if(s.length===0)return 0;let e=Math.min(s.length-1,Math.max(0,Math.floor((s.length-1)*t)));return s[e]}var kc=class{constructor(){A(this,"bridge",new Ca);A(this,"canvas3d");A(this,"canvas2d");A(this,"labelsEl");A(this,"fallback2d");A(this,"hazeBarEl");A(this,"aimReadoutEl");A(this,"hudEl");A(this,"stream");A(this,"renderer",null);A(this,"scene",null);A(this,"envMap",null);A(this,"venue",null);A(this,"rig",null);A(this,"lightSystem",null);A(this,"beams",null);A(this,"floorReflector",null);A(this,"post",null);A(this,"cameraRig",null);A(this,"picker",null);A(this,"setupTools",null);A(this,"aimTool",null);A(this,"aimMode",!1);A(this,"aimEndpoint",null);A(this,"aimPreviewOverrides",new Map);A(this,"currentSceneSpec");A(this,"mockAnimator",null);A(this,"liveStates",new Map);A(this,"useMockAnimation",!1);A(this,"caps",{webgl2:!1,renderer:"none",maxTextureUnits:0,maxTextureSize:0,maxAnisotropy:1,halfFloatRenderTarget:!1});A(this,"tier","balanced");A(this,"fpsCapOverride",null);A(this,"haze",Jn.medium);A(this,"hazePreset","medium");A(this,"ambient",.5);A(this,"exposure",1.12);A(this,"labelMode","off");A(this,"lineMode",!1);A(this,"mode","live");A(this,"tool","select");A(this,"selectedIds",[]);A(this,"active",!0);A(this,"contextLost",!1);A(this,"pendingResize",!1);A(this,"rafId",null);A(this,"lastTickMs",0);A(this,"lastRenderMs",0);A(this,"elapsedSec",0);A(this,"perfWindowStartMs",0);A(this,"perfFrameCount",0);A(this,"perfFrameTimes",[]);A(this,"lastDrawCalls",0);A(this,"lastPerf",null);A(this,"lastPickedLabel","none");A(this,"hostMode");A(this,"showStandaloneHud");A(this,"showHazeBar");A(this,"hudMetaEl",null);A(this,"hudHazeInput",null);A(this,"sceneFog",null);let t=_v();this.hostMode=t.host,this.showStandaloneHud=t.standaloneHud,this.showHazeBar=t.showHazeBar,this.fpsCapOverride=t.initialFpsCap,this.useMockAnimation=t.mock,this.canvas3d=document.getElementById("viz-canvas-3d"),this.canvas2d=document.getElementById("viz-canvas-2d"),this.labelsEl=document.getElementById("viz-labels"),this.hazeBarEl=document.getElementById("viz-haze-bar"),this.aimReadoutEl=document.getElementById("viz-aim-readout"),this.hudEl=document.getElementById("viz-standalone-hud");let e=new URLSearchParams(window.location.search).get("aimRoute");e&&e.startsWith("/")&&(this.aimEndpoint=e),this.fallback2d=new za(this.canvas2d,document.getElementById("viz-fallback-banner"),document.getElementById("viz-fallback-text")),this.fallback2d.setOnPick((i,n,r)=>{this.handleFixturePicked(i,n,r)}),this.stream=new Xa({onStatus:(i,n,r)=>{this.bridge.send({type:"stream.status",state:i,source:n,message:r,lastFrameAgeMs:this.stream.getLastFrameAgeMs()})},onScene:i=>{this.useMockAnimation=!1;let n=Rc(i);this.loadScene(n,!0)},onTicketNeeded:()=>{this.bridge.send({type:"stream.ticketNeeded"})},onError:i=>{this.bridge.sendError(i)}}),this.bridge.onMessage(i=>this.handleInbound(i)),this.currentSceneSpec=od(),this.fallback2d.setScene(this.currentSceneSpec),this.useMockAnimation&&(this.mockAnimator=new Ha(this.currentSceneSpec.fixtures));try{this.initWebGL(t.requestedTier,this.currentSceneSpec)}catch(i){this.fallbackTo2DOnFailure(`3D initialization failed: ${i instanceof Error?i.message:String(i)}`)}window.addEventListener("resize",()=>this.onWindowResize()),window.sxViz={...window.sxViz,getLastPerf:()=>this.lastPerf,getStats:()=>({tier:this.tier,active:this.active,mode:this.mode,tool:this.tool,haze:this.haze,hazePreset:this.hazePreset,aimMode:this.aimMode,aimTarget:this.aimTool?.getTarget()??null,selectedCount:this.selectedIds.length,contextLost:this.contextLost,rafRunning:this.rafId!==null,fpsCap:this.getEffectiveFpsCap(),capabilities:this.caps,lastPerf:this.lastPerf,fixtureCount:this.currentSceneSpec.fixtures.length,shaftInstances:this.beams?.getLastShaftInstanceCount()??0,streamConnected:this.stream.isConnected(),phase:this.mockAnimator?.getCurrentPhaseName()??"live"}),forceContextLoss:()=>this.triggerTestContextLoss(),setMockPhase:i=>{this.mockAnimator?.setPinnedPhase(i),this.updateHudActiveButtons()},setPreviewStates:(i,n=!0)=>{this.useMockAnimation=!1,this.liveStates.clear();for(let[r,o]of Object.entries(i))this.liveStates.set(r,{...jn(),...o});n&&this.rig&&this.rig.update(0,this.liveStates,!0)},setCameraPose:(i,n)=>{this.cameraRig&&(this.cameraRig.camera.position.set(i[0],i[1],i[2]),this.cameraRig.controls.target.set(n[0],n[1],n[2]),this.cameraRig.controls.update())},setAimMode:i=>{this.setAimMode(i)},aimAtPoint:(i,n,r)=>{let o={target:[i,n,r],normal:n>.2?[0,0,-1]:[0,1,0],surface:n>.2?"wall":"floor",objectName:"ManualTarget"};this.aimTool?.setTarget(o.target,o.normal,o.surface),this.handleAimHit(o,!0)}},this.buildHazeBar(),this.showStandaloneHud&&this.buildStandaloneHud(),this.bridge.send({type:"ready",webgl2:this.caps.webgl2&&!this.contextLost,renderer:this.caps.renderer,maxTextureUnits:this.caps.maxTextureUnits,tier:this.tier}),this.startLoop()}initWebGL(t,e){let i=this.canvas3d.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!i){this.fallbackTo2DOnFailure("WebGL2 is not available on this device");return}this.caps=bv(i),this.tier=t==="auto"?_d(this.caps):t,this.renderer=new wa({canvas:this.canvas3d,context:i,antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=De,this.renderer.autoClear=!1,this.renderer.info.autoReset=!1,this.renderer.setClearColor(1053984,1),this.canvas3d.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.handleContextLost("WebGL GPU context was lost")},!1),this.canvas3d.addEventListener("webglcontextrestored",()=>{this.handleContextRestored()},!1),this.scene=new Hi,this.scene.background=new Ut(856346),this.sceneFog=new js(1054244,.0055),this.scene.fog=this.sceneFog,this.updateAtmosphericFog(),this.envMap=Ic(this.renderer),this.scene.environment=this.envMap,this.scene.environmentIntensity=.36+this.ambient*.38,this.venue=new Wa(e),this.venue.setAmbient(this.ambient),this.scene.add(this.venue.group),this.rig=new Ga(this.labelsEl),this.rig.loadFixtures(e.fixtures),this.rig.setLabelMode(this.labelMode),this.scene.add(this.rig.group),this.lightSystem=new Ua(this.caps.maxAnisotropy),this.lightSystem.patchMaterials(this.venue.stageMaterials),this.beams=new Ba(this.lightSystem),this.beams.setRoomBounds(this.venue.getRoomBounds()),this.beams.setHaze(this.haze),this.beams.setLineMode(this.lineMode),this.scene.add(this.beams.group),this.floorReflector=new Pa(this.caps.halfFloatRenderTarget),this.floorReflector.setRoom(e.room),this.scene.add(this.floorReflector.mesh),this.post=new La(this.caps.halfFloatRenderTarget);let n=this.canvas3d.getBoundingClientRect(),r=Math.max(1,n.width||window.innerWidth),o=Math.max(1,n.height||window.innerHeight);if(this.cameraRig=new Ka(this.canvas3d,r/o),this.cameraRig.setRoomBounds(this.venue.getRoomBounds()),this.picker=new $a(this.canvas3d,this.cameraRig.camera,()=>this.rig?.getPickableObjects()??[],(a,c,l)=>{this.handleFixturePicked(a,c,l)}),this.setupTools=new nl(this.cameraRig.camera,this.canvas3d,{onDraggingChanged:a=>{this.cameraRig&&(this.cameraRig.controls.enabled=!a),this.picker?.setEnabled(!a&&this.active&&!this.contextLost)},onDrag:a=>{this.bridge.send({type:"gizmo.drag",...a})},onCommit:a=>{this.bridge.send({type:"gizmo.commit",...a})}}),this.setupTools.setVenueContext(e.room,e.trusses),this.scene.add(this.setupTools.group),this.aimTool=new qa(this.canvas3d,this.cameraRig.camera,this.aimReadoutEl,{getAimableObjects:()=>this.venue?.getAimableObjects()??[],getFixtureObjects:()=>this.rig?.getPickableObjects()??[],getSelectedFixtures:()=>this.getSelectedFixtureInstances(),onAim:(a,c)=>this.handleAimHit(a,c)}),this.scene.add(this.aimTool.group),this.applyTier(this.tier),this.handleResize(),this.mockAnimator){let a=this.mockAnimator.update(0);this.rig.update(0,a,!0)}}loadScene(t,e=!1){this.currentSceneSpec=t,this.liveStates.clear(),this.fallback2d.setScene(t),this.fallback2d.setSelection(this.selectedIds),this.venue&&this.lightSystem&&(this.venue.rebuild(t),this.venue.setAmbient(this.ambient),this.venue.setSetupMode(this.mode==="setup"),this.lightSystem.patchMaterials(this.venue.stageMaterials),this.lightSystem.shadowAtlas.invalidateAll()),this.rig&&(this.rig.loadFixtures(t.fixtures),this.rig.setSetupMode(this.mode==="setup"),this.rig.setSelection(this.selectedIds),this.rig.setLabelMode(this.labelMode),e&&this.rig.update(0,this.liveStates,!0)),this.beams&&this.venue&&this.beams.setRoomBounds(this.venue.getRoomBounds()),this.floorReflector&&this.floorReflector.setRoom(t.room),this.cameraRig&&this.venue&&(this.cameraRig.setRoomBounds(this.venue.getRoomBounds()),this.cameraRig.setNamedCameras(t.cameras??[])),this.setupTools&&(this.setupTools.setVenueContext(t.room,t.trusses),this.syncSetupAttachment())}fallbackTo2DOnFailure(t){this.tier="lite",this.contextLost=!0,this.picker?.setEnabled(!1),this.canvas3d.style.display="none",this.labelsEl&&(this.labelsEl.style.display="none"),this.hazeBarEl&&(this.hazeBarEl.style.display="none"),this.fallback2d.show(t),this.bridge.sendError(t)}applyTier(t){if(this.tier=t,!this.renderer||!this.lightSystem||!this.beams||!this.post)return;let e=Math.min(window.devicePixelRatio||1,zc[t]);this.renderer.setPixelRatio(e);let i=this.canvas3d.getBoundingClientRect(),n=Math.max(1,i.width||window.innerWidth),r=Math.max(1,i.height||window.innerHeight);this.renderer.setSize(n,r,!1);let o=Math.max(2,Math.floor(n*e)),a=Math.max(2,Math.floor(r*e));this.lightSystem.setTier(t),this.beams.setTier(t),this.floorReflector?.setTier(t),this.post.setTier(t,o,a),this.post.setExposure(this.exposure),this.updateHudActiveButtons()}getEffectiveFpsCap(){return this.fpsCapOverride!==null?this.fpsCapOverride:yv[this.tier]}onWindowResize(){if(!this.active){this.pendingResize=!0;return}this.handleResize()}handleResize(){if(this.pendingResize=!1,this.fallback2d.isActive()&&this.fallback2d.resize(),!this.renderer||!this.cameraRig||!this.post)return;let t=this.canvas3d.getBoundingClientRect(),e=Math.max(1,t.width||window.innerWidth),i=Math.max(1,t.height||window.innerHeight),n=Math.min(window.devicePixelRatio||1,zc[this.tier]);this.renderer.setPixelRatio(n),this.renderer.setSize(e,i,!1),this.cameraRig.resize(e,i),this.post.resize(Math.floor(e*n),Math.floor(i*n))}handleInbound(t){switch(t.type){case"active.set":{if(t.active===this.active)return;this.active=t.active,this.stream.setActive(this.active),this.picker?.setEnabled(this.active&&!this.contextLost),this.active?(this.pendingResize&&this.handleResize(),this.startLoop()):this.stopLoop(),this.updateHudActiveButtons();break}case"view.options":{if(t.tier!==void 0){let e=t.tier==="auto"?_d(this.caps):t.tier;this.applyTier(e)}t.fpsCap!==void 0&&(this.fpsCapOverride=t.fpsCap),t.hazePreset!==void 0?this.setHazeDensity(Jn[t.hazePreset],t.hazePreset,!1):t.haze!==void 0&&this.setHazeDensity(t.haze,void 0,!1),t.ambient!==void 0&&(this.ambient=t.ambient,this.venue?.setAmbient(this.ambient),this.scene&&(this.scene.environmentIntensity=.36+this.ambient*.38)),t.exposure!==void 0&&(this.exposure=t.exposure,this.post?.setExposure(this.exposure)),t.labelMode!==void 0?(this.labelMode=t.labelMode,this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(this.labelMode!=="off")):t.labels!==void 0&&(this.labelMode=t.labels?"name":"off",this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(t.labels)),t.lineMode!==void 0&&(this.lineMode=t.lineMode,this.beams?.setLineMode(this.lineMode)),this.updateHudActiveButtons();break}case"camera.preset":{this.applyCameraPreset(t.name);break}case"select.set":{this.selectedIds=t.ids,this.rig?.setSelection(t.ids),this.fallback2d.setSelection(t.ids),this.syncSetupAttachment(),this.aimMode&&this.aimTool?.setEnabled(!0);break}case"mode.set":{this.mode=t.mode;let e=this.mode==="setup";this.venue?.setSetupMode(e),this.rig?.setSetupMode(e),this.setupTools?.setMode(this.mode),this.syncSetupAttachment(),this.updateHudActiveButtons();break}case"tool.set":{this.tool=t.tool,t.tool==="aim"?(this.setAimMode(!0),this.setupTools?.setTool("select")):(this.aimMode&&this.setAimMode(!1),this.setupTools?.setTool(this.tool)),this.syncSetupAttachment(),this.updateHudActiveButtons();break}case"aim.set":{t.aimPath&&(this.aimEndpoint=t.aimPath),this.setAimMode(t.enabled),t.target===null?(this.aimTool?.clearTarget(),this.aimPreviewOverrides.clear()):t.target&&this.aimTool?.setTarget(t.target,[0,1,0],"floor");break}case"scene.load":{this.useMockAnimation=!1,t.envelope?this.loadScene(Rc(t.envelope),!0):t.scene&&this.loadScene(t.scene,!0);break}case"scene.patch":{t.room&&(this.currentSceneSpec={...this.currentSceneSpec,room:{...this.currentSceneSpec.room,...t.room}},this.loadScene(this.currentSceneSpec,!1)),t.fixtures&&t.fixtures.length>0&&(this.rig?.applyPosePatches(t.fixtures),this.fallback2d.setScene(this.currentSceneSpec),this.lightSystem?.shadowAtlas.invalidateAll());break}case"preview.ghost":{this.setupTools?.setPreviewGhosts(t.items);break}case"stream.open":{this.useMockAnimation=!1,this.stream.open(t.streamPath);break}case"stream.close":{this.stream.close();break}}}syncSetupAttachment(){if(!(!this.setupTools||!this.rig))if(this.mode==="setup"&&this.selectedIds.length===1){let t=this.rig.byKey.get(ni(this.selectedIds[0]))??null;this.setupTools.attachFixture(t)}else this.setupTools.attachFixture(null)}applyCameraPreset(t){if(this.cameraRig){if(t==="home"||t==="top"||t==="front"||t==="side"||t==="fit"){let e;if(t==="fit"&&this.rig)if(this.selectedIds.length>0){e=[];for(let i of this.selectedIds){let n=this.rig.byKey.get(ni(i));n&&e.push(n.root)}}else e=this.rig.getPickableObjects();this.cameraRig.applyPreset(t,!0,e);return}this.cameraRig.applyNamedCamera(t,!0)}}handleFixturePicked(t,e,i){if(this.bridge.send({type:"pick.fixture",fixtureId:t,member:e,additive:i}),this.lastPickedLabel=`${t}#${e}`,this.hostMode==="standalone"){let n=`${t}:${e}`;if(i){let r=this.selectedIds.some(o=>ni(o)===n);this.selectedIds=r?this.selectedIds.filter(o=>ni(o)!==n):[...this.selectedIds,{fixtureId:t,member:e}]}else this.selectedIds=[{fixtureId:t,member:e}];this.rig?.setSelection(this.selectedIds),this.fallback2d.setSelection(this.selectedIds),this.syncSetupAttachment(),this.aimMode&&this.aimTool?.setEnabled(!0)}}getSelectedFixtureInstances(){if(!this.rig)return[];let t=[];for(let e of this.selectedIds){let i=this.rig.byKey.get(ni(e));i&&i.root.visible&&t.push(i)}return t}setAimMode(t){this.aimMode=t,this.aimTool?.setEnabled(t),t||this.aimPreviewOverrides.clear(),this.updateHazeBarButtons(),this.updateHudActiveButtons()}handleAimHit(t,e){let i=this.getSelectedFixtureInstances(),n=i.map(r=>({fixtureId:r.spec.fixtureId,member:r.spec.member}));if(this.bridge.send({type:"aim.target",target:t.target,normal:t.normal,surface:t.surface,fixtures:n,commit:e}),this.aimEndpoint&&n.length>0){let r=JSON.stringify(hd(t.target,n,e,this.currentSceneSpec.venueId,this.currentSceneSpec.rigId));fetch(this.aimEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:r}).catch(()=>{})}if(i.length>0&&!this.stream.isConnected())for(let r of i){if(r.spec.category!=="moving_head"&&r.spec.category!=="wash")continue;let o=cd(r.spec.position,r.spec.rotation,t.target,r.spec.panRangeDeg,r.spec.tiltRangeDeg);this.aimPreviewOverrides.set(r.key,{panRad:o.panRad,tiltRad:o.tiltRad})}}handleContextLost(t){this.contextLost||(this.contextLost=!0,this.picker?.setEnabled(!1),this.canvas3d.style.display="none",this.labelsEl&&(this.labelsEl.style.display="none"),this.hazeBarEl&&(this.hazeBarEl.style.display="none"),this.fallback2d.show(t),this.bridge.send({type:"contextLost"}))}handleContextRestored(){if(this.contextLost){if(this.contextLost=!1,this.picker?.setEnabled(this.active),this.fallback2d.hide(),this.canvas3d.style.display="block",this.labelsEl&&(this.labelsEl.style.display="block"),this.hazeBarEl&&this.showHazeBar&&(this.hazeBarEl.style.display="flex"),this.lightSystem?.shadowAtlas.invalidateAll(),this.renderer&&this.scene&&(this.envMap?.dispose(),this.envMap=Ic(this.renderer),this.scene.environment=this.envMap,this.scene.environmentIntensity=.36+this.ambient*.38),this.floorReflector?.forceRebuild(),this.renderer&&this.post){let t=Math.min(window.devicePixelRatio||1,zc[this.tier]),e=this.canvas3d.getBoundingClientRect(),i=Math.max(1,e.width||window.innerWidth),n=Math.max(1,e.height||window.innerHeight);this.post.forceRebuild(Math.floor(i*t),Math.floor(n*t))}this.applyTier(this.tier)}}triggerTestContextLoss(){if(!this.renderer){this.handleContextLost("Simulated GPU context loss");return}let e=this.renderer.getContext().getExtension("WEBGL_lose_context");e?e.loseContext():this.handleContextLost("Simulated GPU context loss")}startLoop(){if(!this.active||this.rafId!==null)return;let t=performance.now();this.lastTickMs=t,this.lastRenderMs=0,this.perfWindowStartMs=t,this.perfFrameCount=0,this.perfFrameTimes.length=0;let e=i=>{if(!this.active){this.rafId=null;return}this.rafId=window.requestAnimationFrame(e);let n=this.getEffectiveFpsCap();if(n>0&&this.lastRenderMs>0){let l=1e3/n;if(i-this.lastRenderMs<l-1.5)return}let r=Math.min(.1,Math.max(.001,(i-this.lastTickMs)*.001));this.lastTickMs=i,this.lastRenderMs=i,this.elapsedSec+=r;let o=performance.now();try{this.renderFrame(r)}catch(l){this.fallbackTo2DOnFailure(`3D render error: ${l instanceof Error?l.message:String(l)}`)}let a=performance.now()-o;this.perfFrameCount++,this.perfFrameTimes.push(a);let c=i-this.perfWindowStartMs;c>=1e3&&this.emitPerf(c,i)};this.rafId=window.requestAnimationFrame(e)}stopLoop(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null)}pullDynamicStates(){let t=this.stream.takeLatestSnapshot();if(t){let e=this.currentSceneSpec.fixtures,i=this.currentSceneSpec.modelsById;for(let n of t.records){let r=e[n.slotIndex];if(!r)continue;let o=r.modelId?i?.get(r.modelId):void 0,a=ed(n,o,t.header.clockMs);this.liveStates.set(ni(r),a)}return this.liveStates}if(this.useMockAnimation&&this.mockAnimator){let e=this.mockAnimator.update(this.elapsedSec);if(this.aimPreviewOverrides.size>0)for(let[i,n]of this.aimPreviewOverrides){let r=e.get(i);r&&(r.panRad=n.panRad,r.tiltRad=n.tiltRad)}return e}if(this.aimPreviewOverrides.size>0)for(let[e,i]of this.aimPreviewOverrides){let n=this.liveStates.get(e)??jn();n.panRad=i.panRad,n.tiltRad=i.tiltRad,this.liveStates.set(e,n)}return this.liveStates}renderFrame(t){let e=this.pullDynamicStates();if(this.contextLost||!this.renderer||!this.scene){this.fallback2d.render(e),this.lastDrawCalls=0;return}if(this.rig&&this.rig.update(t,e,!1),this.cameraRig&&(this.cameraRig.update(t),this.venue)){let i=this.venue.getRoomBounds();this.venue.setCeilingRiggingVisible(this.cameraRig.camera.position.y<i.maxY-.05)}if(this.aimTool?.update(t),this.renderer.info.reset(),this.lightSystem&&this.rig&&this.venue&&this.beams){let i=[this.beams.group,this.rig.group];this.floorReflector&&i.push(this.floorReflector.mesh),this.setupTools&&i.push(this.setupTools.group),this.aimTool&&i.push(this.aimTool.group),this.lightSystem.update(this.renderer,this.scene,this.rig.getVisibleFixtures(),this.venue.sceneVersion,i,this.lineMode),this.beams.update(this.lightSystem.activeSlots,this.elapsedSec)}if(this.floorReflector?.isEnabled()&&this.cameraRig&&this.venue&&this.beams){let i=[this.venue.getSetupGuidesGroup()];this.setupTools&&i.push(this.setupTools.group),this.aimTool&&i.push(this.aimTool.group),this.rig?.setOverlaysVisibleForReflection(!1),this.beams.setReflectionPass(!0),this.floorReflector.render(this.renderer,this.scene,this.cameraRig.camera,i),this.beams.setReflectionPass(!1),this.rig?.setOverlaysVisibleForReflection(!0)}if(this.post&&this.cameraRig&&this.beams&&this.post.render(this.renderer,this.scene,this.cameraRig.camera,this.beams),this.lastDrawCalls=this.renderer.info.render.calls,this.rig&&this.cameraRig){let i=this.canvas3d.getBoundingClientRect();this.rig.updateLabels(this.cameraRig.camera,i.width,i.height)}}emitPerf(t,e){let i=Number((this.perfFrameCount*1e3/t).toFixed(1)),n=this.perfFrameTimes.slice().sort((c,l)=>c-l),r=Number(bd(n,.5).toFixed(2)),o=Number(bd(n,.95).toFixed(2)),a={type:"perf",fps:i,frameMsP50:r,frameMsP95:o,tier:this.tier,drawCalls:this.lastDrawCalls};if(this.lastPerf=a,this.bridge.send(a),this.hudMetaEl){let c=this.useMockAnimation?this.mockAnimator?.getCurrentPhaseName()??"Mock":this.stream.getSourceName(),l=this.getEffectiveFpsCap();this.hudMetaEl.textContent=`FPS: ${a.fps} (cap ${l===0?"off":l}) | p50: ${a.frameMsP50} ms | p95: ${a.frameMsP95} ms
Tier: ${a.tier} | Draws: ${a.drawCalls} | Mode: ${this.mode}
Look: ${c} | Pick: ${this.lastPickedLabel}`}this.perfWindowStartMs=e,this.perfFrameCount=0,this.perfFrameTimes.length=0}buildStandaloneHud(){let t=this.hudEl;if(!t)return;t.style.display="flex",t.innerHTML="";let e=document.createElement("div");e.className="hud-title",e.textContent="SX 3D Visualiser (Standalone Test)",t.appendChild(e),this.hudMetaEl=document.createElement("div"),this.hudMetaEl.className="hud-meta",this.hudMetaEl.style.whiteSpace="pre-line",this.hudMetaEl.textContent="Starting...",t.appendChild(this.hudMetaEl);let i=document.createElement("div");i.className="hud-row";for(let y of["lite","balanced","ultra"]){let E=document.createElement("button");E.className="hud-btn",E.dataset.tier=y,E.textContent=y.toUpperCase(),E.onclick=()=>this.applyTier(y),i.appendChild(E)}t.appendChild(i);let n=document.createElement("div");n.className="hud-row";for(let y of["home","top","front","side","fit"]){let E=document.createElement("button");E.className="hud-btn",E.textContent=y[0].toUpperCase()+y.slice(1),E.onclick=()=>this.applyCameraPreset(y),n.appendChild(E)}t.appendChild(n);let r=document.createElement("div");r.className="hud-row";let o=document.createElement("button");o.className="hud-btn",o.dataset.toggle="setup",o.textContent="Setup Mode",o.onclick=()=>{let y=this.mode==="live"?"setup":"live";this.handleInbound({type:"mode.set",mode:y}),y==="setup"&&this.tool==="select"&&this.handleInbound({type:"tool.set",tool:"move"})},r.appendChild(o);for(let y of["select","move","rotate"]){let E=document.createElement("button");E.className="hud-btn",E.dataset.tool=y,E.textContent=y[0].toUpperCase()+y.slice(1),E.onclick=()=>this.handleInbound({type:"tool.set",tool:y}),r.appendChild(E)}t.appendChild(r);let a=document.createElement("div");a.className="hud-row";let c=document.createElement("button");c.className="hud-btn",c.dataset.toggle="labels",c.textContent="Labels",c.onclick=()=>{this.labelMode=this.labelMode==="off"?"name":"off",this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(this.labelMode!=="off"),this.updateHudActiveButtons()},a.appendChild(c);let l=document.createElement("button");l.className="hud-btn",l.dataset.toggle="line",l.textContent="Lines",l.onclick=()=>{this.lineMode=!this.lineMode,this.beams?.setLineMode(this.lineMode),this.updateHudActiveButtons()},a.appendChild(l);let d=document.createElement("button");d.className="hud-btn",d.dataset.toggle="pause",d.textContent="Pause",d.onclick=()=>{this.handleInbound({type:"active.set",active:!this.active})},a.appendChild(d);let h=document.createElement("button");h.className="hud-btn",h.textContent="Test 2D",h.onclick=()=>this.triggerTestContextLoss(),a.appendChild(h),t.appendChild(a);let u=document.createElement("div");u.className="hud-row";let f=document.createElement("button");f.className="hud-btn active",f.dataset.phase="auto",f.textContent="Auto",f.onclick=()=>{this.mockAnimator?.setPinnedPhase(null),this.updateHudActiveButtons()},u.appendChild(f),Oa.forEach((y,E)=>{let b=document.createElement("button");b.className="hud-btn",b.dataset.phase=String(E),b.textContent=String(E+1),b.title=y,b.onclick=()=>{this.mockAnimator?.setPinnedPhase(E),this.updateHudActiveButtons()},u.appendChild(b)}),t.appendChild(u);let m=document.createElement("label");m.className="hud-slider",m.innerHTML="<span>Haze</span>";let v=document.createElement("input");v.type="range",v.min="0",v.max="1",v.step="0.02",v.value=String(this.haze),this.hudHazeInput=v,v.oninput=()=>{this.setHazeDensity(Number(v.value),void 0,!0)},m.appendChild(v),t.appendChild(m);let g=document.createElement("label");g.className="hud-slider",g.innerHTML="<span>Ambient</span>";let p=document.createElement("input");p.type="range",p.min="0",p.max="1",p.step="0.02",p.value=String(this.ambient),p.oninput=()=>{this.ambient=Number(p.value),this.venue?.setAmbient(this.ambient),this.scene&&(this.scene.environmentIntensity=.36+this.ambient*.38)},g.appendChild(p),t.appendChild(g),this.updateHudActiveButtons()}setHazeDensity(t,e,i=!1){this.haze=Math.max(0,Math.min(1,t)),this.hazePreset=e??ju(this.haze),this.beams?.setHaze(this.haze),this.updateAtmosphericFog(),this.hudHazeInput&&(this.hudHazeInput.value=String(this.haze)),this.updateHazeBarButtons(),i&&this.bridge.send({type:"view.haze",preset:this.hazePreset,haze:this.haze})}updateAtmosphericFog(){this.sceneFog&&(this.sceneFog.density=this.haze<=.01?0:.0012+Math.pow(this.haze,1.35)*.0115)}buildHazeBar(){let t=this.hazeBarEl;if(!t)return;if(!this.showHazeBar||this.contextLost){t.style.display="none";return}t.style.display="flex",t.innerHTML="",t.addEventListener("pointerdown",o=>o.stopPropagation()),t.addEventListener("pointerup",o=>o.stopPropagation()),t.addEventListener("wheel",o=>o.stopPropagation());let e=document.createElement("span");e.className="haze-bar-label",e.textContent="Haze",t.appendChild(e);let i=[{id:"off",label:"Off"},{id:"light",label:"Light"},{id:"medium",label:"Medium"},{id:"heavy",label:"Heavy"}];for(let o of i){let a=document.createElement("button");a.type="button",a.className="haze-bar-btn",a.dataset.hazePreset=o.id,a.textContent=o.label,a.onclick=()=>{this.setHazeDensity(Jn[o.id],o.id,!0)},t.appendChild(a)}let n=document.createElement("span");n.className="haze-bar-sep",t.appendChild(n);let r=document.createElement("button");r.type="button",r.className="haze-bar-btn",r.dataset.action="aim",r.textContent="Aim",r.onclick=()=>{this.setAimMode(!this.aimMode)},t.appendChild(r),this.updateHazeBarButtons()}updateHazeBarButtons(){if(!this.hazeBarEl)return;let t=this.hazeBarEl.querySelectorAll(".haze-bar-btn");for(let e of t)e.dataset.hazePreset?e.classList.toggle("active",e.dataset.hazePreset===this.hazePreset):e.dataset.action==="aim"&&e.classList.toggle("active",this.aimMode)}updateHudActiveButtons(){if(!this.hudEl)return;let t=this.hudEl.querySelectorAll(".hud-btn");for(let e of t)e.dataset.tier?e.classList.toggle("active",e.dataset.tier===this.tier):e.dataset.tool?e.classList.toggle("active",e.dataset.tool===this.tool):e.dataset.toggle==="setup"?e.classList.toggle("active",this.mode==="setup"):e.dataset.toggle==="labels"?e.classList.toggle("active",this.labelMode!=="off"):e.dataset.toggle==="line"?e.classList.toggle("active",this.lineMode):e.dataset.toggle==="pause"&&(e.classList.toggle("active",!this.active),e.textContent=this.active?"Pause":"Resume")}};window.addEventListener("DOMContentLoaded",()=>{new kc});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
