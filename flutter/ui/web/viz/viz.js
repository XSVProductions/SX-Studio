"use strict";(()=>{var ad=Object.defineProperty;var ld=(n,t,e)=>t in n?ad(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var L=(n,t,e)=>ld(n,typeof t!="symbol"?t+"":t,e);var yn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Mn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mh=0,El=1,gh=2;var sr=1,xh=2,ys=3,Ui=0,We=1,Be=2,Bn=0,Ms=1,bn=2,wl=3,Tl=4,vh=5;var zn=100,_h=101,yh=102,Mh=103,bh=104,Sh=200,Eh=201,wh=202,Th=203,Al=204,Rl=205,Ah=206,Rh=207,Ch=208,Ph=209,Ih=210,Lh=211,Dh=212,Fh=213,Nh=214,jr=0,Qr=1,to=2,as=3,eo=4,io=5,no=6,so=7,Cl=0,Uh=1,Oh=2,Si=0,Pl=1,Il=2,Ll=3,Dl=4,Fl=5,rr=6,Nl=7;var Ul=300,Hn=301,bs=302,Co=303,Po=304,Dn=1e3,Ke=1001,ro=1002,re=1003,Bh=1004;var or=1005;var ue=1006,Io=1007;var Li=1008;var ei=1009,Ol=1010,Bl=1011,Ss=1012,Lo=1013,ii=1014,oi=1015,mi=1016,Do=1017,Fo=1018,kn=1020,zl=35902,Hl=35899,kl=1021,Gl=1022,Ee=1023,ui=1026,sn=1027,No=1028,Uo=1029,Sn=1030,Oo=1031;var Bo=1033,ar=33776,lr=33777,cr=33778,hr=33779,zo=35840,Ho=35841,ko=35842,Go=35843,Vo=36196,Wo=37492,Xo=37496,qo=37488,Yo=37489,ur=37490,Zo=37491,Ko=37808,Jo=37809,$o=37810,jo=37811,Qo=37812,ta=37813,ea=37814,ia=37815,na=37816,sa=37817,ra=37818,oa=37819,aa=37820,la=37821,ca=36492,ha=36494,ua=36495,da=36283,fa=36284,dr=36285,pa=36286;var Hs=2300,oo=2301,Jr=2302,xl=2303,vl=2400,_l=2401,yl=2402;var ma=3200;var ga=0,zh=1,rn="",ke="srgb",pn="srgb-linear",ks="linear",ee="srgb";var $r=7680;var Hh=519,kh=512,Gh=513,Vh=514,Vl=515,Wh=516,Xh=517,Wl=518,Xl=519,qh=35044,Oi=35048;var fr="300 es",Mi=2e3,Gs=2001;function cd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function hd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Yh(){let n=Vs("canvas");return n.style.display="block",n}var zc={},ls=null;function ql(...n){let t="THREE."+n.shift();ls?ls("log",t,...n):console.log(t,...n)}function Zh(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Pt(...n){n=Zh(n);let t="THREE."+n.shift();if(ls)ls("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Dt(...n){n=Zh(n);let t="THREE."+n.shift();if(ls)ls("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Os(...n){let t=n.join(" ");t in zc||(zc[t]=!0,Pt(...n))}function Kh(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Jh={[jr]:jr,[to]:no,[eo]:eo,[as]:io,[Qr]:Qr,[no]:to,[so]:so,[io]:as},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hc=1234567,Bs=Math.PI/180,cs=180/Math.PI;function Es(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Vt(n,t,e){return Math.max(t,Math.min(e,n))}function Yl(n,t){return(n%t+t)%t}function ud(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function dd(n,t,e){return n!==t?(e-n)/(t-n):0}function zs(n,t,e){return(1-e)*n+e*t}function fd(n,t,e,i){return zs(n,t,1-Math.exp(-e*i))}function pd(n,t=1){return t-Math.abs(Yl(n,t*2)-t)}function md(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function gd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function xd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function vd(n,t){return n+Math.random()*(t-n)}function _d(n){return n*(.5-Math.random())}function yd(n){n!==void 0&&(Hc=n);let t=Hc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Md(n){return n*Bs}function bd(n){return n*cs}function Sd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ed(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Zl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function wd(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),d=o((t+i)/2),h=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*d,c*h,c*u,a*l);break;case"YZY":n.set(c*u,a*d,c*h,a*l);break;case"ZXZ":n.set(c*h,c*u,a*d,a*l);break;case"XZX":n.set(a*d,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*d,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*d,a*l);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $h(n,t){if(t.constructor===Float32Array)return n;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function jh(n,t){if(t.constructor===Float32Array)return n;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Wt={DEG2RAD:Bs,RAD2DEG:cs,generateUUID:Es,clamp:Vt,euclideanModulo:Yl,mapLinear:ud,inverseLerp:dd,lerp:zs,damp:fd,pingpong:pd,smoothstep:md,smootherstep:gd,randInt:xd,randFloat:vd,randFloatSpread:_d,seededRandom:yd,degToRad:Md,radToDeg:bd,isPowerOfTwo:Sd,ceilPowerOfTwo:Ed,floorPowerOfTwo:Zl,setQuaternionFromProperEuler:wd,normalize:jh,denormalize:$h},tc=class tc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tc.prototype.isVector2=!0;var At=tc,ie=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],d=i[s+2],h=i[s+3],u=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(h!==v||c!==u||l!==f||d!==g){let m=c*u+l*f+d*g+h*v;m<0&&(u=-u,f=-f,g=-g,v=-v,m=-m);let p=1-a;if(m<.9995){let _=Math.acos(m),E=Math.sin(_);p=Math.sin(p*_)/E,a=Math.sin(a*_)/E,c=c*p+u*a,l=l*p+f*a,d=d*p+g*a,h=h*p+v*a}else{c=c*p+u*a,l=l*p+f*a,d=d*p+g*a,h=h*p+v*a;let _=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=_,l*=_,d*=_,h*=_}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],d=i[s+3],h=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+d*h+c*f-l*u,t[e+1]=c*g+d*u+l*h-a*f,t[e+2]=l*g+d*f+a*u-c*h,t[e+3]=d*g-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),d=a(s/2),h=a(r/2),u=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"YZX":this._x=u*d*h+l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h-u*f*g;break;case"XZY":this._x=u*d*h-l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h+u*f*g;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=i+a+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>h){let f=2*Math.sqrt(1+i-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-i-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+h-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=i*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-i*l,this._z=r*d+o*l+i*c-s*a,this._w=o*d-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),d=Math.sin(l);c=Math.sin(c*l)/d,e=Math.sin(e*l)/d,this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ec=class ec{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),d=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*d,this.y=i+c*d+a*l-r*h,this.z=s+c*h+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $a.copy(this).projectOnVector(t),this.sub($a)}reflect(t){return this.sub($a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ec.prototype.isVector3=!0;var I=ec,$a=new I,kc=new ie,ic=class ic{constructor(t,e,i,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=i,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],_=s[1],E=s[4],M=s[7],T=s[2],y=s[5],x=s[8];return r[0]=o*v+a*_+c*T,r[3]=o*m+a*E+c*y,r[6]=o*p+a*M+c*x,r[1]=l*v+d*_+h*T,r[4]=l*m+d*E+h*y,r[7]=l*p+d*M+h*x,r[2]=u*v+f*_+g*T,r[5]=u*m+f*E+g*y,r[8]=u*p+f*M+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-i*r*d+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*o-a*l,u=a*c-d*r,f=l*r-o*c,g=e*h+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=h*v,t[1]=(s*l-d*i)*v,t[2]=(a*i-s*o)*v,t[3]=u*v,t[4]=(d*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ja.makeScale(t,e)),this}rotate(t){return Os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ja.makeRotation(-t)),this}translate(t,e){return Os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ic.prototype.isMatrix3=!0;var Ut=ic,ja=new Ut,Gc=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){let n={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ee&&(s.r=Ki(s.r),s.g=Ki(s.g),s.b=Ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ee&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rn?ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pn]:{primaries:t,whitePoint:i,transfer:ks,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:ee,toXYZ:Gc,fromXYZ:Vc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),n}var Kt=Td();function Ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qn,ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qn===void 0&&(qn=Vs("canvas")),qn.width=t.width,qn.height=t.height;let s=qn.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ki(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ad=0,hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qa(s[o].image)):r.push(Qa(s[o]))}else r=Qa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Qa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var Rd=0,tl=new I,Qe=class n extends Ci{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ke,s=Ke,r=ue,o=Li,a=Ee,c=ei,l=n.DEFAULT_ANISOTROPY,d=rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Es(),this.name="",this.source=new hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dn:t.x=t.x-Math.floor(t.x);break;case Ke:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dn:t.y=t.y-Math.floor(t.y);break;case Ke:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Ul;Qe.DEFAULT_ANISOTROPY=1;var nc=class nc{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,M=(f+1)/2,T=(p+1)/2,y=(d+u)/4,x=(h+v)/4,S=(g+m)/4;return E>M&&E>T?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=y/i,r=x/i):M>T?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=y/s,r=S/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=x/r,s=S/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-v)/_,this.z=(u-d)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nc.prototype.isVector4=!0;var de=nc,lo=class extends Ci{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ue,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ue,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ae=class extends lo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ws=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=re,this.minFilter=re,this.wrapR=Ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=re,this.minFilter=re,this.wrapR=Ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ro=class Ro{constructor(t,e,i,s,r,o,a,c,l,d,h,u,f,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,d,h,u,f,g,v,m)}set(t,e,i,s,r,o,a,c,l,d,h,u,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ro().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Yn.setFromMatrixColumn(t,0).length(),r=1/Yn.setFromMatrixColumn(t,1).length(),o=1/Yn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=o*d,f=o*h,g=a*d,v=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*d,f=c*h,g=l*d,v=l*h;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*h,e[5]=o*d,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*d,f=c*h,g=l*d,v=l*h;e[0]=u-v*a,e[4]=-o*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*d,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*d,f=o*h,g=a*d,v=a*h;e[0]=c*d,e[4]=g*l-f,e[8]=u*l+v,e[1]=c*h,e[5]=v*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*d,e[4]=v-u*h,e[8]=g*h+f,e[1]=h,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+g,e[10]=u-v*h}else if(t.order==="XZY"){let u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+v,e[5]=o*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cd,t,Pd)}lookAt(t,e,i){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),ln.crossVectors(i,li),ln.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),ln.crossVectors(i,li)),ln.normalize(),Ar.crossVectors(li,ln),s[0]=ln.x,s[4]=Ar.x,s[8]=li.x,s[1]=ln.y,s[5]=Ar.y,s[9]=li.y,s[2]=ln.z,s[6]=Ar.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],E=i[7],M=i[11],T=i[15],y=s[0],x=s[4],S=s[8],P=s[12],C=s[1],D=s[5],U=s[9],H=s[13],A=s[2],N=s[6],B=s[10],k=s[14],K=s[3],W=s[7],J=s[11],et=s[15];return r[0]=o*y+a*C+c*A+l*K,r[4]=o*x+a*D+c*N+l*W,r[8]=o*S+a*U+c*B+l*J,r[12]=o*P+a*H+c*k+l*et,r[1]=d*y+h*C+u*A+f*K,r[5]=d*x+h*D+u*N+f*W,r[9]=d*S+h*U+u*B+f*J,r[13]=d*P+h*H+u*k+f*et,r[2]=g*y+v*C+m*A+p*K,r[6]=g*x+v*D+m*N+p*W,r[10]=g*S+v*U+m*B+p*J,r[14]=g*P+v*H+m*k+p*et,r[3]=_*y+E*C+M*A+T*K,r[7]=_*x+E*D+M*N+T*W,r[11]=_*S+E*U+M*B+T*J,r[15]=_*P+E*H+M*k+T*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15],_=c*f-l*u,E=a*f-l*h,M=a*u-c*h,T=o*f-l*d,y=o*u-c*d,x=o*h-a*d;return e*(v*_-m*E+p*M)-i*(g*_-m*T+p*y)+s*(g*E-v*T+p*x)-r*(g*M-v*y+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],d=t[10];return e*(o*d-a*l)-i*(r*d-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=e*a-i*o,E=e*c-s*o,M=e*l-r*o,T=i*c-s*a,y=i*l-r*a,x=s*l-r*c,S=d*v-h*g,P=d*m-u*g,C=d*p-f*g,D=h*m-u*v,U=h*p-f*v,H=u*p-f*m,A=_*H-E*U+M*D+T*C-y*P+x*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/A;return t[0]=(a*H-c*U+l*D)*N,t[1]=(s*U-i*H-r*D)*N,t[2]=(v*x-m*y+p*T)*N,t[3]=(u*y-h*x-f*T)*N,t[4]=(c*C-o*H-l*P)*N,t[5]=(e*H-s*C+r*P)*N,t[6]=(m*M-g*x-p*E)*N,t[7]=(d*x-u*M+f*E)*N,t[8]=(o*U-a*C+l*S)*N,t[9]=(i*C-e*U-r*S)*N,t[10]=(g*y-v*M+p*_)*N,t[11]=(h*M-d*y-f*_)*N,t[12]=(a*P-o*D-c*S)*N,t[13]=(e*D-i*P+s*S)*N,t[14]=(v*E-g*T-m*_)*N,t[15]=(d*T-h*E+u*_)*N,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+i,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,h=a+a,u=r*l,f=r*d,g=r*h,v=o*d,m=o*h,p=a*h,_=c*l,E=c*d,M=c*h,T=i.x,y=i.y,x=i.z;return s[0]=(1-(v+p))*T,s[1]=(f+M)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(f-M)*y,s[5]=(1-(u+p))*y,s[6]=(m+_)*y,s[7]=0,s[8]=(g+E)*x,s[9]=(m-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Yn.set(s[0],s[1],s[2]).length(),a=Yn.set(s[4],s[5],s[6]).length(),c=Yn.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ti.copy(this);let l=1/o,d=1/a,h=1/c;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=d,Ti.elements[5]*=d,Ti.elements[6]*=d,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,e.setFromRotationMatrix(Ti),i.x=o,i.y=a,i.z=c,this}makePerspective(t,e,i,s,r,o,a=Mi,c=!1){let l=this.elements,d=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===Mi)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Gs)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Mi,c=!1){let l=this.elements,d=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===Mi)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Gs)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ro.prototype.isMatrix4=!0;var Jt=Ro,Yn=new I,Ti=new Jt,Cd=new I(0,0,0),Pd=new I(1,1,1),ln=new I,Ar=new I,li=new I,Wc=new Jt,Xc=new ie,di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var us=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Id=0,qc=new I,Zn=new ie,Wi=new Jt,Rr=new I,Ps=new I,Ld=new I,Dd=new ie,Yc=new I(1,0,0),Zc=new I(0,1,0),Kc=new I(0,0,1),Jc={type:"added"},Fd={type:"removed"},Kn={type:"childadded",child:null},el={type:"childremoved",child:null},Me=class n extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new di,i=new ie,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Ut}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new us,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zn.setFromAxisAngle(t,e),this.quaternion.multiply(Zn),this}rotateOnWorldAxis(t,e){return Zn.setFromAxisAngle(t,e),this.quaternion.premultiply(Zn),this}rotateX(t){return this.rotateOnAxis(Yc,t)}rotateY(t){return this.rotateOnAxis(Zc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return qc.copy(t).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yc,t)}translateY(t){return this.translateOnAxis(Zc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Rr.copy(t):Rr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Ps,Rr,this.up):Wi.lookAt(Rr,Ps,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),Zn.setFromRotationMatrix(Wi),this.quaternion.premultiply(Zn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jc),Kn.child=t,this.dispatchEvent(Kn),Kn.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jc),Kn.child=t,this.dispatchEvent(Kn),Kn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,Ld),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),h=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Me.DEFAULT_UP=new I(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var le=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nd={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cn={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function il(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=Yl(t,1),e=Vt(e,0,1),i=Vt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=il(o,r,t+1/3),this.g=il(o,r,t),this.b=il(o,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=Qh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Kt.workingToColorSpace(Ze.copy(this),t),Math.round(Vt(Ze.r*255,0,255))*65536+Math.round(Vt(Ze.g*255,0,255))*256+Math.round(Vt(Ze.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(Ze.copy(this),e);let i=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=d<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=ke){Kt.workingToColorSpace(Ze.copy(this),t);let e=Ze.r,i=Ze.g,s=Ze.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(cn),this.setHSL(cn.h+t,cn.s+e,cn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(cn),t.getHSL(Cr);let i=zs(cn.h,Cr.h,e),s=zs(cn.s,Cr.s,e),r=zs(cn.l,Cr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Ft;Ft.NAMES=Qh;var Ji=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ai=new I,Xi=new I,nl=new I,qi=new I,Jn=new I,$n=new I,$c=new I,sl=new I,rl=new I,ol=new I,al=new de,ll=new de,cl=new de,fn=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ai.subVectors(s,e),Xi.subVectors(i,e),nl.subVectors(t,e);let o=Ai.dot(Ai),a=Ai.dot(Xi),c=Ai.dot(nl),l=Xi.dot(Xi),d=Xi.dot(nl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-a*d)*u,g=(o*d-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qi.x),c.addScaledVector(o,qi.y),c.addScaledVector(a,qi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return al.setScalar(0),ll.setScalar(0),cl.setScalar(0),al.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,i),cl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(ll,r.y),o.addScaledVector(cl,r.z),o}static isFrontFacing(t,e,i,s){return Ai.subVectors(i,e),Xi.subVectors(t,e),Ai.cross(Xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Ai.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Jn.subVectors(s,i),$n.subVectors(r,i),sl.subVectors(t,i);let c=Jn.dot(sl),l=$n.dot(sl);if(c<=0&&l<=0)return e.copy(i);rl.subVectors(t,s);let d=Jn.dot(rl),h=$n.dot(rl);if(d>=0&&h<=d)return e.copy(s);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return o=c/(c-d),e.copy(i).addScaledVector(Jn,o);ol.subVectors(t,r);let f=Jn.dot(ol),g=$n.dot(ol);if(g>=0&&f<=g)return e.copy(r);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector($n,a);let m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return $c.subVectors(r,s),a=(h-d)/(h-d+(f-g)),e.copy(s).addScaledVector($c,a);let p=1/(m+v+u);return o=v*p,a=u*p,e.copy(i).addScaledVector(Jn,o).addScaledVector($n,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bi=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pr.copy(i.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),Ir.subVectors(this.max,Is),jn.subVectors(t.a,Is),Qn.subVectors(t.b,Is),ts.subVectors(t.c,Is),hn.subVectors(Qn,jn),un.subVectors(ts,Qn),Cn.subVectors(jn,ts);let e=[0,-hn.z,hn.y,0,-un.z,un.y,0,-Cn.z,Cn.y,hn.z,0,-hn.x,un.z,0,-un.x,Cn.z,0,-Cn.x,-hn.y,hn.x,0,-un.y,un.x,0,-Cn.y,Cn.x,0];return!hl(e,jn,Qn,ts,Ir)||(e=[1,0,0,0,1,0,0,0,1],!hl(e,jn,Qn,ts,Ir))?!1:(Lr.crossVectors(hn,un),e=[Lr.x,Lr.y,Lr.z],hl(e,jn,Qn,ts,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new I,new I,new I,new I,new I,new I,new I,new I],Ri=new I,Pr=new bi,jn=new I,Qn=new I,ts=new I,hn=new I,un=new I,Cn=new I,Is=new I,Ir=new I,Lr=new I,Pn=new I;function hl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Pn.fromArray(n,r);let a=s.x*Math.abs(Pn.x)+s.y*Math.abs(Pn.y)+s.z*Math.abs(Pn.z),c=t.dot(Pn),l=e.dot(Pn),d=i.dot(Pn);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var Te=new I,Dr=new At,Ud=0,si=class extends Ci{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ud++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=qh,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$h(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.array)}};var Xs=class extends si{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qs=class extends si{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends si{constructor(t,e,i){super(new Float32Array(t),e,i)}},Od=new bi,Ls=new I,ul=new I,$i=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Od.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ls.subVectors(t,this.center);let e=Ls.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ls,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ls.copy(t.center).add(ul)),this.expandByPoint(Ls.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bd=0,yi=new Jt,dl=new Me,es=new I,ci=new bi,Ds=new bi,Oe=new I,xe=class n extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cd(t)?qs:Xs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ut().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(ci.min,Ds.min),ci.expandByPoint(Oe),Oe.addVectors(ci.max,Ds.max),ci.expandByPoint(Oe)):(ci.expandByPoint(Ds.min),ci.expandByPoint(Ds.max))}ci.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Oe.fromBufferAttribute(a,l),c&&(es.fromBufferAttribute(t,l),Oe.add(es)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new si(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new I,c[P]=new I;let d=new I,h=new I,u=new I,f=new At,g=new At,v=new At,m=new I,p=new I;function _(P,C,D){l[P]=l[C]=l[D]=1,d.fromBufferAttribute(i,P),h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,D),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,D),h.sub(d),u.sub(d),g.sub(f),v.sub(f);let U=1/(g.x*v.y-v.x*g.y);isFinite(U)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(U),p.copy(u).multiplyScalar(g.x).addScaledVector(h,-v.x).multiplyScalar(U),a[P].add(m),a[C].add(m),a[D].add(m),c[P].add(p),c[C].add(p),c[D].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,C=E.length;P<C;++P){let D=E[P],U=D.start,H=D.count;for(let A=U,N=U+H;A<N;A+=3)_(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let M=new I,T=new I,y=new I,x=new I;function S(P){y.fromBufferAttribute(s,P),x.copy(y);let C=a[P];M.copy(C),M.sub(y.multiplyScalar(y.dot(C))).normalize(),T.crossVectors(x,C);let U=T.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,U)}for(let P=0,C=i.count;P<C;++P)l[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new si(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,c=new I,l=new I,d=new I,h=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(d),c.add(d),l.add(d),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),d.subVectors(o,r),h.subVectors(s,r),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*d;for(let p=0;p<d;p++)u[g++]=l[f++]}return new si(u,d,h)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,h=l.length;d<h;d++){let u=l[d],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fl=new I,zd=new I,Hd=new Ut,hi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=fl.subVectors(i,e).cross(zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Hd.getNormalMatrix(t),s=this.coplanarPoint(fl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kd=0,ji=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Ms,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Rl,this.blendEquation=zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new hi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zi=new I,pl=new I,Fr=new I,Nr=new I,mn=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){pl.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),Nr.copy(this.origin).sub(pl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fr),a=Nr.dot(this.direction),c=-Nr.dot(Fr),l=Nr.lengthSq(),d=Math.abs(1-o*o),h,u,f,g;if(d>0)if(h=o*c-a,u=o*a-c,g=r*d,h>=0)if(u>=-g)if(u<=g){let v=1/d;h*=v,u*=v,f=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),f=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(pl).addScaledVector(Fr,u),f}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(r=(t.min.y-u.y)*d,o=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,o=(t.min.y-u.y)*d),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,d=a.z,h=t.x-o.x,u=t.y-o.y,f=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,p=i.x-o.x,_=i.y-o.y,E=i.z-o.z,M=Math.abs(c),T=Math.abs(l),y=Math.abs(d),x,S,P,C,D,U,H,A,N,B,k,K;if(M>=T&&M>=y?(P=c,U=h,N=g,K=p,c>=0?(x=l,S=d,C=u,D=f,H=v,A=m,B=_,k=E):(x=d,S=l,C=f,D=u,H=m,A=v,B=E,k=_)):T>=y?(P=l,U=u,N=v,K=_,l>=0?(x=d,S=c,C=f,D=h,H=m,A=g,B=E,k=p):(x=c,S=d,C=h,D=f,H=g,A=m,B=p,k=E)):(P=d,U=f,N=m,K=E,d>=0?(x=c,S=l,C=h,D=u,H=g,A=v,B=p,k=_):(x=l,S=c,C=u,D=h,H=v,A=g,B=_,k=p)),P===0)return null;let W=x/P,J=S/P,et=1/P,yt=C-W*U,Rt=D-J*U,Z=H-W*N,ot=A-J*N,gt=B-W*K,ut=k-J*K,xt=gt*ot-ut*Z,Nt=yt*ut-Rt*gt,pe=Z*Rt-ot*yt;if(s){if(xt<0||Nt<0||pe<0)return null}else if((xt<0||Nt<0||pe<0)&&(xt>0||Nt>0||pe>0))return null;let Lt=xt+Nt+pe;if(Lt===0)return null;let ne=et*(xt*U+Nt*N+pe*K);return(Lt>0?ne<0:ne>0)?null:this.at(ne/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jc=new Jt,In=new mn,Ur=new $i,Qc=new I,Or=new I,Br=new I,zr=new I,ml=new I,Hr=new I,th=new I,kr=new I,$=class extends Me{constructor(t=new xe,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Hr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],h=r[c];d!==0&&(ml.fromBufferAttribute(h,t),o?Hr.addScaledVector(ml,d):Hr.addScaledVector(ml.sub(e),d))}e.add(Hr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ur.copy(i.boundingSphere),Ur.applyMatrix4(r),In.copy(t.ray).recast(t.near),!(Ur.containsPoint(In.origin)===!1&&(In.intersectSphere(Ur,Qc)===null||In.origin.distanceToSquared(Qc)>(t.far-t.near)**2))&&(jc.copy(r).invert(),In.copy(t.ray).applyMatrix4(jc),!(i.boundingBox!==null&&In.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,In)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=E;M<T;M+=3){let y=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);s=Gr(this,p,t,i,l,d,h,y,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=a.getX(m),E=a.getX(m+1),M=a.getX(m+2);s=Gr(this,o,t,i,l,d,h,_,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,T=E;M<T;M+=3){let y=M,x=M+1,S=M+2;s=Gr(this,p,t,i,l,d,h,y,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=m,E=m+1,M=m+2;s=Gr(this,o,t,i,l,d,h,_,E,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Gd(n,t,e,i,s,r,o,a){let c;if(t.side===We?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ui,a),c===null)return null;kr.copy(a),kr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(kr);return l<e.near||l>e.far?null:{distance:l,point:kr.clone(),object:n}}function Gr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Or),n.getVertexPosition(c,Br),n.getVertexPosition(l,zr);let d=Gd(n,t,e,i,Or,Br,zr,th);if(d){let h=new I;fn.getBarycoord(th,Or,Br,zr,h),s&&(d.uv=fn.getInterpolatedAttribute(s,a,c,l,h,new At)),r&&(d.uv1=fn.getInterpolatedAttribute(r,a,c,l,h,new At)),o&&(d.normal=fn.getInterpolatedAttribute(o,a,c,l,h,new I),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new I,materialIndex:0};fn.getNormal(Or,Br,zr,u.normal),d.face=u,d.barycoord=h}return d}var Pi=class extends Qe{constructor(t=null,e=1,i=1,s,r,o,a,c,l=re,d=re,h,u){super(null,o,a,c,l,d,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ri=class extends si{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},is=new Jt,eh=new Jt,Vr=[],ih=new bi,Vd=new Jt,Fs=new $,Ns=new $i,Ys=class extends ${constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,is),ih.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(ih)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,is),Ns.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(i),t.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,is),eh.multiplyMatrices(i,is),Fs.matrixWorld=eh,Fs.raycast(t,Vr);for(let o=0,a=Vr.length;o<a;o++){let c=Vr[o];c.instanceId=r,c.object=this,e.push(c)}Vr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Pi(new Float32Array(s*this.count),s,this.count,No,oi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ln=new $i,Wd=new At(.5,.5),Wr=new I,Fn=class{constructor(t=new hi,e=new hi,i=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],f=r[7],g=r[8],v=r[9],m=r[10],p=r[11],_=r[12],E=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-o,f-d,p-g,T-_).normalize(),s[1].setComponents(l+o,f+d,p+g,T+_).normalize(),s[2].setComponents(l+a,f+h,p+v,T+E).normalize(),s[3].setComponents(l-a,f-h,p-v,T-E).normalize(),i)s[4].setComponents(c,u,m,M).normalize(),s[5].setComponents(l-c,f-u,p-m,T-M).normalize();else if(s[4].setComponents(l-c,f-u,p-m,T-M).normalize(),e===Mi)s[5].setComponents(l+c,f+u,p+m,T+M).normalize();else if(e===Gs)s[5].setComponents(c,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ln.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ln.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ln)}intersectsSprite(t){Ln.center.set(0,0,0);let e=Wd.distanceTo(t.center);return Ln.radius=.7071067811865476+e,Ln.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ln)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nh=new Jt,ho=class n{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Fn),i[s].setFromProjectionMatrix(nh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ii=class extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},uo=new I,fo=new I,sh=new Jt,Us=new mn,Xr=new $i,gl=new I,rh=new I,ti=class extends Me{constructor(t=new xe,e=new Ii){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)uo.fromBufferAttribute(e,s-1),fo.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=uo.distanceTo(fo);t.setAttribute("lineDistance",new Xt(i,1))}else Pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xr.copy(i.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;sh.copy(s).invert(),Us.copy(t.ray).applyMatrix4(sh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let p=d.getX(v),_=d.getX(v+1),E=qr(this,t,Us,c,p,_,v);E&&e.push(E)}if(this.isLineLoop){let v=d.getX(g-1),m=d.getX(f),p=qr(this,t,Us,c,v,m,g-1);p&&e.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=f,m=g-1;v<m;v+=l){let p=qr(this,t,Us,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=qr(this,t,Us,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function qr(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(uo.fromBufferAttribute(a,s),fo.fromBufferAttribute(a,r),e.distanceSqToSegment(uo,fo,gl,rh)>i)return;gl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(gl);if(!(l<t.near||l>t.far))return{distance:l,point:rh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var oh=new I,ah=new I,fs=class extends ti{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)oh.fromBufferAttribute(e,s),ah.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+oh.distanceTo(ah);t.setAttribute("lineDistance",new Xt(i,1))}else Pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zs=class extends Qe{constructor(t=[],e=Hn,i,s,r,o,a,c,l,d){super(t,e,i,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qi=class extends Qe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends Qe{constructor(t,e,i=ii,s,r,o,a=re,c=re,l,d=ui,h=1){if(d!==ui&&d!==sn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,o,a,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ks=class extends fi{constructor(t,e=ii,i=Hn,s,r,o=re,a=re,c,l=ui){let d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,i,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Js=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ht=class n extends xe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],h=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(h,2));function g(v,m,p,_,E,M,T,y,x,S,P){let C=M/x,D=T/S,U=M/2,H=T/2,A=y/2,N=x+1,B=S+1,k=0,K=0,W=new I;for(let J=0;J<B;J++){let et=J*D-H;for(let yt=0;yt<N;yt++){let Rt=yt*C-U;W[v]=Rt*_,W[m]=et*E,W[p]=A,l.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[p]=y>0?1:-1,d.push(W.x,W.y,W.z),h.push(yt/x),h.push(1-J/S),k+=1}}for(let J=0;J<S;J++)for(let et=0;et<x;et++){let yt=u+et+N*J,Rt=u+et+N*(J+1),Z=u+(et+1)+N*(J+1),ot=u+(et+1)+N*J;c.push(yt,Rt,ot),c.push(Rt,Z,ot),K+=6}a.addGroup(f,K,P),f+=K,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ps=class n extends xe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,d=new At;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let f=i+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[u]/t+1)/2,d.y=(o[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$t=class n extends xe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],u=[],f=[],g=0,v=[],m=i/2,p=0;_(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(f,2));function _(){let M=new I,T=new I,y=0,x=(e-t)/i;for(let S=0;S<=r;S++){let P=[],C=S/r,D=C*(e-t)+t;for(let U=0;U<=s;U++){let H=U/s,A=H*c+a,N=Math.sin(A),B=Math.cos(A);T.x=D*N,T.y=-C*i+m,T.z=D*B,h.push(T.x,T.y,T.z),M.set(N,x,B).normalize(),u.push(M.x,M.y,M.z),f.push(H,1-C),P.push(g++)}v.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let C=v[P][S],D=v[P+1][S],U=v[P+1][S+1],H=v[P][S+1];(t>0||P!==0)&&(d.push(C,D,H),y+=3),(e>0||P!==r-1)&&(d.push(D,U,H),y+=3)}l.addGroup(p,y,0),p+=y}function E(M){let T=g,y=new At,x=new I,S=0,P=M===!0?t:e,C=M===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),g++;let D=g;for(let U=0;U<=s;U++){let A=U/s*c+a,N=Math.cos(A),B=Math.sin(A);x.x=P*B,x.y=m*C,x.z=P*N,h.push(x.x,x.y,x.z),u.push(0,C,0),y.x=N*.5+.5,y.y=B*.5*C+.5,f.push(y.x,y.y),g++}for(let U=0;U<s;U++){let H=T+U,A=D+U;M===!0?d.push(A,A+1,H):d.push(A+1,A,H),S+=3}l.addGroup(p,S,M===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tn=class n extends $t{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},po=class n extends xe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),d(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let E=new I,M=new I,T=new I;for(let y=0;y<e.length;y+=3)f(e[y+0],E),f(e[y+1],M),f(e[y+2],T),c(E,M,T,_)}function c(_,E,M,T){let y=T+1,x=[];for(let S=0;S<=y;S++){x[S]=[];let P=_.clone().lerp(M,S/y),C=E.clone().lerp(M,S/y),D=y-S;for(let U=0;U<=D;U++)U===0&&S===y?x[S][U]=P:x[S][U]=P.clone().lerp(C,U/D)}for(let S=0;S<y;S++)for(let P=0;P<2*(y-S)-1;P++){let C=Math.floor(P/2);P%2===0?(u(x[S][C+1]),u(x[S+1][C]),u(x[S][C])):(u(x[S][C+1]),u(x[S+1][C+1]),u(x[S+1][C]))}}function l(_){let E=new I;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(_),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function d(){let _=new I;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let M=m(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;o.push(M,1-T)}g(),h()}function h(){for(let _=0;_<o.length;_+=6){let E=o[_+0],M=o[_+2],T=o[_+4],y=Math.max(E,M,T),x=Math.min(E,M,T);y>.9&&x<.1&&(E<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,E){let M=_*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function g(){let _=new I,E=new I,M=new I,T=new I,y=new At,x=new At,S=new At;for(let P=0,C=0;P<r.length;P+=9,C+=6){_.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),y.set(o[C+0],o[C+1]),x.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),T.copy(_).add(E).add(M).divideScalar(3);let D=m(T);v(y,C+0,_,D),v(x,C+2,E,D),v(S,C+4,M,D)}}function v(_,E,M,T){T<0&&_.x===1&&(o[E]=_.x-1),M.x===0&&M.z===0&&(o[E]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var gn=class n extends po{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},be=class n extends xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<d;p++){let _=p*u-o;for(let E=0;E<l;E++){let M=E*h-r;g.push(M,-_,0),v.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let E=_+l*p,M=_+l*(p+1),T=_+1+l*(p+1),y=_+1+l*p;f.push(E,M,y),f.push(M,T,y)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Nn=class n extends xe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],d=[],h=t,u=(e-t)/s,f=new I,g=new At;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,d.push(g.x,g.y)}h+=u}for(let v=0;v<s;v++){let m=v*(i+1);for(let p=0;p<i;p++){let _=p+m,E=_,M=_+i+1,T=_+i+2,y=_+1;a.push(E,M,y),a.push(M,T,y)}}this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var $s=class n extends xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,d=[],h=new I,u=new I,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let _=[],E=p/i,M=o+E*a,T=t*Math.cos(M),y=Math.sqrt(t*t-T*T),x=0;p===0&&o===0?x=.5/e:p===i&&c===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let P=S/e,C=s+P*r;h.x=-y*Math.cos(C),h.y=T,h.z=y*Math.sin(C),g.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),m.push(P+x,1-E),_.push(l++)}d.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let E=d[p][_+1],M=d[p][_],T=d[p+1][_],y=d[p+1][_+1];(p!==0||o>0)&&f.push(E,M,y),(p!==i-1||c<Math.PI)&&f.push(M,T,y)}this.setIndex(f),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var en=class n extends xe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],d=[],h=[],u=new I,f=new I,g=new I;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let p=0;p<=s;p++){let _=p/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),l.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),g.subVectors(f,u).normalize(),d.push(g.x,g.y,g.z),h.push(p/s),h.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let p=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,E=(s+1)*(v-1)+m,M=(s+1)*v+m;c.push(p,_,M),c.push(_,E,M)}this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Gn(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(lh(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(lh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Je(n){let t={};for(let e=0;e<n.length;e++){let i=Gn(n[e]);for(let s in i)t[s]=i[s]}return t}function lh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Jl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var tu={clone:Gn,merge:Je},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gn(t.uniforms),this.uniformsGroups=Xd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[i].value=new At().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new de().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Jt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mo=class extends Pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ms=class extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ma,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},go=class extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ns(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Yr(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var xn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xo=class extends xn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _l:r=t,a=2*e-i;break;case yl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _l:o=t,c=2*i-e;break;case yl:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),v=g*g,m=v*g,p=-u*m+2*u*v-u*g,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,E=(-1-f)*m+(1.5+f)*v+.5*g,M=f*m-f*v;for(let T=0;T!==a;++T)r[T]=p*o[d+T]+_*o[l+T]+E*o[c+T]+M*o[h+T];return r}},vo=class extends xn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(i-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)r[u]=o[l+u]*h+o[c+u]*d;return r}},_o=class extends xn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yo=class extends xn{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this.inTangents,h=this.outTangents;if(!d||!h){let g=(i-e)/(s-e),v=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*v+o[c+m]*g;return r}let u=a*2,f=t-1;for(let g=0;g!==a;++g){let v=o[l+g],m=o[c+g],p=f*u+g*2,_=h[p],E=h[p+1],M=t*u+g*2,T=d[M],y=d[M+1],x=Kd(i,e,_,T,s);r[g]=eu(x,v,E,y,m)}return r}};function eu(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Zd(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Kd(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=eu(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let c=Zd(r,t,e,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ns(e,this.TimeBufferType),this.values=ns(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ns(t.times,Array),values:ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Yr(t.settings)&&(i.settings={inTangents:ns(t.settings.inTangents,Array),outTangents:ns(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case Jr:e=this.InterpolantFactoryMethodSmooth;break;case xl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Jr;case this.InterpolantFactoryMethodBezier:return xl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Yr(this.settings)&&(ch(this.settings.inTangents,t),ch(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Yr(this.settings)&&(hh(this.settings.inTangents,t),hh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Dt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Dt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&hd(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Dt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,u=h-i,f=h+i;for(let g=0;g!==i;++g){let v=e[h+g];if(v!==e[u+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ch(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function hh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=oo;var vn=class extends pi{constructor(t,e,i){super(t,e,i)}};vn.prototype.ValueTypeName="bool";vn.prototype.ValueBufferType=Array;vn.prototype.DefaultInterpolation=Hs;vn.prototype.InterpolantFactoryMethodLinear=void 0;vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};Mo.prototype.ValueTypeName="color";var bo=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};bo.prototype.ValueTypeName="number";var So=class extends xn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let d=l+a;l!==d;l+=4)ie.slerpFlat(r,0,o,l-a,o,l,c);return r}},js=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var _n=class extends pi{constructor(t,e,i){super(t,e,i)}};_n.prototype.ValueTypeName="string";_n.prototype.ValueBufferType=Array;_n.prototype.DefaultInterpolation=Hs;_n.prototype.InterpolantFactoryMethodLinear=void 0;_n.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends pi{constructor(t,e,i,s){super(t,e,i,s)}};Eo.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},iu=new wo,To=class{constructor(t){this.manager=t!==void 0?t:iu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends Me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},tr=class extends Qs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}};var Zr=new I,Kr=new ie,Ni=new I,er=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zr,Kr,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Kr,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Zr,Kr,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Kr,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},dn=new I,uh=new At,dh=new At,Ge=class extends er{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(dn.x,dn.y).multiplyScalar(-t/dn.z),dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dn.x,dn.y).multiplyScalar(-t/dn.z)}getViewSize(t,e){return this.getViewBounds(t,uh,dh),e.subVectors(dh,uh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Bs*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gs=class extends er{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ir=class extends Qs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var xs=class extends xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ss=-90,rs=1,vs=class extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new Ge(ss,rs,t,e);r.layers=this.layers,this.add(r);let o=new Ge(ss,rs,t,e);o.layers=this.layers,this.add(o);let a=new Ge(ss,rs,t,e);a.layers=this.layers,this.add(a);let c=new Ge(ss,rs,t,e);c.layers=this.layers,this.add(c);let l=new Ge(ss,rs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ao=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var $l="\\[\\]\\.:\\/",Jd=new RegExp("["+$l+"]","g"),jl="[^"+$l+"]",$d="[^"+$l.replace("\\.","")+"]",jd=/((?:WC+[\/:])*)/.source.replace("WC",jl),Qd=/(WCOD+)?/.source.replace("WCOD",$d),tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),ef=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),nf=new RegExp("^"+jd+Qd+tf+ef+"$"),sf=["material","materials","bones","map"],Ml=class{constructor(t,e,i){let s=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jd,"")}static parseTrackName(t){let e=nf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Ml;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kx=new Float32Array(1);var fh=new Jt,Un=class{constructor(t,e,i=0,s=1/0){this.ray=new mn(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new us,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Dt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fh),this}intersectObject(t,e=!0,i=[]){return bl(t,this,i,e),i.sort(ph),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)bl(t[s],this,i,e);return i.sort(ph),i}};function ph(n,t){return n.distance-t.distance}function bl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)bl(r[o],t,e,!0)}}var _s=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Vt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Vt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var sc=class sc{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};sc.prototype.isMatrix2=!0;var Sl=sc;var nr=class extends fs{constructor(t=10,e=10,i=4473924,s=8947848){i=new Ft(i),s=new Ft(s);let r=e/2,o=t/e,a=t/2,c=[],l=[];for(let u=0,f=0,g=-a;u<=e;u++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let v=u===r?i:s;v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3,v.toArray(l,f),f+=3}let d=new xe;d.setAttribute("position",new Xt(c,3)),d.setAttribute("color",new Xt(l,3));let h=new Ii({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var On=class extends Ci{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ql(n,t,e,i){let s=rf(i);switch(e){case kl:return n*t;case No:return n*t/s.components*s.byteLength;case Uo:return n*t/s.components*s.byteLength;case Sn:return n*t*2/s.components*s.byteLength;case Oo:return n*t*2/s.components*s.byteLength;case Gl:return n*t*3/s.components*s.byteLength;case Ee:return n*t*4/s.components*s.byteLength;case Bo:return n*t*4/s.components*s.byteLength;case ar:case lr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cr:case hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Go:return Math.max(n,16)*Math.max(t,8)/4;case zo:case ko:return Math.max(n,8)*Math.max(t,8)/2;case Vo:case Wo:case qo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xo:case ur:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case $o:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ta:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ea:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ia:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case na:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case sa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ra:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case oa:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case aa:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case la:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ca:case ha:case ua:return Math.ceil(n/4)*Math.ceil(t/4)*16;case da:case fa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case dr:case pa:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rf(n){switch(n){case ei:case Ol:return{byteLength:1,components:1};case Ss:case Bl:case mi:return{byteLength:2,components:1};case Do:case Fo:return{byteLength:2,components:4};case ii:case Lo:case oi:return{byteLength:4,components:1};case zl:case Hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Eu(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function af(n){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,h=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let d=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){let g=h[u],v=h[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){let v=h[f];n.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cf=`#ifdef USE_ALPHAHASH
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
#endif`,hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pf=`#ifdef USE_AOMAP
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
#endif`,mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gf=`#ifdef USE_BATCHING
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
#endif`,xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mf=`#ifdef USE_IRIDESCENCE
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
#endif`,bf=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,If=`#define PI 3.141592653589793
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
} // validated`,Lf=`vec3 transformedNormal = objectNormal;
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
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zf=`#ifdef USE_GRADIENTMAP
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
}`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`uniform sampler2D dfgLUT;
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
}`,op=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mp=`#if defined( USE_MORPHCOLORS )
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
#endif`,bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pp=`#ifdef USE_NORMALMAP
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
#endif`,Ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qp=`float getShadowMask() {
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
}`,Yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform float backgroundBlurriness;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,bm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define NORMAL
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
}`,Cm=`#define PHONG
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
}`,Pm=`#define PHONG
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
}`,Im=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Dm=`#define TOON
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
}`,Fm=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 color;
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
}`,zm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:lf,alphahash_pars_fragment:cf,alphamap_fragment:hf,alphamap_pars_fragment:uf,alphatest_fragment:df,alphatest_pars_fragment:ff,aomap_fragment:pf,aomap_pars_fragment:mf,batching_pars_vertex:gf,batching_vertex:xf,begin_vertex:vf,beginnormal_vertex:_f,bsdfs:yf,iridescence_fragment:Mf,bumpmap_pars_fragment:bf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:Ef,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Tf,color_fragment:Af,color_pars_fragment:Rf,color_pars_vertex:Cf,color_vertex:Pf,common:If,defaultnormal_vertex:Lf,displacementmap_pars_vertex:Df,displacementmap_vertex:Ff,emissivemap_fragment:Nf,emissivemap_pars_fragment:Uf,colorspace_fragment:Of,colorspace_pars_fragment:Bf,envmap_fragment:zf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:kf,envmap_pars_vertex:Gf,envmap_physical_pars_fragment:Qf,envmap_vertex:Vf,fog_vertex:Wf,fog_pars_vertex:Xf,fog_fragment:qf,fog_pars_fragment:Yf,gradientmap_pars_fragment:Zf,lightmap_pars_fragment:Kf,lights_lambert_fragment:Jf,lights_lambert_pars_fragment:$f,lights_pars_begin:jf,lights_toon_fragment:tp,lights_toon_pars_fragment:ep,lights_phong_fragment:ip,lights_phong_pars_fragment:np,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:op,lights_fragment_maps:ap,lights_fragment_end:lp,lightprobes_pars_fragment:cp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:fp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:xp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:_p,morphinstance_vertex:yp,morphcolor_vertex:Mp,morphnormal_vertex:bp,morphtarget_pars_vertex:Sp,morphtarget_vertex:Ep,normal_fragment_begin:wp,normal_fragment_maps:Tp,normal_pars_fragment:Ap,normal_pars_vertex:Rp,normal_vertex:Cp,normalmap_pars_fragment:Pp,clearcoat_normal_fragment_begin:Ip,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Fp,opaque_fragment:Np,packing:Up,premultiplied_alpha_fragment:Op,project_vertex:Bp,dithering_fragment:zp,dithering_pars_fragment:Hp,roughnessmap_fragment:kp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:qp,skinbase_vertex:Yp,skinning_pars_vertex:Zp,skinning_vertex:Kp,skinnormal_vertex:Jp,specularmap_fragment:$p,specularmap_pars_fragment:jp,tonemapping_fragment:Qp,tonemapping_pars_fragment:tm,transmission_fragment:em,transmission_pars_fragment:im,uv_pars_fragment:nm,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:om,background_vert:am,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:um,cube_frag:dm,depth_vert:fm,depth_frag:pm,distance_vert:mm,distance_frag:gm,equirect_vert:xm,equirect_frag:vm,linedashed_vert:_m,linedashed_frag:ym,meshbasic_vert:Mm,meshbasic_frag:bm,meshlambert_vert:Sm,meshlambert_frag:Em,meshmatcap_vert:wm,meshmatcap_frag:Tm,meshnormal_vert:Am,meshnormal_frag:Rm,meshphong_vert:Cm,meshphong_frag:Pm,meshphysical_vert:Im,meshphysical_frag:Lm,meshtoon_vert:Dm,meshtoon_frag:Fm,points_vert:Nm,points_frag:Um,shadow_vert:Om,shadow_frag:Bm,sprite_vert:zm,sprite_frag:Hm},_t={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},zi={basic:{uniforms:Je([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Je([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Je([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Je([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Je([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Je([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Je([_t.points,_t.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Je([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Je([_t.common,_t.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Je([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Je([_t.sprite,_t.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:Je([_t.common,_t.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:Je([_t.lights,_t.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};zi.physical={uniforms:Je([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var xa={r:0,b:0,g:0},km=new Jt,wu=new Ut;wu.set(-1,0,0,0,1,0,0,0,1);function Gm(n,t,e,i,s,r){let o=new Ft(0),a=s===!0?0:1,c,l,d=null,h=0,u=null;function f(_){let E=_.isScene===!0?_.background:null;if(E&&E.isTexture){let M=_.backgroundBlurriness>0;E=t.get(E,M)}return E}function g(_){let E=!1,M=f(_);M===null?m(o,a):M&&M.isColor&&(m(M,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(_,E){let M=f(E);M&&M.isCubeTexture?(l===void 0&&(l=new $(new Ht(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:Gn(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,y,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wu),l.material.toneMapped=Kt.getTransfer(M.colorSpace)!==ee,(d!==M||h!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=M,h=M.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new $(new be(2,2),new Pe({name:"BackgroundMaterial",uniforms:Gn(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(M.colorSpace)!==ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,h=M.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,E){_.getRGB(xa,Jl(n)),e.buffers.color.setClear(xa.r,xa.g,xa.b,E,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,E=1){o.set(_),a=E,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:g,addToRenderList:v,dispose:p}}function Vm(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(D,U,H,A,N){let B=!1,k=h(D,A,H,U);r!==k&&(r=k,l(r.object)),B=f(D,A,H,N),B&&g(D,A,H,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(D,U,H,A),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function d(D){return n.deleteVertexArray(D)}function h(D,U,H,A){let N=A.wireframe===!0,B=i[U.id];B===void 0&&(B={},i[U.id]=B);let k=D.isInstancedMesh===!0?D.id:0,K=B[k];K===void 0&&(K={},B[k]=K);let W=K[H.id];W===void 0&&(W={},K[H.id]=W);let J=W[N];return J===void 0&&(J=u(c()),W[N]=J),J}function u(D){let U=[],H=[],A=[];for(let N=0;N<e;N++)U[N]=0,H[N]=0,A[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:A,object:D,attributes:{},index:null}}function f(D,U,H,A){let N=r.attributes,B=U.attributes,k=0,K=H.getAttributes();for(let W in K)if(K[W].location>=0){let et=N[W],yt=B[W];if(yt===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor)),et===void 0||et.attribute!==yt||yt&&et.data!==yt.data)return!0;k++}return r.attributesNum!==k||r.index!==A}function g(D,U,H,A){let N={},B=U.attributes,k=0,K=H.getAttributes();for(let W in K)if(K[W].location>=0){let et=B[W];et===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let yt={};yt.attribute=et,et&&et.data&&(yt.data=et.data),N[W]=yt,k++}r.attributes=N,r.attributesNum=k,r.index=A}function v(){let D=r.newAttributes;for(let U=0,H=D.length;U<H;U++)D[U]=0}function m(D){p(D,0)}function p(D,U){let H=r.newAttributes,A=r.enabledAttributes,N=r.attributeDivisors;H[D]=1,A[D]===0&&(n.enableVertexAttribArray(D),A[D]=1),N[D]!==U&&(n.vertexAttribDivisor(D,U),N[D]=U)}function _(){let D=r.newAttributes,U=r.enabledAttributes;for(let H=0,A=U.length;H<A;H++)U[H]!==D[H]&&(n.disableVertexAttribArray(H),U[H]=0)}function E(D,U,H,A,N,B,k){k===!0?n.vertexAttribIPointer(D,U,H,N,B):n.vertexAttribPointer(D,U,H,A,N,B)}function M(D,U,H,A){v();let N=A.attributes,B=H.getAttributes(),k=U.defaultAttributeValues;for(let K in B){let W=B[K];if(W.location>=0){let J=N[K];if(J===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let et=J.normalized,yt=J.itemSize,Rt=t.get(J);if(Rt===void 0)continue;let Z=Rt.buffer,ot=Rt.type,gt=Rt.bytesPerElement,ut=ot===n.INT||ot===n.UNSIGNED_INT||J.gpuType===Lo;if(J.isInterleavedBufferAttribute){let xt=J.data,Nt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,pe=J.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Lt=0;Lt<W.locationSize;Lt++)p(W.location+Lt,xt.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Lt=0;Lt<W.locationSize;Lt++)m(W.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Lt=0;Lt<W.locationSize;Lt++)E(W.location+Lt,yt/W.locationSize,ot,et,Nt*gt,(pe+yt/W.locationSize*Lt)*gt,ut)}else{if(J.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)p(W.location+xt,J.meshPerAttribute);D.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let xt=0;xt<W.locationSize;xt++)E(W.location+xt,yt/W.locationSize,ot,et,yt*gt,yt/W.locationSize*xt*gt,ut)}}else if(k!==void 0){let et=k[K];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(W.location,et);break;case 3:n.vertexAttrib3fv(W.location,et);break;case 4:n.vertexAttrib4fv(W.location,et);break;default:n.vertexAttrib1fv(W.location,et)}}}}_()}function T(){P();for(let D in i){let U=i[D];for(let H in U){let A=U[H];for(let N in A){let B=A[N];for(let k in B)d(B[k].object),delete B[k];delete A[N]}}delete i[D]}}function y(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let H in U){let A=U[H];for(let N in A){let B=A[N];for(let k in B)d(B[k].object),delete B[k];delete A[N]}}delete i[D.id]}function x(D){for(let U in i){let H=i[U];for(let A in H){let N=H[A];if(N[D.id]===void 0)continue;let B=N[D.id];for(let k in B)d(B[k].object),delete B[k];delete N[D.id]}}}function S(D){for(let U in i){let H=i[U],A=D.isInstancedMesh===!0?D.id:0,N=H[A];if(N!==void 0){for(let B in N){let k=N[B];for(let K in k)d(k[K].object),delete k[K];delete N[B]}delete H[A],Object.keys(H).length===0&&delete i[U]}}}function P(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Wm(n,t,e){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),e.update(l,i,1)}function o(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),e.update(l,i,d))}function a(c,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let f=0;f<d;f++)u+=l[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Ee&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ei&&x!==oi&&!S&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(Pt("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:y}}function qm(n){let t=this,e=null,i=0,s=!1,r=!1,o=new hi,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||i!==0||s;return s=u,i=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?d(null):l();else{let _=r?0:i,E=_*4,M=p.clippingState||null;c.value=M,M=d(g,u,E,f);for(let T=0;T!==E;++T)M[T]=e[T];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,u,f,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,M=f;E!==v;++E,M+=4)o.copy(h[E]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var gr=class extends Ae{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Zs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ht(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:Gn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:We,blending:Bn});r.uniforms.tEquirect.value=e;let o=new $(s,r),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=ue),new vs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},nu=256,Ym=3,Zm=20,Tu=256,Au=16,Km=3,Jm=new I,$m=new Ft,_a=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vs(1,10,null),this._boxMesh=new $(new Ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Jm}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor($m));let m=new vs(i,s,d);return m.position.copy(a),m.update(c,t),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,t.background=v,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nu,Zl(t))}_fromTexture(t,e){t.mapping===Hn||t.mapping===bs?this._setSize(t.image.length===0?nu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=su(t,!1,!1),i=Math.log2(t)-Ym;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=su(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Hn||t.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ru()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jm(),this._integrationMaterial=Qm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Au);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-Km)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Tu*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function su(n,t,e){return new gr(n,{minFilter:Li,generateMipmaps:t,type:mi,colorSpace:pn,depthBuffer:e})}function xr(n,t,e){return new Pe({name:n,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:We,blending:Bn,depthTest:!1,depthWrite:!1})}function jm(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tu}u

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
	`)}function Qm(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Au}},`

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
	`)}function tg(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zm}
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
	`)}function ru(){return xr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ou(){return xr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function eg(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Co||f===Po)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new gr(g.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",l),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Co||f===Po,v=f===Hn||f===bs;if(g||v){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new _a(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return g&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new _a(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function a(u,f){return f===Co?u.mapping=Hn:f===Po&&(u.mapping=bs),u}function c(u){let f=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&f++;return f===g}function l(u){let f=u.target;f.removeEventListener("dispose",l);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function ig(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Os("WebGLRenderer: "+i+" extension not supported."),s}}}function ng(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function d(g){let v=g.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function h(g){let v=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=v!==null?v.array.length:m.array.length/3-1,E=m.count>=65535?qs:Xs,M=new E(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){let x=v.array;p=v.version;for(let S=0,P=0;S<_;S+=3){let C=x[S+0],D=x[S+1],U=x[S+2];T[P++]=C,T[P++]=D,T[P++]=D,T[P++]=U,T[P++]=U,T[P++]=C}}else{p=m.version;for(let x=0,S=0;x<_;x+=3){let P=x+0,C=x+1,D=x+2;T[S++]=P,T[S++]=C,T[S++]=C,T[S++]=D,T[S++]=D,T[S++]=P}}M.version=p;let y=r.get(g);y&&t.remove(y),r.set(g,M)}function u(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&h(g)}else h(g);return r.get(g)}function f(){for(let g in s){let v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:d,getWireframeAttribute:u,dispose:f}}function sg(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,u){n.drawElements(i,u,r,h*o),e.update(u,i,1)}function l(h,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,h*o,f),e.update(u,i,f))}function d(h,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function rg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Dt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function og(n,t,e){let i=new WeakMap,s=new de;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0,u=i.get(a);if(u===void 0||u.count!==h){let P=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),v===!0&&(E=3);let M=a.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*T*4*h),x=new Ws(y,M,T,h);x.type=oi,x.needsUpdate=!0;let S=E*4;for(let C=0;C<h;C++){let D=m[C],U=p[C],H=_[C],A=M*T*4*C;for(let N=0;N<D.count;N++){let B=N*S;f===!0&&(s.fromBufferAttribute(D,N),y[A+B+0]=s.x,y[A+B+1]=s.y,y[A+B+2]=s.z,y[A+B+3]=0),g===!0&&(s.fromBufferAttribute(U,N),y[A+B+4]=s.x,y[A+B+5]=s.y,y[A+B+6]=s.z,y[A+B+7]=0),v===!0&&(s.fromBufferAttribute(H,N),y[A+B+8]=s.x,y[A+B+9]=s.y,y[A+B+10]=s.z,y[A+B+11]=H.itemSize===4?s.w:1)}}u={count:h,texture:x,size:new At(M,T)},i.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function ag(n,t,e,i,s){let r=new WeakMap;function o(l){let d=s.render.frame,h=l.geometry,u=t.get(l,h);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function a(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var lg={[Pl]:"LINEAR_TONE_MAPPING",[Il]:"REINHARD_TONE_MAPPING",[Ll]:"CINEON_TONE_MAPPING",[Dl]:"ACES_FILMIC_TONE_MAPPING",[rr]:"AGX_TONE_MAPPING",[Nl]:"NEUTRAL_TONE_MAPPING",[Fl]:"CUSTOM_TONE_MAPPING"};function cg(n,t,e,i,s,r){let o=new Ae(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,d=new xe;d.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let h=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new $(d,h),f=new gs(-1,1,1,-1,0,1),g=null,v=null,m=!1,p,_=null,E=[],M=!1;this.setSize=function(T,y){o.setSize(T,y),a!==null&&a.setSize(T,y),c!==null&&c.setSize(T,y);for(let x=0;x<E.length;x++){let S=E[x];S.setSize&&S.setSize(T,y)}},this.setEffects=function(T){E=T,M=E.length>0&&E[0].isRenderPass===!0;let y=o.width,x=o.height;E.length>0&&a===null&&(a=new Ae(y,x,{type:mi,depthBuffer:!1,stencilBuffer:!1}),c=new Ae(y,x,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&E.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new fi(y,x),r===!0&&(l.format=sn,l.type=kn)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<E.length;P++){let C=E[P];C.setSize&&C.setSize(y,x),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(T,y){if(m||T.toneMapping===Si&&E.length===0)return!1;if(_=y,y!==null){let x=y.width,S=y.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return M===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=Si,!0},this.hasRenderPass=function(){return M},this.end=function(T,y){T.toneMapping=p,m=!0;let x=o,S=a;for(let P=0;P<E.length;P++){let C=E[P];C.enabled!==!1&&(C.render(T,S,x,y),C.needsSwap!==!1&&(x=S,S=S===a?c:a))}if(g!==T.outputColorSpace||v!==T.toneMapping){g=T.outputColorSpace,v=T.toneMapping,h.defines={},Kt.getTransfer(g)===ee&&(h.defines.SRGB_TRANSFER="");let P=lg[v];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}var Ru=new Qe,Cu=new fi(1,1),Pu=new Ks(1),Iu=new Ws,Lu=new co,Du=new Zs,au=[],lu=[],cu=new Float32Array(16),hu=new Float32Array(9),uu=new Float32Array(4);function Ts(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=au[s];if(r===void 0&&(r=new Float32Array(s),au[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ma(n,t){let e=lu[t];e===void 0&&(e=new Int32Array(t),lu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function hg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function pg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;uu.set(i),n.uniformMatrix2fv(this.addr,!1,uu),Le(e,i)}}function mg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;hu.set(i),n.uniformMatrix3fv(this.addr,!1,hu),Le(e,i)}}function gg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;cu.set(i),n.uniformMatrix4fv(this.addr,!1,cu),Le(e,i)}}function xg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function vg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function _g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function yg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function Mg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function Sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function ba(n){return n.version===0&&(n.compareFunction=Xl,n.needsUpdate=!0),n}function wg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ba(Cu):r=Ru,e.setTexture2D(t||r,s)}function Tg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Lu,s)}function Ag(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ba(Pu):r=Du,e.setTextureCube(t||r,s)}function Rg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Iu,s)}function Cg(n){switch(n){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return vg;case 35668:case 35672:return _g;case 35669:case 35673:return yg;case 5125:return Mg;case 36294:return bg;case 36295:return Sg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(n,t){n.uniform1fv(this.addr,t)}function Ig(n,t){let e=Ts(t,this.size,2);n.uniform2fv(this.addr,e)}function Lg(n,t){let e=Ts(t,this.size,3);n.uniform3fv(this.addr,e)}function Dg(n,t){let e=Ts(t,this.size,4);n.uniform4fv(this.addr,e)}function Fg(n,t){let e=Ts(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ng(n,t){let e=Ts(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ug(n,t){let e=Ts(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Og(n,t){n.uniform1iv(this.addr,t)}function Bg(n,t){n.uniform2iv(this.addr,t)}function zg(n,t){n.uniform3iv(this.addr,t)}function Hg(n,t){n.uniform4iv(this.addr,t)}function kg(n,t){n.uniform1uiv(this.addr,t)}function Gg(n,t){n.uniform2uiv(this.addr,t)}function Vg(n,t){n.uniform3uiv(this.addr,t)}function Wg(n,t){n.uniform4uiv(this.addr,t)}function Xg(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=ba(Cu):o=Ru;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function qg(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lu,r[o])}function Yg(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=ba(Pu):o=Du;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Zg(n,t,e){let i=this.cache,s=t.length,r=Ma(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Iu,r[o])}function Kg(n){switch(n){case 5126:return Pg;case 35664:return Ig;case 35665:return Lg;case 35666:return Dg;case 35674:return Fg;case 35675:return Ng;case 35676:return Ug;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return Hg;case 5125:return kg;case 36294:return Gg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return Zg}}var ac=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Cg(e.type)}},lc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kg(e.type)}},cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},rc=/(\w+)(\])?(\[|\.)?/g;function du(n,t){n.seq.push(t),n.map[t.id]=t}function Jg(n,t,e){let i=n.name,s=i.length;for(rc.lastIndex=0;;){let r=rc.exec(i),o=rc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){du(e,l===void 0?new ac(a,n,t):new lc(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new cc(a),du(e,h)),e=h}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Jg(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function fu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var $g=37297,jg=0;function Qg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var pu=new Ut;function t0(n){Kt._getMatrix(pu,Kt.workingColorSpace,n);let t=`mat3( ${pu.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case ks:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Qg(n.getShaderSource(t),a)}else return r}function e0(n,t){let e=t0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i0={[Pl]:"Linear",[Il]:"Reinhard",[Ll]:"Cineon",[Dl]:"ACESFilmic",[rr]:"AgX",[Nl]:"Neutral",[Fl]:"Custom"};function n0(n,t){let e=i0[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var va=new I;function s0(){Kt.getLuminanceCoefficients(va);let n=va.x.toFixed(4),t=va.y.toFixed(4),e=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function o0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function a0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function mr(n){return n!==""}function gu(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l0=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(n){return n.replace(l0,c0)}function c0(n,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hc(e)}var h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(n){return n.replace(h0,u0)}function u0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _u(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var d0={[sr]:"SHADOWMAP_TYPE_PCF",[ys]:"SHADOWMAP_TYPE_VSM"};function f0(n){return d0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p0={[bs]:"ENVMAP_MODE_REFRACTION"};function m0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":p0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g0={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[Uh]:"ENVMAP_BLENDING_MIX",[Oh]:"ENVMAP_BLENDING_ADD"};function x0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":g0[n.combine]||"ENVMAP_BLENDING_NONE"}function v0(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=f0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=m0(e),h=x0(e),u=r0(e),f=o0(r),g=s.createProgram(),v,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(mr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(mr).join(`
`),m.length>0&&(m+=`
`)):(v=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),m=[_u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Si?n0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,e0("linearToOutputTexel",e.outputColorSpace),s0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),o=hc(o),o=gu(o,e),o=xu(o,e),a=hc(a),a=gu(a,e),a=xu(a,e),o=vu(o),a=vu(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===fr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+v+o,E=p+m+a,M=fu(s,s.VERTEX_SHADER,_),T=fu(s,s.FRAGMENT_SHADER,E);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(T)||"",A=D.trim(),N=U.trim(),B=H.trim(),k=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,M,T);else{let W=mu(s,M,"vertex"),J=mu(s,T,"fragment");Dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+A+`
`+W+`
`+J)}else A!==""?Pt("WebGLProgram: Program Info Log:",A):(N===""||B==="")&&(K=!1);K&&(C.diagnostics={runnable:k,programLog:A,vertexShader:{log:N,prefix:v},fragmentShader:{log:B,prefix:m}})}s.deleteShader(M),s.deleteShader(T),x=new ws(s,g),S=a0(s,g)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,$g)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var _0=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new dc(t),e.set(t,i)),i}},dc=class{constructor(t){this.id=_0++,this.code=t,this.usedTimes=0}};function y0(n){return n===Sn||n===ur||n===dr}function M0(n,t,e,i,s,r){let o=new us,a=new uc,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,S,P,C,D,U){let H=C.fog,A=D.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||N,B),K=u[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Pt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let J=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,et=J!==void 0?J.length:0,yt=0;A.morphAttributes.position!==void 0&&(yt=1),A.morphAttributes.normal!==void 0&&(yt=2),A.morphAttributes.color!==void 0&&(yt=3);let Rt,Z,ot,gt;if(K){let vt=zi[K];Rt=vt.vertexShader,Z=vt.fragmentShader}else{Rt=x.vertexShader,Z=x.fragmentShader;let vt=a.getVertexShaderStage(x),se=a.getFragmentShaderStage(x);a.update(x,vt,se),ot=vt.id,gt=se.id}let ut=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,pe=D.isBatchedMesh===!0,Lt=!!x.map,ne=!!x.matcap,oe=!!k,qt=oe&&k.isPMREMTexture===!0,ze=!!x.aoMap,Re=!!x.lightMap,ni=!!x.bumpMap&&x.wireframe===!1,_e=!!x.normalMap,Fi=!!x.displacementMap,Fe=!!x.emissiveMap,gi=!!x.metalnessMap,xi=!!x.roughnessMap,vi=x.anisotropy>0,z=x.clearcoat>0,_i=x.diffuseRoughness>0,me=x.dispersion>0,ge=x.retroreflectivity>0,mt=x.iridescence>0,Ce=x.sheen>0,It=x.transmission>0,Ot=vi&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,b=z&&!!x.clearcoatNormalMap,V=z&&!!x.clearcoatRoughnessMap,nt=_i&&!!x.diffuseRoughnessMap,it=mt&&!!x.iridescenceMap,at=mt&&!!x.iridescenceThicknessMap,ft=Ce&&!!x.sheenColorMap,j=Ce&&!!x.sheenRoughnessMap,Q=!!x.specularMap,ct=!!x.specularColorMap,F=!!x.specularIntensityMap,tt=It&&!!x.transmissionMap,Y=It&&!!x.thicknessMap,ht=!!x.gradientMap,rt=!!x.alphaMap,lt=x.alphaTest>0,Tt=!!x.alphaHash,kt=!!x.extensions,st=Si;x.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(st=n.toneMapping);let Ct=qt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,zt={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Rt,fragmentShader:Z,defines:x.defines,customVertexShaderID:ot,customFragmentShaderID:gt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:pe,batchingColor:pe&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,outputColorSpace:ut===null?n.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:ne,envMap:oe,envMapMode:oe&&k.mapping,envMapPMREM:qt,envMapMaxLod:qt?Ct.length-1:null,envMapSize:qt?Ct[0].width:null,aoMap:ze,lightMap:Re,bumpMap:ni,normalMap:_e,displacementMap:Fi,emissiveMap:Fe,normalMapObjectSpace:_e&&x.normalMapType===zh,normalMapTangentSpace:_e&&x.normalMapType===ga,packedNormalMap:_e&&x.normalMapType===ga&&y0(x.normalMap.format),metalnessMap:gi,roughnessMap:xi,anisotropy:vi,anisotropyMap:Ot,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:_i,diffuseRoughnessMap:nt,dispersion:me,retroreflection:ge,iridescence:mt,iridescenceMap:it,iridescenceThicknessMap:at,sheen:Ce,sheenColorMap:ft,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ct,specularIntensityMap:F,transmission:It,transmissionMap:tt,thicknessMap:Y,gradientMap:ht,opaque:x.transparent===!1&&x.blending===Ms&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:lt,alphaHash:Tt,combine:x.combine,mapUv:Lt&&f(x.map.channel),aoMapUv:ze&&f(x.aoMap.channel),lightMapUv:Re&&f(x.lightMap.channel),bumpMapUv:ni&&f(x.bumpMap.channel),normalMapUv:_e&&f(x.normalMap.channel),displacementMapUv:Fi&&f(x.displacementMap.channel),emissiveMapUv:Fe&&f(x.emissiveMap.channel),metalnessMapUv:gi&&f(x.metalnessMap.channel),roughnessMapUv:xi&&f(x.roughnessMap.channel),anisotropyMapUv:Ot&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:ct&&f(x.specularColorMap.channel),specularIntensityMapUv:F&&f(x.specularIntensityMap.channel),transmissionMapUv:tt&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:rt&&f(x.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(_e||vi),vertexNormals:!!A.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!A.attributes.uv&&(Lt||rt),fog:!!H,useFog:x.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||A.attributes.normal===void 0&&_e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:st,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&Kt.getTransfer(x.map.colorSpace)===ee,decodeVideoTextureEmissive:Fe&&x.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(x.emissiveMap.colorSpace)===ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Be,flipSided:x.side===We,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),p(S,x),S.push(n.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let S=u[x.type],P;if(S){let C=zi[S];P=tu.clone(C.uniforms)}else P=x.uniforms;return P}function E(x,S){let P=d.get(S);return P!==void 0?++P.usedTimes:(P=new v0(n,S,x,s),l.push(P),d.set(S,P)),P}function M(x){if(--x.usedTimes===0){let S=l.indexOf(x);l[S]=l[l.length-1],l.pop(),d.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function y(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:y}}function b0(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function S0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function yu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Mu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,v,m,p){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:p},n[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=g,_.materialVariant=o(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=p),t++,_}function c(u,f,g,v,m,p,_){_.reversedDepth===!0&&(m=-m);let E=a(u,f,g,v,m,p);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function l(u,f,g,v,m,p){let _=a(u,f,g,v,m,p);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):e.unshift(_)}function d(u,f){e.length>1&&e.sort(u||S0),i.length>1&&i.sort(f||yu),s.length>1&&s.sort(f||yu)}function h(){for(let u=t,f=n.length;u<f;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:d}}function E0(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Mu,n.set(i,[o])):s>=r.length?(o=new Mu,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function w0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new Ft};break;case"SpotLight":e={position:new I,direction:new I,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function T0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var A0=0;function R0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function C0(n){let t=new w0,e=T0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let s=new I,r=new Jt,o=new Jt;function a(l){let d=0,h=0,u=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,E=0,M=0,T=0,y=0,x=0,S=0,P=0,C=0;l.sort(R0);for(let U=0,H=l.length;U<H;U++){let A=l[U],N=A.color,B=A.intensity,k=A.distance,K=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Sn?K=A.shadow.map.texture:K=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)d+=N.r*B,h+=N.g*B,u+=N.b*B;else if(A.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(A.sh.coefficients[W],B);C++}else if(A.isSunLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let J=A.shadow,et=e.get(A);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=K;let yt=J.getViewportCount();for(let Rt=0;Rt<yt;Rt++)i.sunShadowMatrix[v+Rt]=J.getMatrix(Rt),i.sunShadowCascade[v+Rt]=J._cascadeData[Rt];v+=yt,g++}i.sun[f]=W,f++}else if(A.isDirectionalLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let J=A.shadow,et=e.get(A);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=A.shadow.matrix,T++}i.directional[m]=W,m++}else if(A.isSpotLight){let W=t.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(N).multiplyScalar(B),W.distance=k,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,i.spot[_]=W;let J=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,J.updateMatrices(A),A.castShadow&&P++),i.spotLightMatrix[_]=J.matrix,A.castShadow){let et=e.get(A);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,i.spotShadow[_]=et,i.spotShadowMap[_]=K,x++}_++}else if(A.isRectAreaLight){let W=t.get(A);W.color.copy(N).multiplyScalar(B),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),i.rectArea[E]=W,E++}else if(A.isPointLight){let W=t.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){let J=A.shadow,et=e.get(A);et.shadowIntensity=J.intensity,et.shadowBias=J.bias,et.shadowNormalBias=J.normalBias,et.shadowRadius=J.radius,et.shadowMapSize=J.mapSize,et.shadowCameraNear=J.camera.near,et.shadowCameraFar=J.camera.far,i.pointShadow[p]=et,i.pointShadowMap[p]=K,i.pointShadowMatrix[p]=A.shadow.matrix,y++}i.point[p]=W,p++}else if(A.isHemisphereLight){let W=t.get(A);W.skyColor.copy(A.color).multiplyScalar(B),W.groundColor.copy(A.groundColor).multiplyScalar(B),i.hemi[M]=W,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==_||D.rectAreaLength!==E||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==T||D.numPointShadows!==y||D.numSpotShadows!==x||D.numSpotMaps!==S||D.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=E,i.point.length=p,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=_,D.rectAreaLength=E,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=T,D.numPointShadows=y,D.numSpotShadows=x,D.numSpotMaps=S,D.numLightProbes=C,i.version=A0++)}function c(l,d){let h=0,u=0,f=0,g=0,v=0,m=0,p=d.matrixWorldInverse;for(let _=0,E=l.length;_<E;_++){let M=l[_];if(M.isSunLight){let T=i.sun[h];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),h++}else if(M.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(M.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:i}}function bu(n){let t=new C0(n),e=[],i=[],s=[];function r(h){d.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function c(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function P0(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bu(n),t.set(s,[a])):r>=o.length?(a=new bu(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var I0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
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
}`,D0=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],F0=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Su=new Jt,pr=new I,oc=new I;function N0(n,t,e){let i=new Fn,s=new At,r=new At,o=new de,a=new ms,c=new go,l={},d=e.maxTextureSize,h={[Ui]:We,[We]:Ui,[Be]:Be},u=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:I0,fragmentShader:L0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let p=this.type;this.render=function(y,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===xh&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Bn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=p!==this.type;H&&x.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(N=>N.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,N=y.length;A<N;A++){let B=y[A],k=B.shadow;if(k===void 0){Pt("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let K=k.getFrameExtents();s.multiply(K),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/K.x),s.x=r.x*K.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/K.y),s.y=r.y*K.y,k.mapSize.y=r.y));let W=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ys){if(B.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ae(s.x,s.y,{format:Sn,type:mi,minFilter:ue,magFilter:ue,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new fi(s.x,s.y,oi),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=ui,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=re,k.map.depthTexture.magFilter=re}else B.isPointLight?(k.map=new gr(s.x),k.map.depthTexture=new Ks(s.x,ii)):(k.map=new Ae(s.x,s.y),k.map.depthTexture=new fi(s.x,s.y,ii)),k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=ui,this.type===sr?(k.map.depthTexture.compareFunction=W?Wl:Vl,k.map.depthTexture.minFilter=ue,k.map.depthTexture.magFilter=ue):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=re,k.map.depthTexture.magFilter=re);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();B.isPointLight!==!0&&k.updateMatrices(B,S);let et=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let yt=0;yt<J;yt++){let Rt=k.getCamera(yt);if(B.isPointLight){let Z=k.camera,ot=k.matrix,gt=B.distance||Z.far;gt!==Z.far&&(Z.far=gt,Z.updateProjectionMatrix()),pr.setFromMatrixPosition(B.matrixWorld),Z.position.copy(pr),oc.copy(Z.position),oc.add(D0[yt]),Z.up.copy(F0[yt]),Z.lookAt(oc),Z.updateMatrixWorld(),ot.makeTranslation(-pr.x,-pr.y,-pr.z),Su.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Su,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,yt),n.clear();else{yt===0&&(n.setRenderTarget(k.map),n.clear());let Z=k.getViewport(yt);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(o)}i=k.getFrustum(yt),M(x,S,Rt,B,et,this.type)}k.isPointLightShadow!==!0&&this.type===ys&&_(k,S),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(P,C,D)};function _(y,x){let S=t.update(v);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ae(s.x,s.y,{format:Sn,type:mi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(x,null,S,u,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(x,null,S,f,v,null)}function E(y,x,S,P){let C=null,D=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)C=D;else if(C=S.isPointLight===!0?c:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=C.uuid,H=x.uuid,A=l[U];A===void 0&&(A={},l[U]=A);let N=A[H];N===void 0&&(N=C.clone(),A[H]=N,x.addEventListener("dispose",T)),C=N}if(C.visible=x.visible,C.wireframe=x.wireframe,P===ys?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=S}return C}function M(y,x,S,P,C,D){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===ys)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let A=t.update(y),N=y.material;if(Array.isArray(N)){let B=A.groups;for(let k=0,K=B.length;k<K;k++){let W=B[k],J=N[W.materialIndex];if(J&&J.visible){let et=E(y,J,P,D);y.onBeforeShadow(n,y,x,S,A,et,W),n.renderBufferDirect(S,null,A,et,y,W),y.onAfterShadow(n,y,x,S,A,et,W)}}}else if(N.visible){let B=E(y,N,P,D);y.onBeforeShadow(n,y,x,S,A,B,null),n.renderBufferDirect(S,null,A,B,y,null),y.onAfterShadow(n,y,x,S,A,B,null)}}let H=y.children;for(let A=0,N=H.length;A<N;A++)M(H[A],x,S,P,C,D)}function T(y){y.target.removeEventListener("dispose",T);for(let S in l){let P=l[S],C=y.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function U0(n,t){function e(){let F=!1,tt=new de,Y=null,ht=new de(0,0,0,0);return{setMask:function(rt){Y!==rt&&!F&&(n.colorMask(rt,rt,rt,rt),Y=rt)},setLocked:function(rt){F=rt},setClear:function(rt,lt,Tt,kt,st){st===!0&&(rt*=kt,lt*=kt,Tt*=kt),tt.set(rt,lt,Tt,kt),ht.equals(tt)===!1&&(n.clearColor(rt,lt,Tt,kt),ht.copy(tt))},reset:function(){F=!1,Y=null,ht.set(-1,0,0,0)}}}function i(){let F=!1,tt=!1,Y=null,ht=null,rt=null;return{setReversed:function(lt){if(tt!==lt){let Tt=t.get("EXT_clip_control");lt?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),tt=lt;let kt=rt;rt=null,this.setClear(kt)}},getReversed:function(){return tt},setTest:function(lt){lt?xt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(lt){Y!==lt&&!F&&(n.depthMask(lt),Y=lt)},setFunc:function(lt){if(tt&&(lt=Jh[lt]),ht!==lt){switch(lt){case jr:n.depthFunc(n.NEVER);break;case Qr:n.depthFunc(n.ALWAYS);break;case to:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case eo:n.depthFunc(n.EQUAL);break;case io:n.depthFunc(n.GEQUAL);break;case no:n.depthFunc(n.GREATER);break;case so:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=lt}},setLocked:function(lt){F=lt},setClear:function(lt){rt!==lt&&(rt=lt,tt&&(lt=1-lt),n.clearDepth(lt))},reset:function(){F=!1,Y=null,ht=null,rt=null,tt=!1}}}function s(){let F=!1,tt=null,Y=null,ht=null,rt=null,lt=null,Tt=null,kt=null,st=null;return{setTest:function(Ct){F||(Ct?xt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(Ct){tt!==Ct&&!F&&(n.stencilMask(Ct),tt=Ct)},setFunc:function(Ct,zt,vt){(Y!==Ct||ht!==zt||rt!==vt)&&(n.stencilFunc(Ct,zt,vt),Y=Ct,ht=zt,rt=vt)},setOp:function(Ct,zt,vt){(lt!==Ct||Tt!==zt||kt!==vt)&&(n.stencilOp(Ct,zt,vt),lt=Ct,Tt=zt,kt=vt)},setLocked:function(Ct){F=Ct},setClear:function(Ct){st!==Ct&&(n.clearStencil(Ct),st=Ct)},reset:function(){F=!1,tt=null,Y=null,ht=null,rt=null,lt=null,Tt=null,kt=null,st=null}}}let r=new e,o=new i,a=new s,c={},l=new WeakMap,d={},h={},u={},f=new WeakMap,g=[],v=null,m=!1,p=null,_=null,E=null,M=null,T=null,y=null,x=null,S=new Ft(0,0,0),P=0,C=!1,D=null,U=null,H=null,A=null,N=null,B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=K>=2);let J=null,et={},yt=n.getParameter(n.SCISSOR_BOX),Rt=n.getParameter(n.VIEWPORT),Z=new de().fromArray(yt),ot=new de().fromArray(Rt);function gt(F,tt,Y,ht){let rt=new Uint8Array(4),lt=n.createTexture();n.bindTexture(F,lt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<Y;Tt++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(tt+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return lt}let ut={};ut[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),ut[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ut[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(n.DEPTH_TEST),o.setFunc(as),ni(!1),_e(El),xt(n.CULL_FACE),ze(Bn);function xt(F){d[F]!==!0&&(n.enable(F),d[F]=!0)}function Nt(F){d[F]!==!1&&(n.disable(F),d[F]=!1)}function pe(F,tt){return u[F]!==tt?(n.bindFramebuffer(F,tt),u[F]=tt,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=tt),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function Lt(F,tt){let Y=g,ht=!1;if(F){Y=f.get(tt),Y===void 0&&(Y=[],f.set(tt,Y));let rt=F.textures;if(Y.length!==rt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let lt=0,Tt=rt.length;lt<Tt;lt++)Y[lt]=n.COLOR_ATTACHMENT0+lt;Y.length=rt.length,ht=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,ht=!0);ht&&n.drawBuffers(Y)}function ne(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let oe={[zn]:n.FUNC_ADD,[_h]:n.FUNC_SUBTRACT,[yh]:n.FUNC_REVERSE_SUBTRACT};oe[Mh]=n.MIN,oe[bh]=n.MAX;let qt={[Sh]:n.ZERO,[Eh]:n.ONE,[wh]:n.SRC_COLOR,[Al]:n.SRC_ALPHA,[Ih]:n.SRC_ALPHA_SATURATE,[Ch]:n.DST_COLOR,[Ah]:n.DST_ALPHA,[Th]:n.ONE_MINUS_SRC_COLOR,[Rl]:n.ONE_MINUS_SRC_ALPHA,[Ph]:n.ONE_MINUS_DST_COLOR,[Rh]:n.ONE_MINUS_DST_ALPHA,[Lh]:n.CONSTANT_COLOR,[Dh]:n.ONE_MINUS_CONSTANT_COLOR,[Fh]:n.CONSTANT_ALPHA,[Nh]:n.ONE_MINUS_CONSTANT_ALPHA};function ze(F,tt,Y,ht,rt,lt,Tt,kt,st,Ct){if(F===Bn){m===!0&&(Nt(n.BLEND),m=!1);return}if(m===!1&&(xt(n.BLEND),m=!0),F!==vh){if(F!==p||Ct!==C){if((_!==zn||T!==zn)&&(n.blendEquation(n.FUNC_ADD),_=zn,T=zn),Ct)switch(F){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bn:n.blendFunc(n.ONE,n.ONE);break;case wl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Dt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wl:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",F);break}E=null,M=null,y=null,x=null,S.set(0,0,0),P=0,p=F,C=Ct}return}rt=rt||tt,lt=lt||Y,Tt=Tt||ht,(tt!==_||rt!==T)&&(n.blendEquationSeparate(oe[tt],oe[rt]),_=tt,T=rt),(Y!==E||ht!==M||lt!==y||Tt!==x)&&(n.blendFuncSeparate(qt[Y],qt[ht],qt[lt],qt[Tt]),E=Y,M=ht,y=lt,x=Tt),(kt.equals(S)===!1||st!==P)&&(n.blendColor(kt.r,kt.g,kt.b,st),S.copy(kt),P=st),p=F,C=!1}function Re(F,tt){F.side===Be?Nt(n.CULL_FACE):xt(n.CULL_FACE);let Y=F.side===We;tt&&(Y=!Y),ni(Y),F.blending===Ms&&F.transparent===!1?ze(Bn):ze(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ht=F.stencilWrite;a.setTest(ht),ht&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function ni(F){D!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),D=F)}function _e(F){F!==mh?(xt(n.CULL_FACE),F!==U&&(F===El?n.cullFace(n.BACK):F===gh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),U=F}function Fi(F){F!==H&&(k&&n.lineWidth(F),H=F)}function Fe(F,tt,Y){F?(xt(n.POLYGON_OFFSET_FILL),(A!==tt||N!==Y)&&(A=tt,N=Y,o.getReversed()&&(tt=-tt,Y=-Y),n.polygonOffset(tt,Y))):Nt(n.POLYGON_OFFSET_FILL)}function gi(F){F?xt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function xi(F){F===void 0&&(F=n.TEXTURE0+B-1),J!==F&&(n.activeTexture(F),J=F)}function vi(F,tt,Y){Y===void 0&&(J===null?Y=n.TEXTURE0+B-1:Y=J);let ht=et[Y];ht===void 0&&(ht={type:void 0,texture:void 0},et[Y]=ht),(ht.type!==F||ht.texture!==tt)&&(J!==Y&&(n.activeTexture(Y),J=Y),n.bindTexture(F,tt||ut[F]),ht.type=F,ht.texture=tt)}function z(){let F=et[J];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function _i(){try{n.compressedTexImage2D(...arguments)}catch(F){Dt("WebGLState:",F)}}function me(){try{n.compressedTexImage3D(...arguments)}catch(F){Dt("WebGLState:",F)}}function ge(){try{n.texSubImage2D(...arguments)}catch(F){Dt("WebGLState:",F)}}function mt(){try{n.texSubImage3D(...arguments)}catch(F){Dt("WebGLState:",F)}}function Ce(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Dt("WebGLState:",F)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Dt("WebGLState:",F)}}function Ot(){try{n.texStorage2D(...arguments)}catch(F){Dt("WebGLState:",F)}}function R(){try{n.texStorage3D(...arguments)}catch(F){Dt("WebGLState:",F)}}function b(){try{n.texImage2D(...arguments)}catch(F){Dt("WebGLState:",F)}}function V(){try{n.texImage3D(...arguments)}catch(F){Dt("WebGLState:",F)}}function nt(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function it(F,tt){h[F]!==tt&&(n.pixelStorei(F,tt),h[F]=tt)}function at(F){Z.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Z.copy(F))}function ft(F){ot.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ot.copy(F))}function j(F,tt){let Y=l.get(tt);Y===void 0&&(Y=new WeakMap,l.set(tt,Y));let ht=Y.get(F);ht===void 0&&(ht=n.getUniformBlockIndex(tt,F.name),n.uniformBlockBinding(tt,ht,ht),Y.set(F,ht))}function Q(F,tt,Y){let rt=l.get(tt).get(F);c[rt]!==Y&&(n.bindBufferBase(n.UNIFORM_BUFFER,rt,Y),c[rt]=Y)}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},h={},J=null,et={},u={},c={},f=new WeakMap,g=[],v=null,m=!1,p=null,_=null,E=null,M=null,T=null,y=null,x=null,S=new Ft(0,0,0),P=0,C=!1,D=null,U=null,H=null,A=null,N=null,Z.set(0,0,n.canvas.width,n.canvas.height),ot.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Nt,bindFramebuffer:pe,drawBuffers:Lt,useProgram:ne,setBlending:ze,setMaterial:Re,setFlipSided:ni,setCullFace:_e,setLineWidth:Fi,setPolygonOffset:Fe,setScissorTest:gi,activeTexture:xi,bindTexture:vi,unbindTexture:z,compressedTexImage2D:_i,compressedTexImage3D:me,texImage2D:b,texImage3D:V,pixelStorei:it,getParameter:nt,updateUBOMapping:j,uniformBlockBinding:Q,texStorage2D:Ot,texStorage3D:R,texSubImage2D:ge,texSubImage3D:mt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:It,scissor:at,viewport:ft,reset:ct}}function O0(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,d=new WeakMap,h=new Set,u,f=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return m?new OffscreenCanvas(R,b):Vs("canvas")}function _(R,b,V){let nt=1,it=Ot(R);if((it.width>V||it.height>V)&&(nt=V/Math.max(it.width,it.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let at=Math.floor(nt*it.width),ft=Math.floor(nt*it.height);u===void 0&&(u=p(at,ft));let j=b?p(at,ft):u;return j.width=at,j.height=ft,j.getContext("2d").drawImage(R,0,0,at,ft),Pt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+at+"x"+ft+")."),j}else return"data"in R&&Pt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function E(R){return R.generateMipmaps}function M(R){n.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,b,V,nt,it,at=!1){if(R!==null){if(n[R]!==void 0)return n[R];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ft;nt&&(ft=t.get("EXT_texture_norm16"),ft||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===n.RED&&(V===n.FLOAT&&(j=n.R32F),V===n.HALF_FLOAT&&(j=n.R16F),V===n.UNSIGNED_BYTE&&(j=n.R8),V===n.UNSIGNED_SHORT&&ft&&(j=ft.R16_EXT),V===n.SHORT&&ft&&(j=ft.R16_SNORM_EXT)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.R8UI),V===n.UNSIGNED_SHORT&&(j=n.R16UI),V===n.UNSIGNED_INT&&(j=n.R32UI),V===n.BYTE&&(j=n.R8I),V===n.SHORT&&(j=n.R16I),V===n.INT&&(j=n.R32I)),b===n.RG&&(V===n.FLOAT&&(j=n.RG32F),V===n.HALF_FLOAT&&(j=n.RG16F),V===n.UNSIGNED_BYTE&&(j=n.RG8),V===n.UNSIGNED_SHORT&&ft&&(j=ft.RG16_EXT),V===n.SHORT&&ft&&(j=ft.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RG8UI),V===n.UNSIGNED_SHORT&&(j=n.RG16UI),V===n.UNSIGNED_INT&&(j=n.RG32UI),V===n.BYTE&&(j=n.RG8I),V===n.SHORT&&(j=n.RG16I),V===n.INT&&(j=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGB8UI),V===n.UNSIGNED_SHORT&&(j=n.RGB16UI),V===n.UNSIGNED_INT&&(j=n.RGB32UI),V===n.BYTE&&(j=n.RGB8I),V===n.SHORT&&(j=n.RGB16I),V===n.INT&&(j=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),V===n.UNSIGNED_INT&&(j=n.RGBA32UI),V===n.BYTE&&(j=n.RGBA8I),V===n.SHORT&&(j=n.RGBA16I),V===n.INT&&(j=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_SHORT&&ft&&(j=ft.RGB16_EXT),V===n.SHORT&&ft&&(j=ft.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),b===n.RGBA){let Q=at?ks:Kt.getTransfer(it);V===n.FLOAT&&(j=n.RGBA32F),V===n.HALF_FLOAT&&(j=n.RGBA16F),V===n.UNSIGNED_BYTE&&(j=Q===ee?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ft&&(j=ft.RGBA16_EXT),V===n.SHORT&&ft&&(j=ft.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(R,b){let V;return R?b===null||b===ii||b===kn?V=n.DEPTH24_STENCIL8:b===oi?V=n.DEPTH32F_STENCIL8:b===Ss&&(V=n.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ii||b===kn?V=n.DEPTH_COMPONENT24:b===oi?V=n.DEPTH_COMPONENT32F:b===Ss&&(V=n.DEPTH_COMPONENT16),V}function S(R,b){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==re&&R.minFilter!==ue?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);i.get(R).__ref=b,g.add(b),v.register(R,b,b)}function C(R){let b=i.get(R).__ref;b!==void 0&&(g.delete(b),v.unregister(b))}function D(R){H(R.target)}function U(R){A(R.target)}function H(R){R.removeEventListener("dispose",D),C(R),B(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&h.delete(R)}function A(R){R.removeEventListener("dispose",U),C(R),K(R)}function N(){for(let R of g){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?A(b):H(b))}g.clear(),h.clear()}function B(R){let b=i.get(R);if(b.__webglInit===void 0)return;let V=R.source,nt=f.get(V);if(nt){let it=nt[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(R),Object.keys(nt).length===0&&f.delete(V)}i.remove(R)}function k(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let V=R.source,nt=f.get(V);delete nt[b.__cacheKey],o.memory.textures--}function K(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&H(V),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let at=0;at<b.__webglFramebuffer[it].length;at++)n.deleteFramebuffer(b.__webglFramebuffer[it][at]);else n.deleteFramebuffer(b.__webglFramebuffer[it]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)n.deleteFramebuffer(b.__webglFramebuffer[it]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let it=0;it<b.__webglColorRenderbuffer.length;it++)b.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[it]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let nt=R.textures;for(let it=0,at=nt.length;it<at;it++){let ft=i.get(nt[it]);ft.__webglTexture&&(n.deleteTexture(ft.__webglTexture),o.memory.textures--),i.remove(nt[it])}i.remove(R)}let W=0;function J(){W=0}function et(){return W}function yt(R){W=R}function Rt(){let R=W;return R>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function Z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ot(R,b){let V=i.get(R);if(R.isVideoTexture&&Ce(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let nt=R.image;if(nt===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(V,R,b);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function gt(R,b){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Re(V,R,b);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function ut(R,b){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Re(V,R,b);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function xt(R,b){let V=i.get(R);if(R.version>0&&V.__version!==R.version){ni(V,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}let Nt={[Dn]:n.REPEAT,[Ke]:n.CLAMP_TO_EDGE,[ro]:n.MIRRORED_REPEAT},pe={[re]:n.NEAREST,[Bh]:n.NEAREST_MIPMAP_NEAREST,[or]:n.NEAREST_MIPMAP_LINEAR,[ue]:n.LINEAR,[Io]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},Lt={[kh]:n.NEVER,[Xl]:n.ALWAYS,[Gh]:n.LESS,[Vl]:n.LEQUAL,[Vh]:n.EQUAL,[Wl]:n.GEQUAL,[Wh]:n.GREATER,[Xh]:n.NOTEQUAL};function ne(R,b){if(b.type===oi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ue||b.magFilter===Io||b.magFilter===or||b.magFilter===Li||b.minFilter===ue||b.minFilter===Io||b.minFilter===or||b.minFilter===Li)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Nt[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Nt[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Nt[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,pe[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,pe[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===re||b.minFilter!==or&&b.minFilter!==Li||b.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function oe(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",D),P(b));let nt=b.source,it=f.get(nt);it===void 0&&(it={},f.set(nt,it));let at=Z(b);if(at!==R.__cacheKey){it[at]===void 0&&(it[at]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[at].usedTimes++;let ft=it[R.__cacheKey];ft!==void 0&&(it[R.__cacheKey].usedTimes--,ft.usedTimes===0&&k(b)),R.__cacheKey=at,R.__webglTexture=it[at].texture}return V}function qt(R,b,V){return Math.floor(Math.floor(R/V)/b)}function ze(R,b,V,nt){let at=R.updateRanges;if(at.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,nt,b.data);else{at.sort((F,tt)=>F.start-tt.start);let ft=0;for(let F=1;F<at.length;F++){let tt=at[ft],Y=at[F],ht=tt.start+tt.count,rt=qt(Y.start,b.width,4),lt=qt(tt.start,b.width,4);Y.start<=ht+1&&rt===lt&&qt(Y.start+Y.count-1,b.width,4)===rt?tt.count=Math.max(tt.count,Y.start+Y.count-tt.start):(++ft,at[ft]=Y)}at.length=ft+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),ct=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let F=0,tt=at.length;F<tt;F++){let Y=at[F],ht=Math.floor(Y.start/4),rt=Math.ceil(Y.count/4),lt=ht%b.width,Tt=Math.floor(ht/b.width),kt=rt,st=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,lt,Tt,kt,st,V,nt,b.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ct)}}function Re(R,b,V){let nt=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(nt=n.TEXTURE_3D);let it=oe(R,b),at=b.source;e.bindTexture(nt,R.__webglTexture,n.TEXTURE0+V);let ft=i.get(at);if(at.version!==ft.__version||it===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let st=Kt.getPrimaries(Kt.workingColorSpace),Ct=b.colorSpace===rn?null:Kt.getPrimaries(b.colorSpace),zt=b.colorSpace===rn||st===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=_(b.image,!1,s.maxTextureSize);Q=It(b,Q);let ct=r.convert(b.format,b.colorSpace),F=r.convert(b.type),tt=y(b.internalFormat,ct,F,b.normalized,b.colorSpace,b.isVideoTexture);ne(nt,b);let Y,ht=b.mipmaps,rt=b.isVideoTexture!==!0,lt=ft.__version===void 0||it===!0,Tt=at.dataReady,kt=S(b,Q);if(b.isDepthTexture)tt=x(b.format===sn,b.type),lt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,tt,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,tt,Q.width,Q.height,0,ct,F,null));else if(b.isDataTexture)if(ht.length>0){rt&&lt&&e.texStorage2D(n.TEXTURE_2D,kt,tt,ht[0].width,ht[0].height);for(let st=0,Ct=ht.length;st<Ct;st++)Y=ht[st],rt?Tt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,F,Y.data):e.texImage2D(n.TEXTURE_2D,st,tt,Y.width,Y.height,0,ct,F,Y.data);b.generateMipmaps=!1}else rt?(lt&&e.texStorage2D(n.TEXTURE_2D,kt,tt,Q.width,Q.height),Tt&&ze(b,Q,ct,F)):e.texImage2D(n.TEXTURE_2D,0,tt,Q.width,Q.height,0,ct,F,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){rt&&lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,tt,ht[0].width,ht[0].height,Q.depth);for(let st=0,Ct=ht.length;st<Ct;st++)if(Y=ht[st],b.format!==Ee)if(ct!==null)if(rt){if(Tt)if(b.layerUpdates.size>0){let zt=Ql(Y.width,Y.height,b.format,b.type);for(let vt of b.layerUpdates){let se=Y.data.subarray(vt*zt/Y.data.BYTES_PER_ELEMENT,(vt+1)*zt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,vt,Y.width,Y.height,1,ct,se)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,Q.depth,ct,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,tt,Y.width,Y.height,Q.depth,0,Y.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,Y.width,Y.height,Q.depth,ct,F,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,tt,Y.width,Y.height,Q.depth,0,ct,F,Y.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{rt&&lt&&e.texStorage2D(n.TEXTURE_2D,kt,tt,ht[0].width,ht[0].height);for(let st=0,Ct=ht.length;st<Ct;st++)Y=ht[st],b.format!==Ee?ct!==null?rt?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,st,tt,Y.width,Y.height,0,Y.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Tt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,Y.width,Y.height,ct,F,Y.data):e.texImage2D(n.TEXTURE_2D,st,tt,Y.width,Y.height,0,ct,F,Y.data)}else if(b.isDataArrayTexture)if(rt){if(lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,tt,Q.width,Q.height,Q.depth),Tt)if(b.layerUpdates.size>0){let st=Ql(Q.width,Q.height,b.format,b.type);for(let Ct of b.layerUpdates){let zt=Q.data.subarray(Ct*st/Q.data.BYTES_PER_ELEMENT,(Ct+1)*st/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ct,Q.width,Q.height,1,ct,F,zt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ct,F,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,tt,Q.width,Q.height,Q.depth,0,ct,F,Q.data);else if(b.isData3DTexture)rt?(lt&&e.texStorage3D(n.TEXTURE_3D,kt,tt,Q.width,Q.height,Q.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ct,F,Q.data)):e.texImage3D(n.TEXTURE_3D,0,tt,Q.width,Q.height,Q.depth,0,ct,F,Q.data);else if(b.isFramebufferTexture){if(lt)if(rt)e.texStorage2D(n.TEXTURE_2D,kt,tt,Q.width,Q.height);else{let st=Q.width,Ct=Q.height;for(let zt=0;zt<kt;zt++)e.texImage2D(n.TEXTURE_2D,zt,tt,st,Ct,0,ct,F,null),st>>=1,Ct>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let st=n.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),Q.parentNode!==st){st.appendChild(Q),h.add(b),st.onpaint=Ct=>{let zt=Ct.changedElements;for(let vt of h)zt.includes(vt.image)&&(vt.needsUpdate=!0)},st.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let zt=n.RGBA,vt=n.RGBA,se=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,zt,vt,se,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ht.length>0){if(rt&&lt){let st=Ot(ht[0]);e.texStorage2D(n.TEXTURE_2D,kt,tt,st.width,st.height)}for(let st=0,Ct=ht.length;st<Ct;st++)Y=ht[st],rt?Tt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ct,F,Y):e.texImage2D(n.TEXTURE_2D,st,tt,ct,F,Y);b.generateMipmaps=!1}else if(rt){if(lt){let st=Ot(Q);e.texStorage2D(n.TEXTURE_2D,kt,tt,st.width,st.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,F,Q)}else e.texImage2D(n.TEXTURE_2D,0,tt,ct,F,Q);E(b)&&b.mipmapsAutoUpdate===!0&&M(nt),ft.__version=at.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ni(R,b,V){if(b.image.length!==6)return;let nt=oe(R,b),it=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let at=i.get(it);if(it.version!==at.__version||nt===!0){e.activeTexture(n.TEXTURE0+V);let ft=Kt.getPrimaries(Kt.workingColorSpace),j=b.colorSpace===rn?null:Kt.getPrimaries(b.colorSpace),Q=b.colorSpace===rn||ft===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ct=b.isCompressedTexture||b.image[0].isCompressedTexture,F=b.image[0]&&b.image[0].isDataTexture,tt=[];for(let vt=0;vt<6;vt++)!ct&&!F?tt[vt]=_(b.image[vt],!0,s.maxCubemapSize):tt[vt]=F?b.image[vt].image:b.image[vt],tt[vt]=It(b,tt[vt]);let Y=tt[0],ht=r.convert(b.format,b.colorSpace),rt=r.convert(b.type),lt=y(b.internalFormat,ht,rt,b.normalized,b.colorSpace),Tt=b.isVideoTexture!==!0,kt=at.__version===void 0||nt===!0,st=it.dataReady,Ct=S(b,Y);ne(n.TEXTURE_CUBE_MAP,b);let zt;if(b.isDepthTexture){if(lt=x(b.format===sn,b.type),kt)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,lt,Y.width,Y.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,lt,Y.width,Y.height,0,ht,rt,null)}else if(ct){Tt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,lt,Y.width,Y.height);for(let vt=0;vt<6;vt++){zt=tt[vt].mipmaps;for(let se=0;se<zt.length;se++){let Ne=zt[se];b.format!==Ee?ht!==null?Tt?st&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,Ne.width,Ne.height,ht,Ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,lt,Ne.width,Ne.height,0,Ne.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,0,0,Ne.width,Ne.height,ht,rt,Ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se,lt,Ne.width,Ne.height,0,ht,rt,Ne.data)}}}else{if(zt=b.mipmaps,Tt&&kt){zt.length>0&&Ct++;let vt=Ot(tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ct,lt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(F){Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,tt[vt].width,tt[vt].height,ht,rt,tt[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,lt,tt[vt].width,tt[vt].height,0,ht,rt,tt[vt].data);for(let se=0;se<zt.length;se++){let on=zt[se].image[vt].image;Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,on.width,on.height,ht,rt,on.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,lt,on.width,on.height,0,ht,rt,on.data)}}else{Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ht,rt,tt[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,lt,ht,rt,tt[vt]);for(let se=0;se<zt.length;se++){let Ne=zt[se];Tt?st&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,0,0,ht,rt,Ne.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,se+1,lt,ht,rt,Ne.image[vt])}}}E(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),at.__version=it.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function _e(R,b,V,nt,it,at){let ft=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=y(V.internalFormat,ft,j,V.normalized,V.colorSpace),ct=i.get(b),F=i.get(V);if(F.__renderTarget=b,!ct.__hasExternalTextures){let tt=Math.max(1,b.width>>at),Y=Math.max(1,b.height>>at);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,at,Q,tt,Y,b.depth,0,ft,j,null):e.texImage2D(it,at,Q,tt,Y,0,ft,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),mt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,it,F.__webglTexture,0,ge(b)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,it,F.__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Fi(R,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let nt=b.depthTexture,it=nt&&nt.isDepthTexture?nt.type:null,at=x(b.stencilBuffer,it),ft=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(b),at,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(b),at,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,at,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,R)}else{let nt=b.textures;for(let it=0;it<nt.length;it++){let at=nt[it],ft=r.convert(at.format,at.colorSpace),j=r.convert(at.type),Q=y(at.internalFormat,ft,j,at.normalized,at.colorSpace);mt(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge(b),Q,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(R,b,V){let nt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(b.depthTexture);it.__renderTarget=b;let at=nt?b.depthTexture.image[0]:b.depthTexture.image;(!it.__webglTexture||at.width!==b.width||at.height!==b.height)&&(at.width=b.width,at.height=b.height,b.depthTexture.needsUpdate=!0),nt?xt(b.depthTexture,0):ot(b.depthTexture,0);let ft=it.__webglTexture,j=ge(b),Q=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ct=b.depthTexture.format===sn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===ui)mt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,Q,ft,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ct,Q,ft,0);else if(b.depthTexture.format===sn)mt(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,Q,ft,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ct,Q,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gi(R){let b=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),nt){let it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,nt.removeEventListener("dispose",it)};nt.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=nt}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let nt=0;nt<6;nt++)Fe(b.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?Fe(b.__webglFramebuffer[0],R,0):Fe(b.__webglFramebuffer,R,0);else if(V){b.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[nt]),b.__webglDepthbuffer[nt]===void 0)b.__webglDepthbuffer[nt]=n.createRenderbuffer(),Fi(b.__webglDepthbuffer[nt],R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,at)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Fi(b.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,at),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,at)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xi(R,b,V){let nt=i.get(R);b!==void 0&&_e(nt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&gi(R)}function vi(R){let b=R.texture,V=i.get(R),nt=i.get(b);R.addEventListener("dispose",U),P(R);let it=R.textures,at=R.isWebGLCubeRenderTarget===!0,ft=it.length>1;if(ft||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=b.version,o.memory.textures++),at){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<b.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=n.createFramebuffer()}else V.__webglFramebuffer[j]=n.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)V.__webglFramebuffer[j]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ft)for(let j=0,Q=it.length;j<Q;j++){let ct=i.get(it[j]);ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&mt(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<it.length;j++){let Q=it[j];V.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let ct=r.convert(Q.format,Q.colorSpace),F=r.convert(Q.type),tt=y(Q.internalFormat,ct,F,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),Y=ge(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,tt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,V.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Fi(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ne(n.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)_e(V.__webglFramebuffer[j][Q],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else _e(V.__webglFramebuffer[j],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);E(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let j=0,Q=it.length;j<Q;j++){let ct=it[j],F=i.get(ct),tt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,F.__webglTexture),ne(tt,ct),_e(V.__webglFramebuffer,R,ct,n.COLOR_ATTACHMENT0+j,tt,0),E(ct)&&M(tt)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,nt.__webglTexture),ne(j,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)_e(V.__webglFramebuffer[Q],R,b,n.COLOR_ATTACHMENT0,j,Q);else _e(V.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,j,0);E(b)?M(j):b.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&gi(R)}function z(R){let b=R.textures;for(let V=0,nt=b.length;V<nt;V++){let it=b[V];if(E(it)&&it.mipmapsAutoUpdate===!0){let at=T(R),ft=i.get(it).__webglTexture;e.bindTexture(at,ft),M(at),e.unbindTexture()}}}let _i=[];function me(R){if(R.samples>0){if(mt(R)===!1){let b=R.textures,V=R.width,nt=R.height,it=n.COLOR_BUFFER_BIT,at=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(R),j=b.length>1;if(j)for(let ct=0;ct<b.length;ct++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ct=0;ct<b.length;ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);let F=i.get(b[ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,V,nt,0,0,V,nt,it,n.NEAREST),c===!0&&(_i.length=0,_i.push(n.COLOR_ATTACHMENT0+ct),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&_i.push(at),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_i))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ct=0;ct<b.length;ct++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,ft.__webglColorRenderbuffer[ct]);let F=i.get(b[ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.TEXTURE_2D,F,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ge(R){return Math.min(s.maxSamples,R.samples)}function mt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ce(R){let b=o.render.frame;d.get(R)!==b&&(d.set(R,b),R.update())}function It(R,b){let V=R.colorSpace,nt=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==pn&&V!==rn&&(Kt.getTransfer(V)===ee?(nt!==Ee||it!==ei)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",V)),b}function Ot(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Rt,this.resetTextureUnits=J,this.getTextureUnits=et,this.setTextureUnits=yt,this.setTexture2D=ot,this.setTexture2DArray=gt,this.setTexture3D=ut,this.setTextureCube=xt,this.rebindTextures=xi,this.setupRenderTarget=vi,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=gi,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=mt,this.dispose=N}function B0(n,t){function e(i,s=rn){let r,o=Kt.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===Do)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ol)return n.BYTE;if(i===Bl)return n.SHORT;if(i===Ss)return n.UNSIGNED_SHORT;if(i===Lo)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===mi)return n.HALF_FLOAT;if(i===kl)return n.ALPHA;if(i===Gl)return n.RGB;if(i===Ee)return n.RGBA;if(i===ui)return n.DEPTH_COMPONENT;if(i===sn)return n.DEPTH_STENCIL;if(i===No)return n.RED;if(i===Uo)return n.RED_INTEGER;if(i===Sn)return n.RG;if(i===Oo)return n.RG_INTEGER;if(i===Bo)return n.RGBA_INTEGER;if(i===ar||i===lr||i===cr||i===hr)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zo||i===Ho||i===ko||i===Go)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vo||i===Wo||i===Xo||i===qo||i===Yo||i===ur||i===Zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vo||i===Wo)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qo)return r.COMPRESSED_R11_EAC;if(i===Yo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ur)return r.COMPRESSED_RG11_EAC;if(i===Zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ko||i===Jo||i===$o||i===jo||i===Qo||i===ta||i===ea||i===ia||i===na||i===sa||i===ra||i===oa||i===aa||i===la)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ko)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$o)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ta)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ea)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ia)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===na)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ra)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===oa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===aa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===la)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ca||i===ha||i===ua)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ca)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ua)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===da||i===fa||i===dr||i===pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===da)return r.COMPRESSED_RED_RGTC1_EXT;if(i===fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kn?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H0=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Js(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pe({vertexShader:z0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $(new be(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends Ci{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new fc,p={},_=e.getContextAttributes(),E=null,M=null,T=[],y=[],x=new At,S=null,P=null,C=new Ge;C.viewport=new de;let D=new Ge;D.viewport=new de;let U=[C,D],H=new Ao,A=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=T[Z];return ot===void 0&&(ot=new ds,T[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=T[Z];return ot===void 0&&(ot=new ds,T[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=T[Z];return ot===void 0&&(ot=new ds,T[Z]=ot),ot.getHandSpace()};function B(Z){let ot=y.indexOf(Z.inputSource);if(ot===-1)return;let gt=T[ot];gt!==void 0&&(gt.update(Z.inputSource,Z.frame,l||o),gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<T.length;Z++){let ot=y[Z];ot!==null&&(y[Z]=null,T[Z].disconnect(ot))}A=null,N=null,m.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(E),f=null,u=null,h=null,s=null,M=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",K),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,ut=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=_.stencil?sn:ui,ut=_.stencil?kn:ii);let Nt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Ae(u.textureWidth,u.textureHeight,{format:Ee,type:ei,depthTexture:new fi(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let gt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ae(f.framebufferWidth,f.framebufferHeight,{format:Ee,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let ot=0;ot<Z.removed.length;ot++){let gt=Z.removed[ot],ut=y.indexOf(gt);ut>=0&&(y[ut]=null,T[ut].disconnect(gt))}for(let ot=0;ot<Z.added.length;ot++){let gt=Z.added[ot],ut=y.indexOf(gt);if(ut===-1){for(let Nt=0;Nt<T.length;Nt++)if(Nt>=y.length){y.push(gt),ut=Nt;break}else if(y[Nt]===null){y[Nt]=gt,ut=Nt;break}if(ut===-1)break}let xt=T[ut];xt&&xt.connect(gt)}}function W(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ot=Z.near,gt=Z.far;m.texture!==null&&(m.depthNear>0&&(ot=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),H.near=D.near=C.near=ot,H.far=D.far=C.far=gt,(A!==H.near||N!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),A=H.near,N=H.far),H.layers.mask=Z.layers.mask|6,C.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let ut=Z.parent,xt=H.cameras;W(H,ut);for(let Nt=0;Nt<xt.length;Nt++)W(xt[Nt],ut);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,H,ut)};function J(Z,ot,gt){gt===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=cs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(Z){return p[Z]};let et=null;function yt(Z,ot){if(d=ot.getViewerPose(l||o),g=ot,d!==null){let gt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ut=!1;gt.length!==H.cameras.length&&(H.cameras.length=0,ut=!0);for(let Lt=0;Lt<gt.length;Lt++){let ne=gt[Lt],oe=null;if(f!==null)oe=f.getViewport(ne);else{let ze=h.getViewSubImage(u,ne);oe=ze.viewport,Lt===0&&(t.setRenderTargetTextures(M,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(M))}let qt=U[Lt];qt===void 0&&(qt=new Ge,qt.layers.enable(Lt),qt.viewport=new de,U[Lt]=qt),qt.matrix.fromArray(ne.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(ne.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(oe.x,oe.y,oe.width,oe.height),Lt===0&&(H.matrix.copy(qt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ut===!0&&H.cameras.push(qt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Lt=h.getDepthInformation(gt[0]);Lt&&Lt.isValid&&Lt.texture&&m.init(Lt,s.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let Lt=0;Lt<gt.length;Lt++){let ne=gt[Lt].camera;if(ne){let oe=p[ne];oe||(oe=new Js,p[ne]=oe);let qt=h.getCameraImage(ne);oe.sourceTexture=qt}}}}for(let gt=0;gt<T.length;gt++){let ut=y[gt],xt=T[gt];ut!==null&&xt!==void 0&&xt.update(ut,ot,l||o)}et&&et(Z,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}let Rt=new Eu;Rt.setAnimationLoop(yt),this.setAnimationLoop=function(Z){et=Z},this.dispose=function(){}}},k0=new Jt,Fu=new Ut;Fu.set(-1,0,0,0,1,0,0,0,1);function G0(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Jl(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,E,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),E=_.envMap,M=_.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(k0.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function V0(n,t,e,i){let s={},r={};function o(_,E){let M=E.program;i.uniformBlockBinding(_,M,s[_.id])}function a(_,E){let M=s[_.id];M===void 0&&(g(_),M=c(_),s[_.id]=M,_.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(_,T);let y=t.render.frame;r[_.id]!==y&&(l(_),r[_.id]=y)}function c(_){let E=n.createBuffer(),M=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function l(_){let E=s[_.id],M=_.uniforms,T=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let y=0,x=M.length;y<x;y++){let S=M[y];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)d(S[P],y,P,T);else d(S,y,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,E,M,T){if(u(_,E,M,T)===!0){let y=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let C=x[P],D=v(C,!0);h(C,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,_.__data)}}function h(_,E,M){typeof _=="number"||typeof _=="boolean"?E[M]=_:_.isMatrix3?(E[M]=_.elements[0],E[M+1]=_.elements[1],E[M+2]=_.elements[2],E[M+3]=0,E[M+4]=_.elements[3],E[M+5]=_.elements[4],E[M+6]=_.elements[5],E[M+7]=0,E[M+8]=_.elements[6],E[M+9]=_.elements[7],E[M+10]=_.elements[8],E[M+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-M),M):_.toArray(E,M)}function u(_,E,M,T){let y=_.value,x=E+"_"+M;if(Array.isArray(y)){T[x]===void 0&&(T[x]=[]);let S=T[x],P=!1;for(let C=0;C<y.length;C++)f(y[C],S,C)===!0&&(P=!0);return P}return f(y,T,x)}function f(_,E,M){if(E[M]===void 0)return typeof _=="number"||typeof _=="boolean"?E[M]=_:ArrayBuffer.isView(_)?E[M]=_.slice():E[M]=_.clone(),!0;{let T=E[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){let E=_.uniforms,M=0,T=16;for(let x=0,S=E.length;x<S;x++){let P=Array.isArray(E[x])?E[x]:[E[x]];for(let C=0,D=P.length;C<D;C++){let U=P[C],H=Array.isArray(U.value)?U.value:[U.value],A=Array.isArray(E[x])||Array.isArray(U.value),N=M;for(let k=0,K=H.length;k<K;k++){let W=H[k],J=v(W,A),et=M%T,yt=et%J.boundary,Rt=et+yt;M+=yt,Rt!==0&&T-Rt<J.storage&&(M+=T-Rt),k===0&&(N=M),M+=J.storage}let B=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new B((M-N)/Float32Array.BYTES_PER_ELEMENT),U.__offset=N}}let y=M%T;return y>0&&(M+=T-y),_.__size=M,_.__cache={},this}function v(_,E){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let E=_.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}var W0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function X0(){return Bi===null&&(Bi=new Pi(W0,16,16,Sn,mi),Bi.name="DFG_LUT",Bi.minFilter=ue,Bi.magFilter=ue,Bi.wrapS=Ke,Bi.wrapT=Ke,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var ya=class{constructor(t={}){let{canvas:e=Yh(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ei}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=f,m=new Set([Bo,Oo,Uo]),p=new Set([ei,ii,Ss,kn,Do,Fo]),_=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},T=null,y=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,H=null,A=null,N=null;this._outputColorSpace=ke;let B=0,k=0,K=null,W=-1,J=null,et=new de,yt=new de,Rt=null,Z=new Ft(0),ot=0,gt=e.width,ut=e.height,xt=1,Nt=null,pe=null,Lt=new de(0,0,gt,ut),ne=new de(0,0,gt,ut),oe=!1,qt=new Fn,ze=new ho,Re=!1,ni=!1,_e=new Jt,Fi=new I,Fe=new de,gi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xi=!1;function vi(){return K===null?xt:1}let z=i;function _i(w,O){return e.getContext(w,O)}let me,ge,mt,Ce,It,Ot,R,b,V,nt,it,at,ft,j,Q,ct,F,tt,Y,ht,rt,lt,Tt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),z===null){let O="webgl2";if(z=_i(O,w),z===null)throw _i(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(w){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Dt("WebGLRenderer: "+w.message),w}function kt(){me=new ig(z),me.init(),rt=new B0(z,me),ge=new Xm(z,me,t,rt),mt=new U0(z,me),ge.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),H=z.createFramebuffer(),A=z.createFramebuffer(),N=z.createFramebuffer(),Ce=new rg(z),It=new b0,Ot=new O0(z,me,mt,It,ge,rt,Ce),R=new eg(C),b=new af(z),lt=new Vm(z,b),V=new ng(z,b,Ce,lt),nt=new ag(z,V,b,lt,Ce),tt=new og(z,ge,Ot),Q=new qm(It),it=new M0(C,R,me,ge,lt,Q),at=new G0(C,It),ft=new E0,j=new P0(me),F=new Gm(C,R,mt,nt,g,c),ct=new N0(C,nt,ge),Tt=new V0(z,Ce,ge,mt),Y=new Wm(z,me,Ce),ht=new sg(z,me,Ce),Ce.programs=it.programs,C.capabilities=ge,C.extensions=me,C.properties=It,C.renderLists=ft,C.shadowMap=ct,C.state=mt,C.info=Ce}v!==ei&&(P=new cg(v,e.width,e.height,a,s,r));let st=new pc(C,z);this.xr=st,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=me.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=me.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(w){w!==void 0&&(xt=w,this.setSize(gt,ut,!1))},this.getSize=function(w){return w.set(gt,ut)},this.setSize=function(w,O,q=!0){if(st.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=w,ut=O,e.width=Math.floor(w*xt),e.height=Math.floor(O*xt),q===!0&&(e.style.width=w+"px",e.style.height=O+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(gt*xt,ut*xt).floor()},this.setDrawingBufferSize=function(w,O,q){gt=w,ut=O,xt=q,e.width=Math.floor(w*q),e.height=Math.floor(O*q),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(v===ei){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(Lt)},this.setViewport=function(w,O,q,G){w.isVector4?Lt.set(w.x,w.y,w.z,w.w):Lt.set(w,O,q,G),mt.viewport(et.copy(Lt).multiplyScalar(vi()).round())},this.getScissor=function(w){return w.copy(ne)},this.setScissor=function(w,O,q,G){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,O,q,G),mt.scissor(yt.copy(ne).multiplyScalar(vi()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(w){mt.setScissorTest(oe=w)},this.setOpaqueSort=function(w){Nt=w},this.setTransparentSort=function(w){pe=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,q=!0){let G=0;if(w){let X=!1;if(K!==null){let pt=K.texture.format;X=m.has(pt)}if(X){let pt=K.texture.type,bt=p.has(pt),dt=F.getClearColor(),Mt=F.getClearAlpha(),wt=dt.r,Bt=dt.g,Yt=dt.b;bt?(_[0]=wt,_[1]=Bt,_[2]=Yt,_[3]=Mt,z.clearBufferuiv(z.COLOR,0,_)):(E[0]=wt,E[1]=Bt,E[2]=Yt,E[3]=Mt,z.clearBufferiv(z.COLOR,0,E))}else G|=z.COLOR_BUFFER_BIT}O&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),F.dispose(),ft.dispose(),j.dispose(),Ot.dispose(),It.dispose(),R.dispose(),nt.dispose(),V.dispose(),lt.dispose(),Tt.dispose(),it.dispose(),st.dispose(),st.removeEventListener("sessionstart",Cc),st.removeEventListener("sessionend",Pc),Tn.stop()};function Ct(w){w.preventDefault(),ql("WebGLRenderer: Context Lost."),D=!0}function zt(){ql("WebGLRenderer: Context Restored."),D=!1;let w=Ce.autoReset,O=ct.enabled,q=ct.autoUpdate,G=ct.needsUpdate,X=ct.type;kt(),Ce.autoReset=w,ct.enabled=O,ct.autoUpdate=q,ct.needsUpdate=G,ct.type=X}function vt(w){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function se(w){let O=w.target;O.removeEventListener("dispose",se),Ne(O)}function Ne(w){on(w),It.remove(w)}function on(w){let O=It.get(w).programs;O!==void 0&&(O.forEach(function(q){it.releaseProgram(q)}),w.isShaderMaterial&&it.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,q,G,X,pt){O===null&&(O=gi);let bt=X.isMesh&&X.matrixWorld.determinantAffine()<0,dt=sd(w,O,q,G,X);mt.setMaterial(G,bt);let Mt=q.index,wt=1;if(G.wireframe===!0){if(Mt=V.getWireframeAttribute(q),Mt===void 0)return;wt=2}let Bt=q.drawRange,Yt=q.attributes.position,St=Bt.start*wt,Zt=(Bt.start+Bt.count)*wt;pt!==null&&(St=Math.max(St,pt.start*wt),Zt=Math.min(Zt,(pt.start+pt.count)*wt)),Mt!==null?(St=Math.max(St,0),Zt=Math.min(Zt,Mt.count)):Yt!=null&&(St=Math.max(St,0),Zt=Math.min(Zt,Yt.count));let we=Zt-St;if(we<0||we===1/0)return;lt.setup(X,G,dt,q,Mt);let he,ae=Y;if(Mt!==null&&(he=b.get(Mt),ae=ht,ae.setIndex(he)),X.isMesh)G.wireframe===!0?(mt.setLineWidth(G.wireframeLinewidth*vi()),ae.setMode(z.LINES)):ae.setMode(z.TRIANGLES);else if(X.isLine){let Xe=G.linewidth;Xe===void 0&&(Xe=1),mt.setLineWidth(Xe*vi()),X.isLineSegments?ae.setMode(z.LINES):X.isLineLoop?ae.setMode(z.LINE_LOOP):ae.setMode(z.LINE_STRIP)}else X.isPoints?ae.setMode(z.POINTS):X.isSprite&&ae.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(me.get("WEBGL_multi_draw"))ae.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xe=X._multiDrawStarts,Et=X._multiDrawCounts,je=X._multiDrawCount,Qt=Mt?b.get(Mt).bytesPerElement:1,An=It.get(G).currentProgram.getUniforms();for(let qe=0;qe<je;qe++)An.setValue(z,"_gl_DrawID",qe),ae.render(Xe[qe]/Qt,Et[qe])}else if(X.isInstancedMesh)ae.renderInstances(St,we,X.count);else if(q.isInstancedBufferGeometry){let Xe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Et=Math.min(q.instanceCount,Xe);ae.renderInstances(St,we,Et)}else ae.render(St,we)};function Rc(w,O,q,G){U!==null&&w.isNodeMaterial&&U.setObject(G,w),Re===!0&&Q.setState(w,q,!1),w.transparent===!0&&w.side===Be&&w.forceSinglePass===!1?(w.side=We,w.needsUpdate=!0,Cs(w,O,G),w.side=Ui,w.needsUpdate=!0,Cs(w,O,G),w.side=Be):Cs(w,O,G)}this.compile=function(w,O,q=null){q===null&&(q=w),U!==null&&U.renderStart(w,O,q),y=j.get(q),y.init(O),S.push(y),q.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),w!==q&&w.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(y.pushLight(X),X.castShadow&&y.pushShadow(X))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),ni=this.localClippingEnabled,Re=Q.init(this.clippingPlanes,ni),Re===!0&&Q.setGlobalState(this.clippingPlanes,O),U!==null&&ct.render(y.state.shadowsArray,q,O);let G=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let pt=X.material;if(pt)if(Array.isArray(pt))for(let bt=0;bt<pt.length;bt++){let dt=pt[bt];Rc(dt,q,O,X),G.add(dt)}else Rc(pt,q,O,X),G.add(pt)}),y=S.pop(),U!==null&&U.renderEnd(),G},this.compileAsync=function(w,O,q=null){let G=this.compile(w,O,q);return new Promise(X=>{function pt(){if(G.forEach(function(bt){let Mt=It.get(bt).currentProgram;(Mt===void 0||Mt.isReady())&&G.delete(bt)}),G.size===0){X(w);return}setTimeout(pt,10)}me.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ka=null;function id(w){Ka&&Ka(w)}function Cc(){Tn.stop()}function Pc(){Tn.start()}let Tn=new Eu;Tn.setAnimationLoop(id),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(w){Ka=w,st.setAnimationLoop(w),w===null?Tn.stop():Tn.start()},st.addEventListener("sessionstart",Cc),st.addEventListener("sessionend",Pc),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(w,O);let q=st.enabled===!0&&st.isPresenting===!0,G=P!==null&&(K===null||q)&&P.begin(C,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(O),O=st.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,O,K),y=j.get(w,S.length),y.init(O),y.state.textureUnits=Ot.getTextureUnits(),S.push(y),_e.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ze.setFromArrayCamera(O):qt.setFromProjectionMatrix(_e,Mi,O.reversedDepth),ni=this.localClippingEnabled,Re=Q.init(this.clippingPlanes,ni),T=ft.get(w,x.length),T.init(),x.push(T),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let bt=C.xr.getDepthSensingMesh();bt!==null&&Ja(bt,O,-1/0,C.sortObjects)}Ja(w,O,0,C.sortObjects),T.finish(),U!==null&&U.updateLights(y.state.lightsArray),C.sortObjects===!0&&T.sort(Nt,pe),xi=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,xi&&F.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Re===!0&&Q.beginShadows();let X=y.state.shadowsArray;if(ct.render(X,w,O),Re===!0&&Q.endShadows(),(G&&P.hasRenderPass())===!1){let bt=T.opaque,dt=T.transmissive;if(y.setupLights(),O.isArrayCamera){let Mt=O.cameras;if(dt.length>0)for(let wt=0,Bt=Mt.length;wt<Bt;wt++){let Yt=Mt[wt];Lc(bt,dt,w,Yt)}xi&&F.render(w);for(let wt=0,Bt=Mt.length;wt<Bt;wt++){let Yt=Mt[wt];Ic(T,w,Yt,Yt.viewport)}}else dt.length>0&&Lc(bt,dt,w,O),xi&&F.render(w),Ic(T,w,O)}K!==null&&k===0&&(Ot.updateMultisampleRenderTarget(K),Ot.updateRenderTargetMipmap(K)),G&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,O),lt.resetDefaultState(),W=-1,J=null,S.pop(),S.length>0?(y=S[S.length-1],Ot.setTextureUnits(y.state.textureUnits),Re===!0&&Q.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,U!==null&&U.renderEnd()};function Ja(w,O,q,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){let bt=O.isArrayCamera?ze:qt;if(!w.frustumCulled||w.intersectsFrustum(bt)){G&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_e);let dt=nt.update(w),Mt=w.material;Mt.visible&&T.push(w,dt,Mt,q,Fe.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let bt=O.isArrayCamera?ze:qt;if(!w.frustumCulled||w.intersectsFrustum(bt)){let dt=nt.update(w),Mt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Fe.copy(dt.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(_e)),Array.isArray(Mt)){let wt=dt.groups;for(let Bt=0,Yt=wt.length;Bt<Yt;Bt++){let St=wt[Bt],Zt=Mt[St.materialIndex];Zt&&Zt.visible&&T.push(w,dt,Zt,q,Fe.z,St,O)}}else Mt.visible&&T.push(w,dt,Mt,q,Fe.z,null,O)}}}let pt=w.children;for(let bt=0,dt=pt.length;bt<dt;bt++)Ja(pt[bt],O,q,G)}function Ic(w,O,q,G){let{opaque:X,transmissive:pt,transparent:bt}=w;y.setupLightsView(q),Re===!0&&Q.setGlobalState(C.clippingPlanes,q),G&&mt.viewport(et.copy(G)),X.length>0&&wr(X,O,q),pt.length>0&&wr(pt,O,q),bt.length>0&&wr(bt,O,q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Lc(w,O,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[G.id]===void 0){let St=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[G.id]=new Ae(1,1,{generateMipmaps:!0,type:St?mi:ei,minFilter:Li,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let pt=y.state.transmissionRenderTarget[G.id],bt=G.viewport||et;pt.setSize(bt.z*C.transmissionResolutionScale,bt.w*C.transmissionResolutionScale);let dt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),wt=C.getActiveMipmapLevel();C.setRenderTarget(pt),C.getClearColor(Z),ot=C.getClearAlpha(),ot<1&&C.setClearColor(16777215,.5),C.clear(),xi&&F.render(q);let Bt=C.toneMapping;C.toneMapping=Si;let Yt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),y.setupLightsView(G),Re===!0&&Q.setGlobalState(C.clippingPlanes,G),wr(w,q,G),Ot.updateMultisampleRenderTarget(pt),Ot.updateRenderTargetMipmap(pt),me.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Zt=0,we=O.length;Zt<we;Zt++){let he=O[Zt],{object:ae,geometry:Xe,material:Et,group:je}=he;if(Et.side===Be&&ae.layers.test(G.layers)){let Qt=Et.side;Et.side=We,Et.needsUpdate=!0,Dc(ae,q,G,Xe,Et,je),Et.side=Qt,Et.needsUpdate=!0,St=!0}}St===!0&&(Ot.updateMultisampleRenderTarget(pt),Ot.updateRenderTargetMipmap(pt))}C.setRenderTarget(dt,Mt,wt),C.setClearColor(Z,ot),Yt!==void 0&&(G.viewport=Yt),C.toneMapping=Bt}function wr(w,O,q){let G=O.isScene===!0?O.overrideMaterial:null;for(let X=0,pt=w.length;X<pt;X++){let bt=w[X],{object:dt,geometry:Mt,group:wt}=bt,Bt=bt.material;Bt.allowOverride===!0&&G!==null&&(Bt=G),dt.layers.test(q.layers)&&Dc(dt,O,q,Mt,Bt,wt)}}function Dc(w,O,q,G,X,pt){U!==null&&X.isNodeMaterial&&U.setObject(w,X),w.onBeforeRender(C,O,q,G,X,pt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(C,O,q,G,w,pt),X.transparent===!0&&X.side===Be&&X.forceSinglePass===!1?(X.side=We,X.needsUpdate=!0,C.renderBufferDirect(q,O,G,X,w,pt),X.side=Ui,X.needsUpdate=!0,C.renderBufferDirect(q,O,G,X,w,pt),X.side=Be):C.renderBufferDirect(q,O,G,X,w,pt),w.onAfterRender(C,O,q,G,X,pt)}function Fc(w){let O=0;for(let q of w)q.texture!==null&&O++;return O}function Cs(w,O,q){O.isScene!==!0&&(O=gi);let G=It.get(w),X=y.state.lights,pt=y.state.shadowsArray,bt=X.state.version,dt=it.getParameters(w,X.state,pt,O,q,y.state.lightProbeGridArray),Mt=it.getProgramCacheKey(dt),wt=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let Bt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=R.get(w.envMap||G.environment,Bt),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,wt===void 0&&(w.addEventListener("dispose",se),wt=new Map,G.programs=wt,G.programVariants=new Map);let Yt=wt.get(Mt);if(Yt!==void 0){if(G.currentProgram===Yt&&G.lightsStateVersion===bt)return Uc(w,dt),Yt}else dt.uniforms=it.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,q,dt),w.onBeforeCompile(dt,C),Yt=it.acquireProgram(dt,Mt),wt.set(Mt,Yt),G.uniforms=dt.uniforms;let St=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(St.clippingPlanes=Q.uniform),Uc(w,dt),G.needsLights=od(w),G.lightsStateVersion=bt,G.needsLights&&(St.ambientLightColor.value=X.state.ambient,St.lightProbe.value=X.state.probe,St.sunLights.value=X.state.sun,St.sunLightShadows.value=X.state.sunShadow,St.directionalLights.value=X.state.directional,St.directionalLightShadows.value=X.state.directionalShadow,St.spotLights.value=X.state.spot,St.spotLightShadows.value=X.state.spotShadow,St.rectAreaLights.value=X.state.rectArea,St.ltc_1.value=X.state.rectAreaLTC1,St.ltc_2.value=X.state.rectAreaLTC2,St.pointLights.value=X.state.point,St.pointLightShadows.value=X.state.pointShadow,St.hemisphereLights.value=X.state.hemi,St.sunShadowMatrix.value=X.state.sunShadowMatrix,St.sunShadowCascade.value=X.state.sunShadowCascade,St.directionalShadowMatrix.value=X.state.directionalShadowMatrix,St.spotLightMatrix.value=X.state.spotLightMatrix,St.spotLightMap.value=X.state.spotLightMap,St.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=Fc(y.state.lightProbeGridArray),G.currentProgram=Yt,G.uniformsList=null,Yt}function nd(w,O,q,G,X){let pt=It.get(w),bt=pt.currentProgram.id+","+G+","+X,dt=pt.programVariants.get(bt);return dt===void 0?(dt=Cs(w,O,q),pt.programVariants.set(bt,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=G,pt.toneMapping=X),dt}function Nc(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=ws.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Uc(w,O){let q=It.get(w);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function sd(w,O,q,G,X){O.isScene!==!0&&(O=gi),Ot.resetTextureUnits();let pt=O.fog,bt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,dt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Kt.workingColorSpace,Mt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,wt=R.get(G.envMap||bt,Mt),Bt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Yt=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),St=!!q.morphAttributes.position,Zt=!!q.morphAttributes.normal,we=!!q.morphAttributes.color,he=Si;G.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(he=C.toneMapping);let ae=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Xe=ae!==void 0?ae.length:0,Et=It.get(G),je=y.state.lights;if(Re===!0&&(ni===!0||w!==J)){let ye=w===J&&G.id===W;Q.setState(G,w,ye)}let Qt=!1,An=!1;G.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==je.state.version||X.isBatchedMesh&&Et.batching===!1||!X.isBatchedMesh&&Et.batching===!0||X.isBatchedMesh&&Et.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Et.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Et.instancing===!1||!X.isInstancedMesh&&Et.instancing===!0||X.isSkinnedMesh&&Et.skinning===!1||!X.isSkinnedMesh&&Et.skinning===!0||X.isInstancedMesh&&Et.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Et.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Et.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Et.instancingMorph===!1&&X.morphTexture!==null||Et.envMap!==wt||G.fog===!0&&Et.fog!==pt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==Bt||Et.vertexTangents!==Yt||Et.morphTargets!==St||Et.morphNormals!==Zt||Et.morphColors!==we||Et.morphTargetsCount!==Xe||Et.numLightProbeGrids!==Fc(y.state.lightProbeGridArray)?Qt=!0:(Et.outputColorSpace!==dt||Et.toneMapping!==he)&&(An=!0):(Qt=!0,Et.__version=G.version);let qe=Et.currentProgram;(Qt===!0||An===!0)&&(qe=An===!0?nd(G,O,X,dt,he):Cs(G,O,X),U&&G.isNodeMaterial&&U.onUpdateProgram(G,qe,Et));let Tr=!1,an=!1,Rn=!1,jt=qe.getUniforms(),He=Et.uniforms;if(mt.useProgram(qe.program)&&(Tr=!0,an=!0,Rn=!0),G.id!==W&&(W=G.id,an=!0),Tr||J!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),jt.setValue(z,"projectionMatrix",w.projectionMatrix),jt.setValue(z,"viewMatrix",w.matrixWorldInverse);let Ue=jt.map.cameraPosition;Ue!==void 0&&Ue.setValue(z,Fi.setFromMatrixPosition(w.matrixWorld)),ge.logarithmicDepthBuffer&&jt.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&jt.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,an=!0,Rn=!0)}if(Et.needsLights&&(je.state.sunShadowMap.length>0&&jt.setValue(z,"sunShadowMap",je.state.sunShadowMap,Ot),je.state.directionalShadowMap.length>0&&jt.setValue(z,"directionalShadowMap",je.state.directionalShadowMap,Ot),je.state.spotShadowMap.length>0&&jt.setValue(z,"spotShadowMap",je.state.spotShadowMap,Ot),je.state.pointShadowMap.length>0&&jt.setValue(z,"pointShadowMap",je.state.pointShadowMap,Ot)),X.isSkinnedMesh){jt.setOptional(z,X,"bindMatrix"),jt.setOptional(z,X,"bindMatrixInverse");let ye=X.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),jt.setValue(z,"boneTexture",ye.boneTexture,Ot))}X.isBatchedMesh&&(jt.setOptional(z,X,"batchingTexture"),jt.setValue(z,"batchingTexture",X._matricesTexture,Ot),jt.setOptional(z,X,"batchingIdTexture"),jt.setValue(z,"batchingIdTexture",X._indirectTexture,Ot),jt.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&jt.setValue(z,"batchingColorTexture",X._colorsTexture,Ot));let wi=q.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&tt.update(X,q,qe),(an||Et.receiveShadow!==X.receiveShadow)&&(Et.receiveShadow=X.receiveShadow,jt.setValue(z,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(He.envMapIntensity.value=O.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=X0()),an){if(jt.setValue(z,"toneMappingExposure",C.toneMappingExposure),Et.needsLights&&rd(He,Rn),pt&&G.fog===!0&&at.refreshFogUniforms(He,pt),at.refreshMaterialUniforms(He,G,xt,ut,y.state.transmissionRenderTarget[w.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ye=M,Ue=0;for(let Vi of y.state.lightProbeGridArray)Vi.texture!==null&&(ye.textures[Ue]=Vi.texture,ye.min[Ue]=Vi.boundingBox.min,ye.max[Ue]=Vi.boundingBox.max,ye.resolution[Ue]=Vi.resolution,Ue++);for(let Vi in ye)ye[Vi].length=Ue;He.probesSH.value=ye.textures,He.probesMin.value=ye.min,He.probesMax.value=ye.max,He.probesResolution.value=ye.resolution}ws.upload(z,Nc(Et),He,Ot)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ws.upload(z,Nc(Et),He,Ot),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&jt.setValue(z,"center",X.center),jt.setValue(z,"modelViewMatrix",X.modelViewMatrix),jt.setValue(z,"normalMatrix",X.normalMatrix),jt.setValue(z,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let ye=G.uniformsGroups;for(let Ue=0,Vi=ye.length;Ue<Vi;Ue++){let Bc=ye[Ue];Tt.update(Bc,qe),Tt.bind(Bc,qe)}}return qe}function rd(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function od(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,O,q){let G=It.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),It.get(w.texture).__webglTexture=O,It.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let q=It.get(w);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,q=0){K=w,B=O,k=q;let G=null,X=!1,pt=!1;if(w){let dt=It.get(w);if(dt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,dt.__webglFramebuffer),et.copy(w.viewport),yt.copy(w.scissor),Rt=w.scissorTest,mt.viewport(et),mt.scissor(yt),mt.setScissorTest(Rt),W=-1;return}else if(dt.__webglFramebuffer===void 0)Ot.setupRenderTarget(w);else if(dt.__hasExternalTextures)Ot.rebindTextures(w,It.get(w.texture).__webglTexture,It.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Bt=w.depthTexture;if(dt.__boundDepthTexture!==Bt){if(Bt!==null&&It.has(Bt)&&(w.width!==Bt.image.width||w.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(w)}}let Mt=w.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(pt=!0);let wt=It.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(wt[O])?G=wt[O][q]:G=wt[O],X=!0):w.samples>0&&Ot.useMultisampledRTT(w)===!1?G=It.get(w).__webglMultisampledFramebuffer:Array.isArray(wt)?G=wt[q]:G=wt,et.copy(w.viewport),yt.copy(w.scissor),Rt=w.scissorTest}else et.copy(Lt).multiplyScalar(xt).floor(),yt.copy(ne).multiplyScalar(xt).floor(),Rt=oe;if(q!==0&&(G=H),mt.bindFramebuffer(z.FRAMEBUFFER,G)&&mt.drawBuffers(w,G),mt.viewport(et),mt.scissor(yt),mt.setScissorTest(Rt),X){let dt=It.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,dt.__webglTexture,q)}else if(pt){let dt=O;for(let Mt=0;Mt<w.textures.length;Mt++){let wt=It.get(w.textures[Mt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Mt,wt.__webglTexture,q,dt)}}else if(w!==null&&q!==0){let dt=It.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dt.__webglTexture,q)}W=-1};function Oc(w){let O=It.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=ge.textureFormatReadable(w.format),O.__typeReadable=ge.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,q,G,X,pt,bt,dt=0){if(!(w&&w.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(Mt=Mt[bt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt){mt.bindFramebuffer(z.FRAMEBUFFER,Mt);try{let wt=w.textures[dt],Bt=wt.format,Yt=wt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let St=Oc(wt);if(St.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&q>=0&&q<=w.height-X&&z.readPixels(O,q,G,X,rt.convert(Bt),rt.convert(Yt),pt)}finally{let wt=K!==null?It.get(K).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(w,O,q,G,X,pt,bt,dt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(Mt=Mt[bt],Array.isArray(Mt)&&(Mt=Mt[0])),Mt)if(O>=0&&O<=w.width-G&&q>=0&&q<=w.height-X){mt.bindFramebuffer(z.FRAMEBUFFER,Mt);let wt=w.textures[dt],Bt=wt.format,Yt=wt.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let St=Oc(wt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Zt),z.bufferData(z.PIXEL_PACK_BUFFER,pt.byteLength,z.STREAM_READ),z.readPixels(O,q,G,X,rt.convert(Bt),rt.convert(Yt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let we=K!==null?It.get(K).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,we);let he=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Kh(z,he,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Zt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Zt),z.deleteSync(he),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,q=0){let G=Math.pow(2,-q),X=Math.floor(w.image.width*G),pt=Math.floor(w.image.height*G),bt=O!==null?O.x:0,dt=O!==null?O.y:0;Ot.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,q,0,0,bt,dt,X,pt),mt.unbindTexture()},this.copyTextureToTexture=function(w,O,q=null,G=null,X=0,pt=0){let bt,dt,Mt,wt,Bt,Yt,St,Zt,we,he=w.isCompressedTexture?w.mipmaps[pt]:w.image;if(q!==null)bt=q.max.x-q.min.x,dt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,wt=q.min.x,Bt=q.min.y,Yt=q.isBox3?q.min.z:0;else{let jt=Math.pow(2,-X);bt=Math.floor(he.width*jt),dt=Math.floor(he.height*jt),w.isDataArrayTexture?Mt=he.depth:w.isData3DTexture?Mt=Math.floor(he.depth*jt):Mt=1,wt=0,Bt=0,Yt=0}G!==null?(St=G.x,Zt=G.y,we=G.z):(St=0,Zt=0,we=0);let ae=rt.convert(O.format),Xe=rt.convert(O.type),Et;O.isData3DTexture?(Ot.setTexture3D(O,0),Et=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ot.setTexture2DArray(O,0),Et=z.TEXTURE_2D_ARRAY):(Ot.setTexture2D(O,0),Et=z.TEXTURE_2D),mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let je=mt.getParameter(z.UNPACK_ROW_LENGTH),Qt=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),An=mt.getParameter(z.UNPACK_SKIP_PIXELS),qe=mt.getParameter(z.UNPACK_SKIP_ROWS),Tr=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,he.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,he.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,wt),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Bt),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Yt);let an=w.isDataArrayTexture||w.isData3DTexture,Rn=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let jt=It.get(w),He=It.get(O),wi=It.get(jt.__renderTarget),ye=It.get(He.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,wi.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ue=0;Ue<Mt;Ue++)an&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(w).__webglTexture,X,Yt+Ue),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,It.get(O).__webglTexture,pt,we+Ue)),z.blitFramebuffer(wt,Bt,wt+bt,Bt+dt,St,Zt,St+bt,Zt+dt,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||It.has(w)){let jt=It.get(w),He=It.get(O);mt.bindFramebuffer(z.READ_FRAMEBUFFER,A),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,N);for(let wi=0;wi<Mt;wi++)an?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jt.__webglTexture,X,Yt+wi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,jt.__webglTexture,X),Rn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.__webglTexture,pt,we+wi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,He.__webglTexture,pt),X!==0?z.blitFramebuffer(wt,Bt,wt+bt,Bt+dt,St,Zt,St+bt,Zt+dt,z.COLOR_BUFFER_BIT,z.NEAREST):Rn?z.copyTexSubImage3D(Et,pt,St,Zt,we+wi,wt,Bt,bt,dt):z.copyTexSubImage2D(Et,pt,St,Zt,wt,Bt,bt,dt);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Rn?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Et,pt,St,Zt,we,bt,dt,Mt,ae,Xe,he.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Et,pt,St,Zt,we,bt,dt,Mt,ae,he.data):z.texSubImage3D(Et,pt,St,Zt,we,bt,dt,Mt,ae,Xe,he):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pt,St,Zt,bt,dt,ae,Xe,he.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pt,St,Zt,he.width,he.height,ae,he.data):z.texSubImage2D(z.TEXTURE_2D,pt,St,Zt,bt,dt,ae,Xe,he);mt.pixelStorei(z.UNPACK_ROW_LENGTH,je),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Qt),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,An),mt.pixelStorei(z.UNPACK_SKIP_ROWS,qe),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Tr),pt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Et),mt.unbindTexture()},this.initRenderTarget=function(w){It.get(w).__webglFramebuffer===void 0&&Ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ot.setTextureCube(w,0):w.isData3DTexture?Ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ot.setTexture2DArray(w,0):Ot.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){B=0,k=0,K=null,mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var q0=new Set(["home","top","front","side","fit"]),Y0=new Set(["auto","lite","balanced","ultra"]),Z0=new Set(["off","name","id","address","selected"]),K0=new Set(["live","setup"]),J0=new Set(["select","move","rotate"]),Nu=new Set(["hung","upright","floor","side","world"]);function Uu(n){return Array.isArray(n)&&n.length===3&&typeof n[0]=="number"&&typeof n[1]=="number"&&typeof n[2]=="number"&&Number.isFinite(n[0])&&Number.isFinite(n[1])&&Number.isFinite(n[2])}function Ou(n){return Array.isArray(n)&&n.length===4&&typeof n[0]=="number"&&typeof n[1]=="number"&&typeof n[2]=="number"&&typeof n[3]=="number"&&Number.isFinite(n[0])&&Number.isFinite(n[1])&&Number.isFinite(n[2])&&Number.isFinite(n[3])}function $0(n,t,e,i,s){return!i||i===e||n!==i?!1:s&&s!=="null"?t===s:!0}var Sa=class{constructor(){L(this,"handlers",new Set);L(this,"onMessageBound");L(this,"disposed",!1);this.onMessageBound=t=>{this.disposed||$0(t.source,t.origin,window,window.parent,window.location.origin)&&this.handleRawInbound(t.data)},window.addEventListener("message",this.onMessageBound),window.sxViz={...window.sxViz??{},receive:t=>{this.disposed||this.handleRawInbound(t)}}}onMessage(t){return this.handlers.add(t),()=>{this.handlers.delete(t)}}send(t){if(this.disposed)return;let e=JSON.stringify(t);try{let i=window.chrome?.webview;if(i&&typeof i.postMessage=="function"){i.postMessage(e);return}let s=window.webkit?.messageHandlers?.sx;if(s&&typeof s.postMessage=="function"){s.postMessage(e);return}if(window.parent&&typeof window.parent.postMessage=="function"&&window.parent!==window){let r=window.location.origin&&window.location.origin!=="null"?window.location.origin:"*";window.parent.postMessage(e,r)}}catch(i){console.error("[sxViz] bridge send failed:",i)}}sendError(t){this.send({type:"error",message:t})}dispose(){this.disposed=!0,window.removeEventListener("message",this.onMessageBound),this.handlers.clear()}handleRawInbound(t){let e=t;if(typeof t=="string"){let s=t.trim();if(!s.startsWith("{"))return;try{e=JSON.parse(s)}catch(r){this.sendError(`Invalid JSON message: ${String(r)}`);return}}let i=j0(e);if(i)for(let s of this.handlers)try{s(i)}catch(r){this.sendError(`Bridge handler error: ${String(r)}`)}}};function j0(n){if(!n||typeof n!="object")return null;let t=n,e=t.type;if(typeof e!="string")return null;switch(e){case"active.set":return typeof t.active!="boolean"?null:{type:"active.set",active:t.active};case"view.options":{let i={type:"view.options"};return typeof t.tier=="string"&&Y0.has(t.tier)&&(i.tier=t.tier),typeof t.fpsCap=="number"&&Number.isFinite(t.fpsCap)&&(i.fpsCap=Math.max(0,Math.min(120,t.fpsCap))),typeof t.haze=="number"&&Number.isFinite(t.haze)&&(i.haze=Math.max(0,Math.min(1,t.haze))),typeof t.ambient=="number"&&Number.isFinite(t.ambient)&&(i.ambient=Math.max(0,Math.min(1,t.ambient))),typeof t.exposure=="number"&&Number.isFinite(t.exposure)&&(i.exposure=Math.max(.2,Math.min(3,t.exposure))),typeof t.labels=="boolean"&&(i.labels=t.labels),typeof t.labelMode=="string"&&Z0.has(t.labelMode)&&(i.labelMode=t.labelMode),typeof t.lineMode=="boolean"&&(i.lineMode=t.lineMode),i}case"camera.preset":{if(typeof t.name=="string"){let i=t.name.trim();if(q0.has(i)||i.length>0&&i.length<=64&&/^[a-zA-Z0-9 _-]+$/.test(i))return{type:"camera.preset",name:i}}return null}case"select.set":{if(!Array.isArray(t.ids))return null;let i=[];for(let s of t.ids)if(s&&typeof s=="object"&&typeof s.fixtureId=="string"){let r=s,o=typeof r.member=="number"&&Number.isFinite(r.member)?Math.max(0,Math.floor(r.member)):0;i.push({fixtureId:r.fixtureId,member:o})}return{type:"select.set",ids:i}}case"mode.set":return typeof t.mode=="string"&&K0.has(t.mode)?{type:"mode.set",mode:t.mode}:null;case"tool.set":return typeof t.tool=="string"&&J0.has(t.tool)?{type:"tool.set",tool:t.tool}:null;case"scene":return t.version===1&&t.scene&&typeof t.scene=="object"?{type:"scene.load",envelope:t}:null;case"scene.load":{if(t.envelope&&typeof t.envelope=="object")return{type:"scene.load",envelope:t.envelope};if(t.scene&&typeof t.scene=="object"){let i=t.scene;if(i.type==="scene"&&i.version===1&&i.scene)return{type:"scene.load",envelope:i};if(i.room&&Array.isArray(i.fixtures))return{type:"scene.load",scene:t.scene,revision:typeof t.revision=="number"?t.revision:void 0,patchRevision:typeof t.patchRevision=="number"?t.patchRevision:void 0}}return null}case"scene.patch":{let i=[];if(Array.isArray(t.fixtures))for(let s of t.fixtures){if(!s||typeof s!="object")continue;let r=s;if(typeof r.fixtureId!="string")continue;let o={fixtureId:r.fixtureId,member:typeof r.member=="number"&&Number.isFinite(r.member)?Math.max(0,Math.floor(r.member)):0};Uu(r.position)&&(o.position=r.position),Ou(r.rotation)&&(o.rotation=r.rotation),typeof r.mount=="string"&&Nu.has(r.mount)&&(o.mount=r.mount),(typeof r.parentId=="string"||r.parentId===null)&&(o.parentId=r.parentId),typeof r.distanceAlongM=="number"&&Number.isFinite(r.distanceAlongM)&&(o.distanceAlongM=r.distanceAlongM),typeof r.hiddenByRig=="boolean"&&(o.hiddenByRig=r.hiddenByRig),typeof r.throwsLight=="boolean"&&(o.throwsLight=r.throwsLight),typeof r.locked=="boolean"&&(o.locked=r.locked),i.push(o)}return{type:"scene.patch",revision:typeof t.revision=="number"?t.revision:void 0,room:t.room&&typeof t.room=="object"?t.room:void 0,fixtures:i}}case"preview.ghost":{if(!Array.isArray(t.items))return null;let i=[];for(let s of t.items){if(!s||typeof s!="object")continue;let r=s;if(!Uu(r.position)||!Ou(r.rotation))continue;let o=typeof r.mount=="string"&&Nu.has(r.mount)?r.mount:"hung";i.push({label:typeof r.label=="string"?r.label:void 0,position:r.position,rotation:r.rotation,mount:o})}return{type:"preview.ghost",items:i}}case"stream.open":return typeof t.streamPath!="string"||t.streamPath.length===0?null:{type:"stream.open",version:typeof t.version=="number"?t.version:1,streamPath:t.streamPath};case"stream.close":return{type:"stream.close"};default:return null}}var Ea=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`,Q0=`
uniform sampler2D uInput;
uniform float uThreshold;
uniform float uKnee;
varying vec2 vUv;

void main() {
  vec3 c = texture2D( uInput, vUv ).rgb;
  float br = max( c.r, max( c.g, c.b ) );
  float soft = br - uThreshold + uKnee;
  soft = clamp( soft, 0.0, 2.0 * uKnee );
  soft = soft * soft / max( 4.0 * uKnee, 0.0001 );
  float contrib = max( soft, br - uThreshold ) / max( br, 0.0001 );
  gl_FragColor = vec4( c * max( contrib, 0.0 ), 1.0 );
}
`,tx=`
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
`,ex=`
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
`,ix=`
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
  const mat3 agxMat = mat3(
    0.842479062253094, 0.0423282422610123, 0.0423756549057051,
    0.0784335999999992, 0.878468636469772, 0.0784336,
    0.0792237451477643, 0.0791661274605434, 0.879142973793104
  );
  const mat3 agxMatInv = mat3(
    1.19687900512017, -0.0528968517574562, -0.0529716355144438,
    -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
    -0.0990297440797205, -0.0989611768448433, 1.15107367264116
  );

  val = max( val, vec3( 0.0 ) );
  val = agxMat * val;
  val = clamp( log2( max( val, vec3( 1e-6 ) ) ), -12.47393, 4.026069 );
  val = ( val - ( -12.47393 ) ) / ( 4.026069 - ( -12.47393 ) );
  val = agxDefaultContrastApprox( val );
  val = agxMatInv * val;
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
`,wa=class{constructor(t){L(this,"tier","balanced");L(this,"width",1);L(this,"height",1);L(this,"exposure",1.12);L(this,"halfFloatSupported",!0);L(this,"hdrTarget",null);L(this,"hdrDepthTex",null);L(this,"volTarget",null);L(this,"bloomDownTargets",[]);L(this,"bloomUpTargets",[]);L(this,"quadScene",new Ji);L(this,"quadCamera",new gs(-1,1,1,-1,0,1));L(this,"quadGeo",new be(2,2));L(this,"quadMesh");L(this,"brightMat");L(this,"downMat");L(this,"upMat");L(this,"compositeMat");L(this,"dummyTex");this.halfFloatSupported=t,this.dummyTex=new Pi(new Uint8Array([0,0,0,255]),1,1,Ee),this.dummyTex.needsUpdate=!0,this.brightMat=new Pe({vertexShader:Ea,fragmentShader:Q0,uniforms:{uInput:{value:this.dummyTex},uThreshold:{value:.92},uKnee:{value:.45}},depthTest:!1,depthWrite:!1}),this.downMat=new Pe({vertexShader:Ea,fragmentShader:tx,uniforms:{uInput:{value:this.dummyTex},uTexelSize:{value:new At(1,1)}},depthTest:!1,depthWrite:!1}),this.upMat=new Pe({vertexShader:Ea,fragmentShader:ex,uniforms:{uInput:{value:this.dummyTex},uHigher:{value:this.dummyTex},uTexelSize:{value:new At(1,1)},uBlend:{value:.85}},depthTest:!1,depthWrite:!1}),this.compositeMat=new Pe({vertexShader:Ea,fragmentShader:ix,uniforms:{uScene:{value:this.dummyTex},uBloom:{value:this.dummyTex},uVolumetric:{value:this.dummyTex},uVolTexelSize:{value:new At(1/640,1/400)},uUseVolumetric:{value:0},uBloomStrength:{value:.34},uExposure:{value:this.exposure}},depthTest:!1,depthWrite:!1}),this.quadMesh=new $(this.quadGeo,this.compositeMat),this.quadMesh.frustumCulled=!1,this.quadScene.add(this.quadMesh)}setExposure(t){this.exposure=Math.max(.2,Math.min(3,t)),this.compositeMat.uniforms.uExposure.value=this.exposure}setTier(t,e,i){let s=t!==this.tier||e!==this.width||i!==this.height;this.tier=t,this.width=Math.max(2,Math.floor(e)),this.height=Math.max(2,Math.floor(i)),s&&this.rebuildTargets()}forceRebuild(t,e){this.width=Math.max(2,Math.floor(t)),this.height=Math.max(2,Math.floor(e)),this.rebuildTargets()}resize(t,e){let i=Math.max(2,Math.floor(t)),s=Math.max(2,Math.floor(e));i===this.width&&s===this.height||(this.width=i,this.height=s,this.tier!=="lite"&&this.rebuildTargets())}render(t,e,i,s){if(this.tier==="lite"||!this.hdrTarget||this.bloomDownTargets.length===0){t.toneMapping=rr,t.toneMappingExposure=this.exposure*1.55,t.setRenderTarget(null),t.setViewport(0,0,t.domElement.width/t.getPixelRatio(),t.domElement.height/t.getPixelRatio()),t.clear(!0,!0,!1),t.render(e,i);return}t.toneMapping=Si,t.setRenderTarget(this.hdrTarget),t.setViewport(0,0,this.hdrTarget.width,this.hdrTarget.height),t.clear(!0,!0,!1),t.render(e,i);let r=!1;this.tier==="ultra"&&this.volTarget&&this.hdrDepthTex&&(s.renderUltraPass(t,i,this.volTarget,this.hdrDepthTex),r=!0),this.brightMat.uniforms.uInput.value=this.hdrTarget.texture,this.renderPass(t,this.brightMat,this.bloomDownTargets[0]);for(let c=1;c<this.bloomDownTargets.length;c++){let l=this.bloomDownTargets[c-1],d=this.bloomDownTargets[c];this.downMat.uniforms.uInput.value=l.texture,this.downMat.uniforms.uTexelSize.value.set(1/l.width,1/l.height),this.renderPass(t,this.downMat,d)}let o=this.bloomDownTargets.length-1,a=this.bloomDownTargets[o].texture;for(let c=o-1;c>=0;c--){let l=this.bloomDownTargets[c],d=this.bloomUpTargets[c],h=c===o-1?this.bloomDownTargets[o]:this.bloomUpTargets[c+1];this.upMat.uniforms.uInput.value=h.texture,this.upMat.uniforms.uHigher.value=l.texture,this.upMat.uniforms.uTexelSize.value.set(1/h.width,1/h.height),this.renderPass(t,this.upMat,d),a=d.texture}this.compositeMat.uniforms.uScene.value=this.hdrTarget.texture,this.compositeMat.uniforms.uBloom.value=a,this.compositeMat.uniforms.uVolumetric.value=r?this.volTarget.texture:this.dummyTex,r&&this.volTarget&&this.compositeMat.uniforms.uVolTexelSize.value.set(1/this.volTarget.width,1/this.volTarget.height),this.compositeMat.uniforms.uUseVolumetric.value=r?1:0,this.compositeMat.uniforms.uBloomStrength.value=this.tier==="ultra"?.36:.3,this.compositeMat.uniforms.uExposure.value=this.exposure,this.renderPass(t,this.compositeMat,null)}dispose(){this.disposeTargets(),this.quadGeo.dispose(),this.brightMat.dispose(),this.downMat.dispose(),this.upMat.dispose(),this.compositeMat.dispose(),this.dummyTex.dispose()}renderPass(t,e,i){if(this.quadMesh.material=e,t.setRenderTarget(i),i)t.setViewport(0,0,i.width,i.height);else{let s=t.getPixelRatio();t.setViewport(0,0,t.domElement.width/s,t.domElement.height/s)}t.render(this.quadScene,this.quadCamera)}rebuildTargets(){if(this.disposeTargets(),this.tier==="lite")return;let t=this.halfFloatSupported?mi:ei;this.tier==="ultra"&&(this.hdrDepthTex=new fi(this.width,this.height),this.hdrDepthTex.format=ui,this.hdrDepthTex.type=ii,this.hdrDepthTex.minFilter=re,this.hdrDepthTex.magFilter=re);let e={type:t,format:Ee,minFilter:ue,magFilter:ue,depthBuffer:!0,stencilBuffer:!1};if(this.hdrDepthTex&&(e.depthTexture=this.hdrDepthTex),this.hdrTarget=new Ae(this.width,this.height,e),this.tier==="ultra"){let o=Math.max(2,Math.floor(this.width*.5)),a=Math.max(2,Math.floor(this.height*.5));this.volTarget=new Ae(o,a,{type:t,format:Ee,minFilter:ue,magFilter:ue,depthBuffer:!1,stencilBuffer:!1})}let i=this.tier==="ultra"?7:5,s=Math.max(2,Math.floor(this.width*.5)),r=Math.max(2,Math.floor(this.height*.5));for(let o=0;o<i;o++)this.bloomDownTargets.push(new Ae(s,r,{type:t,format:Ee,minFilter:ue,magFilter:ue,depthBuffer:!1,stencilBuffer:!1})),o<i-1&&this.bloomUpTargets.push(new Ae(s,r,{type:t,format:Ee,minFilter:ue,magFilter:ue,depthBuffer:!1,stencilBuffer:!1})),s=Math.max(2,Math.floor(s*.5)),r=Math.max(2,Math.floor(r*.5))}disposeTargets(){this.hdrDepthTex&&(this.hdrDepthTex.dispose(),this.hdrDepthTex=null),this.hdrTarget&&(this.hdrTarget.dispose(),this.hdrTarget=null),this.volTarget&&(this.volTarget.dispose(),this.volTarget=null);for(let t of this.bloomDownTargets)t.dispose();for(let t of this.bloomUpTargets)t.dispose();this.bloomDownTargets.length=0,this.bloomUpTargets.length=0}};var Ta=["open","dots","star","tunnel","bars","breakup","triangle","spiral","rings","grid"],As=2048,En=8,vr=As/En,Aa=class{constructor(t=4){L(this,"texture");L(this,"canvas");L(this,"ctx");this.canvas=document.createElement("canvas"),this.canvas.width=As,this.canvas.height=As;let e=this.canvas.getContext("2d");if(!e)throw new Error("Could not create 2D canvas context for GoboAtlas");this.ctx=e,this.drawStockGobos(),this.texture=new Qi(this.canvas),this.texture.flipY=!1,this.texture.generateMipmaps=!0,this.texture.minFilter=Li,this.texture.magFilter=ue,this.texture.wrapS=Ke,this.texture.wrapT=Ke,this.texture.anisotropy=Math.min(4,t),this.texture.needsUpdate=!0}getSlotRect(t){if(t<=0||t>=En*En)return{u0:0,v0:0,uSize:0,vSize:0};let e=t%En,i=Math.floor(t/En),s=10/As,r=1/En;return{u0:e*r+s,v0:i*r+s,uSize:r-s*2,vSize:r-s*2}}matchSlotByName(t){let e=t.toLowerCase();for(let i=1;i<Ta.length;i++)if(e.includes(Ta[i]))return i;return 0}dispose(){this.texture.dispose()}drawStockGobos(){let t=this.ctx;t.fillStyle="#000000",t.fillRect(0,0,As,As);for(let e=0;e<Ta.length;e++){let i=e%En,s=Math.floor(e/En),r=i*vr,o=s*vr,a=r+vr*.5,c=o+vr*.5,l=vr*.41;switch(t.save(),t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.clip(),t.fillStyle="#ffffff",t.strokeStyle="#ffffff",Ta[e]){case"open":{t.beginPath(),t.arc(a,c,l,0,Math.PI*2),t.fill();break}case"dots":{this.fillCircle(t,a,c,l*.14);for(let d=0;d<8;d++){let h=d/8*Math.PI*2;this.fillCircle(t,a+Math.cos(h)*l*.68,c+Math.sin(h)*l*.68,l*.13)}for(let d=0;d<4;d++){let h=d/4*Math.PI*2+Math.PI*.25;this.fillCircle(t,a+Math.cos(h)*l*.36,c+Math.sin(h)*l*.36,l*.1)}break}case"star":{t.beginPath();for(let h=0;h<16;h++){let u=h%2===0?l*.94:l*.34,f=h/16*Math.PI*2-Math.PI*.5,g=a+Math.cos(f)*u,v=c+Math.sin(f)*u;h===0?t.moveTo(g,v):t.lineTo(g,v)}t.closePath(),t.fill();break}case"tunnel":{let d=[.24,.48,.72,.9];for(let h=0;h<d.length;h++){let u=l*d[h],f=6+h*2;t.lineWidth=l*.095;for(let g=0;g<f;g++){let v=g/f*Math.PI*2+h*.25,m=v+Math.PI*2/(f*1.85);t.beginPath(),t.arc(a,c,u,v,m),t.stroke()}}break}case"bars":{let h=l*2/9;for(let u=0;u<5;u++){let f=a-l+u*h*2;t.fillRect(f,c-l,h*.92,l*2)}break}case"breakup":{let d=1337,h=()=>(d=d*16807%2147483647,(d-1)/2147483646);for(let u=0;u<34;u++){let f=h()*Math.PI*2,g=Math.sqrt(h())*l*.82,v=l*(.07+h()*.13);t.save(),t.translate(a+Math.cos(f)*g,c+Math.sin(f)*g),t.rotate(h()*Math.PI),t.beginPath(),t.ellipse(0,0,v*1.4,v*.7,0,0,Math.PI*2),t.fill(),t.restore()}break}case"triangle":{for(let d=0;d<3;d++){let h=d/3*Math.PI*2-Math.PI*.5,u=a+Math.cos(h)*l*.44,f=c+Math.sin(h)*l*.44;t.beginPath();for(let g=0;g<3;g++){let v=h+g/3*Math.PI*2,m=u+Math.cos(v)*l*.34,p=f+Math.sin(v)*l*.34;g===0?t.moveTo(m,p):t.lineTo(m,p)}t.closePath(),t.fill()}break}case"spiral":{for(let h=0;h<6;h++){let u=h/6*Math.PI*2;t.beginPath(),t.moveTo(a,c),t.quadraticCurveTo(a+Math.cos(u+.45)*l*.55,c+Math.sin(u+.45)*l*.55,a+Math.cos(u+.12)*l*.94,c+Math.sin(u+.12)*l*.94),t.lineTo(a+Math.cos(u+.44)*l*.94,c+Math.sin(u+.44)*l*.94),t.quadraticCurveTo(a+Math.cos(u+.72)*l*.55,c+Math.sin(u+.72)*l*.55,a,c),t.closePath(),t.fill()}break}case"rings":{t.lineWidth=l*.1;for(let d of[.22,.5,.78])t.beginPath(),t.arc(a,c,l*d,0,Math.PI*2),t.stroke();break}case"grid":{let h=l*1.6,u=h/4,f=u*.24;for(let g=0;g<4;g++)for(let v=0;v<4;v++)t.fillRect(a-h*.5+v*u+f*.5,c-h*.5+g*u+f*.5,u-f,u-f);break}}t.restore()}}fillCircle(t,e,i,s){t.beginPath(),t.arc(e,i,s,0,Math.PI*2),t.fill()}};var Hi=16,mc=4,Ra=class{constructor(){L(this,"matrices",[]);L(this,"tilesRedrawnThisFrame",0);L(this,"target",null);L(this,"depthTexture",null);L(this,"fallbackDepthTex");L(this,"shadowCamera",new Ge(45,1,.25,25));L(this,"depthMaterial",new ms({depthPacking:ma}));L(this,"cache",[]);L(this,"tmpTarget",new I);L(this,"tmpUp",new I);L(this,"tmpMatrix",new Jt);L(this,"atlasSize",0);L(this,"enabled",!1);L(this,"maxTilesPerFrame",6);let t=new Uint8Array([255,255,255,255]);this.fallbackDepthTex=new Pi(t,1,1,Ee),this.fallbackDepthTex.needsUpdate=!0;for(let e=0;e<Hi;e++)this.matrices.push(new Jt),this.cache.push({pos:new I,dir:new I(0,-1,0),fovRad:.5,rangeM:15,sceneVersion:-1,valid:!1})}setTier(t){let e=t==="ultra"?4096:t==="balanced"?2048:0;this.maxTilesPerFrame=t==="ultra"?10:6,!(e===this.atlasSize&&this.enabled===e>0)&&(this.disposeTarget(),this.atlasSize=e,this.enabled=e>0,this.enabled&&(this.depthTexture=new fi(e,e),this.depthTexture.format=ui,this.depthTexture.type=ii,this.depthTexture.minFilter=re,this.depthTexture.magFilter=re,this.depthTexture.generateMipmaps=!1,this.target=new Ae(e,e,{minFilter:re,magFilter:re,depthBuffer:!0,stencilBuffer:!1,depthTexture:this.depthTexture})),this.invalidateAll())}isEnabled(){return this.enabled&&this.target!==null}getTexture(){return this.depthTexture??this.fallbackDepthTex}getTexelSize(){return this.atlasSize>0?1/this.atlasSize:1}invalidateAll(){for(let t of this.cache)t.valid=!1}update(t,e,i,s,r){if(this.tilesRedrawnThisFrame=0,!this.enabled||!this.target)return 0;let o=[];for(let m of i){if(!m.active||m.slotIndex<0||m.slotIndex>=Hi)continue;let p=this.cache[m.slotIndex];(!p.valid||m.dirty||p.sceneVersion!==s||p.pos.distanceToSquared(m.position)>1e-4||p.dir.distanceToSquared(m.direction)>5e-4||Math.abs(p.fovRad-m.fovRad)>.002||Math.abs(p.rangeM-m.rangeM)>.05)&&o.push(m)}if(o.length===0)return 0;let a=t.getRenderTarget(),c=t.autoClear,l=e.overrideMaterial,d=new de;t.getViewport(d);let h=new de;t.getScissor(h);let u=t.getScissorTest(),f=[];for(let m of r)f.push(m.visible),m.visible=!1;t.setRenderTarget(this.target),t.autoClear=!1,e.overrideMaterial=this.depthMaterial;let g=this.atlasSize/mc,v=Math.min(o.length,this.maxTilesPerFrame);for(let m=0;m<v;m++){let p=o[m],_=p.slotIndex,E=_%mc,M=Math.floor(_/mc),T=Wt.clamp(Wt.radToDeg(p.fovRad)*1.15,8,130);this.shadowCamera.fov=T,this.shadowCamera.aspect=1,this.shadowCamera.near=.25,this.shadowCamera.far=Math.max(4,p.rangeM+1),this.shadowCamera.position.copy(p.position),this.tmpUp.crossVectors(p.direction,p.right).normalize(),this.tmpUp.lengthSq()<.01&&this.tmpUp.set(0,1,0),this.shadowCamera.up.copy(this.tmpUp),this.tmpTarget.copy(p.position).add(p.direction),this.shadowCamera.lookAt(this.tmpTarget),this.shadowCamera.updateProjectionMatrix(),this.shadowCamera.updateMatrixWorld(!0),this.tmpMatrix.multiplyMatrices(this.shadowCamera.projectionMatrix,this.shadowCamera.matrixWorldInverse),this.matrices[_].copy(this.tmpMatrix);let y=E*g,x=M*g;t.setScissorTest(!0),t.setScissor(y,x,g,g),t.setViewport(y,x,g,g),t.clear(!1,!0,!1),t.render(e,this.shadowCamera);let S=this.cache[_];S.pos.copy(p.position),S.dir.copy(p.direction),S.fovRad=p.fovRad,S.rangeM=p.rangeM,S.sceneVersion=s,S.valid=!0,this.tilesRedrawnThisFrame++}t.setScissorTest(u),t.setScissor(h),t.setViewport(d),e.overrideMaterial=l,t.autoClear=c,t.setRenderTarget(a);for(let m=0;m<r.length;m++)r[m].visible=f[m];return this.tilesRedrawnThisFrame}dispose(){this.disposeTarget(),this.fallbackDepthTex.dispose(),this.depthMaterial.dispose()}disposeTarget(){this.depthTexture&&(this.depthTexture.dispose(),this.depthTexture=null),this.target&&(this.target.dispose(),this.target=null)}};var nx=`
varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;
`,sx=`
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
`,rx=`
uniform sampler2D uStageLightState;
uniform int uStageLightCount;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Hi}];
uniform float uShadowsEnabled;
uniform float uShadowTexelSize;

varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;

float sxSampleShadowTile( int tileIndex, vec3 worldPos, vec3 worldNormal, vec3 lightDir ) {
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${Hi} ) {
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
  float specPow = mix( 96.0, 6.0, rough * rough );
  float specNorm = ( specPow + 8.0 ) / 25.13274;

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

    // Expand cull cone when multi-facet prism is active
    float maxCosBound = prismFacets > 1.5
      ? max( -0.2, cos( acos( clamp( cosOuter, -1.0, 1.0 ) ) + prismSpread ) )
      : cosOuter;
    float cosTheta = dot( rayDir, beamDir );
    if ( cosTheta < maxCosBound ) continue;

    vec3 beamUp = normalize( cross( beamDir, beamRight ) );
    float zAxis = max( dot( toFrag, beamDir ), 0.01 );
    vec2 localProj = vec2( dot( toFrag, beamRight ), dot( toFrag, beamUp ) ) / zAxis;

    vec4 t3 = texelFetch( uStageLightState, ivec2( 3, i ), 0 );
    vec4 t4 = texelFetch( uStageLightState, ivec2( 4, i ), 0 );
    vec4 t5 = texelFetch( uStageLightState, ivec2( 5, i ), 0 );

    float tanOuter = sqrt( max( 1.0 - cosOuter * cosOuter, 0.0001 ) ) / max( cosOuter, 0.05 );
    float tanInner = sqrt( max( 1.0 - cosInner * cosInner, 0.0001 ) ) / max( cosInner, 0.05 );
    float focusLod = t4.w;
    float frost = t7.z;
    float effInner = mix( tanInner, tanOuter * 0.25, frost );

    float beamMask = 0.0;
    bool isLinearPrism = ( flags & 8 ) != 0;
    if ( prismFacets > 1.5 ) {
      int facets = int( clamp( prismFacets + 0.5, 2.0, 8.0 ) );
      float facetGain = 1.0 / pow( float( facets ), 0.52 );
      float offsetTan = tan( prismSpread );
      float facetOuter = tanOuter * 0.78;
      float facetInner = effInner * 0.78;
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
          beamMask += spot * g * facetGain;
        }
      }
    } else {
      float rTan = length( localProj );
      float spot = 1.0 - smoothstep( effInner, tanOuter, rTan );
      float g = sxSampleGobo( localProj, tanOuter, t5, t6.x, focusLod );
      beamMask = spot * g;
    }

    if ( beamMask <= 0.001 ) continue;

    // Shadow atlas lookup (slots 0..15)
    int shadowTile = int( floor( t7.x + 0.5 ) );
    float shadow = sxSampleShadowTile( shadowTile, worldPos, worldNormal, rayDir );
    if ( shadow <= 0.001 ) continue;

    // Split colour wheel interpolation across local X axis
    float splitFactor = t3.w > 0.01
      ? smoothstep( -tanOuter * 0.12, tanOuter * 0.12, localProj.x ) * clamp( t3.w * 2.0, 0.0, 1.0 )
      : 0.0;
    vec3 lightCol = mix( t3.rgb, t4.rgb, splitFactor );

    // Smooth inverse-square attenuation with range window (supports wide 60x80 ft throws)
    float rangeRatio = clamp( dist / rangeM, 0.0, 1.0 );
    float window = 1.0 - rangeRatio * rangeRatio;
    float atten = ( window * window ) / ( 1.0 + 0.085 * distSq );

    vec3 radiance = lightCol * ( intensity * atten * beamMask * shadow );
    directDiff += radiance * ( ndotl * 0.31830989 ) * diffuseAlbedo;

    vec3 halfVec = normalize( -rayDir + viewDirW );
    float ndoth = max( dot( worldNormal, halfVec ), 0.0 );
    float specAmt = pow( ndoth, specPow ) * specNorm * ndotl;
    directSpec += radiance * specAmt * specColor;
  }
}
`,ox=`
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
`;function Bu(n,t){n.userData.sxStagePatched||(n.userData.sxStagePatched=!0,n.customProgramCacheKey=()=>"sx_stage_pbr_v1",n.onBeforeCompile=e=>{e.uniforms.uStageLightState=t.uStageLightState,e.uniforms.uStageLightCount=t.uStageLightCount,e.uniforms.uGoboAtlas=t.uGoboAtlas,e.uniforms.uShadowAtlas=t.uShadowAtlas,e.uniforms.uShadowMatrices=t.uShadowMatrices,e.uniforms.uShadowsEnabled=t.uShadowsEnabled,e.uniforms.uShadowTexelSize=t.uShadowTexelSize,e.vertexShader=nx+e.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${sx}`),e.fragmentShader=rx+e.fragmentShader.replace("#include <lights_fragment_end>",ox)},n.needsUpdate=!0)}var Di=64,gc=8;function ax(n){let t=.15707963,e=Math.max(.013,Math.min(1.25,n)),i=t/e;return Wt.clamp(Math.pow(i,.72),.42,3.2)}var Ca=class{constructor(t=4){L(this,"stateTexture");L(this,"goboAtlas");L(this,"shadowAtlas");L(this,"uniforms");L(this,"activeSlots",[]);L(this,"stateData");L(this,"shadowEntries",[]);L(this,"activeLightCount",0);this.stateData=new Float32Array(gc*Di*4),this.stateTexture=new Pi(this.stateData,gc,Di,Ee,oi),this.stateTexture.minFilter=re,this.stateTexture.magFilter=re,this.stateTexture.wrapS=Ke,this.stateTexture.wrapT=Ke,this.stateTexture.generateMipmaps=!1,this.stateTexture.needsUpdate=!0,this.goboAtlas=new Aa(t),this.shadowAtlas=new Ra,this.uniforms={uStageLightState:{value:this.stateTexture},uStageLightCount:{value:0},uGoboAtlas:{value:this.goboAtlas.texture},uShadowAtlas:{value:this.shadowAtlas.getTexture()},uShadowMatrices:{value:this.shadowAtlas.matrices},uShadowsEnabled:{value:0},uShadowTexelSize:{value:1}}}setTier(t){this.shadowAtlas.setTier(t),this.uniforms.uShadowAtlas.value=this.shadowAtlas.getTexture(),this.uniforms.uShadowsEnabled.value=this.shadowAtlas.isEnabled()?1:0,this.uniforms.uShadowTexelSize.value=this.shadowAtlas.getTexelSize()}patchMaterials(t){for(let e of t)Bu(e,this.uniforms)}getActiveLightCount(){return this.activeLightCount}update(t,e,i,s,r,o){this.activeSlots.length=0,this.shadowEntries.length=0;let a=i.length>Di?i.slice().sort((h,u)=>{let f=h.currentState.strobeOn?h.currentState.dimmer:0;return(u.currentState.strobeOn?u.currentState.dimmer:0)-f}):i,c=0,l=0;for(let h of a){if(l>=Di)break;let u=h.currentState,f=u.strobeOn?u.dimmer:0,g=Wt.clamp(u.zoomRad*.5,.013,1.25),v=Math.min(1.32,g+u.frost*.18),m=Wt.clamp((.14-g)/.12,0,1),p=Wt.lerp(.76,.86,m),_=v*Wt.lerp(p,.28,u.frost),E=Math.cos(v),M=Math.cos(_),T=ax(v),y=f*h.spec.maxFlux,x=y*Wt.clamp(Math.pow(.15707963/Math.max(v,.018),.45),.65,2.2),S=-1;h.spec.castsShadow&&c<Hi&&(S=c++,this.shadowEntries.push({slotIndex:S,position:h.worldPos,direction:h.worldDir,right:h.worldRight,fovRad:v*2+(u.prismFacets>1.5?u.prismSpread*2:0),rangeM:h.spec.rangeM,active:f>.005&&h.spec.throwsLight,dirty:h.poseDirty}));let P=this.goboAtlas.getSlotRect(u.goboSlot),C=Wt.clamp(u.focus*3.8+u.frost*3.2,0,5.5),D=0;h.spec.throwsLight&&(D|=1),u.strobeOn&&(D|=2),o&&(D|=4),u.prismLinear&&(D|=8);let U=u.colorA[0],H=u.colorA[1],A=u.colorA[2];if(u.pixels&&u.pixels.length>0){U=0,H=0,A=0;for(let K of u.pixels)U+=K[0],H+=K[1],A+=K[2];let k=1/u.pixels.length;U*=k,H*=k,A*=k}let N=l*gc*4,B=this.stateData;B[N+0]=h.worldPos.x,B[N+1]=h.worldPos.y,B[N+2]=h.worldPos.z,B[N+3]=x,B[N+4]=h.worldDir.x,B[N+5]=h.worldDir.y,B[N+6]=h.worldDir.z,B[N+7]=E,B[N+8]=h.worldRight.x,B[N+9]=h.worldRight.y,B[N+10]=h.worldRight.z,B[N+11]=M,B[N+12]=U,B[N+13]=H,B[N+14]=A,B[N+15]=u.splitMix,B[N+16]=u.colorB[0],B[N+17]=u.colorB[1],B[N+18]=u.colorB[2],B[N+19]=C,B[N+20]=P.u0,B[N+21]=P.v0,B[N+22]=P.uSize,B[N+23]=P.vSize,B[N+24]=u.goboAngle,B[N+25]=u.prismFacets,B[N+26]=u.prismSpread,B[N+27]=u.prismAngle,B[N+28]=S,B[N+29]=h.spec.rangeM,B[N+30]=u.frost,B[N+31]=D,f>.005&&this.activeSlots.push({slotIndex:l,fixture:h,intensity:y,collimationGain:T,lensRadiusM:h.lensRadiusM,outerAngleRad:v,innerAngleRad:_,colorA:[U,H,A],colorB:[u.colorB[0],u.colorB[1],u.colorB[2]],splitMix:u.splitMix,rangeM:h.spec.rangeM,goboSlot:u.goboSlot,goboAngle:u.goboAngle,prismFacets:u.prismFacets,prismSpread:u.prismSpread,prismAngle:u.prismAngle,prismLinear:!!u.prismLinear,shadowTile:S,frost:u.frost,focusLod:C}),h.poseDirty=!1,l++}this.activeLightCount=l,this.uniforms.uStageLightCount.value=l,this.stateTexture.needsUpdate=!0;let d=this.shadowAtlas.update(t,e,this.shadowEntries,s,r);return this.uniforms.uShadowAtlas.value=this.shadowAtlas.getTexture(),this.uniforms.uShadowsEnabled.value=this.shadowAtlas.isEnabled()?1:0,this.uniforms.uShadowTexelSize.value=this.shadowAtlas.getTexelSize(),d}dispose(){this.stateTexture.dispose(),this.goboAtlas.dispose(),this.shadowAtlas.dispose()}};var Vn=384;function lx(n,t,e,i,s,r){let o=e>1.5?Math.max(2,Math.min(8,Math.round(e))):1;if(o<=1||i<=1e-4)return[{dir:[n[0],n[1],n[2]],right:[t[0],t[1],t[2]]}];let a=n[1]*t[2]-n[2]*t[1],c=n[2]*t[0]-n[0]*t[2],l=n[0]*t[1]-n[1]*t[0],d=Math.hypot(a,c,l)||1;a/=d,c/=d,l/=d;let h=Math.tan(Math.min(.95,i)),u=[];for(let f=0;f<o;f++){let g,v;if(r){let S=o>1?f/(o-1)*2-1:0;g=Math.cos(s)*S*h,v=Math.sin(s)*S*h}else{let S=s+f/o*Math.PI*2;g=Math.cos(S)*h,v=Math.sin(S)*h}let m=n[0]+t[0]*g+a*v,p=n[1]+t[1]*g+c*v,_=n[2]+t[2]*g+l*v,E=Math.hypot(m,p,_)||1;m/=E,p/=E,_/=E;let M=c*_-l*p,T=l*m-a*_,y=a*p-c*m,x=Math.hypot(M,T,y);x<1e-4&&(M=t[0],T=t[1],y=t[2],x=Math.hypot(M,T,y)||1),M/=x,T/=x,y/=x,u.push({dir:[m,p,_],right:[M,T,y]})}return u}var cx=`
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
`,hx=`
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

  // Solid bright beam core + soft hazy outer scattering envelope
  float core = pow( chord, corePower );
  float halo = pow( chord, 0.9 ) * 0.24;
  float profile = core * 0.88 + halo;

  // Conservation of flux along the shaft: brightness falls smoothly as beam widens
  float widthRatio = clamp( lensR / max( localR, lensR ), 0.0, 1.0 );
  float widthFalloff = pow( widthRatio, 0.56 );
  float tipFade = smoothstep( 0.0, 0.035, zEval );
  float rangeFade = pow( clamp( 1.0 - zFrac, 0.0, 1.0 ), 1.1 );
  float camNearFade = smoothstep( 0.22, 1.1, fragDist );

  // Henyey-Greenstein forward scattering in haze (looking toward rig brightens shafts)
  float cosView = dot( rd, dir );
  float g = 0.46;
  float hg = ( 1.0 - g * g ) / ( 12.56637 * pow( max( 1.0 + g * g - 2.0 * g * cosView, 0.09 ), 1.5 ) );
  float scatter = mix( 0.78, 1.48, clamp( hg * 1.65, 0.0, 1.0 ) );

  float modFactor = 1.0;
  if ( uUseNoise > 0.5 ) {
    vec3 np = worldPos * 0.38 + vec3( uTime * 0.11, -uTime * 0.07, uTime * 0.05 );
    float n = noise3( np ) * 0.68 + noise3( np * 2.15 + 4.3 ) * 0.32;
    modFactor *= mix( 0.76, 1.24, n );
  }

  // Angular streak modulation when a gobo is active without prism
  if ( goboStreak > 0.5 ) {
    float s = 0.5 + 0.5 * cos( ( angle + goboRot ) * 6.0 );
    modFactor *= mix( 0.52, 1.28, s );
  }

  float splitMix = vColorA.w;
  float split = splitMix > 0.01 ? smoothstep( -0.25, 0.25, cos( angle ) ) * clamp( splitMix * 2.0, 0.0, 1.0 ) : 0.0;
  vec3 baseCol = mix( vColorA.rgb, vColorB.rgb, split );

  // Subtle hot discharge-lamp core highlight on collimated narrow shafts
  float hotCore = pow( chord, 5.0 ) * clamp( ( vCollimation - 1.0 ) * 0.1, 0.0, 0.22 ) * widthFalloff;
  vec3 col = baseCol + vec3( hotCore );

  float hazeCurve = pow( clamp( uHaze, 0.0, 1.0 ), 0.75 );
  float alpha = vColorB.w * hazeCurve * uTierGain * profile * widthFalloff * tipFade * rangeFade * roomFade * camNearFade * scatter * modFactor;
  if ( alpha <= 0.0005 ) discard;

  gl_FragColor = vec4( col * alpha, 1.0 );
}
`,ux=`
attribute vec4 aFlarePosScale;
attribute vec4 aFlareColorAlpha;

varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;

void main() {
  vUv = uv;
  vColor = aFlareColorAlpha.rgb;
  vAlpha = aFlareColorAlpha.a;

  vec3 camRight = vec3( viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0] );
  vec3 camUp = vec3( viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1] );
  vec3 worldPos = aFlarePosScale.xyz + ( camRight * position.x + camUp * position.y ) * aFlarePosScale.w;

  gl_Position = projectionMatrix * viewMatrix * vec4( worldPos, 1.0 );
}
`,dx=`
uniform sampler2D uFlareMap;

varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;

void main() {
  float mask = texture2D( uFlareMap, vUv ).a;
  float a = mask * vAlpha;
  if ( a <= 0.001 ) discard;
  gl_FragColor = vec4( vColor * a, 1.0 );
}
`,fx=`
out vec3 vWorldPos;
out vec4 vClipPos;

void main() {
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  vWorldPos = wp.xyz;
  vClipPos = projectionMatrix * viewMatrix * wp;
  gl_Position = vClipPos;
}
`,px=`
precision highp float;
precision highp sampler2D;

uniform sampler2D uStageLightState;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Hi}];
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
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${Hi} ) {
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

// Tight analytical ray-cone entry distance so all 24 raymarch steps land
// inside even a razor-thin 2-degree beam viewed from across a 60x80 ft hall.
float intersectConeEntry( vec3 ro, vec3 rd, vec3 apex, vec3 axis, float cosBound, float tMin, float tMax ) {
  vec3 co = ro - apex;
  float dv = dot( rd, axis );
  float cv = dot( co, axis );
  float cos2 = cosBound * cosBound;

  // Camera already inside the forward cone nappe
  if ( cv > 0.0 && cv * cv >= cos2 * dot( co, co ) ) {
    return tMin;
  }

  float a = dv * dv - cos2;
  float b = 2.0 * ( dv * cv - cos2 * dot( rd, co ) );
  float c = cv * cv - cos2 * dot( co, co );
  float disc = b * b - 4.0 * a * c;
  if ( disc < 0.0 ) {
    return tMax;
  }

  float sqrtDisc = sqrt( disc );
  float tEnter = tMax;
  if ( abs( a ) > 1e-5 ) {
    float inv2a = 0.5 / a;
    float r0 = ( -b - sqrtDisc ) * inv2a;
    float r1 = ( -b + sqrtDisc ) * inv2a;
    if ( r0 > r1 ) {
      float tmp = r0;
      r0 = r1;
      r1 = tmp;
    }
    if ( r0 >= tMin && r0 <= tMax && ( cv + dv * r0 ) > 0.0 ) {
      tEnter = min( tEnter, r0 );
    } else if ( r1 >= tMin && r1 <= tMax && ( cv + dv * r1 ) > 0.0 ) {
      tEnter = min( tEnter, r1 );
    }
  } else if ( abs( b ) > 1e-5 ) {
    float r0 = -c / b;
    if ( r0 >= tMin && r0 <= tMax && ( cv + dv * r0 ) > 0.0 ) {
      tEnter = r0;
    }
  }
  return max( tMin, tEnter );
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

  // Tighten march interval to the actual bounding frustum around lens + prism
  float boundHalf = min( 1.38, outerHalf + ( prismFacets > 1.5 ? prismSpread : 0.0 ) + 0.015 );
  float cosBound = cos( boundHalf );
  float tanBound = max( tan( boundHalf ), 0.025 );
  vec3 virtualApex = lPos - beamDir * ( ( uLensRadius + 0.04 ) / tanBound );
  tStart = intersectConeEntry( ro, rd, virtualApex, beamDir, cosBound, tStart, tEnd );
  if ( tEnd <= tStart + 0.002 ) discard;

  // Interleaved gradient jitter to eliminate banding at 24 steps
  float jitter = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
  const int STEPS = 24;
  float stepLen = ( tEnd - tStart ) / float( STEPS );

  // Henyey-Greenstein forward scattering phase
  float cosView = dot( rd, beamDir );
  float g = 0.5;
  float phase = ( 1.0 - g * g ) / ( 12.56637 * pow( max( 1.0 + g * g - 2.0 * g * cosView, 0.06 ), 1.5 ) );
  phase = mix( 0.28, phase, 0.62 );

  float effectiveOuterTan = prismFacets > 1.5 ? tanOuter * 0.78 : tanOuter;
  float effectiveInnerTan = prismFacets > 1.5 ? tanInner * 0.78 : tanInner;
  float lensR = prismFacets > 1.5 ? uLensRadius * 0.65 : uLensRadius;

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
    float localInnerR = lensR * 0.55 + zAxis * effectiveInnerTan * 0.62;
    vec2 localProj = localXY / max( zAxis, 0.05 );

    float mask = 0.0;
    if ( prismFacets > 1.5 ) {
      int facets = int( clamp( prismFacets + 0.5, 2.0, 8.0 ) );
      float gain = 1.0 / pow( float( facets ), 0.52 );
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
          float gVal = mix( 0.42, 1.0, sampleGobo( fpAngle, effectiveOuterTan, t5, t6.x, focusLod ) );
          mask += spot * gVal * gain;
        }
      }
    } else {
      float rXY = length( localXY );
      float spot = 1.0 - smoothstep( localInnerR, localOuterR, rXY );
      if ( spot > 0.005 ) {
        float gVal = mix( 0.42, 1.0, sampleGobo( localProj, effectiveOuterTan, t5, t6.x, focusLod ) );
        mask = spot * gVal;
      }
    }
    if ( mask <= 0.002 ) continue;

    float sh = sampleShadow( shadowTile, p );
    if ( sh <= 0.01 ) continue;

    float dist = sqrt( distSq );
    float rangeRatio = clamp( dist / rangeM, 0.0, 1.0 );
    // Conservation of flux through cross-section: narrower beams hold density across the room
    float crossWidth = max( localOuterR, 0.06 );
    float atten = ( 1.0 - rangeRatio * rangeRatio ) / ( 0.14 + crossWidth * crossWidth * 2.4 + 0.015 * dist );

    float hNoise = noise3( p * 0.44 + vec3( uTime * 0.12, -uTime * 0.08, uTime * 0.06 ) );
    float density = mix( 0.72, 1.28, hNoise );

    float splitF = t3.w > 0.01 ? smoothstep( -tanOuter * 0.15, tanOuter * 0.15, localProj.x ) * clamp( t3.w * 2.0, 0.0, 1.0 ) : 0.0;
    vec3 col = mix( t3.rgb, t4.rgb, splitF );

    // Soft contact fade near solid scene geometry so shafts melt into floor/wall pools
    float contactFade = smoothstep( 0.0, 0.18, tScene - t );
    accum += col * ( intensity * atten * mask * sh * density * contactFade * stepLen );
  }

  float hazeCurve = pow( clamp( uHaze, 0.0, 1.0 ), 0.75 );
  vec3 finalRgb = accum * ( hazeCurve * phase * 0.052 * uCollimation );
  if ( dot( finalRgb, vec3( 1.0 ) ) <= 0.0002 ) discard;
  fragColor = vec4( finalRgb, 1.0 );
}
`,Pa=class{constructor(t){L(this,"group",new le);L(this,"ultraScene",new Ji);L(this,"shaftGeo");L(this,"shaftMat");L(this,"shaftMesh");L(this,"attrOriginLen");L(this,"attrDirLens");L(this,"attrRightEndR");L(this,"attrColorA");L(this,"attrColorB");L(this,"attrParams");L(this,"flareGeo");L(this,"flareMat");L(this,"flareMesh");L(this,"flareTexture");L(this,"attrFlarePosScale");L(this,"attrFlareColorAlpha");L(this,"ultraPool",[]);L(this,"closedConeGeo");L(this,"lineSegments");L(this,"linePositions");L(this,"lineColors");L(this,"roomMin",new I(-9,0,-12));L(this,"roomMax",new I(9,4.5,12));L(this,"roomDiagM",30.5);L(this,"tier","balanced");L(this,"haze",.55);L(this,"lineMode",!1);L(this,"tmpQuat",new ie);L(this,"tmpZ",new I(0,0,1));L(this,"tmpEnd",new I);L(this,"tmpInvProj",new Jt);L(this,"tmpInvView",new Jt);this.group.name="VolumetricBeams";let e=new $t(1,1,1,16,1,!0);e.translate(0,-.5,0),e.rotateX(-Math.PI*.5),this.shaftGeo=new xs,this.shaftGeo.index=e.index,this.shaftGeo.attributes.position=e.attributes.position,this.shaftGeo.instanceCount=0,this.attrOriginLen=new ri(new Float32Array(Vn*4),4),this.attrDirLens=new ri(new Float32Array(Vn*4),4),this.attrRightEndR=new ri(new Float32Array(Vn*4),4),this.attrColorA=new ri(new Float32Array(Vn*4),4),this.attrColorB=new ri(new Float32Array(Vn*4),4),this.attrParams=new ri(new Float32Array(Vn*4),4),this.attrOriginLen.setUsage(Oi),this.attrDirLens.setUsage(Oi),this.attrRightEndR.setUsage(Oi),this.attrColorA.setUsage(Oi),this.attrColorB.setUsage(Oi),this.attrParams.setUsage(Oi),this.shaftGeo.setAttribute("aOriginLen",this.attrOriginLen),this.shaftGeo.setAttribute("aDirLens",this.attrDirLens),this.shaftGeo.setAttribute("aRightEndR",this.attrRightEndR),this.shaftGeo.setAttribute("aColorA",this.attrColorA),this.shaftGeo.setAttribute("aColorB",this.attrColorB),this.shaftGeo.setAttribute("aParams",this.attrParams),this.shaftMat=new Pe({vertexShader:cx,fragmentShader:hx,uniforms:{uHaze:{value:this.haze},uTime:{value:0},uUseNoise:{value:1},uTierGain:{value:1},uRoomMin:{value:this.roomMin},uRoomMax:{value:this.roomMax}},transparent:!0,blending:bn,depthWrite:!1,side:Ui}),this.shaftMesh=new $(this.shaftGeo,this.shaftMat),this.shaftMesh.visible=!1,this.shaftMesh.frustumCulled=!1,this.shaftMesh.renderOrder=20,this.group.add(this.shaftMesh),this.flareTexture=this.createFlareTexture();let i=new be(1,1);this.flareGeo=new xs,this.flareGeo.index=i.index,this.flareGeo.attributes.position=i.attributes.position,this.flareGeo.attributes.uv=i.attributes.uv,this.flareGeo.instanceCount=0,this.attrFlarePosScale=new ri(new Float32Array(Di*4),4),this.attrFlareColorAlpha=new ri(new Float32Array(Di*4),4),this.attrFlarePosScale.setUsage(Oi),this.attrFlareColorAlpha.setUsage(Oi),this.flareGeo.setAttribute("aFlarePosScale",this.attrFlarePosScale),this.flareGeo.setAttribute("aFlareColorAlpha",this.attrFlareColorAlpha),this.flareMat=new Pe({vertexShader:ux,fragmentShader:dx,uniforms:{uFlareMap:{value:this.flareTexture}},transparent:!0,blending:bn,depthWrite:!1}),this.flareMesh=new $(this.flareGeo,this.flareMat),this.flareMesh.visible=!1,this.flareMesh.frustumCulled=!1,this.flareMesh.renderOrder=25,this.group.add(this.flareMesh),this.closedConeGeo=this.createClosedBoundingConeGeometry(18);for(let o=0;o<Di;o++){let a=new Pe({glslVersion:fr,vertexShader:fx,fragmentShader:px,uniforms:{uStageLightState:t.uniforms.uStageLightState,uGoboAtlas:t.uniforms.uGoboAtlas,uShadowAtlas:t.uniforms.uShadowAtlas,uShadowMatrices:t.uniforms.uShadowMatrices,uShadowsEnabled:t.uniforms.uShadowsEnabled,uSceneDepth:{value:null},uInvProjection:{value:this.tmpInvProj},uInvView:{value:this.tmpInvView},uCameraNear:{value:.1},uCameraFar:{value:100},uLightSlot:{value:o},uLensRadius:{value:.075},uCollimation:{value:1},uHaze:{value:this.haze},uTime:{value:0},uRoomMin:{value:this.roomMin},uRoomMax:{value:this.roomMax}},transparent:!0,blending:bn,depthTest:!1,depthWrite:!1,side:We}),c=new $(this.closedConeGeo,a);c.visible=!1,c.frustumCulled=!1,this.ultraScene.add(c),this.ultraPool.push({ultraMesh:c,ultraMat:a})}this.linePositions=new Float32Array(Di*2*3),this.lineColors=new Float32Array(Di*2*3);let s=new xe;s.setAttribute("position",new si(this.linePositions,3)),s.setAttribute("color",new si(this.lineColors,3));let r=new Ii({vertexColors:!0,transparent:!0,opacity:.85,blending:bn,depthWrite:!1});this.lineSegments=new fs(s,r),this.lineSegments.visible=!1,this.lineSegments.frustumCulled=!1,this.lineSegments.renderOrder=30,this.group.add(this.lineSegments)}setRoomBounds(t){this.roomMin.set(t.minX,t.minY,t.minZ),this.roomMax.set(t.maxX,t.maxY,t.maxZ);let e=t.maxX-t.minX,i=t.maxY-t.minY,s=t.maxZ-t.minZ;this.roomDiagM=Math.max(16,Math.hypot(e,i,s))}setTier(t){this.tier=t}setHaze(t){this.haze=Math.max(0,Math.min(1,t))}setLineMode(t){this.lineMode=t}getLastShaftInstanceCount(){return this.shaftGeo.instanceCount}update(t,e){let i=this.tier==="ultra"&&!this.lineMode&&this.haze>.005,s=this.tier==="balanced"&&!this.lineMode&&this.haze>.005,r=this.tier==="lite"&&!this.lineMode&&this.haze>.005,o=0,a=0,c=0,l=this.attrOriginLen.array,d=this.attrDirLens.array,h=this.attrRightEndR.array,u=this.attrColorA.array,f=this.attrColorB.array,g=this.attrParams.array,v=this.attrFlarePosScale.array,m=this.attrFlareColorAlpha.array,p=Math.min(36,this.roomDiagM+2.5),_=Math.max(4.6,this.roomMax.y-this.roomMin.y+1.2);for(let E=0;E<Di;E++){let M=this.ultraPool[E];if(E>=t.length){M.ultraMesh.visible=!1;continue}let T=t[E],y=T.fixture,x=y.spec.category==="uplight",S=y.spec.category==="strobe",P=y.spec.category==="pixel_bar",C=x?Math.min(T.rangeM,_):Math.min(Math.max(T.rangeM,18),p),D=T.prismFacets>1.5&&T.prismSpread>1e-4,U=Math.max(.03,T.lensRadiusM),H=Math.min(2.4,T.intensity*.12);if(this.lineMode){this.tmpEnd.copy(y.worldPos).addScaledVector(y.worldDir,C);let A=o*3;this.linePositions[A+0]=y.worldPos.x,this.linePositions[A+1]=y.worldPos.y,this.linePositions[A+2]=y.worldPos.z,this.linePositions[A+3]=this.tmpEnd.x,this.linePositions[A+4]=this.tmpEnd.y,this.linePositions[A+5]=this.tmpEnd.z;let N=Math.min(1,T.colorA[0]*1.4+.15),B=Math.min(1,T.colorA[1]*1.4+.15),k=Math.min(1,T.colorA[2]*1.4+.15);this.lineColors[A+0]=N,this.lineColors[A+1]=B,this.lineColors[A+2]=k,this.lineColors[A+3]=N*.3,this.lineColors[A+4]=B*.3,this.lineColors[A+5]=k*.3,o+=2}if(r||s){let A=S?.08:P?.07:x?.14:.34,N=Wt.clamp((.18-T.outerAngleRad)/.15,0,1),B=Wt.lerp(2.4,1.75,N),k=D?lx([y.worldDir.x,y.worldDir.y,y.worldDir.z],[y.worldRight.x,y.worldRight.y,y.worldRight.z],T.prismFacets,T.prismSpread,T.prismAngle,T.prismLinear):[{dir:[y.worldDir.x,y.worldDir.y,y.worldDir.z],right:[y.worldRight.x,y.worldRight.y,y.worldRight.z]}],K=k.length,W=K>1?1/Math.pow(K,.52):1,J=K>1?U*.65:U,et=K>1?Math.min(1.1,T.outerAngleRad*.76):Math.min(1.22,T.outerAngleRad),yt=J+Math.tan(et)*C,Rt=A*H*T.collimationGain*W,Z=s&&!D&&T.goboSlot>0?1:0;for(let ot=0;ot<K&&!(a>=Vn);ot++){let gt=k[ot],ut=a*4;l[ut+0]=y.worldPos.x,l[ut+1]=y.worldPos.y,l[ut+2]=y.worldPos.z,l[ut+3]=C,d[ut+0]=gt.dir[0],d[ut+1]=gt.dir[1],d[ut+2]=gt.dir[2],d[ut+3]=J,h[ut+0]=gt.right[0],h[ut+1]=gt.right[1],h[ut+2]=gt.right[2],h[ut+3]=yt,u[ut+0]=T.colorA[0],u[ut+1]=T.colorA[1],u[ut+2]=T.colorA[2],u[ut+3]=T.splitMix,f[ut+0]=T.colorB[0],f[ut+1]=T.colorB[1],f[ut+2]=T.colorB[2],f[ut+3]=Rt,g[ut+0]=B,g[ut+1]=Z,g[ut+2]=T.goboAngle,g[ut+3]=T.collimationGain,a++}}if((this.tier==="lite"||this.tier==="balanced")&&!P&&H>.06){let A=c*4,B=(S?.9:this.tier==="lite"?.62:.44)*Math.min(1.45,.55+H*.42);v[A+0]=y.worldPos.x,v[A+1]=y.worldPos.y,v[A+2]=y.worldPos.z,v[A+3]=B;let k=this.tier==="lite"?.85:.46,K=Math.min(.92,(.28+H*.35)*k);m[A+0]=Math.min(1.4,T.colorA[0]*1.15+.12),m[A+1]=Math.min(1.4,T.colorA[1]*1.15+.12),m[A+2]=Math.min(1.4,T.colorA[2]*1.15+.12),m[A+3]=K,c++}if(i&&!P){this.tmpQuat.setFromUnitVectors(this.tmpZ,y.worldDir);let A=D?T.prismSpread:0,N=Math.min(1.36,T.outerAngleRad+A+.025),B=U+Math.tan(N)*C,k=Math.max(B*1.08,U*3);M.ultraMesh.visible=!0,M.ultraMesh.position.copy(y.worldPos).addScaledVector(y.worldDir,-.12),M.ultraMesh.quaternion.copy(this.tmpQuat),M.ultraMesh.scale.set(k,k,C+.16);let K=M.ultraMat.uniforms;K.uLightSlot.value=T.slotIndex,K.uLensRadius.value=U,K.uCollimation.value=T.collimationGain,K.uHaze.value=this.haze,K.uTime.value=e}else M.ultraMesh.visible=!1}if(this.shaftGeo.instanceCount=a,this.shaftMesh.visible=a>0,a>0&&(this.attrOriginLen.needsUpdate=!0,this.attrDirLens.needsUpdate=!0,this.attrRightEndR.needsUpdate=!0,this.attrColorA.needsUpdate=!0,this.attrColorB.needsUpdate=!0,this.attrParams.needsUpdate=!0,this.shaftMat.uniforms.uHaze.value=this.haze,this.shaftMat.uniforms.uTime.value=e,this.shaftMat.uniforms.uUseNoise.value=s?1:0,this.shaftMat.uniforms.uTierGain.value=r?1.08:.42),this.flareGeo.instanceCount=c,this.flareMesh.visible=c>0,c>0&&(this.attrFlarePosScale.needsUpdate=!0,this.attrFlareColorAlpha.needsUpdate=!0),this.lineSegments.visible=this.lineMode&&o>0,this.lineSegments.visible){let E=this.lineSegments.geometry;E.setDrawRange(0,o),E.attributes.position.needsUpdate=!0,E.attributes.color.needsUpdate=!0}}renderUltraPass(t,e,i,s){this.tmpInvProj.copy(e.projectionMatrixInverse),this.tmpInvView.copy(e.matrixWorld);for(let c of this.ultraPool){if(!c.ultraMesh.visible)continue;let l=c.ultraMat.uniforms;l.uSceneDepth.value=s,l.uCameraNear.value=e.near,l.uCameraFar.value=e.far}let r=t.getRenderTarget(),o=t.getClearColor(new Ft),a=t.getClearAlpha();t.setRenderTarget(i),t.setViewport(0,0,i.width,i.height),t.setClearColor(0,0),t.clear(!0,!1,!1),t.render(this.ultraScene,e),t.setClearColor(o,a),t.setRenderTarget(r)}dispose(){this.shaftGeo.dispose(),this.shaftMat.dispose(),this.flareGeo.dispose(),this.flareMat.dispose(),this.flareTexture.dispose(),this.closedConeGeo.dispose(),this.lineSegments.geometry.dispose(),this.lineSegments.material.dispose();for(let t of this.ultraPool)t.ultraMat.dispose();this.ultraPool.length=0}createClosedBoundingConeGeometry(t){let e=new $t(.25,1,1,t,1,!1);return e.translate(0,-.5,0),e.rotateX(-Math.PI*.5),e}createFlareTexture(){let e=document.createElement("canvas");e.width=128,e.height=128;let i=e.getContext("2d"),s=128*.5,r=i.createRadialGradient(s,s,0,s,s,s);r.addColorStop(0,"rgba(255,255,255,1.0)"),r.addColorStop(.16,"rgba(255,255,255,0.72)"),r.addColorStop(.45,"rgba(255,255,255,0.18)"),r.addColorStop(1,"rgba(255,255,255,0.0)"),i.fillStyle=r,i.fillRect(0,0,128,128);let o=new Qi(e);return o.needsUpdate=!0,o}};function $e(n){return`${n.fixtureId}:${n.member}`}function Rs(){return{panRad:0,tiltRad:0,dimmer:0,colorA:[1,1,1],colorB:[1,1,1],splitMix:0,goboSlot:0,goboAngle:0,goboRpm:0,prismFacets:1,prismSpread:0,prismAngle:0,prismRpm:0,prismLinear:!1,zoomRad:16*Math.PI/180,focus:0,frost:0,strobeHz:0,strobeOn:!0}}function mx(n){return!Number.isFinite(n)||n<=0?12:n>100?Math.min(32,Math.pow(n/1e3,.72)*1.45):n}function vc(n){let t=n.scene,e=new Map;for(let o of t.models)e.set(o.id,o);let i=[],s=[];for(let o of t.structures){let[a,c,l]=o.size;if(o.kind==="truss"||o.kind==="pipe"||o.kind==="totem"){let d=o.kind==="totem"||c>a&&c>l,h=d?"vertical":a>=l?"x":"z",u=d?c:Math.max(a,l),f=d?Math.max(a,l):o.kind==="pipe"?.06:Math.max(.12,Math.min(c,Math.min(a,l)));i.push({id:o.id,name:o.name,position:[...o.position],rotation:[...o.rotation],length:Math.max(.5,u),orientation:h,size:f})}else{let d=o.kind==="booth"?"dj_booth":o.kind==="stage"?"stage":o.kind==="table"?Math.abs(a-l)<.15?"table_round":"table_rect":"speaker",[h,u,f,g]=o.rotation,v=Math.atan2(2*(g*u+h*f),1-2*(u*u+f*f));s.push({id:o.id,name:o.name,kind:d,position:[...o.position],rotationY:v,width:Math.max(.1,a),height:Math.max(.05,c),depth:Math.max(.1,l)})}}let r=t.fixtures.map(o=>{let a=e.get(o.modelId),c=o.address>0?o.address:0,l=c>0?Math.floor((c-1)/512)+1:0,d=c>0?(c-1)%512+1:0,h=a?.category??"moving_head";return{fixtureId:o.fixtureId,member:o.member,name:o.name,modelId:o.modelId,dmxAddress:d||void 0,universe:l||void 0,category:h,position:[...o.position],rotation:[...o.rotation],mount:"world",panRangeDeg:a?.panRangeDeg??540,tiltRangeDeg:a?.tiltRangeDeg??270,minBeamDeg:a?.minBeamDeg??6,maxBeamDeg:a?.maxBeamDeg??28,maxFlux:mx(a?.maxFlux??14),rangeM:a?.rangeM??16,castsShadow:a?.castsShadow??!0,throwsLight:a?.throwsLight??!0,hiddenByRig:!o.visible,pixelCount:a?.pixelCount??1,physical:a?{widthM:a.size[0],heightM:a.size[1],depthM:a.size[2],source:a.source}:void 0}});return{venueId:t.venueId,rigId:t.rigId,name:t.name,generation:n.generation,revision:n.sceneRevision,patchRevision:n.patchRevision,room:{...t.room},trusses:i,props:s,focusPoints:t.focusPoints.map(o=>({id:o.id,name:o.name,position:[...o.position]})),cameras:t.cameras.map(o=>({...o,position:[...o.position],target:[...o.target]})),fixtures:r,modelsById:e,diagnostics:[...t.diagnostics]}}var gx=1515608147,xx=1,xc=32,Hu=64,vx=8192,zu=65535;var _x=4;function yx(n){if(n.byteLength<xc)return null;let t=new DataView(n);if(t.getUint32(0,!0)!==gx)return null;let i=t.getUint16(4,!0);if(i!==xx)return null;let s=t.getUint16(6,!0),r=t.getUint32(8,!0),o=t.getFloat64(12,!0),a=t.getUint16(20,!0),c=t.getUint32(22,!0),l=t.getUint32(26,!0),d=t.getUint16(30,!0);return d!==Hu||a>vx||n.byteLength!==xc+a*d?null:{version:i,flags:s,sequence:r,clockMs:o,fixtureCount:a,generation:c,patchRevision:l,stride:d}}function ku(n){let t=yx(n);if(!t)return null;let e=new DataView(n),i=new Array(t.fixtureCount);for(let s=0;s<t.fixtureCount;s++){let r=xc+s*Hu,o=e.getUint8(r+49),a=o&15,c=a>=2?Math.min(8,a):1,l=(o&128)!==0,d=e.getUint8(r+50),h=c>=2?d>0?d*.25:l?14:10:0,u=c>=2?e.getInt8(r+51):0;i[s]={slotIndex:s,flags:e.getUint32(r+0,!0),panDeg:e.getFloat32(r+4,!0),tiltDeg:e.getFloat32(r+8,!0),dimmer:e.getFloat32(r+12,!0),c0:e.getFloat32(r+16,!0),c1:e.getFloat32(r+20,!0),c2:e.getFloat32(r+24,!0),white:e.getFloat32(r+28,!0),amber:e.getFloat32(r+32,!0),uv:e.getFloat32(r+36,!0),beamAngleDeg:e.getFloat32(r+40,!0),wheel1Id:e.getUint16(r+44,!0),wheel2Id:e.getUint16(r+46,!0),shutterMode:e.getUint8(r+48),strobeRateHz:e.getFloat32(r+52,!0),openDuty:e.getFloat32(r+56,!0),shutterAnchorMs:e.getUint32(r+60,!0),prismFacets:c,prismLinear:l,prismSpreadDeg:h,prismRpm:u}}return{header:t,records:i}}function ki(n){return n<0?0:n>1?1:n}function Gu(n,t,e){let i=t?.mixer??"rgb",s=1,r=1,o=1;i==="rgb"?(s=ki(n.c0+n.white*.92+n.amber*1+n.uv*.35),r=ki(n.c1+n.white*.92+n.amber*.55+n.uv*.05),o=ki(n.c2+n.white*.92+n.uv*.95)):i==="cmy"&&(s=ki(1-n.c0+n.white*.35+n.amber*.45),r=ki(1-n.c1+n.white*.35+n.amber*.2),o=ki(1-n.c2+n.white*.35+n.uv*.45));let a=[s,r,o],c=[s,r,o],l=0;if(t&&n.wheel1Id!==zu){let E=t.wheel1.find(M=>M.id===n.wheel1Id);E&&(a=[s*E.colorA[0],r*E.colorA[1],o*E.colorA[2]],c=[s*E.colorB[0],r*E.colorB[1],o*E.colorB[2]],l=ki(E.splitMix))}if(t&&n.wheel2Id!==zu){let E=t.wheel2.find(M=>M.id===n.wheel2Id);E&&(a=[a[0]*E.colorA[0],a[1]*E.colorA[1],a[2]*E.colorA[2]],c=[c[0]*E.colorB[0],c[1]*E.colorB[1],c[2]*E.colorB[2]],l=Math.max(l,ki(E.splitMix)))}let d=!0,h=ki(n.dimmer),u=ki(n.openDuty>0?n.openDuty:.35);if((n.flags&_x)!==0)h=0,d=!1;else if(n.shutterMode===1)d=!1;else if(n.shutterMode===2&&n.strobeRateHz>.05)d=Math.max(0,(e-n.shutterAnchorMs)*.001)*n.strobeRateHz%1<u;else if(n.shutterMode===3&&n.strobeRateHz>.05){let M=Math.max(0,(e-n.shutterAnchorMs)*.001)*n.strobeRateHz%1,T=M<.5?M*2:(1-M)*2;h*=.15+.85*T,d=!0}else if(n.shutterMode===4&&n.strobeRateHz>.05){let E=Math.max(0,(e-n.shutterAnchorMs)*.001),M=Math.floor(E*n.strobeRateHz),T=Math.sin((M+1)*12.9898+n.slotIndex*78.233)*43758.5453;d=T-Math.floor(T)<u}let f=n.beamAngleDeg>.5?n.beamAngleDeg:t?.minBeamDeg??16,g=n.prismFacets!==void 0&&n.prismFacets>=2?Math.min(8,Math.round(n.prismFacets)):1,v=g>=2?!!n.prismLinear:!1,m=g>=2?n.prismSpreadDeg&&n.prismSpreadDeg>0?n.prismSpreadDeg:v?14:10:0,p=g>=2?n.prismRpm??0:0,_=g>=2&&Math.abs(p)>.01?e*.001*(p*Math.PI*2/60)%(Math.PI*2):0;return{panRad:n.panDeg*Math.PI/180,tiltRad:n.tiltDeg*Math.PI/180,dimmer:h,colorA:a,colorB:c,splitMix:l,goboSlot:0,goboAngle:0,goboRpm:0,prismFacets:g,prismSpread:m*Math.PI/180,prismAngle:_,prismRpm:p,prismLinear:v,zoomRad:Math.max(1.5,Math.min(140,f))*Math.PI/180,focus:0,frost:0,strobeHz:n.shutterMode===2?n.strobeRateHz:0,strobeOn:d,shutterMode:n.shutterMode,openDuty:u,shutterAnchorMs:n.shutterAnchorMs}}var Ia=["Slow Look","Fast Sweep","Gobo & Prism","Strobe Burst","Pixel Bar Chase","Full White Stress"],Mx=6;function _r(n,t,e){let i=new ie().setFromEuler(new di(n,t,e,"YXZ"));return[i.x,i.y,i.z,i.w]}function Vu(){let n={width:18,length:24,height:4.5,danceFloorWidth:8.5,danceFloorLength:8.5},t=[{id:"truss_front",name:"Front Truss",position:[0,3.5,3.6],length:11.2,orientation:"x",size:.29},{id:"truss_back",name:"Back Truss",position:[0,3.5,-3.2],length:11.2,orientation:"x",size:.29},{id:"totem_left",name:"Left Totem",position:[-4.1,1.1,6.4],length:2.2,orientation:"vertical",size:.29},{id:"totem_right",name:"Right Totem",position:[4.1,1.1,6.4],length:2.2,orientation:"vertical",size:.29}],e=[],i=[0,0,0,1],s=3.5-.15,r=[-4.6,-1.65,1.65,4.6];for(let h=0;h<4;h++)e.push({fixtureId:`hybrid_${h+1}`,member:0,name:`Hybrid F${h+1}`,category:"moving_head",position:[r[h],s,3.6],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:28,maxFlux:16,rangeM:16,castsShadow:!0,throwsLight:!0});for(let h=0;h<4;h++)e.push({fixtureId:`hybrid_${h+5}`,member:0,name:`Hybrid B${h+1}`,category:"moving_head",position:[r[h],s,-3.2],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:28,maxFlux:16,rangeM:16,castsShadow:!0,throwsLight:!0});let o=[["wash_1","Wash FL",-3.15,3.6],["wash_2","Wash FR",3.15,3.6],["wash_3","Wash BL",-3.15,-3.2],["wash_4","Wash BR",3.15,-3.2]];for(let[h,u,f,g]of o)e.push({fixtureId:h,member:0,name:u,category:"wash",position:[f,s,g],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:240,minBeamDeg:18,maxBeamDeg:52,maxFlux:12,rangeM:13,castsShadow:!0,throwsLight:!0});let a=_r(Math.PI,0,0);e.push({fixtureId:"totem_mh_1",member:0,name:"Totem Head L",category:"moving_head",position:[-4.1,2.22,6.4],rotation:a,mount:"upright",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:26,maxFlux:15,rangeM:16,castsShadow:!0,throwsLight:!0},{fixtureId:"totem_mh_2",member:0,name:"Totem Head R",category:"moving_head",position:[4.1,2.22,6.4],rotation:a,mount:"upright",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:26,maxFlux:15,rangeM:16,castsShadow:!0,throwsLight:!0});let c=_r(.75,0,0);e.push({fixtureId:"strobe_1",member:0,name:"Strobe L",category:"strobe",position:[-.65,s-.08,3.6],rotation:c,mount:"hung",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:75,maxBeamDeg:75,maxFlux:22,rangeM:15,castsShadow:!1,throwsLight:!0},{fixtureId:"strobe_2",member:0,name:"Strobe R",category:"strobe",position:[.65,s-.08,3.6],rotation:c,mount:"hung",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:75,maxBeamDeg:75,maxFlux:22,rangeM:15,castsShadow:!1,throwsLight:!0});let l=_r(Math.PI*.5+.14,0,0);e.push({fixtureId:"pixel_bar_1",member:0,name:"Pixel Bar 8",category:"pixel_bar",position:[0,1.24,9.18],rotation:l,mount:"upright",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:65,maxBeamDeg:65,maxFlux:9,rangeM:10,castsShadow:!1,throwsLight:!0,pixelCount:8});let d=[-7.2,-2.4,2.4,7.2];for(let h=0;h<4;h++)e.push({fixtureId:"uplight_wall",member:h,name:`Uplight L${h+1}`,category:"uplight",position:[-8.65,.01,d[h]],rotation:_r(Math.PI,0,.14),mount:"floor",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:38,maxBeamDeg:38,maxFlux:7.5,rangeM:5.5,castsShadow:!1,throwsLight:!0});for(let h=0;h<4;h++)e.push({fixtureId:"uplight_wall",member:h+4,name:`Uplight R${h+1}`,category:"uplight",position:[8.65,.01,d[h]],rotation:_r(Math.PI,0,-.14),mount:"floor",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:38,maxBeamDeg:38,maxFlux:7.5,rangeM:5.5,castsShadow:!1,throwsLight:!0});return{room:n,trusses:t,fixtures:e}}function yr(n,t,e){let i=new Ft().setHSL((n%1+1)%1,t,e);return[i.r,i.g,i.b]}var La=class{constructor(t){L(this,"states",new Map);L(this,"specs");L(this,"pinnedPhase",null);L(this,"currentPhase",0);this.specs=t;for(let e of t){let i=Rs();e.category==="pixel_bar"&&(i.pixels=Array.from({length:e.pixelCount??8},()=>[0,0,0])),this.states.set($e(e),i)}}setPinnedPhase(t){this.pinnedPhase=t}getCurrentPhase(){return this.currentPhase}getCurrentPhaseName(){return Ia[this.currentPhase]??"Slow Look"}update(t){let e=Ia.length,i=Math.floor(t/Mx)%e,s=this.pinnedPhase!==null?(this.pinnedPhase%e+e)%e:i;this.currentPhase=s;let r=0,o=0,a=0;for(let c of this.specs){let l=this.states.get($e(c));if(l.strobeHz=0,l.strobeOn=!0,l.splitMix=0,l.goboSlot=0,l.goboRpm=0,l.prismFacets=1,l.prismSpread=0,l.prismRpm=0,l.prismLinear=!1,l.focus=0,l.frost=0,c.category==="moving_head"){let d=c.mount==="upright",h=d?a++:r++,u=c.position[0]>=0?1:-1,f=c.position[2]>=0?1:-1;if(s===0)l.dimmer=.82,l.zoomRad=Wt.degToRad(13),l.panRad=Math.sin(t*.42+h*.65)*.55,l.tiltRad=d?1.18+Math.sin(t*.35+h)*.18:f*.36+Math.cos(t*.38+h*.5)*.22,l.colorA=h%2===0?[1,.56,.14]:[.88,.14,.58],l.colorB=[1,.85,.45],l.splitMix=h%3===0?.4:0,l.goboSlot=h%2===0?1:0,l.goboRpm=5;else if(s===1)l.dimmer=.96,l.zoomRad=Wt.degToRad(4.5),l.panRad=Math.sin(t*2.4+h*.7)*1.05,l.tiltRad=d?1.25+Math.sin(t*4.8+h*.7)*.38:Math.sin(t*4.8+h*.7)*.68,l.colorA=h%2===0?[.08,.88,1]:[.16,.32,1];else if(s===2){l.dimmer=1,l.zoomRad=Wt.degToRad(5),l.panRad=u*.38+Math.sin(t*.5+h)*.28,l.tiltRad=d?1.32+Math.sin(t*.6+h)*.15:f*.42+Math.cos(t*.45+h)*.18,l.colorA=h%2===0?[.95,.2,.85]:[.15,.95,.72],l.colorB=[1,.72,.12],l.splitMix=.3,l.goboSlot=[2,3,7,1][h%4],l.goboRpm=(h%2===0?1:-1)*14;let g=h%2===1;l.prismLinear=g,l.prismFacets=g?6:8,l.prismSpread=Wt.degToRad(g?14:11),l.prismRpm=(h%2===0?-1:1)*10}else s===3?(l.dimmer=1,l.zoomRad=Wt.degToRad(10),l.panRad=u*.25*Math.sin(t*1.4+h),l.tiltRad=d?1.25:f*.35,l.colorA=[.78,.92,1],l.strobeHz=h%2===0?7.5:5):s===4?(l.dimmer=.72,l.zoomRad=Wt.degToRad(16),l.panRad=Math.sin(t*.7+h*.5)*.42,l.tiltRad=d?1.35:f*.3,l.colorA=yr(t*.18+h*.12,.9,.52),l.goboSlot=8,l.goboRpm=8):(l.dimmer=1,l.zoomRad=Wt.degToRad(18),l.panRad=Math.sin(t*.9+h*.6)*.5,l.tiltRad=d?1.26:f*.32+Math.cos(t*.9+h)*.2,l.colorA=[1,1,1],l.goboSlot=h%2===0?2:3,l.goboRpm=12,l.prismFacets=8,l.prismSpread=Wt.degToRad(10),l.prismRpm=-10)}else if(c.category==="wash"){let d=o++,h=c.position[2]>=0?1:-1;l.zoomRad=Wt.degToRad(44),l.frost=.55,l.panRad=0,l.tiltRad=h*.22,s===0?(l.dimmer=.75,l.colorA=d<2?[.95,.38,.18]:[.55,.16,.85]):s===1?(l.dimmer=.65,l.colorA=[.08,.32,.95]):s===2?(l.dimmer=.55,l.colorA=[.24,.12,.65]):s===3?(l.dimmer=.8,l.colorA=[.65,.8,1],l.strobeHz=6):s===4?(l.dimmer=.75,l.colorA=yr(t*.22+d*.25,.85,.5)):(l.dimmer=1,l.colorA=[1,1,1])}else if(c.category==="uplight"){l.zoomRad=Wt.degToRad(40),l.frost=.45;let d=c.member;if(s===0)l.dimmer=.85,l.colorA=[1,.42,.12];else if(s===1)l.dimmer=.85,l.colorA=[.06,.45,1];else if(s===2)l.dimmer=.78,l.colorA=[.58,.08,.82];else if(s===3)l.dimmer=.9,l.colorA=[.85,.92,1],l.strobeHz=8;else if(s===4){let h=.5+.5*Math.sin(t*4.5-d*.75);l.dimmer=.35+.65*h,l.colorA=yr(t*.28+d*.125,.95,.5)}else l.dimmer=1,l.colorA=[1,1,1]}else if(c.category==="strobe")l.zoomRad=Wt.degToRad(74),l.frost=.6,s===3?(l.dimmer=1,l.colorA=[1,.97,.95],l.strobeHz=c.fixtureId==="strobe_1"?11:9):s===5?(l.dimmer=1,l.colorA=[1,1,1]):(l.dimmer=0,l.colorA=[1,1,1]);else if(c.category==="pixel_bar"){l.zoomRad=Wt.degToRad(62),l.frost=.5;let d=c.pixelCount??8;if((!l.pixels||l.pixels.length!==d)&&(l.pixels=Array.from({length:d},()=>[0,0,0])),s===4){l.dimmer=1;let h=t*7.5%d;for(let u=0;u<d;u++){let f=Math.min(Math.abs(u-h),d-Math.abs(u-h)),g=Math.max(.18,Math.exp(-f*.85)),v=yr(t*.35+u/d,.96,.52);l.pixels[u][0]=v[0]*g,l.pixels[u][1]=v[1]*g,l.pixels[u][2]=v[2]*g}}else if(s===5){l.dimmer=1;for(let h=0;h<d;h++)l.pixels[h][0]=1,l.pixels[h][1]=1,l.pixels[h][2]=1}else if(s===3){l.dimmer=1,l.strobeHz=10;for(let h=0;h<d;h++)l.pixels[h][0]=.9,l.pixels[h][1]=.95,l.pixels[h][2]=1}else{l.dimmer=.85;for(let h=0;h<d;h++){let u=yr(t*.1+h*.08+s*.2,.85,.46);l.pixels[h][0]=u[0],l.pixels[h][1]=u[1],l.pixels[h][2]=u[2]}}}}return this.states}};var Da=class{constructor(t,e,i){L(this,"canvas");L(this,"ctx");L(this,"bannerEl");L(this,"bannerTextEl");L(this,"spec",null);L(this,"selectedKeys",new Set);L(this,"labelsVisible",!0);L(this,"active",!1);L(this,"hits",[]);L(this,"onPick",null);L(this,"onClickBound");this.canvas=t;let s=t.getContext("2d");if(!s)throw new Error("Could not initialize 2D fallback canvas context");this.ctx=s,this.bannerEl=e,this.bannerTextEl=i,this.onClickBound=r=>this.handleClick(r),this.canvas.addEventListener("click",this.onClickBound)}setOnPick(t){this.onPick=t}setScene(t){this.spec=t}setSelection(t){this.selectedKeys=new Set(t.map($e))}setLabelsVisible(t){this.labelsVisible=t}show(t){this.active=!0,this.canvas.style.display="block",this.bannerEl&&(this.bannerEl.style.display="flex"),this.bannerTextEl&&(this.bannerTextEl.textContent=`2D plan view active: ${t}`),this.resize()}hide(){this.active=!1,this.canvas.style.display="none",this.bannerEl&&(this.bannerEl.style.display="none")}isActive(){return this.active}resize(){let t=this.canvas.getBoundingClientRect(),e=Math.min(window.devicePixelRatio||1,2),i=Math.max(1,Math.floor(t.width*e)),s=Math.max(1,Math.floor(t.height*e));(this.canvas.width!==i||this.canvas.height!==s)&&(this.canvas.width=i,this.canvas.height=s)}render(t){if(!this.active||!this.spec)return;this.resize();let e=this.ctx,i=Math.min(window.devicePixelRatio||1,2),s=this.canvas.width/i,r=this.canvas.height/i;e.save(),e.scale(i,i),e.fillStyle="#0f131b",e.fillRect(0,0,s,r);let o=this.spec.room,a=42,c=Math.min((s-a*2)/o.width,(r-a*2)/o.length),l=s*.5,d=r*.5,h=(y,x)=>[l+y*c,d-x*c],[u,f]=h(-o.width*.5,o.length*.5),g=o.width*c,v=o.length*c;e.fillStyle="#171c26",e.strokeStyle="#3c4a62",e.lineWidth=2,e.fillRect(u,f,g,v),e.strokeRect(u,f,g,v),e.strokeStyle="rgba(255,255,255,0.05)",e.lineWidth=1,e.beginPath();for(let y=-Math.floor(o.width/2);y<=Math.floor(o.width/2);y+=2){let[x,S]=h(y,o.length*.5),[,P]=h(y,-o.length*.5);e.moveTo(x,S),e.lineTo(x,P)}for(let y=-Math.floor(o.length/2);y<=Math.floor(o.length/2);y+=2){let[x,S]=h(-o.width*.5,y),[P]=h(o.width*.5,y);e.moveTo(x,S),e.lineTo(P,S)}e.stroke();let[m,p]=h(-o.danceFloorWidth*.5,o.danceFloorLength*.5);if(e.fillStyle="#202736",e.strokeStyle="#4c5c78",e.lineWidth=1.5,e.fillRect(m,p,o.danceFloorWidth*c,o.danceFloorLength*c),e.strokeRect(m,p,o.danceFloorWidth*c,o.danceFloorLength*c),this.spec.props&&this.spec.props.length>0)for(let y of this.spec.props){let[x,S]=h(y.position[0],y.position[2]);if(e.fillStyle=y.kind.startsWith("table")?"#354054":"#2b3447",e.strokeStyle="#4c5c78",e.lineWidth=1,y.kind==="table_round")e.beginPath(),e.arc(x,S,y.width*.5*c,0,Math.PI*2),e.fill(),e.stroke();else{let P=y.width*c,C=y.depth*c;e.fillRect(x-P*.5,S-C*.5,P,C),e.strokeRect(x-P*.5,S-C*.5,P,C)}}else{let[y,x]=h(0,o.length*.5-2.2);e.fillStyle="#2b3447",e.fillRect(y-1.5*c,x-.5*c,3*c,1*c),e.fillStyle="#8fa4c6",e.font="600 11px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("DJ / FRONT (+Z)",y,x)}if(this.spec.focusPoints&&this.spec.focusPoints.length>0){e.strokeStyle="#f59e0b",e.lineWidth=1.25;for(let y of this.spec.focusPoints){let[x,S]=h(y.position[0],y.position[2]);e.beginPath(),e.arc(x,S,5,0,Math.PI*2),e.stroke()}}for(let y of this.spec.trusses){let[x,S]=h(y.position[0],y.position[2]);if(e.strokeStyle="#7c8ca6",e.lineWidth=2,y.orientation==="x"){let P=y.length*.5*c,C=Math.max(5,y.size*c);e.strokeRect(x-P,S-C*.5,P*2,C)}else if(y.orientation==="z"){let P=y.length*.5*c,C=Math.max(5,y.size*c);e.strokeRect(x-C*.5,S-P,C,P*2)}else{let P=Math.max(8,y.size*c*1.4);e.strokeRect(x-P*.5,S-P*.5,P,P)}}this.hits=[];for(let y=0;y<this.spec.fixtures.length;y++){let x=this.spec.fixtures[y];if(x.hiddenByRig)continue;let S=$e(x),P=t.get(S),[C,D]=h(x.position[0],x.position[2]),U=this.selectedKeys.has(S),H=P&&P.strobeOn?P.dimmer:0,A=P?P.colorA:[1,1,1],N=Math.min(255,Math.round(Math.pow(A[0],1/2.2)*255)),B=Math.min(255,Math.round(Math.pow(A[1],1/2.2)*255)),k=Math.min(255,Math.round(Math.pow(A[2],1/2.2)*255));if(H>.02&&P){let W=P.panRad,J=(x.category==="uplight"?1.8:4.5)*c,et=Math.max(.025,P.zoomRad*.5),yt=-Math.PI*.5+W,Rt=P.prismFacets>1.5&&P.prismSpread>.005?Math.min(8,Math.round(P.prismFacets)):1,Z=P.prismSpread,ot=Rt>1?Math.max(.02,et*.72):et,gt=.48*H/Math.pow(Rt,.45);e.save();for(let ut=0;ut<Rt;ut++){let xt=Rt>1?(ut/(Rt-1)*2-1)*Z:0,Nt=yt+xt;e.beginPath(),e.moveTo(C,D),e.arc(C,D,J,Nt-ot,Nt+ot),e.closePath();let pe=e.createRadialGradient(C,D,2,C,D,J);pe.addColorStop(0,`rgba(${N}, ${B}, ${k}, ${gt.toFixed(3)})`),pe.addColorStop(1,`rgba(${N}, ${B}, ${k}, 0)`),e.fillStyle=pe,e.fill()}e.restore()}let K=x.category==="pixel_bar"?8:6.5;if(this.hits.push({spec:x,sx:C,sy:D,radius:K+6}),e.beginPath(),e.arc(C,D,K,0,Math.PI*2),e.fillStyle=H>.05?`rgb(${N}, ${B}, ${k})`:"#334055",e.fill(),e.lineWidth=U?2.5:1.25,e.strokeStyle=U?"#60a5fa":"#cbd5e1",e.stroke(),this.labelsVisible||U){let W=y%2===1&&x.category!=="uplight";e.fillStyle=U?"#93c5fd":"#c7d2e3",e.font="600 10px system-ui, sans-serif",e.textAlign="center",e.textBaseline=W?"top":"bottom",e.fillText(x.name,C,W?D+K+4:D-K-4)}}let _=4,E=_*c,M=20,T=r-20;e.strokeStyle="#94a3b8",e.lineWidth=2,e.beginPath(),e.moveTo(M,T),e.lineTo(M+E,T),e.stroke(),e.fillStyle="#94a3b8",e.font="11px system-ui, sans-serif",e.textAlign="left",e.textBaseline="bottom",e.fillText(`${_} m`,M,T-4),e.restore()}dispose(){this.canvas.removeEventListener("click",this.onClickBound)}handleClick(t){if(!this.active||!this.onPick)return;let e=this.canvas.getBoundingClientRect(),i=t.clientX-e.left,s=t.clientY-e.top,r=null,o=1/0;for(let a of this.hits){let c=i-a.sx,l=s-a.sy,d=c*c+l*l;d<=a.radius*a.radius&&d<o&&(r=a,o=d)}if(r){let a=t.shiftKey||t.ctrlKey||t.metaKey;this.onPick(r.spec.fixtureId,r.spec.member,a)}}};var bx=6.5,Sx=6,Wu=1e-4,Fa=5e-4,Na=class{constructor(t){L(this,"group",new le);L(this,"fixtures",[]);L(this,"byKey",new Map);L(this,"labelsContainer");L(this,"selectedKeys",new Set);L(this,"labelMode","off");L(this,"setupMode",!1);L(this,"chassisMat");L(this,"accentMat");L(this,"clampMat");L(this,"selectMat");L(this,"frontArrowMat");L(this,"fixtureGeometries",[]);L(this,"tmpPos",new I);L(this,"tmpDir",new I);L(this,"tmpRight",new I);L(this,"tmpProj",new I);L(this,"tmpColor",new Ft);this.group.name="FixtureRig",this.labelsContainer=t,this.chassisMat=new nn({color:1447967,roughness:.55,metalness:.35}),this.accentMat=new nn({color:2764861,roughness:.42,metalness:.55}),this.clampMat=new nn({color:9345453,roughness:.3,metalness:.8}),this.selectMat=new Ve({color:3900150,transparent:!0,opacity:.9,side:Be,depthTest:!1}),this.frontArrowMat=new Ve({color:2282478,side:Be})}loadFixtures(t){this.clearFixtures();for(let e of t){let i=this.buildFixture(e);i.frontArrow.visible=this.setupMode,i.root.visible=!e.hiddenByRig,this.fixtures.push(i),this.byKey.set(i.key,i),this.group.add(i.root)}this.group.updateMatrixWorld(!0);for(let e of this.fixtures)this.syncWorldBasis(e,!0);this.refreshLabelText()}applyPosePatches(t){let e=!1;for(let i of t){let s=this.byKey.get($e(i));s&&(i.position&&(s.spec.position=[...i.position],s.root.position.set(i.position[0],i.position[1],i.position[2]),e=!0),i.rotation&&(s.spec.rotation=[...i.rotation],s.root.quaternion.set(i.rotation[0],i.rotation[1],i.rotation[2],i.rotation[3]),e=!0),i.mount&&i.mount!==s.spec.mount&&(s.spec.mount=i.mount),i.parentId!==void 0&&(s.spec.parentId=i.parentId),i.distanceAlongM!==void 0&&(s.spec.distanceAlongM=i.distanceAlongM),i.hiddenByRig!==void 0&&(s.spec.hiddenByRig=i.hiddenByRig,s.root.visible=!i.hiddenByRig,e=!0),i.throwsLight!==void 0&&(s.spec.throwsLight=i.throwsLight),i.locked!==void 0&&(s.spec.locked=i.locked),s.poseDirty=!0)}if(e){this.group.updateMatrixWorld(!0);for(let i of this.fixtures)this.syncWorldBasis(i,!0)}}setSetupMode(t){this.setupMode=t;for(let e of this.fixtures)e.frontArrow.visible=t}setSelection(t){this.selectedKeys.clear();for(let e of t)this.selectedKeys.add($e(e));for(let e of this.fixtures){let i=this.selectedKeys.has(e.key);e.selectionRing.visible=i,e.labelEl&&e.labelEl.classList.toggle("selected",i)}}setLabelsVisible(t){this.setLabelMode(t?"name":"off")}setLabelMode(t){if(this.labelMode=t,this.refreshLabelText(),t==="off"&&this.labelsContainer)for(let e of this.fixtures)e.labelEl&&!this.selectedKeys.has(e.key)&&(e.labelEl.style.display="none")}getPickableObjects(){return this.fixtures.filter(t=>t.root.visible).map(t=>t.root)}getVisibleFixtures(){return this.fixtures.filter(t=>t.root.visible)}update(t,e,i=!1){let s=Math.min(Math.max(t,0),.1);for(let r of this.fixtures){if(!r.root.visible)continue;let o=e.get(r.key);if(!o)continue;let a=r.currentState,c=a.zoomRad,l=a.prismFacets,d=a.prismSpread,h=!!a.prismLinear;if(i||s===0)a.panRad=o.panRad,a.tiltRad=o.tiltRad,a.goboAngle=o.goboAngle,a.prismAngle=o.prismAngle;else{let f=bx*s,g=o.panRad-a.panRad;a.panRad+=Math.abs(g)<=f?g:Math.sign(g)*f;let v=Sx*s,m=o.tiltRad-a.tiltRad;a.tiltRad+=Math.abs(m)<=v?m:Math.sign(m)*v,Math.abs(o.goboRpm)>.001?a.goboAngle+=o.goboRpm*Math.PI*2/60*s:a.goboAngle=o.goboAngle,Math.abs(o.prismRpm)>.001?a.prismAngle+=o.prismRpm*Math.PI*2/60*s:a.prismAngle=o.prismAngle}if(a.dimmer=o.dimmer,a.colorA[0]=o.colorA[0],a.colorA[1]=o.colorA[1],a.colorA[2]=o.colorA[2],a.colorB[0]=o.colorB[0],a.colorB[1]=o.colorB[1],a.colorB[2]=o.colorB[2],a.splitMix=o.splitMix,a.goboSlot=o.goboSlot,a.goboRpm=o.goboRpm,a.prismFacets=o.prismFacets,a.prismSpread=o.prismSpread,a.prismRpm=o.prismRpm,a.prismLinear=!!o.prismLinear,a.zoomRad=o.zoomRad,a.focus=o.focus,a.frost=o.frost,a.strobeHz=o.strobeHz,a.pixels=o.pixels,o.shutterMode===1)a.strobeOn=!1;else if(o.strobeHz>.1){let f=o.openDuty!==void 0&&o.openDuty>0?o.openDuty:.36;if(r.strobePhase=(r.strobePhase+o.strobeHz*s)%1,o.shutterMode===3){let g=r.strobePhase<.5?r.strobePhase*2:(1-r.strobePhase)*2;a.dimmer=o.dimmer*(.15+.85*g),a.strobeOn=!0}else a.strobeOn=r.strobePhase<f}else r.strobePhase=0,a.strobeOn=o.strobeOn;(r.spec.category==="moving_head"||r.spec.category==="wash")&&(r.yokeGroup.rotation.y=a.panRad,r.headGroup.rotation.x=-a.tiltRad);let u=a.strobeOn?a.dimmer:0;if(r.pixelMaterials.length>0&&a.pixels)for(let f=0;f<r.pixelMaterials.length;f++){let g=a.pixels[f]??a.colorA,v=.08+u*2.6;this.tmpColor.setRGB(g[0]*v,g[1]*v,g[2]*v,pn),r.pixelMaterials[f].color.copy(this.tmpColor)}else{let f=u>.005?.12+u*3:.04,g=(a.colorA[0]*(1-a.splitMix)+a.colorB[0]*a.splitMix)*f,v=(a.colorA[1]*(1-a.splitMix)+a.colorB[1]*a.splitMix)*f,m=(a.colorA[2]*(1-a.splitMix)+a.colorB[2]*a.splitMix)*f;this.tmpColor.setRGB(g,v,m,pn),r.lensMaterial.color.copy(this.tmpColor)}(Math.abs(a.zoomRad-c)>.001||a.prismFacets!==l||Math.abs(a.prismSpread-d)>.001||!!a.prismLinear!==h)&&(r.poseDirty=!0)}this.group.updateMatrixWorld(!0);for(let r of this.fixtures)r.root.visible&&this.syncWorldBasis(r,i)}updateLabels(t,e,i){if(this.labelsContainer)for(let s of this.fixtures){let r=s.labelEl;if(!r)continue;let o=this.selectedKeys.has(s.key);if(!(s.root.visible&&(o||this.labelMode!=="off"&&this.labelMode!=="selected"))){r.style.display="none";continue}if(this.tmpProj.copy(s.worldPos),this.tmpProj.y+=s.spec.mount==="hung"?.34:.42,this.tmpProj.project(t),this.tmpProj.z>1||this.tmpProj.z<-1){r.style.display="none";continue}let c=(this.tmpProj.x*.5+.5)*e,l=(-this.tmpProj.y*.5+.5)*i;if(c<-60||c>e+60||l<-30||l>i+30){r.style.display="none";continue}r.style.display="block",r.style.left=`${c.toFixed(1)}px`,r.style.top=`${l.toFixed(1)}px`}}dispose(){this.clearFixtures(),this.chassisMat.dispose(),this.accentMat.dispose(),this.clampMat.dispose(),this.selectMat.dispose(),this.frontArrowMat.dispose()}clearFixtures(){for(let t of this.fixtures){t.lensMaterial.dispose();for(let e of t.pixelMaterials)e.dispose();t.labelEl&&t.labelEl.remove(),this.group.remove(t.root)}for(let t of this.fixtureGeometries)t.dispose();this.fixtureGeometries.length=0,this.fixtures.length=0,this.byKey.clear()}refreshLabelText(){for(let t of this.fixtures)if(t.labelEl)if(this.labelMode==="id")t.labelEl.textContent=t.key;else if(this.labelMode==="address"&&t.spec.dmxAddress){let e=t.spec.universe??1;t.labelEl.textContent=`${t.spec.name} (${e}.${String(t.spec.dmxAddress).padStart(3,"0")})`}else t.labelEl.textContent=t.spec.name}trackGeo(t){return this.fixtureGeometries.push(t),t}buildFixture(t){let e=$e(t),i=new le;i.name=`Fixture_${e}`,i.position.set(t.position[0],t.position[1],t.position[2]),i.quaternion.set(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);let s=new le,r=new le,o=new le,a=new le,c=new Me;i.add(s),s.add(r),r.add(o),o.add(a),a.add(c);let l=t.physical,d=new Ve({color:2106412,toneMapped:!1}),h=[],u,f=.072;if(t.category==="moving_head"||t.category==="wash"){let M=t.category==="wash",T=l?.widthM??(M?.24:.28),y=l?.depthM??(M?.22:.26),x=l?.heightM??(M?.36:.45),S=x*.24,P=this.trackGeo(new Ht(.14,.04,.14)),C=new $(P,this.clampMat);C.position.y=-.02,s.add(C);let D=this.trackGeo(new Ht(T,S,y)),U=new $(D,this.chassisMat);U.position.y=-(.04+S*.5),r.add(U),o.position.y=-(.04+S);let H=x*.6,A=T*.5,N=this.trackGeo(new Ht(A*2+.04,.04,.08)),B=new $(N,this.accentMat);B.position.y=-.02,o.add(B);let k=this.trackGeo(new Ht(.045,H,.08)),K=new $(k,this.chassisMat);K.position.set(-A,-(H*.5+.02),0);let W=new $(k,this.chassisMat);W.position.set(A,-(H*.5+.02),0),o.add(K,W),a.position.y=-(H-.01);let J=M?x*.52:x*.66,et=l?.lensRadiusM?l.lensRadiusM*1.2:M?.095:.09,yt=this.trackGeo(new $t(et,et*.92,J,12,1)),Rt=new $(yt,this.chassisMat);a.add(Rt);let Z=this.trackGeo(new $t(et*.95,et*.98,.03,12,1)),ot=new $(Z,this.accentMat);ot.position.y=-J*.5,a.add(ot);let gt=l?.lensRadiusM??et*.78;f=gt;let ut=this.trackGeo(new ps(gt,16));u=new $(ut,d),u.position.y=-(J*.5+.017),u.rotation.x=Math.PI*.5,a.add(u),c.position.set(0,-(J*.5+.02),0),c.rotation.x=Math.PI*.5}else if(t.category==="uplight"){let M=l?.widthM?l.widthM*.5:.11,T=l?.heightM??.16,y=this.trackGeo(new $t(M*.92,M,T,12,1)),x=new $(y,this.chassisMat);x.position.y=-(T*.5+.01),a.add(x);let S=l?.lensRadiusM??M*.8;f=S;let P=this.trackGeo(new ps(S,14));u=new $(P,d),u.position.y=-(T+.012),u.rotation.x=Math.PI*.5,a.add(u),c.position.set(0,-(T+.015),0),c.rotation.x=Math.PI*.5}else if(t.category==="strobe"){let M=l?.widthM??.46,T=l?.depthM??.13,y=l?.heightM??.14,x=this.trackGeo(new Ht(M,T,y)),S=new $(x,this.chassisMat);S.position.y=-T*.5,a.add(S),f=Math.max(M,y)*.35;let P=this.trackGeo(new be(M*.89,y*.68));u=new $(P,d),u.position.y=-(T+.002),u.rotation.x=Math.PI*.5,a.add(u),c.position.set(0,-(T+.005),0),c.rotation.x=Math.PI*.5}else{let M=t.pixelCount??8,T=l?.widthM??1.08,y=l?.depthM??.1,x=l?.heightM??.1,S=this.trackGeo(new Ht(T,y,x)),P=new $(S,this.chassisMat);P.position.y=-y*.5,a.add(P);let C=(T-.08)/M,D=this.trackGeo(new be(C*.84,x*.68));for(let H=0;H<M;H++){let A=new Ve({color:2106412,toneMapped:!1});h.push(A);let N=new $(D,A),B=-T*.5+.04+(H+.5)*C;N.position.set(B,-(y+.002),0),N.rotation.x=Math.PI*.5,a.add(N)}f=Math.max(y,x)*.6;let U=this.trackGeo(new be(.01,.01));u=new $(U,d),u.visible=!1,a.add(u),c.position.set(0,-(y+.01),0),c.rotation.x=Math.PI*.5}let g=this.trackGeo(new tn(.065,.2,3));g.rotateX(Math.PI*.5);let v=new $(g,this.frontArrowMat);v.position.set(0,-.1,.28),v.visible=!1,i.add(v);let m=this.trackGeo(new Nn(.24,.29,24)),p=new $(m,this.selectMat);p.rotation.x=-Math.PI*.5,p.position.y=-.22,p.visible=!1,p.renderOrder=999,i.add(p);let _={fixtureId:t.fixtureId,member:t.member};i.traverse(M=>{M.userData.fixtureKey=_});let E=null;return this.labelsContainer&&(E=document.createElement("div"),E.className="viz-label",E.textContent=t.name,E.style.display="none",this.labelsContainer.appendChild(E)),{key:e,spec:t,root:i,mountGroup:s,baseGroup:r,yokeGroup:o,headGroup:a,frontArrow:v,lensMesh:u,lensMaterial:d,pixelMaterials:h,beamAnchor:c,selectionRing:p,currentState:Rs(),worldPos:new I,worldDir:new I(0,-1,0),worldRight:new I(1,0,0),lensRadiusM:f,strobePhase:0,poseDirty:!0,labelEl:E}}syncWorldBasis(t,e){let s=t.beamAnchor.matrixWorld.elements;this.tmpPos.set(s[12],s[13],s[14]),this.tmpDir.set(s[8],s[9],s[10]).normalize(),this.tmpRight.set(s[0],s[1],s[2]).normalize(),(e||t.worldPos.distanceToSquared(this.tmpPos)>Wu*Wu||t.worldDir.distanceToSquared(this.tmpDir)>Fa*Fa||t.worldRight.distanceToSquared(this.tmpRight)>Fa*Fa)&&(t.worldPos.copy(this.tmpPos),t.worldDir.copy(this.tmpDir),t.worldRight.copy(this.tmpRight),t.poseDirty=!0)}};var Ua=class{constructor(t){L(this,"group",new le);L(this,"stageMaterials",[]);L(this,"shadowCasters",[]);L(this,"sceneVersion",1);L(this,"room");L(this,"trusses",[]);L(this,"setupMode",!1);L(this,"contentGroup",new le);L(this,"setupGuidesGroup",new le);L(this,"ambientLight");L(this,"fillLight");L(this,"disposables",[]);this.room={...t.room},this.group.name="VenueScene",this.contentGroup.name="VenueContent",this.setupGuidesGroup.name="VenueSetupGuides",this.setupGuidesGroup.visible=!1,this.ambientLight=new tr(9086156,2761758,.35),this.fillLight=new ir(2633792,.25),this.group.add(this.ambientLight,this.fillLight,this.contentGroup,this.setupGuidesGroup),this.rebuild(t)}rebuild(t){this.clearContent(),this.room={...t.room},this.trusses=t.trusses.map(e=>({...e,position:[...e.position]})),this.buildRoom(this.room),this.buildTrusses(this.trusses,this.room.height),t.props&&t.props.length>0?this.buildCustomProps(t.props):this.buildDefaultBanquetProps(this.room),this.buildSetupGuides(this.room,this.trusses,t.focusPoints??[]),this.setupGuidesGroup.visible=this.setupMode,this.sceneVersion++}setSetupMode(t){this.setupMode=t,this.setupGuidesGroup.visible=t}getRoom(){return this.room}getTrusses(){return this.trusses}getRoomBounds(){return{minX:-this.room.width*.5,maxX:this.room.width*.5,minY:0,maxY:this.room.height,minZ:-this.room.length*.5,maxZ:this.room.length*.5}}setAmbient(t){let e=Math.max(0,Math.min(1,t));this.ambientLight.intensity=.05+e*1.15,this.fillLight.intensity=.03+e*.75}dispose(){this.clearContent(),this.ambientLight.dispose(),this.fillLight.dispose()}clearContent(){this.contentGroup.clear(),this.setupGuidesGroup.clear();for(let t of this.disposables)t.dispose();this.disposables.length=0,this.stageMaterials.length=0,this.shadowCasters.length=0}track(t){return this.disposables.push(t),t}createStageMaterial(t){let e=this.track(new nn(t));return this.stageMaterials.push(e),e}createFloorTexture(t,e,i){let r=document.createElement("canvas");r.width=256,r.height=256;let o=r.getContext("2d");o.fillStyle=t,o.fillRect(0,0,256,256);let a=256/i;for(let l=0;l<i;l++)for(let d=0;d<i;d++){let h=(d+l)%2===0;o.fillStyle=h?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.045)",o.fillRect(d*a,l*a,a,a)}o.strokeStyle=e,o.lineWidth=1.5;for(let l=0;l<=i;l++){let d=l*a;o.beginPath(),o.moveTo(d,0),o.lineTo(d,256),o.stroke(),o.beginPath(),o.moveTo(0,d),o.lineTo(256,d),o.stroke()}let c=this.track(new Qi(r));return c.wrapS=Dn,c.wrapT=Dn,c.colorSpace=ke,c.anisotropy=4,c}buildRoom(t){let{width:e,length:i,height:s,danceFloorWidth:r,danceFloorLength:o}=t,a=t.danceFloorOffsetX??0,c=t.danceFloorOffsetZ??0,l=this.createFloorTexture("#22242a","#16181e",4);l.repeat.set(Math.max(1,e/2),Math.max(1,i/2));let d=this.createStageMaterial({color:16777215,map:l,roughness:.52,metalness:.06}),h=this.track(new be(e,i)),u=new $(h,d);if(u.rotation.x=-Math.PI*.5,u.name="BanquetFloor",this.contentGroup.add(u),r>.2&&o>.2){let C=this.createFloorTexture("#2b2d34","#1d1f26",4);C.repeat.set(Math.max(1,r/2),Math.max(1,o/2));let D=this.createStageMaterial({color:16777215,map:C,roughness:.18,metalness:.14}),U=this.track(new be(r,o)),H=new $(U,D);H.rotation.x=-Math.PI*.5,H.position.set(a,.005,c),H.name="DanceFloor",this.contentGroup.add(H);let A=this.createStageMaterial({color:6050630,roughness:.35,metalness:.65}),N=.08,B=.012,k=this.track(new Ht(r+N*2,B,N)),K=this.track(new Ht(N,B,o)),W=new $(k,A);W.position.set(a,B*.5,c+o*.5+N*.5);let J=new $(k,A);J.position.set(a,B*.5,c-(o*.5+N*.5));let et=new $(K,A);et.position.set(a-(r*.5+N*.5),B*.5,c);let yt=new $(K,A);yt.position.set(a+r*.5+N*.5,B*.5,c),this.contentGroup.add(W,J,et,yt)}let f=this.createStageMaterial({color:3882308,roughness:.78,metalness:.03}),g=this.track(new be(e,s)),v=new $(g,f);v.position.set(0,s*.5,i*.5),v.rotation.y=Math.PI,v.name="FrontWall";let m=new $(g,f);m.position.set(0,s*.5,-i*.5),m.name="BackWall";let p=this.track(new be(i,s)),_=new $(p,f);_.position.set(-e*.5,s*.5,0),_.rotation.y=Math.PI*.5,_.name="LeftWall";let E=new $(p,f);E.position.set(e*.5,s*.5,0),E.rotation.y=-Math.PI*.5,E.name="RightWall",this.contentGroup.add(v,m,_,E);let M=this.createStageMaterial({color:4606290,roughness:.72,metalness:.04}),T=this.track(new Ht(.18,s,.34)),y=Math.max(2,Math.min(8,Math.round(i/4.8)));for(let C=0;C<y;C++){let D=y===1?.5:C/(y-1),U=-i*.4+D*(i*.8),H=new $(T,M);H.position.set(-e*.5+.09,s*.5,U);let A=new $(T,M);A.position.set(e*.5-.09,s*.5,U),this.contentGroup.add(H,A),this.shadowCasters.push(H,A)}let x=this.createStageMaterial({color:1711138,roughness:.9,metalness:.02}),S=this.track(new be(e,i)),P=new $(S,x);P.position.y=s,P.rotation.x=Math.PI*.5,P.name="Ceiling",this.contentGroup.add(P)}buildTrusses(t,e){let i=this.createStageMaterial({color:12107980,roughness:.32,metalness:.78}),s=this.createStageMaterial({color:2500914,roughness:.55,metalness:.6});for(let r of t){let o=this.createBoxTrussMesh(r,i,s,e);o.name=r.name,this.contentGroup.add(o),this.shadowCasters.push(o)}}createBoxTrussMesh(t,e,i,s){let r=new le;r.position.set(t.position[0],t.position[1],t.position[2]),t.rotation&&r.quaternion.set(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);let o=t.size*.5,a=.022,c=.011,l=Math.max(.5,t.length),d=new le,h=this.track(new $t(a,a,l,6,1));h.rotateZ(Math.PI*.5);let u=[[-o,-o],[-o,o],[o,-o],[o,o]];for(let[D,U]of u){let H=new $(h,e);H.position.set(0,D,U),d.add(H)}let f=Math.max(4,Math.round(l/(t.size*1.15))),g=l/f,v=Math.hypot(g,t.size),m=this.track(new $t(c,c,v,5,1)),p=f*4,_=new Ys(m,e,p),E=new Me,M=new I,T=new I,y=new I,x=new I,S=new I(0,1,0),P=new ie,C=0;for(let D=0;D<f;D++){let U=-l*.5+D*g,H=U+g,A=D%2===0,N=[[M.set(U,o,A?-o:o).clone(),T.set(H,o,A?o:-o).clone()],[M.set(U,-o,A?o:-o).clone(),T.set(H,-o,A?-o:o).clone()],[M.set(U,A?-o:o,o).clone(),T.set(H,A?o:-o,o).clone()],[M.set(U,A?o:-o,-o).clone(),T.set(H,A?-o:o,-o).clone()]];for(let[B,k]of N)y.addVectors(B,k).multiplyScalar(.5),x.subVectors(k,B).normalize(),P.setFromUnitVectors(S,x),E.position.copy(y),E.quaternion.copy(P),E.scale.set(1,1,1),E.updateMatrix(),_.setMatrixAt(C++,E.matrix)}if(_.instanceMatrix.needsUpdate=!0,d.add(_),t.orientation==="z")d.rotation.y=Math.PI*.5;else if(t.orientation==="vertical"){d.rotation.z=Math.PI*.5;let D=this.track(new Ht(.68,.03,.68)),U=new $(D,i);U.position.set(0,-l*.5+.015,0);let H=this.track(new Ht(.36,.02,.36)),A=new $(H,i);A.position.set(0,l*.5+.01,0),r.add(U,A)}else{let D=Math.max(.1,s-(t.position[1]+o)),U=this.track(new $t(.01,.01,D,5,1)),H=[-l*.42,0,l*.42];for(let A of H){let N=new $(U,i);N.position.set(A,o+D*.5,0),r.add(N)}}return r.add(d),r}buildCustomProps(t){let e=this.createStageMaterial({color:1908776,roughness:.48,metalness:.15}),i=this.createStageMaterial({color:12106948,roughness:.86,metalness:.02}),s=this.createStageMaterial({color:2500914,roughness:.62,metalness:.08});for(let r of t){let o;if(r.kind==="table_round"){let a=r.width*.5,c=this.track(new $t(a,a*1.04,r.height,18,1));o=new $(c,i)}else{let a=this.track(new Ht(r.width,r.height,r.depth)),c=r.kind==="table_rect"?i:r.kind==="stage"?s:e;o=new $(a,c)}o.position.set(r.position[0],r.position[1]+r.height*.5,r.position[2]),r.rotationY&&(o.rotation.y=r.rotationY),o.name=r.name,this.contentGroup.add(o),this.shadowCasters.push(o)}}buildDefaultBanquetProps(t){let e=t.length*.5,i=new le;i.name="DjBooth";let s=e-2.3;i.position.set(0,0,s);let r=this.createStageMaterial({color:1908776,roughness:.48,metalness:.15}),o=this.createStageMaterial({color:2830396,roughness:.35,metalness:.25}),a=this.createStageMaterial({color:7766680,roughness:.28,metalness:.72}),c=this.track(new Ht(3,1.12,.95)),l=new $(c,r);l.position.y=.56,i.add(l);let d=this.track(new Ht(3.12,.06,1.06)),h=new $(d,o);h.position.y=1.15,i.add(h);let u=this.track(new Ht(2.8,.04,.03)),f=new $(u,a);f.position.set(0,.95,-.48),i.add(f);let g=this.track(new Ht(.46,1.35,.48)),v=new $(g,r);v.position.set(-2.25,.675,.05);let m=new $(g,r);m.position.set(2.25,.675,.05),i.add(v,m),this.contentGroup.add(i),this.shadowCasters.push(i);let p=this.createStageMaterial({color:12106948,roughness:.86,metalness:.02}),_=this.track(new $t(.88,.92,.76,18,1)),E=Math.max(3.5,t.width*.35),M=[[-E,-4.5],[-E,1.5],[E,-4.5],[E,1.5]];for(let[T,y]of M){if(Math.abs(T)>t.width*.5-1.1||Math.abs(y)>t.length*.5-1.5)continue;let x=new $(_,p);x.position.set(T,.38,y),this.contentGroup.add(x),this.shadowCasters.push(x)}if(t.length>=16){let T=this.track(new Ht(2,.78,.82)),y=new $(T,p);y.position.set(0,.39,-Math.min(7.8,t.length*.35)),this.contentGroup.add(y),this.shadowCasters.push(y)}}buildSetupGuides(t,e,i){let s=Math.ceil(Math.max(t.width,t.length)),r=new nr(s,s,3900150,2503240);r.position.y=.014,this.setupGuidesGroup.add(r);let o=this.track(new Ve({color:3718648,side:Be})),a=this.track(new be(.14,1.6)),c=new $(a,o);c.rotation.x=-Math.PI*.5,c.position.set(0,.02,.8);let l=this.track(new tn(.28,.55,3));l.rotateX(Math.PI*.5);let d=new $(l,o);d.position.set(0,.025,1.85),this.setupGuidesGroup.add(c,d);let h=this.track(new Ii({color:2282478,transparent:!0,opacity:.75}));for(let u of e){if(u.orientation==="vertical")continue;let f=[],g=u.position[1]-u.size*.5;u.orientation==="x"?f.push(new I(u.position[0]-u.length*.5,g,u.position[2]),new I(u.position[0]+u.length*.5,g,u.position[2])):f.push(new I(u.position[0],g,u.position[2]-u.length*.5),new I(u.position[0],g,u.position[2]+u.length*.5));let v=this.track(new xe().setFromPoints(f));this.setupGuidesGroup.add(new ti(v,h))}if(i.length>0){let u=this.track(new Nn(.18,.24,18)),f=this.track(new Ve({color:16096779,side:Be}));for(let g of i){let v=new $(u,f);v.rotation.x=-Math.PI*.5,v.position.set(g.position[0],g.position[1]+.02,g.position[2]),this.setupGuidesGroup.add(v)}}}};var Ex=1e4,Oa=class{constructor(t){L(this,"callbacks");L(this,"socket",null);L(this,"heartbeatTimer",null);L(this,"active",!0);L(this,"wantsStream",!1);L(this,"closedManually",!1);L(this,"activeGeneration",null);L(this,"activePatchRevision",null);L(this,"latestSnapshot",null);L(this,"lastFrameReceivedMs",0);L(this,"currentSource","player");L(this,"lastClockMs",0);this.callbacks=t}getLastFrameAgeMs(){return this.lastFrameReceivedMs===0?-1:Math.max(0,Math.round(performance.now()-this.lastFrameReceivedMs))}getSourceName(){return this.currentSource}getActiveGeneration(){return this.activeGeneration}getLastClockMs(){return this.lastClockMs}isConnected(){return this.socket!==null&&this.socket.readyState===WebSocket.OPEN}open(t){if(this.closeSocketOnly(!0),this.wantsStream=!0,this.closedManually=!1,!this.active)return;let e;try{let s=new URL(t,window.location.origin);if(window.location.origin&&window.location.origin!=="null"&&s.origin!==window.location.origin){this.callbacks.onError("Rejected cross-origin visualiser stream path");return}s.protocol=s.protocol==="https:"?"wss:":"ws:",e=s.toString()}catch{this.callbacks.onError("Invalid visualiser stream path");return}this.callbacks.onStatus("connecting",this.currentSource);let i=new WebSocket(e);i.binaryType="arraybuffer",this.socket=i,i.onopen=()=>{this.socket===i&&(this.callbacks.onStatus("connected",this.currentSource),this.startHeartbeat())},i.onmessage=s=>{this.socket===i&&(s.data instanceof ArrayBuffer?this.handleBinarySnapshot(s.data):typeof s.data=="string"&&this.handleTextMessage(s.data))},i.onerror=()=>{this.socket===i&&this.callbacks.onError("Visualiser stream connection error")},i.onclose=()=>{this.socket===i&&(this.stopHeartbeat(),this.socket=null,this.callbacks.onStatus("disconnected",this.currentSource),!this.closedManually&&this.active&&this.wantsStream&&this.callbacks.onTicketNeeded())}}close(){this.wantsStream=!1,this.closeSocketOnly(!0),this.callbacks.onStatus("disconnected",this.currentSource)}setActive(t){this.active!==t&&(this.active=t,t?this.wantsStream&&!this.socket&&this.callbacks.onTicketNeeded():this.closeSocketOnly(!0))}takeLatestSnapshot(){let t=this.latestSnapshot;return t?(this.latestSnapshot=null,t):null}closeSocketOnly(t){if(this.closedManually=t,this.stopHeartbeat(),this.latestSnapshot=null,this.socket){let e=this.socket;this.socket=null;try{e.close()}catch{}}}startHeartbeat(){this.stopHeartbeat(),this.heartbeatTimer=window.setInterval(()=>{this.active&&this.socket&&this.socket.readyState===WebSocket.OPEN&&this.sendJson({type:"ping"})},Ex)}stopHeartbeat(){this.heartbeatTimer!==null&&(window.clearInterval(this.heartbeatTimer),this.heartbeatTimer=null)}handleTextMessage(t){let e;try{e=JSON.parse(t)}catch{this.callbacks.onError("Malformed JSON control frame on stream");return}let i=e.type;if(i==="hello"){typeof e.source=="string"&&(this.currentSource=e.source),this.callbacks.onStatus("connected",this.currentSource);return}if(i==="scene"&&e.version===1&&e.scene){let s=e;this.activeGeneration=s.generation,this.activePatchRevision=s.patchRevision,this.latestSnapshot=null,this.callbacks.onScene(s),this.sendJson({type:"scene.ack",generation:s.generation,patchRevision:s.patchRevision});return}if(i==="status"){let s=e.state,r=typeof e.message=="string"?e.message:void 0;(s==="idle"||s==="live"||s==="patchMismatch"||s==="outputLost")&&this.callbacks.onStatus(s,this.currentSource,r);return}i==="error"&&typeof e.message=="string"&&this.callbacks.onError(e.message)}handleBinarySnapshot(t){if(!this.active)return;let e=ku(t);if(!e){this.callbacks.onError("Malformed binary visualiser snapshot");return}this.activeGeneration===null||e.header.generation!==this.activeGeneration||this.activePatchRevision!==null&&e.header.patchRevision!==this.activePatchRevision||(this.latestSnapshot=e,this.lastClockMs=e.header.clockMs,this.lastFrameReceivedMs=performance.now(),this.sendJson({type:"frame.ack",generation:e.header.generation,sequence:e.header.sequence}))}sendJson(t){if(!(!this.socket||this.socket.readyState!==WebSocket.OPEN))try{this.socket.send(JSON.stringify(t))}catch{}}};var Xu={type:"change"},yc={type:"start"},Yu={type:"end"},Ba=new mn,qu=new hi,wx=Math.cos(70*Wt.DEG2RAD),De=new I,ai=2*Math.PI,te={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_c=1e-6,za=class extends On{constructor(t,e=null){super(t,e),this.state=te.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:yn.ROTATE,MIDDLE:yn.DOLLY,RIGHT:yn.PAN},this.touches={ONE:Mn.ROTATE,TWO:Mn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new ie,this._lastTargetPosition=new I,this._quat=new ie().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _s,this._sphericalDelta=new _s,this._scale=1,this._panOffset=new I,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new I,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ax.bind(this),this._onPointerDown=Tx.bind(this),this._onPointerUp=Rx.bind(this),this._onContextMenu=Nx.bind(this),this._onMouseWheel=Ix.bind(this),this._onKeyDown=Lx.bind(this),this._onTouchStart=Dx.bind(this),this._onTouchMove=Fx.bind(this),this._onMouseDown=Cx.bind(this),this._onMouseMove=Px.bind(this),this._interceptControlDown=Ux.bind(this),this._interceptControlUp=Ox.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=te.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Xu),this.update(),this.state=te.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===te.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ai:i>Math.PI&&(i-=ai),s<-Math.PI?s+=ai:s>Math.PI&&(s-=ai),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=De.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ba.origin.copy(this.object.position),Ba.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ba.direction))<wx?this.object.lookAt(this.target):(qu.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ba.intersectPlane(qu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_c||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_c||this._lastTargetPosition.distanceToSquared(this.target)>_c?(this.dispatchEvent(Xu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ai/60*this.autoRotateSpeed*t:ai/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new At,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Tx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ax(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Rx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Yu),this.state=te.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Cx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case yn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=te.DOLLY;break;case yn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=te.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=te.ROTATE}break;case yn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=te.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=te.PAN}break;default:this.state=te.NONE}this.state!==te.NONE&&this.dispatchEvent(yc)}function Px(n){switch(this.state){case te.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case te.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case te.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ix(n){this.enabled===!1||this.enableZoom===!1||this.state!==te.NONE||(n.preventDefault(),this.dispatchEvent(yc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Yu))}function Lx(n){this.enabled!==!1&&this._handleKeyDown(n)}function Dx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Mn.ROTATE:if(this.enableRotate===!1){this.state=te.NONE;break}this._handleTouchStartRotate(n),this.state=te.TOUCH_ROTATE;break;case Mn.PAN:if(this.enablePan===!1){this.state=te.NONE;break}this._handleTouchStartPan(n),this.state=te.TOUCH_PAN;break;default:this.state=te.NONE}break;case 2:switch(this.touches.TWO){case Mn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=te.TOUCH_DOLLY_PAN;break;case Mn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=te.TOUCH_DOLLY_ROTATE;break;default:this.state=te.NONE}break;default:this.state=te.NONE}this.state!==te.NONE&&this.dispatchEvent(yc)}function Fx(n){switch(this._trackPointer(n),this.state){case te.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case te.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case te.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case te.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=te.NONE}}function Nx(n){this.enabled!==!1&&n.preventDefault()}function Ux(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ox(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ha=class{constructor(t,e){L(this,"camera");L(this,"controls");L(this,"bounds",{minX:-9,maxX:9,minY:0,maxY:4.5,minZ:-12,maxZ:12});L(this,"transition",null);L(this,"namedCameras",[]);L(this,"tmpBox",new bi);L(this,"tmpCenter",new I);L(this,"tmpSize",new I);L(this,"tmpDir",new I);this.camera=new Ge(50,Math.max(.1,e),.12,85),this.camera.position.set(0,3.2,-10.5),this.controls=new za(this.camera,t),this.controls.enableDamping=!0,this.controls.dampingFactor=.1,this.controls.enablePan=!0,this.controls.screenSpacePanning=!0,this.controls.rotateSpeed=.72,this.controls.panSpeed=.75,this.controls.zoomSpeed=.9,this.controls.minDistance=1.2,this.controls.maxDistance=30,this.controls.maxPolarAngle=Math.PI*.495,this.controls.minPolarAngle=.04,this.controls.target.set(0,1.55,2.2),this.controls.addEventListener("start",()=>{this.transition=null}),this.controls.update()}setRoomBounds(t){this.bounds={...t};let e=Math.hypot(t.maxX-t.minX,t.maxZ-t.minZ);this.controls.maxDistance=Math.max(16,e*1.15),this.applyPreset("home",!1)}resize(t,e){this.camera.aspect=Math.max(.1,t/Math.max(1,e)),this.camera.updateProjectionMatrix()}setNamedCameras(t){this.namedCameras=t}applyNamedCamera(t,e=!0){let i=t.toLowerCase(),s=this.namedCameras.find(a=>a.id.toLowerCase()===i||a.name.toLowerCase()===i);if(!s)return!1;let r=new I(...s.position),o=new I(...s.target);return s.fovDeg>=15&&s.fovDeg<=100&&(this.camera.fov=s.fovDeg,this.camera.updateProjectionMatrix()),e?(this.transition={startPos:this.camera.position.clone(),endPos:r,startTarget:this.controls.target.clone(),endTarget:o,elapsed:0,duration:.36},!0):(this.transition=null,this.camera.position.copy(r),this.controls.target.copy(o),this.clampBounds(),this.controls.update(),!0)}applyPreset(t,e=!0,i){let s=this.bounds,r=s.maxX-s.minX,o=s.maxZ-s.minZ,a=s.maxY-s.minY,c=new I,l=new I;switch(t){case"home":{c.set(0,Math.min(a-.85,3.35),-o*.44),l.set(0,1.45,o*.1);break}case"top":{let d=Math.max(r,o);c.set(0,Math.max(14,d*.95),-.05),l.set(0,.2,0);break}case"front":{c.set(0,a*.48,-o*.47),l.set(0,a*.44,o*.2);break}case"side":{c.set(-r*.62,a*.56,0),l.set(0,a*.42,.5);break}case"fit":{if(i&&i.length>0){this.tmpBox.makeEmpty();for(let f of i)this.tmpBox.expandByObject(f);this.tmpBox.getCenter(this.tmpCenter),this.tmpBox.getSize(this.tmpSize);let d=Math.max(2,Math.hypot(this.tmpSize.x,this.tmpSize.y,this.tmpSize.z)*.55),h=Wt.degToRad(this.camera.fov),u=Math.min(this.controls.maxDistance*.85,d/Math.sin(h*.5)*1.15);this.tmpDir.subVectors(this.camera.position,this.controls.target).normalize(),this.tmpDir.lengthSq()<.01&&this.tmpDir.set(0,.35,-.93).normalize(),l.copy(this.tmpCenter),c.copy(this.tmpCenter).addScaledVector(this.tmpDir,u),c.y=Math.max(.8,c.y)}else c.set(-r*.36,a*.78,-o*.42),l.set(0,1.5,1);break}}if(!e){this.transition=null,this.camera.position.copy(c),this.controls.target.copy(l),this.clampBounds(),this.controls.update();return}this.transition={startPos:this.camera.position.clone(),endPos:c,startTarget:this.controls.target.clone(),endTarget:l,elapsed:0,duration:.36}}update(t){if(this.transition){this.transition.elapsed+=t;let e=Math.min(1,this.transition.elapsed/this.transition.duration),i=1-Math.pow(1-e,3);this.camera.position.lerpVectors(this.transition.startPos,this.transition.endPos,i),this.controls.target.lerpVectors(this.transition.startTarget,this.transition.endTarget,i),e>=1&&(this.transition=null)}this.controls.update(),this.clampBounds()}dispose(){this.controls.dispose()}clampBounds(){let t=this.bounds,e=.5;this.controls.target.x=Wt.clamp(this.controls.target.x,t.minX+e,t.maxX-e),this.controls.target.y=Wt.clamp(this.controls.target.y,t.minY+.1,t.maxY-.3),this.controls.target.z=Wt.clamp(this.controls.target.z,t.minZ+e,t.maxZ-e);let i=(t.maxX-t.minX)*.35,s=(t.maxZ-t.minZ)*.35;this.camera.position.x=Wt.clamp(this.camera.position.x,t.minX-i,t.maxX+i),this.camera.position.y=Wt.clamp(this.camera.position.y,t.minY+.3,Math.max(24,t.maxY*5)),this.camera.position.z=Wt.clamp(this.camera.position.z,t.minZ-s,t.maxZ+s)}};var Bx=5,ka=class{constructor(t,e,i,s){L(this,"canvas");L(this,"camera");L(this,"getPickables");L(this,"onPick");L(this,"raycaster",new Un);L(this,"ndc",new At);L(this,"downX",0);L(this,"downY",0);L(this,"pointerDown",!1);L(this,"enabled",!0);L(this,"onPointerDownBound");L(this,"onPointerUpBound");this.canvas=t,this.camera=e,this.getPickables=i,this.onPick=s,this.onPointerDownBound=r=>{!this.enabled||r.button!==0||(this.pointerDown=!0,this.downX=r.clientX,this.downY=r.clientY)},this.onPointerUpBound=r=>{!this.enabled||!this.pointerDown||r.button!==0||(this.pointerDown=!1,Math.hypot(r.clientX-this.downX,r.clientY-this.downY)>Bx)||this.pickAtClientCoords(r.clientX,r.clientY,r.shiftKey||r.ctrlKey||r.metaKey)},this.canvas.addEventListener("pointerdown",this.onPointerDownBound),this.canvas.addEventListener("pointerup",this.onPointerUpBound)}setEnabled(t){this.enabled=t}pickAtClientCoords(t,e,i){let s=this.canvas.getBoundingClientRect();if(s.width<=0||s.height<=0)return null;this.ndc.x=(t-s.left)/s.width*2-1,this.ndc.y=-((e-s.top)/s.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let r=this.raycaster.intersectObjects(this.getPickables(),!0);for(let o of r){let a=this.findFixtureKey(o.object);if(a)return this.onPick(a.fixtureId,a.member,i),a}return null}dispose(){this.canvas.removeEventListener("pointerdown",this.onPointerDownBound),this.canvas.removeEventListener("pointerup",this.onPointerUpBound)}findFixtureKey(t){let e=t;for(;e;){let i=e.userData?.fixtureKey;if(i&&typeof i.fixtureId=="string")return i;e=e.parent}return null}};var Wn=new Un,Se=new I,wn=new I,ve=new ie,Zu={X:new I(1,0,0),Y:new I(0,1,0),Z:new I(0,0,1)},Mc={type:"change"},Ku={type:"mouseDown",mode:null},Ju={type:"mouseUp",mode:null},$u={type:"objectChange"},qa=class extends On{constructor(t,e=null){super(void 0,e);let i=new Sc(this);this._root=i;let s=new Ec;this._gizmo=s,i.add(s);let r=new wc;this._plane=r,i.add(r);let o=this;function a(E,M){let T=M;Object.defineProperty(o,E,{get:function(){return T!==void 0?T:M},set:function(y){T!==y&&(T=y,r[E]=y,s[E]=y,o.dispatchEvent({type:E+"-changed",value:y}),o.dispatchEvent(Mc))}}),o[E]=M,r[E]=M,s[E]=M}a("camera",t),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let c=new I,l=new I,d=new ie,h=new ie,u=new I,f=new ie,g=new I,v=new I,m=new I,p=0,_=new I;a("worldPosition",c),a("worldPositionStart",l),a("worldQuaternion",d),a("worldQuaternionStart",h),a("cameraPosition",u),a("cameraQuaternion",f),a("pointStart",g),a("pointEnd",v),a("rotationAxis",m),a("rotationAngle",p),a("eye",_),this._offset=new I,this._startNorm=new I,this._endNorm=new I,this._cameraScale=new I,this._parentPosition=new I,this._parentQuaternion=new ie,this._parentQuaternionInv=new ie,this._parentScale=new I,this._worldScaleStart=new I,this._worldQuaternionInv=new ie,this._worldScale=new I,this._positionStart=new I,this._quaternionStart=new ie,this._scaleStart=new I,this._getPointer=zx.bind(this),this._onPointerDown=kx.bind(this),this._onPointerHover=Hx.bind(this),this._onPointerMove=Gx.bind(this),this._onPointerUp=Vx.bind(this),e!==null&&this.connect(e)}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(t){if(this.object===void 0||this.dragging===!0)return;t!==null&&Wn.setFromCamera(t,this.camera);let e=bc(this._gizmo.picker[this.mode],Wn);e?this.axis=e.object.name:this.axis=null}pointerDown(t){if(!(this.object===void 0||this.dragging===!0||t!=null&&t.button!==0)&&this.axis!==null){t!==null&&Wn.setFromCamera(t,this.camera);let e=bc(this._plane,Wn,!0);e&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(e.point).sub(this.worldPositionStart)),this.dragging=!0,Ku.mode=this.mode,this.dispatchEvent(Ku)}}pointerMove(t){let e=this.axis,i=this.mode,s=this.object,r=this.space;if(i==="scale"?r="local":(e==="E"||e==="XYZE"||e==="XYZ")&&(r="world"),s===void 0||e===null||this.dragging===!1||t!==null&&t.button!==-1)return;t!==null&&Wn.setFromCamera(t,this.camera);let o=bc(this._plane,Wn,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),r==="local"&&e!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),e.indexOf("X")===-1&&(this._offset.x=0),e.indexOf("Y")===-1&&(this._offset.y=0),e.indexOf("Z")===-1&&(this._offset.z=0),r==="local"&&e!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),s.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(r==="local"&&(s.position.applyQuaternion(ve.copy(this._quaternionStart).invert()),e.search("X")!==-1&&(s.position.x=Math.round(s.position.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(s.position.y=Math.round(s.position.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(s.position.z=Math.round(s.position.z/this.translationSnap)*this.translationSnap),s.position.applyQuaternion(this._quaternionStart)),r==="world"&&(s.getWorldPosition(Se),e.search("X")!==-1&&(Se.x=Math.round(Se.x/this.translationSnap)*this.translationSnap),e.search("Y")!==-1&&(Se.y=Math.round(Se.y/this.translationSnap)*this.translationSnap),e.search("Z")!==-1&&(Se.z=Math.round(Se.z/this.translationSnap)*this.translationSnap),s.position.copy(s.parent.worldToLocal(Se)))),s.position.x=Math.max(this.minX,Math.min(this.maxX,s.position.x)),s.position.y=Math.max(this.minY,Math.min(this.maxY,s.position.y)),s.position.z=Math.max(this.minZ,Math.min(this.maxZ,s.position.z));else if(i==="scale"){if(e.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),wn.set(a,a,a)}else Se.copy(this.pointStart),wn.copy(this.pointEnd),Se.applyQuaternion(this._worldQuaternionInv),wn.applyQuaternion(this._worldQuaternionInv),wn.divide(Se),e.search("X")===-1&&(wn.x=1),e.search("Y")===-1&&(wn.y=1),e.search("Z")===-1&&(wn.z=1);s.scale.copy(this._scaleStart).multiply(wn),this.scaleSnap&&(e.search("X")!==-1&&(s.scale.x=Math.round(s.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Y")!==-1&&(s.scale.y=Math.round(s.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),e.search("Z")!==-1&&(s.scale.z=Math.round(s.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(Se.setFromMatrixPosition(this.camera.matrixWorld)),c=!1;e==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(Se.copy(this.rotationAxis).cross(this.eye))*a):(e==="X"||e==="Y"||e==="Z")&&(this.rotationAxis.copy(Zu[e]),Se.copy(Zu[e]),r==="local"&&Se.applyQuaternion(this.worldQuaternion),Se.cross(this.eye),Se.length()===0?c=!0:this.rotationAngle=this._offset.dot(Se.normalize())*a),(e==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),r==="local"&&e!=="E"&&e!=="XYZE"?(s.quaternion.copy(this._quaternionStart),s.quaternion.multiply(ve.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),s.quaternion.copy(ve.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),s.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Mc),this.dispatchEvent($u)}}pointerUp(t){t!==null&&t.button!==0||(this.dragging&&this.axis!==null&&(Ju.mode=this.mode,this.dispatchEvent(Ju)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(t){return this.object=t,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Mc),this.dispatchEvent($u),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Wn}getMode(){return this.mode}setMode(t){this.mode=t}setTranslationSnap(t){this.translationSnap=t}setRotationSnap(t){this.rotationSnap=t}setScaleSnap(t){this.scaleSnap=t}setSize(t){this.size=t}setSpace(t){this.space=t}setColors(t,e,i,s){let r=this._gizmo.materialLib;r.xAxis.color.set(t),r.yAxis.color.set(e),r.zAxis.color.set(i),r.active.color.set(s),r.xAxisTransparent.color.set(t),r.yAxisTransparent.color.set(e),r.zAxisTransparent.color.set(i),r.activeTransparent.color.set(s),r.xAxis._color&&r.xAxis._color.set(t),r.yAxis._color&&r.yAxis._color.set(e),r.zAxis._color&&r.zAxis._color.set(i),r.active._color&&r.active._color.set(s),r.xAxisTransparent._color&&r.xAxisTransparent._color.set(t),r.yAxisTransparent._color&&r.yAxisTransparent._color.set(e),r.zAxisTransparent._color&&r.zAxisTransparent._color.set(i),r.activeTransparent._color&&r.activeTransparent._color.set(s)}};function zx(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{let t=this.domElement.getBoundingClientRect(),e=this.viewport,i,s,r,o;return e!==null?(i=e.x,s=t.height-e.y-e.w,r=e.z,o=e.w):(i=0,s=0,r=t.width,o=t.height),{x:(n.clientX-t.left-i)/r*2-1,y:-(n.clientY-t.top-s)/o*2+1,button:n.button}}}function Hx(n){if(this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function kx(n){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function Gx(n){this.enabled&&this.pointerMove(this._getPointer(n))}function Vx(n){this.enabled&&(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function bc(n,t,e){let i=t.intersectObject(n,!0);for(let s=0;s<i.length;s++)if(i[s].object.visible||e)return i[s];return!1}var Ga=new di,ce=new I(0,1,0),ju=new I(0,0,0),Qu=new Jt,Va=new ie,Xa=new ie,Gi=new I,Ya=new Jt,Sr=new I(1,0,0),Xn=new I(0,1,0),Er=new I(0,0,1),Wa=new I,Mr=new I,br=new I,Sc=class extends Me{constructor(t){super(),this.isTransformControlsRoot=!0,this.controls=t,this.visible=!1}updateMatrixWorld(t){let e=this.controls;e.object!==void 0&&(e.object.updateMatrixWorld(),e.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):e.object.parent.matrixWorld.decompose(e._parentPosition,e._parentQuaternion,e._parentScale),e.object.matrixWorld.decompose(e.worldPosition,e.worldQuaternion,e._worldScale),e._parentQuaternionInv.copy(e._parentQuaternion).invert(),e._worldQuaternionInv.copy(e.worldQuaternion).invert()),e.camera.updateMatrixWorld(),e.camera.matrixWorld.decompose(e.cameraPosition,e.cameraQuaternion,e._cameraScale),e.camera.isOrthographicCamera?e.camera.getWorldDirection(e.eye).negate():e.eye.copy(e.cameraPosition).sub(e.worldPosition).normalize(),this.parent&&(Ya.copy(this.parent.matrixWorld).invert(),Ya.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(t)}dispose(){this.traverse(function(t){t.geometry&&t.geometry.dispose(),t.material&&t.material.dispose()})}},Ec=class extends Me{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let t=new Ve({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),e=new Ii({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=t.clone();i.opacity=.15;let s=e.clone();s.opacity=.5;let r=t.clone();r.color.setHex(16711680);let o=t.clone();o.color.setHex(65280);let a=t.clone();a.color.setHex(255);let c=t.clone();c.color.setHex(16711680),c.opacity=.5;let l=t.clone();l.color.setHex(65280),l.opacity=.5;let d=t.clone();d.color.setHex(255),d.opacity=.5;let h=t.clone();h.opacity=.25;let u=t.clone();u.color.setHex(16776960),u.opacity=.25;let f=t.clone();f.color.setHex(16776960);let g=t.clone();g.color.setHex(7895160),this.materialLib={xAxis:r,yAxis:o,zAxis:a,active:f,xAxisTransparent:c,yAxisTransparent:l,zAxisTransparent:d,activeTransparent:u};let v=new $t(0,.04,.1,12);v.translate(0,.05,0);let m=new Ht(.08,.08,.08);m.translate(0,.04,0);let p=new xe;p.setAttribute("position",new Xt([0,0,0,1,0,0],3));let _=new $t(.0075,.0075,.5,3);_.translate(0,.25,0);function E(N,B){let k=new en(N,.0075,3,64,B*Math.PI*2);return k.rotateY(Math.PI/2),k.rotateX(Math.PI/2),k}function M(){let N=new xe;return N.setAttribute("position",new Xt([0,0,0,1,1,1],3)),N}let T={X:[[new $(v,r),[.5,0,0],[0,0,-Math.PI/2]],[new $(v,r),[-.5,0,0],[0,0,Math.PI/2]],[new $(_,r),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new $(v,o),[0,.5,0]],[new $(v,o),[0,-.5,0],[Math.PI,0,0]],[new $(_,o)]],Z:[[new $(v,a),[0,0,.5],[Math.PI/2,0,0]],[new $(v,a),[0,0,-.5],[-Math.PI/2,0,0]],[new $(_,a),null,[Math.PI/2,0,0]]],XYZ:[[new $(new gn(.1,0),h),[0,0,0]]],XY:[[new $(new Ht(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new $(new Ht(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new $(new Ht(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]]},y={X:[[new $(new $t(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new $(new $t(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new $(new $t(.2,0,.6,4),i),[0,.3,0]],[new $(new $t(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new $(new $t(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new $(new $t(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new $(new gn(.2,0),i)]],XY:[[new $(new Ht(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new $(new Ht(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new $(new Ht(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},x={START:[[new $(new gn(.01,2),s),null,null,null,"helper"]],END:[[new $(new gn(.01,2),s),null,null,null,"helper"]],DELTA:[[new ti(M(),s),null,null,null,"helper"]],X:[[new ti(p,s),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new ti(p,s),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new ti(p,s),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},S={XYZE:[[new $(E(.5,1),g),null,[0,Math.PI/2,0]]],X:[[new $(E(.5,.5),r)]],Y:[[new $(E(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new $(E(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new $(E(.75,1),u),null,[0,Math.PI/2,0]]]},P={AXIS:[[new ti(p,s),[-1e3,0,0],null,[1e6,1,1],"helper"]]},C={XYZE:[[new $(new $s(.25,10,8),i)]],X:[[new $(new en(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new $(new en(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new $(new en(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new $(new en(.75,.1,2,24),i)]]},D={X:[[new $(m,r),[.5,0,0],[0,0,-Math.PI/2]],[new $(_,r),[0,0,0],[0,0,-Math.PI/2]],[new $(m,r),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new $(m,o),[0,.5,0]],[new $(_,o)],[new $(m,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new $(m,a),[0,0,.5],[Math.PI/2,0,0]],[new $(_,a),[0,0,0],[Math.PI/2,0,0]],[new $(m,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new $(new Ht(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new $(new Ht(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new $(new Ht(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new $(new Ht(.1,.1,.1),h)]]},U={X:[[new $(new $t(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new $(new $t(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new $(new $t(.2,0,.6,4),i),[0,.3,0]],[new $(new $t(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new $(new $t(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new $(new $t(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new $(new Ht(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new $(new Ht(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new $(new Ht(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new $(new Ht(.2,.2,.2),i),[0,0,0]]]},H={X:[[new ti(p,s),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new ti(p,s),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new ti(p,s),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function A(N){let B=new Me;for(let k in N)for(let K=N[k].length;K--;){let W=N[k][K][0].clone(),J=N[k][K][1],et=N[k][K][2],yt=N[k][K][3],Rt=N[k][K][4];W.name=k,W.tag=Rt,J&&W.position.set(J[0],J[1],J[2]),et&&W.rotation.set(et[0],et[1],et[2]),yt&&W.scale.set(yt[0],yt[1],yt[2]),W.updateMatrix();let Z=W.geometry.clone();Z.applyMatrix4(W.matrix),W.geometry=Z,W.renderOrder=1/0,W.position.set(0,0,0),W.rotation.set(0,0,0),W.scale.set(1,1,1),B.add(W)}return B}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=A(T)),this.add(this.gizmo.rotate=A(S)),this.add(this.gizmo.scale=A(D)),this.add(this.picker.translate=A(y)),this.add(this.picker.rotate=A(C)),this.add(this.picker.scale=A(U)),this.add(this.helper.translate=A(x)),this.add(this.helper.rotate=A(P)),this.add(this.helper.scale=A(H)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(t){let i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Xa;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let s=[];s=s.concat(this.picker[this.mode].children),s=s.concat(this.gizmo[this.mode].children),s=s.concat(this.helper[this.mode].children);for(let r=0;r<s.length;r++){let o=s[r];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(ve.setFromEuler(Ga.set(0,0,0)),o.quaternion.copy(i).multiply(ve),Math.abs(ce.copy(Sr).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(ve.setFromEuler(Ga.set(0,0,Math.PI/2)),o.quaternion.copy(i).multiply(ve),Math.abs(ce.copy(Xn).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(ve.setFromEuler(Ga.set(0,Math.PI/2,0)),o.quaternion.copy(i).multiply(ve),Math.abs(ce.copy(Er).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(ve.setFromEuler(Ga.set(0,Math.PI/2,0)),ce.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(Qu.lookAt(ju,ce,Xn)),o.quaternion.multiply(ve),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),Se.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),Se.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(Se),o.visible=this.dragging):(o.quaternion.copy(i),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(ce.copy(Sr).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(ce.copy(Xn).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(ce.copy(Er).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(ce.copy(Er).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(ce.copy(Sr).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(ce.copy(Xn).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(Va.copy(i),ce.copy(this.eye).applyQuaternion(ve.copy(i).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(Qu.lookAt(this.eye,ju,Xn)),o.name==="X"&&(ve.setFromAxisAngle(Sr,Math.atan2(-ce.y,ce.z)),ve.multiplyQuaternions(Va,ve),o.quaternion.copy(ve)),o.name==="Y"&&(ve.setFromAxisAngle(Xn,Math.atan2(ce.x,ce.z)),ve.multiplyQuaternions(Va,ve),o.quaternion.copy(ve)),o.name==="Z"&&(ve.setFromAxisAngle(Er,Math.atan2(ce.y,ce.x)),ve.multiplyQuaternions(Va,ve),o.quaternion.copy(ve))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.visible=o.visible&&(o.name.indexOf("XY")===-1||this.showXY),o.visible=o.visible&&(o.name.indexOf("YZ")===-1||this.showYZ),o.visible=o.visible&&(o.name.indexOf("XZ")===-1||this.showXZ),o.visible=o.visible&&(o.name!=="E"||this.showE),o.visible=o.visible&&(o.name!=="XYZE"||this.showXYZE),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis?(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1):this.axis.split("").some(function(c){return o.name===c})&&(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1))}super.updateMatrixWorld(t)}},wc=class extends ${constructor(){super(new be(1e5,1e5,2,2),new Ve({visible:!1,wireframe:!0,side:Be,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(t){let e=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(e="local"),Wa.copy(Sr).applyQuaternion(e==="local"?this.worldQuaternion:Xa),Mr.copy(Xn).applyQuaternion(e==="local"?this.worldQuaternion:Xa),br.copy(Er).applyQuaternion(e==="local"?this.worldQuaternion:Xa),ce.copy(Mr),this.mode){case"translate":case"scale":switch(this.axis){case"X":ce.copy(this.eye).cross(Wa),Gi.copy(Wa).cross(ce);break;case"Y":ce.copy(this.eye).cross(Mr),Gi.copy(Mr).cross(ce);break;case"Z":ce.copy(this.eye).cross(br),Gi.copy(br).cross(ce);break;case"XY":Gi.copy(br);break;case"YZ":Gi.copy(Wa);break;case"XZ":ce.copy(br),Gi.copy(Mr);break;case"XYZ":case"E":Gi.set(0,0,0);break}break;default:Gi.set(0,0,0)}Gi.length()===0?this.quaternion.copy(this.cameraQuaternion):(Ya.lookAt(Se.set(0,0,0),Gi,ce),this.quaternion.setFromRotationMatrix(Ya)),super.updateMatrixWorld(t)}};function Wx(n,t,e,i=.65){let s=i,r=null;for(let h of t){if(h.orientation==="vertical"){let g=h.position[1]+h.length*.5+.02,v=Math.hypot(n[0]-h.position[0],n[1]-g,n[2]-h.position[2]);v<s&&(s=v,r={position:[h.position[0],g,h.position[2]],mount:"upright",parentId:h.id,distanceAlongM:0,snapped:!0});continue}let u=h.position[1]-h.size*.5,f=h.length*.5;if(h.orientation==="x"){let g=Math.max(h.position[0]-f,Math.min(h.position[0]+f,n[0])),v=Math.hypot(n[0]-g,n[1]-u,n[2]-h.position[2]);v<s&&(s=v,r={position:[g,u,h.position[2]],mount:"hung",parentId:h.id,distanceAlongM:g-(h.position[0]-f),snapped:!0})}else{let g=Math.max(h.position[2]-f,Math.min(h.position[2]+f,n[2])),v=Math.hypot(n[0]-h.position[0],n[1]-u,n[2]-g);v<s&&(s=v,r={position:[h.position[0],u,g],mount:"hung",parentId:h.id,distanceAlongM:g-(h.position[2]-f),snapped:!0})}}if(r)return r;let o=e.width*.5-.15,a=e.length*.5-.15,c=Math.max(-o,Math.min(o,n[0])),l=Math.max(-a,Math.min(a,n[2])),d=Math.max(.01,Math.min(e.height-.1,n[1]));return d<=.35?{position:[c,.01,l],mount:"floor",parentId:null,distanceAlongM:null,snapped:!0}:{position:[c,d,l],mount:"hung",parentId:null,distanceAlongM:null,snapped:!1}}var Za=class{constructor(t,e,i){L(this,"group",new le);L(this,"transformControls");L(this,"transformHelper");L(this,"ghostGroup",new le);L(this,"ghostMat");L(this,"ghostBodyGeo");L(this,"ghostArrowGeo");L(this,"callbacks");L(this,"mode","live");L(this,"tool","select");L(this,"attachedFixture",null);L(this,"trusses",[]);L(this,"room",{width:18,length:24,height:4.5,danceFloorWidth:8.5,danceFloorLength:8.5});L(this,"lastDragEmitMs",0);this.callbacks=i,this.group.name="SetupTools",this.transformControls=new qa(t,e),this.transformControls.setSize(.75),this.transformControls.enabled=!1,this.transformHelper=this.transformControls.getHelper(),this.transformHelper.visible=!1,this.group.add(this.transformHelper),this.ghostMat=new Ve({color:3718648,transparent:!0,opacity:.45,wireframe:!1,depthWrite:!1}),this.ghostBodyGeo=new $t(.11,.13,.34,10,1),this.ghostArrowGeo=new tn(.07,.22,3),this.ghostArrowGeo.rotateX(Math.PI*.5),this.group.add(this.ghostGroup),this.transformControls.addEventListener("dragging-changed",s=>{let r=!!s.value;if(this.callbacks.onDraggingChanged(r),!r&&this.attachedFixture){let o=this.buildPayload(this.attachedFixture,!0);this.callbacks.onCommit(o)}}),this.transformControls.addEventListener("objectChange",()=>{if(!this.attachedFixture)return;let s=performance.now();if(s-this.lastDragEmitMs<66)return;this.lastDragEmitMs=s;let r=this.buildPayload(this.attachedFixture,!0);this.callbacks.onDrag(r)})}setVenueContext(t,e){this.room={...t},this.trusses=e}setMode(t){this.mode=t,this.syncGizmoState()}setTool(t){this.tool=t,t==="move"?this.transformControls.setMode("translate"):t==="rotate"&&this.transformControls.setMode("rotate"),this.syncGizmoState()}attachFixture(t){this.attachedFixture=t&&!t.spec.locked?t:null,this.syncGizmoState()}setPreviewGhosts(t){this.ghostGroup.clear();for(let e of t){let i=new le;i.position.set(e.position[0],e.position[1],e.position[2]),i.quaternion.set(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]);let s=new $(this.ghostBodyGeo,this.ghostMat);s.position.y=e.mount==="hung"?-.18:.18;let r=new $(this.ghostArrowGeo,this.ghostMat);r.position.set(0,e.mount==="hung"?-.12:.12,.28),i.add(s,r),this.ghostGroup.add(i)}}dispose(){this.transformControls.detach(),this.transformControls.dispose(),this.ghostGroup.clear(),this.ghostMat.dispose(),this.ghostBodyGeo.dispose(),this.ghostArrowGeo.dispose()}syncGizmoState(){this.mode==="setup"&&(this.tool==="move"||this.tool==="rotate")&&this.attachedFixture!==null&&this.attachedFixture?(this.transformControls.attach(this.attachedFixture.root),this.transformHelper.visible=!0,this.transformControls.enabled=!0):(this.transformControls.detach(),this.transformHelper.visible=!1,this.transformControls.enabled=!1)}buildPayload(t,e){let i=t.root.position,s=[i.x,i.y,i.z],r=t.spec.mount,o=t.spec.parentId??null,a=t.spec.distanceAlongM??null;if(e&&this.tool==="move"){let l=Wx(s,this.trusses,this.room);s=l.position,r=l.mount,o=l.parentId,a=l.distanceAlongM,t.root.position.set(s[0],s[1],s[2])}let c=t.root.quaternion;return t.poseDirty=!0,{fixtureId:t.spec.fixtureId,member:t.spec.member,position:s,rotation:[c.x,c.y,c.z,c.w],mount:r,parentId:o,distanceAlongM:a}}};var Xx={lite:20,balanced:30,ultra:30},Tc={lite:1.25,balanced:1.5,ultra:2};function qx(){let n=new URLSearchParams(window.location.search),t=n.get("host"),e="standalone";(t==="webview"||t==="iframe"||t==="window")&&(e=t);let i=n.get("tier"),s=i==="lite"||i==="balanced"||i==="ultra"||i==="auto"?i:"auto",r=n.get("mock")==="1"||e==="standalone",o=n.get("standalone")==="1"||e==="standalone"&&n.get("standalone")!=="0",a=n.get("fpsCap"),c=a!==null?Number(a):NaN,l=Number.isFinite(c)&&c>=0?c:null;return{mock:r,requestedTier:s,host:e,standaloneHud:o,initialFpsCap:l}}function Yx(n){let t=String(n.getParameter(n.RENDERER)??"WebGL2"),e=n.getExtension("WEBGL_debug_renderer_info");if(e){let c=n.getParameter(e.UNMASKED_RENDERER_WEBGL);typeof c=="string"&&c.trim().length>0&&(t=c.trim())}let i=Number(n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS)??16),s=Number(n.getParameter(n.MAX_TEXTURE_SIZE)??4096),r=!!(n.getExtension("EXT_color_buffer_float")||n.getExtension("EXT_color_buffer_half_float")),o=n.getExtension("EXT_texture_filter_anisotropic"),a=o?Number(n.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)??1):1;return{webgl2:!0,renderer:t,maxTextureUnits:i,maxTextureSize:s,maxAnisotropy:a,halfFloatRenderTarget:r}}function td(n){let t=navigator.userAgent||"",e=/iPhone|iPad|iPod|Android|Mobile/i.test(t),i=Math.min(window.innerWidth,window.innerHeight)<620,s=/SwiftShader|llvmpipe|Software|Basic Render/i.test(n.renderer);return!n.webgl2||e||i||s||n.maxTextureUnits<16||!n.halfFloatRenderTarget?"lite":"balanced"}function ed(n,t){if(n.length===0)return 0;let e=Math.min(n.length-1,Math.max(0,Math.floor((n.length-1)*t)));return n[e]}var Ac=class{constructor(){L(this,"bridge",new Sa);L(this,"canvas3d");L(this,"canvas2d");L(this,"labelsEl");L(this,"fallback2d");L(this,"hudEl");L(this,"stream");L(this,"renderer",null);L(this,"scene",null);L(this,"venue",null);L(this,"rig",null);L(this,"lightSystem",null);L(this,"beams",null);L(this,"post",null);L(this,"cameraRig",null);L(this,"picker",null);L(this,"setupTools",null);L(this,"currentSceneSpec");L(this,"mockAnimator",null);L(this,"liveStates",new Map);L(this,"useMockAnimation",!1);L(this,"caps",{webgl2:!1,renderer:"none",maxTextureUnits:0,maxTextureSize:0,maxAnisotropy:1,halfFloatRenderTarget:!1});L(this,"tier","balanced");L(this,"fpsCapOverride",null);L(this,"haze",.55);L(this,"ambient",.25);L(this,"exposure",1.12);L(this,"labelMode","off");L(this,"lineMode",!1);L(this,"mode","live");L(this,"tool","select");L(this,"selectedIds",[]);L(this,"active",!0);L(this,"contextLost",!1);L(this,"pendingResize",!1);L(this,"rafId",null);L(this,"lastTickMs",0);L(this,"lastRenderMs",0);L(this,"elapsedSec",0);L(this,"perfWindowStartMs",0);L(this,"perfFrameCount",0);L(this,"perfFrameTimes",[]);L(this,"lastDrawCalls",0);L(this,"lastPerf",null);L(this,"lastPickedLabel","none");L(this,"hostMode");L(this,"showStandaloneHud");L(this,"hudMetaEl",null);let t=qx();this.hostMode=t.host,this.showStandaloneHud=t.standaloneHud,this.fpsCapOverride=t.initialFpsCap,this.useMockAnimation=t.mock,this.canvas3d=document.getElementById("viz-canvas-3d"),this.canvas2d=document.getElementById("viz-canvas-2d"),this.labelsEl=document.getElementById("viz-labels"),this.hudEl=document.getElementById("viz-standalone-hud"),this.fallback2d=new Da(this.canvas2d,document.getElementById("viz-fallback-banner"),document.getElementById("viz-fallback-text")),this.fallback2d.setOnPick((e,i,s)=>{this.handleFixturePicked(e,i,s)}),this.stream=new Oa({onStatus:(e,i,s)=>{this.bridge.send({type:"stream.status",state:e,source:i,message:s,lastFrameAgeMs:this.stream.getLastFrameAgeMs()})},onScene:e=>{this.useMockAnimation=!1;let i=vc(e);this.loadScene(i,!0)},onTicketNeeded:()=>{this.bridge.send({type:"stream.ticketNeeded"})},onError:e=>{this.bridge.sendError(e)}}),this.bridge.onMessage(e=>this.handleInbound(e)),this.currentSceneSpec=Vu(),this.fallback2d.setScene(this.currentSceneSpec),this.useMockAnimation&&(this.mockAnimator=new La(this.currentSceneSpec.fixtures));try{this.initWebGL(t.requestedTier,this.currentSceneSpec)}catch(e){this.fallbackTo2DOnFailure(`3D initialization failed: ${e instanceof Error?e.message:String(e)}`)}window.addEventListener("resize",()=>this.onWindowResize()),window.sxViz={...window.sxViz,getLastPerf:()=>this.lastPerf,getStats:()=>({tier:this.tier,active:this.active,mode:this.mode,tool:this.tool,contextLost:this.contextLost,rafRunning:this.rafId!==null,fpsCap:this.getEffectiveFpsCap(),capabilities:this.caps,lastPerf:this.lastPerf,fixtureCount:this.currentSceneSpec.fixtures.length,shaftInstances:this.beams?.getLastShaftInstanceCount()??0,streamConnected:this.stream.isConnected(),phase:this.mockAnimator?.getCurrentPhaseName()??"live"}),forceContextLoss:()=>this.triggerTestContextLoss(),setMockPhase:e=>{this.mockAnimator?.setPinnedPhase(e),this.updateHudActiveButtons()},setPreviewStates:(e,i=!0)=>{this.useMockAnimation=!1,this.liveStates.clear();for(let[s,r]of Object.entries(e))this.liveStates.set(s,{...Rs(),...r});i&&this.rig&&this.rig.update(0,this.liveStates,!0)},setCameraPose:(e,i)=>{this.cameraRig&&(this.cameraRig.camera.position.set(e[0],e[1],e[2]),this.cameraRig.controls.target.set(i[0],i[1],i[2]),this.cameraRig.controls.update())}},this.showStandaloneHud&&this.buildStandaloneHud(),this.bridge.send({type:"ready",webgl2:this.caps.webgl2&&!this.contextLost,renderer:this.caps.renderer,maxTextureUnits:this.caps.maxTextureUnits,tier:this.tier}),this.startLoop()}initWebGL(t,e){let i=this.canvas3d.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!i){this.fallbackTo2DOnFailure("WebGL2 is not available on this device");return}this.caps=Yx(i),this.tier=t==="auto"?td(this.caps):t,this.renderer=new ya({canvas:this.canvas3d,context:i,antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=ke,this.renderer.autoClear=!1,this.renderer.info.autoReset=!1,this.renderer.setClearColor(592656,1),this.canvas3d.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.handleContextLost("WebGL GPU context was lost")},!1),this.canvas3d.addEventListener("webglcontextrestored",()=>{this.handleContextRestored()},!1),this.scene=new Ji,this.scene.background=new Ft(592656),this.venue=new Ua(e),this.venue.setAmbient(this.ambient),this.scene.add(this.venue.group),this.rig=new Na(this.labelsEl),this.rig.loadFixtures(e.fixtures),this.rig.setLabelMode(this.labelMode),this.scene.add(this.rig.group),this.lightSystem=new Ca(this.caps.maxAnisotropy),this.lightSystem.patchMaterials(this.venue.stageMaterials),this.beams=new Pa(this.lightSystem),this.beams.setRoomBounds(this.venue.getRoomBounds()),this.beams.setHaze(this.haze),this.beams.setLineMode(this.lineMode),this.scene.add(this.beams.group),this.post=new wa(this.caps.halfFloatRenderTarget);let s=this.canvas3d.getBoundingClientRect(),r=Math.max(1,s.width||window.innerWidth),o=Math.max(1,s.height||window.innerHeight);if(this.cameraRig=new Ha(this.canvas3d,r/o),this.cameraRig.setRoomBounds(this.venue.getRoomBounds()),this.picker=new ka(this.canvas3d,this.cameraRig.camera,()=>this.rig?.getPickableObjects()??[],(a,c,l)=>{this.handleFixturePicked(a,c,l)}),this.setupTools=new Za(this.cameraRig.camera,this.canvas3d,{onDraggingChanged:a=>{this.cameraRig&&(this.cameraRig.controls.enabled=!a),this.picker?.setEnabled(!a&&this.active&&!this.contextLost)},onDrag:a=>{this.bridge.send({type:"gizmo.drag",...a})},onCommit:a=>{this.bridge.send({type:"gizmo.commit",...a})}}),this.setupTools.setVenueContext(e.room,e.trusses),this.scene.add(this.setupTools.group),this.applyTier(this.tier),this.handleResize(),this.mockAnimator){let a=this.mockAnimator.update(0);this.rig.update(0,a,!0)}}loadScene(t,e=!1){this.currentSceneSpec=t,this.liveStates.clear(),this.fallback2d.setScene(t),this.fallback2d.setSelection(this.selectedIds),this.venue&&this.lightSystem&&(this.venue.rebuild(t),this.venue.setAmbient(this.ambient),this.venue.setSetupMode(this.mode==="setup"),this.lightSystem.patchMaterials(this.venue.stageMaterials),this.lightSystem.shadowAtlas.invalidateAll()),this.rig&&(this.rig.loadFixtures(t.fixtures),this.rig.setSetupMode(this.mode==="setup"),this.rig.setSelection(this.selectedIds),this.rig.setLabelMode(this.labelMode),e&&this.rig.update(0,this.liveStates,!0)),this.beams&&this.venue&&this.beams.setRoomBounds(this.venue.getRoomBounds()),this.cameraRig&&this.venue&&(this.cameraRig.setRoomBounds(this.venue.getRoomBounds()),this.cameraRig.setNamedCameras(t.cameras??[])),this.setupTools&&(this.setupTools.setVenueContext(t.room,t.trusses),this.syncSetupAttachment())}fallbackTo2DOnFailure(t){this.tier="lite",this.contextLost=!0,this.picker?.setEnabled(!1),this.canvas3d.style.display="none",this.labelsEl&&(this.labelsEl.style.display="none"),this.fallback2d.show(t),this.bridge.sendError(t)}applyTier(t){if(this.tier=t,!this.renderer||!this.lightSystem||!this.beams||!this.post)return;let e=Math.min(window.devicePixelRatio||1,Tc[t]);this.renderer.setPixelRatio(e);let i=this.canvas3d.getBoundingClientRect(),s=Math.max(1,i.width||window.innerWidth),r=Math.max(1,i.height||window.innerHeight);this.renderer.setSize(s,r,!1);let o=Math.max(2,Math.floor(s*e)),a=Math.max(2,Math.floor(r*e));this.lightSystem.setTier(t),this.beams.setTier(t),this.post.setTier(t,o,a),this.post.setExposure(this.exposure),this.updateHudActiveButtons()}getEffectiveFpsCap(){return this.fpsCapOverride!==null?this.fpsCapOverride:Xx[this.tier]}onWindowResize(){if(!this.active){this.pendingResize=!0;return}this.handleResize()}handleResize(){if(this.pendingResize=!1,this.fallback2d.isActive()&&this.fallback2d.resize(),!this.renderer||!this.cameraRig||!this.post)return;let t=this.canvas3d.getBoundingClientRect(),e=Math.max(1,t.width||window.innerWidth),i=Math.max(1,t.height||window.innerHeight),s=Math.min(window.devicePixelRatio||1,Tc[this.tier]);this.renderer.setPixelRatio(s),this.renderer.setSize(e,i,!1),this.cameraRig.resize(e,i),this.post.resize(Math.floor(e*s),Math.floor(i*s))}handleInbound(t){switch(t.type){case"active.set":{if(t.active===this.active)return;this.active=t.active,this.stream.setActive(this.active),this.picker?.setEnabled(this.active&&!this.contextLost),this.active?(this.pendingResize&&this.handleResize(),this.startLoop()):this.stopLoop(),this.updateHudActiveButtons();break}case"view.options":{if(t.tier!==void 0){let e=t.tier==="auto"?td(this.caps):t.tier;this.applyTier(e)}t.fpsCap!==void 0&&(this.fpsCapOverride=t.fpsCap),t.haze!==void 0&&(this.haze=t.haze,this.beams?.setHaze(this.haze)),t.ambient!==void 0&&(this.ambient=t.ambient,this.venue?.setAmbient(this.ambient)),t.exposure!==void 0&&(this.exposure=t.exposure,this.post?.setExposure(this.exposure)),t.labelMode!==void 0?(this.labelMode=t.labelMode,this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(this.labelMode!=="off")):t.labels!==void 0&&(this.labelMode=t.labels?"name":"off",this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(t.labels)),t.lineMode!==void 0&&(this.lineMode=t.lineMode,this.beams?.setLineMode(this.lineMode)),this.updateHudActiveButtons();break}case"camera.preset":{this.applyCameraPreset(t.name);break}case"select.set":{this.selectedIds=t.ids,this.rig?.setSelection(t.ids),this.fallback2d.setSelection(t.ids),this.syncSetupAttachment();break}case"mode.set":{this.mode=t.mode;let e=this.mode==="setup";this.venue?.setSetupMode(e),this.rig?.setSetupMode(e),this.setupTools?.setMode(this.mode),this.syncSetupAttachment(),this.updateHudActiveButtons();break}case"tool.set":{this.tool=t.tool,this.setupTools?.setTool(this.tool),this.syncSetupAttachment(),this.updateHudActiveButtons();break}case"scene.load":{this.useMockAnimation=!1,t.envelope?this.loadScene(vc(t.envelope),!0):t.scene&&this.loadScene(t.scene,!0);break}case"scene.patch":{t.room&&(this.currentSceneSpec={...this.currentSceneSpec,room:{...this.currentSceneSpec.room,...t.room}},this.loadScene(this.currentSceneSpec,!1)),t.fixtures&&t.fixtures.length>0&&(this.rig?.applyPosePatches(t.fixtures),this.fallback2d.setScene(this.currentSceneSpec),this.lightSystem?.shadowAtlas.invalidateAll());break}case"preview.ghost":{this.setupTools?.setPreviewGhosts(t.items);break}case"stream.open":{this.useMockAnimation=!1,this.stream.open(t.streamPath);break}case"stream.close":{this.stream.close();break}}}syncSetupAttachment(){if(!(!this.setupTools||!this.rig))if(this.mode==="setup"&&this.selectedIds.length===1){let t=this.rig.byKey.get($e(this.selectedIds[0]))??null;this.setupTools.attachFixture(t)}else this.setupTools.attachFixture(null)}applyCameraPreset(t){if(this.cameraRig){if(t==="home"||t==="top"||t==="front"||t==="side"||t==="fit"){let e;if(t==="fit"&&this.rig)if(this.selectedIds.length>0){e=[];for(let i of this.selectedIds){let s=this.rig.byKey.get($e(i));s&&e.push(s.root)}}else e=this.rig.getPickableObjects();this.cameraRig.applyPreset(t,!0,e);return}this.cameraRig.applyNamedCamera(t,!0)}}handleFixturePicked(t,e,i){if(this.bridge.send({type:"pick.fixture",fixtureId:t,member:e,additive:i}),this.lastPickedLabel=`${t}#${e}`,this.hostMode==="standalone"){let s=`${t}:${e}`;if(i){let r=this.selectedIds.some(o=>$e(o)===s);this.selectedIds=r?this.selectedIds.filter(o=>$e(o)!==s):[...this.selectedIds,{fixtureId:t,member:e}]}else this.selectedIds=[{fixtureId:t,member:e}];this.rig?.setSelection(this.selectedIds),this.fallback2d.setSelection(this.selectedIds),this.syncSetupAttachment()}}handleContextLost(t){this.contextLost||(this.contextLost=!0,this.picker?.setEnabled(!1),this.canvas3d.style.display="none",this.labelsEl&&(this.labelsEl.style.display="none"),this.fallback2d.show(t),this.bridge.send({type:"contextLost"}))}handleContextRestored(){if(this.contextLost){if(this.contextLost=!1,this.picker?.setEnabled(this.active),this.fallback2d.hide(),this.canvas3d.style.display="block",this.labelsEl&&(this.labelsEl.style.display="block"),this.lightSystem?.shadowAtlas.invalidateAll(),this.renderer&&this.post){let t=Math.min(window.devicePixelRatio||1,Tc[this.tier]),e=this.canvas3d.getBoundingClientRect(),i=Math.max(1,e.width||window.innerWidth),s=Math.max(1,e.height||window.innerHeight);this.post.forceRebuild(Math.floor(i*t),Math.floor(s*t))}this.applyTier(this.tier)}}triggerTestContextLoss(){if(!this.renderer){this.handleContextLost("Simulated GPU context loss");return}let e=this.renderer.getContext().getExtension("WEBGL_lose_context");e?e.loseContext():this.handleContextLost("Simulated GPU context loss")}startLoop(){if(!this.active||this.rafId!==null)return;let t=performance.now();this.lastTickMs=t,this.lastRenderMs=0,this.perfWindowStartMs=t,this.perfFrameCount=0,this.perfFrameTimes.length=0;let e=i=>{if(!this.active){this.rafId=null;return}this.rafId=window.requestAnimationFrame(e);let s=this.getEffectiveFpsCap();if(s>0&&this.lastRenderMs>0){let l=1e3/s;if(i-this.lastRenderMs<l-1.5)return}let r=Math.min(.1,Math.max(.001,(i-this.lastTickMs)*.001));this.lastTickMs=i,this.lastRenderMs=i,this.elapsedSec+=r;let o=performance.now();try{this.renderFrame(r)}catch(l){this.fallbackTo2DOnFailure(`3D render error: ${l instanceof Error?l.message:String(l)}`)}let a=performance.now()-o;this.perfFrameCount++,this.perfFrameTimes.push(a);let c=i-this.perfWindowStartMs;c>=1e3&&this.emitPerf(c,i)};this.rafId=window.requestAnimationFrame(e)}stopLoop(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null)}pullDynamicStates(){let t=this.stream.takeLatestSnapshot();if(t){let e=this.currentSceneSpec.fixtures,i=this.currentSceneSpec.modelsById;for(let s of t.records){let r=e[s.slotIndex];if(!r)continue;let o=r.modelId?i?.get(r.modelId):void 0,a=Gu(s,o,t.header.clockMs);this.liveStates.set($e(r),a)}return this.liveStates}return this.useMockAnimation&&this.mockAnimator?this.mockAnimator.update(this.elapsedSec):this.liveStates}renderFrame(t){let e=this.pullDynamicStates();if(this.contextLost||!this.renderer||!this.scene){this.fallback2d.render(e),this.lastDrawCalls=0;return}if(this.rig&&this.rig.update(t,e,!1),this.cameraRig&&this.cameraRig.update(t),this.renderer.info.reset(),this.lightSystem&&this.rig&&this.venue&&this.beams){let i=[this.beams.group,this.rig.group];this.setupTools&&i.push(this.setupTools.group),this.lightSystem.update(this.renderer,this.scene,this.rig.getVisibleFixtures(),this.venue.sceneVersion,i,this.lineMode),this.beams.update(this.lightSystem.activeSlots,this.elapsedSec)}if(this.post&&this.cameraRig&&this.beams&&this.post.render(this.renderer,this.scene,this.cameraRig.camera,this.beams),this.lastDrawCalls=this.renderer.info.render.calls,this.rig&&this.cameraRig){let i=this.canvas3d.getBoundingClientRect();this.rig.updateLabels(this.cameraRig.camera,i.width,i.height)}}emitPerf(t,e){let i=Number((this.perfFrameCount*1e3/t).toFixed(1)),s=this.perfFrameTimes.slice().sort((c,l)=>c-l),r=Number(ed(s,.5).toFixed(2)),o=Number(ed(s,.95).toFixed(2)),a={type:"perf",fps:i,frameMsP50:r,frameMsP95:o,tier:this.tier,drawCalls:this.lastDrawCalls};if(this.lastPerf=a,this.bridge.send(a),this.hudMetaEl){let c=this.useMockAnimation?this.mockAnimator?.getCurrentPhaseName()??"Mock":this.stream.getSourceName(),l=this.getEffectiveFpsCap();this.hudMetaEl.textContent=`FPS: ${a.fps} (cap ${l===0?"off":l}) | p50: ${a.frameMsP50} ms | p95: ${a.frameMsP95} ms
Tier: ${a.tier} | Draws: ${a.drawCalls} | Mode: ${this.mode}
Look: ${c} | Pick: ${this.lastPickedLabel}`}this.perfWindowStartMs=e,this.perfFrameCount=0,this.perfFrameTimes.length=0}buildStandaloneHud(){let t=this.hudEl;if(!t)return;t.style.display="flex",t.innerHTML="";let e=document.createElement("div");e.className="hud-title",e.textContent="SX 3D Visualiser (Standalone Test)",t.appendChild(e),this.hudMetaEl=document.createElement("div"),this.hudMetaEl.className="hud-meta",this.hudMetaEl.style.whiteSpace="pre-line",this.hudMetaEl.textContent="Starting...",t.appendChild(this.hudMetaEl);let i=document.createElement("div");i.className="hud-row";for(let _ of["lite","balanced","ultra"]){let E=document.createElement("button");E.className="hud-btn",E.dataset.tier=_,E.textContent=_.toUpperCase(),E.onclick=()=>this.applyTier(_),i.appendChild(E)}t.appendChild(i);let s=document.createElement("div");s.className="hud-row";for(let _ of["home","top","front","side","fit"]){let E=document.createElement("button");E.className="hud-btn",E.textContent=_[0].toUpperCase()+_.slice(1),E.onclick=()=>this.applyCameraPreset(_),s.appendChild(E)}t.appendChild(s);let r=document.createElement("div");r.className="hud-row";let o=document.createElement("button");o.className="hud-btn",o.dataset.toggle="setup",o.textContent="Setup Mode",o.onclick=()=>{let _=this.mode==="live"?"setup":"live";this.handleInbound({type:"mode.set",mode:_}),_==="setup"&&this.tool==="select"&&this.handleInbound({type:"tool.set",tool:"move"})},r.appendChild(o);for(let _ of["select","move","rotate"]){let E=document.createElement("button");E.className="hud-btn",E.dataset.tool=_,E.textContent=_[0].toUpperCase()+_.slice(1),E.onclick=()=>this.handleInbound({type:"tool.set",tool:_}),r.appendChild(E)}t.appendChild(r);let a=document.createElement("div");a.className="hud-row";let c=document.createElement("button");c.className="hud-btn",c.dataset.toggle="labels",c.textContent="Labels",c.onclick=()=>{this.labelMode=this.labelMode==="off"?"name":"off",this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(this.labelMode!=="off"),this.updateHudActiveButtons()},a.appendChild(c);let l=document.createElement("button");l.className="hud-btn",l.dataset.toggle="line",l.textContent="Lines",l.onclick=()=>{this.lineMode=!this.lineMode,this.beams?.setLineMode(this.lineMode),this.updateHudActiveButtons()},a.appendChild(l);let d=document.createElement("button");d.className="hud-btn",d.dataset.toggle="pause",d.textContent="Pause",d.onclick=()=>{this.handleInbound({type:"active.set",active:!this.active})},a.appendChild(d);let h=document.createElement("button");h.className="hud-btn",h.textContent="Test 2D",h.onclick=()=>this.triggerTestContextLoss(),a.appendChild(h),t.appendChild(a);let u=document.createElement("div");u.className="hud-row";let f=document.createElement("button");f.className="hud-btn active",f.dataset.phase="auto",f.textContent="Auto",f.onclick=()=>{this.mockAnimator?.setPinnedPhase(null),this.updateHudActiveButtons()},u.appendChild(f),Ia.forEach((_,E)=>{let M=document.createElement("button");M.className="hud-btn",M.dataset.phase=String(E),M.textContent=String(E+1),M.title=_,M.onclick=()=>{this.mockAnimator?.setPinnedPhase(E),this.updateHudActiveButtons()},u.appendChild(M)}),t.appendChild(u);let g=document.createElement("label");g.className="hud-slider",g.innerHTML="<span>Haze</span>";let v=document.createElement("input");v.type="range",v.min="0",v.max="1",v.step="0.02",v.value=String(this.haze),v.oninput=()=>{this.haze=Number(v.value),this.beams?.setHaze(this.haze)},g.appendChild(v),t.appendChild(g);let m=document.createElement("label");m.className="hud-slider",m.innerHTML="<span>Ambient</span>";let p=document.createElement("input");p.type="range",p.min="0",p.max="1",p.step="0.02",p.value=String(this.ambient),p.oninput=()=>{this.ambient=Number(p.value),this.venue?.setAmbient(this.ambient)},m.appendChild(p),t.appendChild(m),this.updateHudActiveButtons()}updateHudActiveButtons(){if(!this.hudEl)return;let t=this.hudEl.querySelectorAll(".hud-btn");for(let e of t)e.dataset.tier?e.classList.toggle("active",e.dataset.tier===this.tier):e.dataset.tool?e.classList.toggle("active",e.dataset.tool===this.tool):e.dataset.toggle==="setup"?e.classList.toggle("active",this.mode==="setup"):e.dataset.toggle==="labels"?e.classList.toggle("active",this.labelMode!=="off"):e.dataset.toggle==="line"?e.classList.toggle("active",this.lineMode):e.dataset.toggle==="pause"&&(e.classList.toggle("active",!this.active),e.textContent=this.active?"Pause":"Resume")}};window.addEventListener("DOMContentLoaded",()=>{new Ac});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
