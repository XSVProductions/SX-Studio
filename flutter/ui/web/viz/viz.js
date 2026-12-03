"use strict";(()=>{var pm=Object.defineProperty;var fm=(r,e,t)=>e in r?pm(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var M=(r,e,t)=>fm(r,typeof e!="symbol"?e+"":e,t);var is={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ns={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Wd=0,sh=1,Xd=2;var ao=1,qd=2,fr=3,ji=0,bi=1,Et=2,Ts=0,fn=1,Wi=2,rh=3,oh=4,Yd=5;var Rs=100,jd=101,Zd=102,Kd=103,$d=104,Jd=200,Qd=201,ep=202,tp=203,ah=204,lh=205,ip=206,np=207,sp=208,rp=209,op=210,ap=211,lp=212,cp=213,hp=214,aa=0,la=1,ca=2,Js=3,ha=4,ua=5,da=6,pa=7,La=0,up=1,dp=2,Bi=0,ch=1,hh=2,uh=3,dh=4,ph=5,lo=6,fh=7,Xc="attached",pp="detached",mh=300,As=301,mr=302,Da=303,Fa=304,kt=1e3,Ft=1001,Qs=1002,gt=1003,Na=1004;var Cs=1005;var Ve=1006,gr=1007;var Mi=1008;var fi=1009,gh=1010,xh=1011,xr=1012,Ba=1013,Ii=1014,Jt=1015,si=1016,Ha=1017,Ua=1018,Ps=1020,vh=35902,yh=35899,bh=1021,Mh=1022,At=1023,ki=1026,kn=1027,Oa=1028,ka=1029,ss=1030,za=1031;var Ga=1033,co=33776,ho=33777,uo=33778,po=33779,Va=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,ja=37492,Za=37496,Ka=37488,$a=37489,fo=37490,Ja=37491,Qa=37808,el=37809,tl=37810,il=37811,nl=37812,sl=37813,rl=37814,ol=37815,al=37816,ll=37817,cl=37818,hl=37819,ul=37820,dl=37821,pl=36492,fl=36494,ml=36495,gl=36283,xl=36284,mo=36285,vl=36286;var ys=2300,bs=2301,ra=2302,qc=2303,Yc=2400,jc=2401,Zc=2402,fp=2500;var _h=0,go=1,vr=2,yl=3200;var xo=0,mp=1,ln="",Ze="srgb",Nt="srgb-linear",Hr="linear",_t="srgb";var oa=7680;var gp=519,xp=512,vp=513,yp=514,Eh=515,bp=516,Mp=517,Sh=518,wh=519,Th=35044,Zi=35048;var vo="300 es",Yi=2e3,er=2001;function mm(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function gm(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function tr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function _p(){let r=tr("canvas");return r.style.display="block",r}var id={},ir=null;function Ur(...r){let e="THREE."+r.shift();ir?ir("log",e,...r):console.log(e,...r)}function Ep(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ne(...r){r=Ep(r);let e="THREE."+r.shift();if(ir)ir("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function ze(...r){r=Ep(r);let e="THREE."+r.shift();if(ir)ir("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function vs(...r){let e=r.join(" ");e in id||(id[e]=!0,Ne(...r))}function Sp(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var wp={[aa]:aa,[ca]:da,[ha]:ha,[Js]:ua,[la]:la,[da]:ca,[pa]:pa,[ua]:Js},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,e);e.target=null}}},Si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nd=1234567,Nr=Math.PI/180,Ms=180/Math.PI;function mn(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Si[r&255]+Si[r>>8&255]+Si[r>>16&255]+Si[r>>24&255]+"-"+Si[e&255]+Si[e>>8&255]+"-"+Si[e>>16&15|64]+Si[e>>24&255]+"-"+Si[t&63|128]+Si[t>>8&255]+"-"+Si[t>>16&255]+Si[t>>24&255]+Si[i&255]+Si[i>>8&255]+Si[i>>16&255]+Si[i>>24&255]).toLowerCase()}function it(r,e,t){return Math.max(e,Math.min(t,r))}function Rh(r,e){return(r%e+e)%e}function xm(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)}function vm(r,e,t){return r!==e?(t-r)/(e-r):0}function Br(r,e,t){return(1-t)*r+t*e}function ym(r,e,t,i){return Br(r,e,1-Math.exp(-t*i))}function bm(r,e=1){return e-Math.abs(Rh(r,e*2)-e)}function Mm(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function _m(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function Em(r,e){return r+Math.floor(Math.random()*(e-r+1))}function Sm(r,e){return r+Math.random()*(e-r)}function wm(r){return r*(.5-Math.random())}function Tm(r){r!==void 0&&(nd=r);let e=nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rm(r){return r*Nr}function Am(r){return r*Ms}function Cm(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function Pm(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Ah(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Im(r,e,t,i,n){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),f=o((i-e)/2);switch(n){case"XYX":r.set(a*u,l*h,l*d,a*c);break;case"YZY":r.set(l*d,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*d,a*u,a*c);break;case"XZX":r.set(a*u,l*f,l*p,a*c);break;case"YXY":r.set(l*p,a*u,l*f,a*c);break;case"ZYZ":r.set(l*f,l*p,a*u,a*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function bl(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ch(r,e){if(e.constructor===Float32Array)return r;let t=bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Ph(r,e){if(e.constructor===Float32Array)return r;let t=bl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}var He={DEG2RAD:Nr,RAD2DEG:Ms,generateUUID:mn,clamp:it,euclideanModulo:Rh,mapLinear:xm,inverseLerp:vm,lerp:Br,damp:ym,pingpong:bm,smoothstep:Mm,smootherstep:_m,randInt:Em,randFloat:Sm,randFloatSpread:wm,seededRandom:Tm,degToRad:Rm,radToDeg:Am,isPowerOfTwo:Cm,ceilPowerOfTwo:Pm,floorPowerOfTwo:Ah,setQuaternionFromProperEuler:Im,normalize:Ph,denormalize:Ch},Nh=class Nh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*n+e.x,this.y=s*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nh.prototype.isVector2=!0;var Re=Nh,Je=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,o,a){let l=i[n+0],c=i[n+1],u=i[n+2],h=i[n+3],d=s[o+0],p=s[o+1],f=s[o+2],v=s[o+3];if(h!==v||l!==d||c!==p||u!==f){let m=l*d+c*p+u*f+h*v;m<0&&(d=-d,p=-p,f=-f,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S,l=l*g+d*a,c=c*g+p*a,u=u*g+f*a,h=h*g+v*a}else{l=l*g+d*a,c=c*g+p*a,u=u*g+f*a,h=h*g+v*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],u=i[n+3],h=s[o],d=s[o+1],p=s[o+2],f=s[o+3];return e[t]=a*f+u*h+l*p-c*d,e[t+1]=l*f+u*d+c*h-a*p,e[t+2]=c*f+u*p+a*d-l*h,e[t+3]=u*f-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(n/2),h=a(s/2),d=l(i/2),p=l(n/2),f=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h-d*p*f;break;case"YXZ":this._x=d*u*h+c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h+d*p*f;break;case"ZXY":this._x=d*u*h-c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h-d*p*f;break;case"ZYX":this._x=d*u*h-c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h+d*p*f;break;case"YZX":this._x=d*u*h+c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h-d*p*f;break;case"XZY":this._x=d*u*h-c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h+d*p*f;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-n)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(n+o)/p,this._z=(s+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(n+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-n)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+n*c-s*l,this._y=n*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-n*a,this._w=o*u-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bh=class Bh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*n-a*i),u=2*(a*t-s*n),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=n+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bh.prototype.isVector3=!0;var P=Bh,Mc=new P,sd=new Je,Hh=class Hh{constructor(e,t,i,n,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c)}set(e,t,i,n,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=n,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],f=i[8],v=n[0],m=n[3],g=n[6],y=n[1],S=n[4],_=n[7],T=n[2],E=n[5],x=n[8];return s[0]=o*v+a*y+l*T,s[3]=o*m+a*S+l*E,s[6]=o*g+a*_+l*x,s[1]=c*v+u*y+h*T,s[4]=c*m+u*S+h*E,s[7]=c*g+u*_+h*x,s[2]=d*v+p*y+f*T,s[5]=d*m+p*S+f*E,s[8]=d*g+p*_+f*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+n*s*c-n*o*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,p=c*s-o*l,f=t*h+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=h*v,e[1]=(n*c-u*i)*v,e[2]=(a*i-n*o)*v,e[3]=d*v,e[4]=(u*t-n*l)*v,e[5]=(n*s-a*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-n*c,n*l,-n*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_c.makeScale(e,t)),this}rotate(e){return vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_c.makeRotation(-e)),this}translate(e,t){return vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_c.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hh.prototype.isMatrix3=!0;var We=Hh,_c=new We,rd=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),od=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lm(){let r={enabled:!0,workingColorSpace:Nt,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(n.r=An(n.r),n.g=An(n.g),n.b=An(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(n.r=$s(n.r),n.g=$s(n.g),n.b=$s(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ln?Hr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Nt]:{primaries:e,whitePoint:i,transfer:Hr,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:rd,fromXYZ:od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),r}var rt=Lm();function An(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $s(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Hs,fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hs===void 0&&(Hs=tr("canvas")),Hs.width=e.width,Hs.height=e.height;let n=Hs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Hs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=An(s[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(An(t[i]/255)*255):t[i]=An(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dm=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=mn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Ec(n[o].image)):s.push(Ec(n[o]))}else s=Ec(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ec(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?fa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var Fm=0,Sc=new P,Wt=class r extends sn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=Ft,n=Ft,s=Ve,o=Mi,a=At,l=fi,c=r.DEFAULT_ANISOTROPY,u=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=mn(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kt:e.x=e.x-Math.floor(e.x);break;case Ft:e.x=e.x<0?0:1;break;case Qs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kt:e.y=e.y-Math.floor(e.y);break;case Ft:e.y=e.y<0?0:1;break;case Qs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=mh;Wt.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(p+1)/2,T=(g+1)/2,E=(u+d)/4,x=(h+v)/4,b=(f+m)/4;return S>_&&S>T?S<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(S),n=E/i,s=x/i):_>T?_<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(_),i=E/n,s=b/n):T<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(T),i=x/s,n=b/s),this.set(i,n,s,t),this}let y=Math.sqrt((m-f)*(m-f)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var pt=Uh,ma=class extends sn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new Wt({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xt=class extends ma{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Or=class extends Wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=gt,this.minFilter=gt,this.wrapR=Ft,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends Wt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=gt,this.minFilter=gt,this.wrapR=Ft,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ia=class Ia{constructor(e,t,i,n,s,o,a,l,c,u,h,d,p,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c,u,h,d,p,f,v,m)}set(e,t,i,n,s,o,a,l,c,u,h,d,p,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ia().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Us.setFromMatrixColumn(e,0).length(),s=1/Us.setFromMatrixColumn(e,1).length(),o=1/Us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=o*u,p=o*h,f=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+f*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=f+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,f=c*u,v=c*h;t[0]=d+v*a,t[4]=f*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-f,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,f=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=f+p*a,t[1]=p+f*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*h,f=a*u,v=a*h;t[0]=l*u,t[4]=f*c-p,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=p*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,f=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=f*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+f,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,p=o*c,f=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=p*h-f,t[2]=f*h-p,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nm,e,Bm)}lookAt(e,t,i){let n=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),Wn.crossVectors(i,Ui),Wn.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),Wn.crossVectors(i,Ui)),Wn.normalize(),Fo.crossVectors(Ui,Wn),n[0]=Wn.x,n[4]=Fo.x,n[8]=Ui.x,n[1]=Wn.y,n[5]=Fo.y,n[9]=Ui.y,n[2]=Wn.z,n[6]=Fo.z,n[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],f=i[2],v=i[6],m=i[10],g=i[14],y=i[3],S=i[7],_=i[11],T=i[15],E=n[0],x=n[4],b=n[8],C=n[12],A=n[1],L=n[5],F=n[9],O=n[13],I=n[2],N=n[6],B=n[10],G=n[14],Z=n[3],k=n[7],W=n[11],K=n[15];return s[0]=o*E+a*A+l*I+c*Z,s[4]=o*x+a*L+l*N+c*k,s[8]=o*b+a*F+l*B+c*W,s[12]=o*C+a*O+l*G+c*K,s[1]=u*E+h*A+d*I+p*Z,s[5]=u*x+h*L+d*N+p*k,s[9]=u*b+h*F+d*B+p*W,s[13]=u*C+h*O+d*G+p*K,s[2]=f*E+v*A+m*I+g*Z,s[6]=f*x+v*L+m*N+g*k,s[10]=f*b+v*F+m*B+g*W,s[14]=f*C+v*O+m*G+g*K,s[3]=y*E+S*A+_*I+T*Z,s[7]=y*x+S*L+_*N+T*k,s[11]=y*b+S*F+_*B+T*W,s[15]=y*C+S*O+_*G+T*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],f=e[3],v=e[7],m=e[11],g=e[15],y=l*p-c*d,S=a*p-c*h,_=a*d-l*h,T=o*p-c*u,E=o*d-l*u,x=o*h-a*u;return t*(v*y-m*S+g*_)-i*(f*y-m*T+g*E)+n*(f*S-v*T+g*x)-s*(f*_-v*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+n*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],y=t*a-i*o,S=t*l-n*o,_=t*c-s*o,T=i*l-n*a,E=i*c-s*a,x=n*c-s*l,b=u*v-h*f,C=u*m-d*f,A=u*g-p*f,L=h*m-d*v,F=h*g-p*v,O=d*g-p*m,I=y*O-S*F+_*L+T*A-E*C+x*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return e[0]=(a*O-l*F+c*L)*N,e[1]=(n*F-i*O-s*L)*N,e[2]=(v*x-m*E+g*T)*N,e[3]=(d*E-h*x-p*T)*N,e[4]=(l*A-o*O-c*C)*N,e[5]=(t*O-n*A+s*C)*N,e[6]=(m*_-f*x-g*S)*N,e[7]=(u*x-d*_+p*S)*N,e[8]=(o*F-a*A+c*b)*N,e[9]=(i*A-t*F-s*b)*N,e[10]=(f*E-v*_+g*y)*N,e[11]=(h*_-u*E-p*y)*N,e[12]=(a*C-o*L-l*b)*N,e[13]=(t*L-i*C+n*b)*N,e[14]=(v*S-f*T-m*y)*N,e[15]=(u*T-h*S+d*y)*N,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,u*a+i,u*l-n*o,0,c*l-n*a,u*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,o){return this.set(1,i,s,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,p=s*u,f=s*h,v=o*u,m=o*h,g=a*h,y=l*c,S=l*u,_=l*h,T=i.x,E=i.y,x=i.z;return n[0]=(1-(v+g))*T,n[1]=(p+_)*T,n[2]=(f-S)*T,n[3]=0,n[4]=(p-_)*E,n[5]=(1-(d+g))*E,n[6]=(m+y)*E,n[7]=0,n[8]=(f+S)*x,n[9]=(m-y)*x,n[10]=(1-(d+v))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Us.set(n[0],n[1],n[2]).length(),a=Us.set(n[4],n[5],n[6]).length(),l=Us.set(n[8],n[9],n[10]).length();s<0&&(o=-o),en.copy(this);let c=1/o,u=1/a,h=1/l;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=u,en.elements[5]*=u,en.elements[6]*=u,en.elements[8]*=h,en.elements[9]*=h,en.elements[10]*=h,t.setFromRotationMatrix(en),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,n,s,o,a=Yi,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n),f,v;if(l)f=s/(o-s),v=o*s/(o-s);else if(a===Yi)f=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===er)f=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,o,a=Yi,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n),f,v;if(l)f=1/(o-s),v=o/(o-s);else if(a===Yi)f=-2/(o-s),v=-(o+s)/(o-s);else if(a===er)f=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ia.prototype.isMatrix4=!0;var Fe=Ia,Us=new P,en=new Fe,Nm=new P(0,0,0),Bm=new P(1,1,1),Wn=new P,Fo=new P,Ui=new P,ad=new Fe,ld=new Je,Di=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],u=n[9],h=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ad,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ld.setFromEuler(this),this.setFromQuaternion(ld,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hm=0,cd=new P,Os=new Je,Mn=new Fe,No=new P,Tr=new P,Um=new P,Om=new Je,hd=new P(1,0,0),ud=new P(0,1,0),dd=new P(0,0,1),pd={type:"added"},km={type:"removed"},ks={type:"childadded",child:null},wc={type:"childremoved",child:null},ft=class r extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new P,t=new Di,i=new Je,n=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Fe},normalMatrix:{value:new We}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(hd,e)}rotateY(e){return this.rotateOnAxis(ud,e)}rotateZ(e){return this.rotateOnAxis(dd,e)}translateOnAxis(e,t){return cd.copy(e).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hd,e)}translateY(e){return this.translateOnAxis(ud,e)}translateZ(e){return this.translateOnAxis(dd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?No.copy(e):No.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(Tr,No,this.up):Mn.lookAt(No,Tr,this.up),this.quaternion.setFromRotationMatrix(Mn),n&&(Mn.extractRotation(n.matrixWorld),Os.setFromRotationMatrix(Mn),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pd),ks.child=e,this.dispatchEvent(ks),ks.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pd),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));n.material=a}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),f=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ft.DEFAULT_UP=new P(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pe=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},zm={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Pe;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Tp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Tc(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ce=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=rt.workingColorSpace){if(e=Rh(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Tc(o,s,e+1/3),this.g=Tc(o,s,e),this.b=Tc(o,s,e-1/3)}return rt.colorSpaceToWorking(this,n),this}setStyle(e,t=Ze){function i(s){s!==void 0&&parseFloat(s)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ze){let i=Tp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=An(e.r),this.g=An(e.g),this.b=An(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ze){return rt.workingToColorSpace(wi.copy(this),e),Math.round(it(wi.r*255,0,255))*65536+Math.round(it(wi.g*255,0,255))*256+Math.round(it(wi.b*255,0,255))}getHexString(e=Ze){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(wi.copy(this),t);let i=wi.r,n=wi.g,s=wi.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(n-s)/h+(n<s?6:0);break;case n:l=(s-i)/h+2;break;case s:l=(i-n)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=Ze){rt.workingToColorSpace(wi.copy(this),e);let t=wi.r,i=wi.g,n=wi.b;return e!==Ze?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Bo);let i=Br(Xn.h,Bo.h,t),n=Br(Xn.s,Bo.s,t),s=Br(Xn.l,Bo.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new ce;ce.NAMES=Tp;var kr=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ce(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rn=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},tn=new P,_n=new P,Rc=new P,En=new P,zs=new P,Gs=new P,fd=new P,Ac=new P,Cc=new P,Pc=new P,Ic=new pt,Lc=new pt,Dc=new pt,Kn=class r{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),tn.subVectors(e,t),n.cross(tn);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){tn.subVectors(n,t),_n.subVectors(i,t),Rc.subVectors(e,t);let o=tn.dot(tn),a=tn.dot(_n),l=tn.dot(Rc),c=_n.dot(_n),u=_n.dot(Rc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,f=(o*u-a*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,i,n,s,o,a,l){return this.getBarycoord(e,t,i,n,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,En.x),l.addScaledVector(o,En.y),l.addScaledVector(a,En.z),l)}static getInterpolatedAttribute(e,t,i,n,s,o){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(e,t),Lc.fromBufferAttribute(e,i),Dc.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Ic,s.x),o.addScaledVector(Lc,s.y),o.addScaledVector(Dc,s.z),o}static isFrontFacing(e,t,i,n){return tn.subVectors(i,t),_n.subVectors(e,t),tn.cross(_n).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),tn.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,o,a;zs.subVectors(n,i),Gs.subVectors(s,i),Ac.subVectors(e,i);let l=zs.dot(Ac),c=Gs.dot(Ac);if(l<=0&&c<=0)return t.copy(i);Cc.subVectors(e,n);let u=zs.dot(Cc),h=Gs.dot(Cc);if(u>=0&&h<=u)return t.copy(n);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(zs,o);Pc.subVectors(e,s);let p=zs.dot(Pc),f=Gs.dot(Pc);if(f>=0&&p<=f)return t.copy(s);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(i).addScaledVector(Gs,a);let m=u*f-p*h;if(m<=0&&h-u>=0&&p-f>=0)return fd.subVectors(s,n),a=(h-u)/(h-u+(p-f)),t.copy(n).addScaledVector(fd,a);let g=1/(m+v+d);return o=v*g,a=d*g,t.copy(i).addScaledVector(zs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,nn):nn.fromBufferAttribute(s,o),nn.applyMatrix4(e.matrixWorld),this.expandByPoint(nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ho.copy(i.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let n=e.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,nn),nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),Uo.subVectors(this.max,Rr),Vs.subVectors(e.a,Rr),Ws.subVectors(e.b,Rr),Xs.subVectors(e.c,Rr),qn.subVectors(Ws,Vs),Yn.subVectors(Xs,Ws),fs.subVectors(Vs,Xs);let t=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-fs.z,fs.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,fs.z,0,-fs.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-fs.y,fs.x,0];return!Fc(t,Vs,Ws,Xs,Uo)||(t=[1,0,0,0,1,0,0,0,1],!Fc(t,Vs,Ws,Xs,Uo))?!1:(Oo.crossVectors(qn,Yn),t=[Oo.x,Oo.y,Oo.z],Fc(t,Vs,Ws,Xs,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sn=[new P,new P,new P,new P,new P,new P,new P,new P],nn=new P,Ho=new vi,Vs=new P,Ws=new P,Xs=new P,qn=new P,Yn=new P,fs=new P,Rr=new P,Uo=new P,Oo=new P,ms=new P;function Fc(r,e,t,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){ms.fromArray(r,s);let a=n.x*Math.abs(ms.x)+n.y*Math.abs(ms.y)+n.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),u=i.dot(ms);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Rn=Gm();function Gm(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,n[l]=-c-1,n[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,n[l]=13,n[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:o,offsetTable:a}}function Vm(r){Math.abs(r)>65504&&Ne("DataUtils.toHalfFloat(): Value out of range."),r=it(r,-65504,65504),Rn.floatView[0]=r;let e=Rn.uint32View[0],t=e>>23&511;return Rn.baseTable[t]+((e&8388607)>>Rn.shiftTable[t])}function Wm(r){let e=r>>10;return Rn.uint32View[0]=Rn.mantissaTable[Rn.offsetTable[e]+(r&1023)]+Rn.exponentTable[e],Rn.floatView[0]}var $n=class{static toHalfFloat(e){return Vm(e)}static fromHalfFloat(e){return Wm(e)}},Kt=new P,ko=new Re,Xm=0,vt=class extends sn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Th,this.updateRanges=[],this.gpuType=Jt,this.version=0,this._normalizationScale=e!==void 0?bl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ko.fromBufferAttribute(this,t),ko.applyMatrix3(e),this.setXY(t,ko.x,ko.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ph(e,this.array)}};var zr=class extends vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Gr=class extends vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ke=class extends vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},qm=new vi,Ar=new P,Nc=new P,Fi=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):qm.setFromPoints(e).getCenter(i);let n=0;for(let s=0,o=e.length;s<o;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);let t=Ar.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ar,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(Nc)),this.expandByPoint(Ar.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ym=0,qi=new Fe,Bc=new ft,qs=new P,Oi=new vi,Cr=new vi,ui=new P,$e=class r extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mm(e)?Gr:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qi.makeRotationFromQuaternion(e),this.applyMatrix4(qi),this}rotateX(e){return qi.makeRotationX(e),this.applyMatrix4(qi),this}rotateY(e){return qi.makeRotationY(e),this.applyMatrix4(qi),this}rotateZ(e){return qi.makeRotationZ(e),this.applyMatrix4(qi),this}translate(e,t,i){return qi.makeTranslation(e,t,i),this.applyMatrix4(qi),this}scale(e,t,i){return qi.makeScale(e,t,i),this.applyMatrix4(qi),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Oi.setFromBufferAttribute(s),this.morphTargetsRelative?(ui.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(ui),ui.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(ui)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let i=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(ui.addVectors(Oi.min,Cr.min),Oi.expandByPoint(ui),ui.addVectors(Oi.max,Cr.max),Oi.expandByPoint(ui)):(Oi.expandByPoint(Cr.min),Oi.expandByPoint(Cr.max))}Oi.getCenter(i);let n=0;for(let s=0,o=e.count;s<o;s++)ui.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(ui));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ui.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(e,c),ui.add(qs)),n=Math.max(n,i.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new P,l[C]=new P;let u=new P,h=new P,d=new P,p=new Re,f=new Re,v=new Re,m=new P,g=new P;function y(C,A,L){c[C]=c[A]=c[L]=1,u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,L),p.fromBufferAttribute(s,C),f.fromBufferAttribute(s,A),v.fromBufferAttribute(s,L),h.sub(u),d.sub(u),f.sub(p),v.sub(p);let F=1/(f.x*v.y-v.x*f.y);isFinite(F)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-f.y).multiplyScalar(F),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-v.x).multiplyScalar(F),a[C].add(m),a[A].add(m),a[L].add(m),l[C].add(g),l[A].add(g),l[L].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,A=S.length;C<A;++C){let L=S[C],F=L.start,O=L.count;for(let I=F,N=F+O;I<N;I+=3)y(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new P,T=new P,E=new P,x=new P;function b(C){E.fromBufferAttribute(n,C),x.copy(E);let A=a[C];_.copy(A),_.sub(E.multiplyScalar(E.dot(A))).normalize(),T.crossVectors(x,A);let F=T.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,F)}for(let C=0,A=i.count;C<A;++C)c[C]&&b(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new P,s=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(n,s),u.cross(h),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(n,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,f=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let g=0;g<u;g++)d[f++]=c[p++]}return new vt(d,u,h)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(n[l]=u,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let u=n[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Th,this.updateRanges=[],this.version=0,this.uuid=mn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=md(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=md(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function md(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=mn()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}var Ai=new P,ar=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?bl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ai.fromBufferAttribute(this,t),Ai.applyMatrix4(e),this.setXYZ(t,Ai.x,Ai.y,Ai.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ai.fromBufferAttribute(this,t),Ai.applyNormalMatrix(e),this.setXYZ(t,Ai.x,Ai.y,Ai.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ai.fromBufferAttribute(this,t),Ai.transformDirection(e),this.setXYZ(t,Ai.x,Ai.y,Ai.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ch(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ph(e,this.data.array)}},Hc=new P,jm=new P,Zm=new We,Ci=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Hc.subVectors(i,t).cross(jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Hc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zm.getNormalMatrix(e),n=this.coplanarPoint(Hc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Km=0,di=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=mn(),this.name="",this.type="Material",this.blending=fn,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=lh,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=n(e.textures),o=n(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wn=new P,Uc=new P,zo=new P,Go=new P,dn=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Uc.copy(e).add(t).multiplyScalar(.5),zo.copy(t).sub(e).normalize(),Go.copy(this.origin).sub(Uc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(zo),a=Go.dot(this.direction),l=-Go.dot(zo),c=Go.lengthSq(),u=Math.abs(1-o*o),h,d,p,f;if(u>0)if(h=o*l-a,d=o*a-l,f=s*u,h>=0)if(d>=-f)if(d<=f){let v=1/u;h*=v,d*=v,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-f?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=f?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(Uc).addScaledVector(zo,d),p}intersectSphere(e,t){if(e.radius<0)return null;wn.subVectors(e.center,this.origin);let i=wn.dot(this.direction),n=wn.dot(wn)-i*i,s=e.radius*e.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,i,n,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,f=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=i.x-o.x,y=i.y-o.y,S=i.z-o.z,_=Math.abs(l),T=Math.abs(c),E=Math.abs(u),x,b,C,A,L,F,O,I,N,B,G,Z;if(_>=T&&_>=E?(C=l,F=h,N=f,Z=g,l>=0?(x=c,b=u,A=d,L=p,O=v,I=m,B=y,G=S):(x=u,b=c,A=p,L=d,O=m,I=v,B=S,G=y)):T>=E?(C=c,F=d,N=v,Z=y,c>=0?(x=u,b=l,A=p,L=h,O=m,I=f,B=S,G=g):(x=l,b=u,A=h,L=p,O=f,I=m,B=g,G=S)):(C=u,F=p,N=m,Z=S,u>=0?(x=l,b=c,A=h,L=d,O=f,I=v,B=g,G=y):(x=c,b=l,A=d,L=h,O=v,I=f,B=y,G=g)),C===0)return null;let k=x/C,W=b/C,K=1/C,ne=A-k*F,xe=L-W*F,X=O-k*N,re=I-W*N,_e=B-k*Z,fe=G-W*Z,oe=_e*re-fe*X,se=ne*fe-xe*_e,st=X*xe-re*ne;if(n){if(oe<0||se<0||st<0)return null}else if((oe<0||se<0||st<0)&&(oe>0||se>0||st>0))return null;let Ae=oe+se+st;if(Ae===0)return null;let Xe=K*(oe*F+se*N+st*Z);return(Ae>0?Xe<0:Xe>0)?null:this.at(Xe/Ae,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=La,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gd=new Fe,gs=new dn,Vo=new Fi,xd=new P,Wo=new P,Xo=new P,qo=new P,Oc=new P,Yo=new P,vd=new P,jo=new P,U=class extends ft{constructor(e=new $e,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let a=this.morphTargetInfluences;if(s&&a){Yo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Oc.fromBufferAttribute(h,e),o?Yo.addScaledVector(Oc,u):Yo.addScaledVector(Oc.sub(t),u))}t.add(Yo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(s),gs.copy(e.ray).recast(e.near),!(Vo.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Vo,xd)===null||gs.origin.distanceToSquared(xd)>(e.far-e.near)**2))&&(gd.copy(s).invert(),gs.copy(e.ray).applyMatrix4(gd),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=o[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=S;_<T;_+=3){let E=a.getX(_),x=a.getX(_+1),b=a.getX(_+2);n=Zo(this,g,e,i,c,u,h,E,x,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let f=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let y=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);n=Zo(this,o,e,i,c,u,h,y,S,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=o[m.materialIndex],y=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=S;_<T;_+=3){let E=_,x=_+1,b=_+2;n=Zo(this,g,e,i,c,u,h,E,x,b),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){let y=m,S=m+1,_=m+2;n=Zo(this,o,e,i,c,u,h,y,S,_),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};function $m(r,e,t,i,n,s,o,a){let l;if(e.side===bi?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,e.side===ji,a),l===null)return null;jo.copy(a),jo.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(jo);return c<t.near||c>t.far?null:{distance:c,point:jo.clone(),object:r}}function Zo(r,e,t,i,n,s,o,a,l,c){r.getVertexPosition(a,Wo),r.getVertexPosition(l,Xo),r.getVertexPosition(c,qo);let u=$m(r,e,t,i,Wo,Xo,qo,vd);if(u){let h=new P;Kn.getBarycoord(vd,Wo,Xo,qo,h),n&&(u.uv=Kn.getInterpolatedAttribute(n,a,l,c,h,new Re)),s&&(u.uv1=Kn.getInterpolatedAttribute(s,a,l,c,h,new Re)),o&&(u.normal=Kn.getInterpolatedAttribute(o,a,l,c,h,new P),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Kn.getNormal(Wo,Xo,qo,d.normal),u.face=d,u.barycoord=h}return u}var Pr=new pt,yd=new pt,bd=new pt,Jm=new pt,Md=new Fe,Ko=new P,kc=new Fi,_d=new Fe,zc=new dn,Vr=class extends U{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Xc,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ko),this.boundingBox.expandByPoint(Ko)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ko),this.boundingSphere.expandByPoint(Ko)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kc.copy(this.boundingSphere),kc.applyMatrix4(n),e.ray.intersectsSphere(kc)!==!1&&(_d.copy(n).invert(),zc.copy(e.ray).applyMatrix4(_d),!(this.boundingBox!==null&&zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;yd.fromBufferAttribute(n.attributes.skinIndex,e),bd.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(Pr.copy(t),t.set(0,0,0,0)):(Pr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Pr.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=bd.getComponent(s);if(o!==0){let a=yd.getComponent(s);Md.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Jm.copy(Pr).applyMatrix4(Md),o)}}return t.isVector4&&(t.w=Pr.w),t.applyMatrix4(this.bindMatrixInverse)}},lr=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},pi=class extends Wt{constructor(e=null,t=1,i=1,n,s,o,a,l,c=gt,u=gt,h,d){super(null,o,a,l,c,u,n,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ed=new Fe,Qm=new Fe,Wr=class r{constructor(e=[],t=[]){this.uuid=mn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Fe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Qm;Ed.multiplyMatrices(a,t[s]),Ed.toArray(i,s*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new pi(t,e,e,At,Jt);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let s=e.bones[i],o=t[s];o===void 0&&(Ne("Skeleton: No bone found with UUID:",s),o=new lr),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){let o=t[n];e.bones.push(o.uuid);let a=i[n];e.boneInverses.push(a.toArray())}return e}},$t=class extends vt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new Fe,Sd=new Fe,$o=[],wd=new vi,e0=new Fe,Ir=new U,Lr=new Fi,ni=class extends U{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $t(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,e0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),wd.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),Lr.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(i),e.ray.intersectsSphere(Lr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ys),Sd.multiplyMatrices(i,Ys),Ir.matrixWorld=Sd,Ir.raycast(e,$o);for(let o=0,a=$o.length;o<a;o++){let l=$o[o];l.instanceId=s,l.object=this,t.push(l)}$o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new $t(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new pi(new Float32Array(n*this.count),n,this.count,Oa,Jt));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new Fi,t0=new Re(.5,.5),Jo=new P,Jn=class{constructor(e=new Ci,t=new Ci,i=new Ci,n=new Ci,s=new Ci,o=new Ci){this.planes=[e,t,i,n,s,o]}set(e,t,i,n,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yi,i=!1){let n=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],p=s[7],f=s[8],v=s[9],m=s[10],g=s[11],y=s[12],S=s[13],_=s[14],T=s[15];if(n[0].setComponents(c-o,p-u,g-f,T-y).normalize(),n[1].setComponents(c+o,p+u,g+f,T+y).normalize(),n[2].setComponents(c+a,p+h,g+v,T+S).normalize(),n[3].setComponents(c-a,p-h,g-v,T-S).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(c-l,p-d,g-m,T-_).normalize();else if(n[4].setComponents(c-l,p-d,g-m,T-_).normalize(),t===Yi)n[5].setComponents(c+l,p+d,g+m,T+_).normalize();else if(t===er)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=t0.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Jo.x=n.normal.x>0?e.max.x:e.min.x,Jo.y=n.normal.y>0?e.max.y:e.min.y,Jo.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new Fe,xa=class r{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];Td.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new Jn),i[n].setFromProjectionMatrix(Td,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new Jn),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}};var zt=class extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},va=new P,ya=new P,Rd=new Fe,Dr=new dn,Qo=new Fi,Gc=new P,Ad=new P,Yt=class extends ft{constructor(e=new $e,t=new zt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)va.fromBufferAttribute(t,n-1),ya.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=va.distanceTo(ya);e.setAttribute("lineDistance",new ke(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(n),Qo.radius+=s,e.ray.intersectsSphere(Qo)===!1)return;Rd.copy(n).invert(),Dr.copy(e.ray).applyMatrix4(Rd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let v=p,m=f-1;v<m;v+=c){let g=u.getX(v),y=u.getX(v+1),S=ea(this,e,Dr,l,g,y,v);S&&t.push(S)}if(this.isLineLoop){let v=u.getX(f-1),m=u.getX(p),g=ea(this,e,Dr,l,v,m,f-1);g&&t.push(g)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let v=p,m=f-1;v<m;v+=c){let g=ea(this,e,Dr,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=ea(this,e,Dr,l,f-1,p,f-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ea(r,e,t,i,n,s,o){let a=r.geometry.attributes.position;if(va.fromBufferAttribute(a,n),ya.fromBufferAttribute(a,s),t.distanceSqToSegment(va,ya,Gc,Ad)>i)return;Gc.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Gc);if(!(c<e.near||c>e.far))return{distance:c,point:Ad.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}var Cd=new P,Pd=new P,yi=class extends Yt{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)Cd.fromBufferAttribute(t,n),Pd.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Cd.distanceTo(Pd);e.setAttribute("lineDistance",new ke(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xr=class extends Yt{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},on=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Id=new Fe,Kc=new dn,ta=new Fi,ia=new P,Cn=class extends ft{constructor(e=new $e,t=new on){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(n),ta.radius+=s,e.ray.intersectsSphere(ta)===!1)return;Id.copy(n).invert(),Kc.copy(e.ray).applyMatrix4(Id);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let f=d,v=p;f<v;f++){let m=c.getX(f);ia.fromBufferAttribute(h,m),Ld(ia,m,l,n,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let f=d,v=p;f<v;f++)ia.fromBufferAttribute(h,f),Ld(ia,f,l,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ld(r,e,t,i,n,s,o){let a=Kc.distanceSqToPoint(r);if(a<t){let l=new P;Kc.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qr=class extends Wt{constructor(e,t,i,n,s=Ve,o=Ve,a,l,c){super(e,t,i,n,s,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function h(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(h))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var Yr=class extends Wt{constructor(e=[],t=As,i,n,s,o,a,l,c,u){super(e,t,i,n,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bt=class extends Wt{constructor(e,t,i,n,s,o,a,l,c){super(e,t,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends Wt{constructor(e,t,i=Ii,n,s,o,a=gt,l=gt,c,u=ki,h=1){if(u!==ki&&u!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,n,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},jr=class extends zi{constructor(e,t=Ii,i=As,n,s,o=gt,a=gt,l,c=ki){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,n,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Zr=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},le=class r extends $e{constructor(e=1,t=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;f("z","y","x",-1,-1,i,t,e,o,s,0),f("z","y","x",1,-1,i,t,-e,o,s,1),f("x","z","y",1,1,e,i,t,n,o,2),f("x","z","y",1,-1,e,i,-t,n,o,3),f("x","y","z",1,-1,e,t,i,n,s,4),f("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(h,2));function f(v,m,g,y,S,_,T,E,x,b,C){let A=_/x,L=T/b,F=_/2,O=T/2,I=E/2,N=x+1,B=b+1,G=0,Z=0,k=new P;for(let W=0;W<B;W++){let K=W*L-O;for(let ne=0;ne<N;ne++){let xe=ne*A-F;k[v]=xe*y,k[m]=K*S,k[g]=I,c.push(k.x,k.y,k.z),k[v]=0,k[m]=0,k[g]=E>0?1:-1,u.push(k.x,k.y,k.z),h.push(ne/x),h.push(1-W/b),G+=1}}for(let W=0;W<b;W++)for(let K=0;K<x;K++){let ne=d+K+N*W,xe=d+K+N*(W+1),X=d+(K+1)+N*(W+1),re=d+(K+1)+N*W;l.push(ne,xe,re),l.push(xe,X,re),Z+=6}a.addGroup(p,Z,C),p+=Z,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Kr=class r extends $e{constructor(e=1,t=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new P,u=new Re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let p=i+h/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ye=class r extends $e{constructor(e=1,t=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let u=[],h=[],d=[],p=[],f=0,v=[],m=i/2,g=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(p,2));function y(){let _=new P,T=new P,E=0,x=(t-e)/i;for(let b=0;b<=s;b++){let C=[],A=b/s,L=A*(t-e)+e;for(let F=0;F<=n;F++){let O=F/n,I=O*l+a,N=Math.sin(I),B=Math.cos(I);T.x=L*N,T.y=-A*i+m,T.z=L*B,h.push(T.x,T.y,T.z),_.set(N,x,B).normalize(),d.push(_.x,_.y,_.z),p.push(O,1-A),C.push(f++)}v.push(C)}for(let b=0;b<n;b++)for(let C=0;C<s;C++){let A=v[C][b],L=v[C+1][b],F=v[C+1][b+1],O=v[C][b+1];(e>0||C!==0)&&(u.push(A,L,O),E+=3),(t>0||C!==s-1)&&(u.push(L,F,O),E+=3)}c.addGroup(g,E,0),g+=E}function S(_){let T=f,E=new Re,x=new P,b=0,C=_===!0?e:t,A=_===!0?1:-1;for(let F=1;F<=n;F++)h.push(0,m*A,0),d.push(0,A,0),p.push(.5,.5),f++;let L=f;for(let F=0;F<=n;F++){let I=F/n*l+a,N=Math.cos(I),B=Math.sin(I);x.x=C*B,x.y=m*A,x.z=C*N,h.push(x.x,x.y,x.z),d.push(0,A,0),E.x=N*.5+.5,E.y=B*.5*A+.5,p.push(E.x,E.y),f++}for(let F=0;F<n;F++){let O=T+F,I=L+F;_===!0?u.push(I,I+1,O):u.push(I+1,I,O),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pn=class r extends ye{constructor(e=1,t=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ba=class r extends $e{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],o=[];a(n),c(i),u(),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(s.slice(),3)),this.setAttribute("uv",new ke(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new P,_=new P,T=new P;for(let E=0;E<t.length;E+=3)p(t[E+0],S),p(t[E+1],_),p(t[E+2],T),l(S,_,T,y)}function l(y,S,_,T){let E=T+1,x=[];for(let b=0;b<=E;b++){x[b]=[];let C=y.clone().lerp(_,b/E),A=S.clone().lerp(_,b/E),L=E-b;for(let F=0;F<=L;F++)F===0&&b===E?x[b][F]=C:x[b][F]=C.clone().lerp(A,F/L)}for(let b=0;b<E;b++)for(let C=0;C<2*(E-b)-1;C++){let A=Math.floor(C/2);C%2===0?(d(x[b][A+1]),d(x[b+1][A]),d(x[b][A])):(d(x[b][A+1]),d(x[b+1][A+1]),d(x[b+1][A]))}}function c(y){let S=new P;for(let _=0;_<s.length;_+=3)S.x=s[_+0],S.y=s[_+1],S.z=s[_+2],S.normalize().multiplyScalar(y),s[_+0]=S.x,s[_+1]=S.y,s[_+2]=S.z}function u(){let y=new P;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];let _=m(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;o.push(_,1-T)}f(),h()}function h(){for(let y=0;y<o.length;y+=6){let S=o[y+0],_=o[y+2],T=o[y+4],E=Math.max(S,_,T),x=Math.min(S,_,T);E>.9&&x<.1&&(S<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function p(y,S){let _=y*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function f(){let y=new P,S=new P,_=new P,T=new P,E=new Re,x=new Re,b=new Re;for(let C=0,A=0;C<s.length;C+=9,A+=6){y.set(s[C+0],s[C+1],s[C+2]),S.set(s[C+3],s[C+4],s[C+5]),_.set(s[C+6],s[C+7],s[C+8]),E.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),T.copy(y).add(S).add(_).divideScalar(3);let L=m(T);v(E,A+0,y,L),v(x,A+2,S,L),v(b,A+4,_,L)}}function v(y,S,_,T){T<0&&y.x===1&&(o[S]=y.x-1),_.x===0&&_.z===0&&(o[S]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.detail)}};var Qn=class r extends ba{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ct=class r extends $e{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,u=l+1,h=e/a,d=t/l,p=[],f=[],v=[],m=[];for(let g=0;g<u;g++){let y=g*d-o;for(let S=0;S<c;S++){let _=S*h-s;f.push(_,-y,0),v.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let S=y+c*g,_=y+c*(g+1),T=y+1+c*(g+1),E=y+1+c*g;p.push(S,_,E),p.push(_,T,E)}this.setIndex(p),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},_s=class r extends $e{constructor(e=.5,t=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/n,p=new P,f=new Re;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){let g=s+m/i*o;p.x=h*Math.cos(g),p.y=h*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,u.push(f.x,f.y)}h+=d}for(let v=0;v<n;v++){let m=v*(i+1);for(let g=0;g<i;g++){let y=g+m,S=y,_=y+i+1,T=y+i+2,E=y+1;a.push(S,_,E),a.push(_,T,E)}}this.setIndex(a),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gi=class r extends $e{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new P,d=new P,p=[],f=[],v=[],m=[];for(let g=0;g<=i;g++){let y=[],S=g/i,_=o+S*a,T=e*Math.cos(_),E=Math.sqrt(e*e-T*T),x=0;g===0&&o===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let C=b/t,A=n+C*s;h.x=-E*Math.cos(A),h.y=T,h.z=E*Math.sin(A),f.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(C+x,1-S),y.push(c++)}u.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let S=u[g][y+1],_=u[g][y],T=u[g+1][y],E=u[g+1][y+1];(g!==0||o>0)&&p.push(S,_,E),(g!==i-1||l<Math.PI)&&p.push(_,T,E)}this.setIndex(p),this.setAttribute("position",new ke(f,3)),this.setAttribute("normal",new ke(v,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var an=class r extends $e{constructor(e=1,t=.4,i=12,n=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],u=[],h=[],d=new P,p=new P,f=new P;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let g=0;g<=n;g++){let y=g/n*s;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),f.subVectors(p,d).normalize(),u.push(f.x,f.y,f.z),h.push(g/n),h.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){let g=(n+1)*v+m-1,y=(n+1)*(v-1)+m-1,S=(n+1)*(v-1)+m,_=(n+1)*v+m;l.push(g,y,_),l.push(y,S,_)}this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Is(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(Dd(n))n.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Dd(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Ti(r){let e={};for(let t=0;t<r.length;t++){let i=Is(r[t]);for(let n in i)e[n]=i[n]}return e}function Dd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function i0(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ih(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Rp={clone:Is,merge:Ti},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=i0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new ce().setHex(n.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(n.value);break;case"v3":this.uniforms[i].value=new P().fromArray(n.value);break;case"v4":this.uniforms[i].value=new pt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new We().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ht=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pi=class extends ht{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},$r=class extends di{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ce(16777215),this.specular=new ce(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=La,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cr=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_a=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zn(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Fr(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function r0(r){function e(n,s){return r[n]-r[s]}let t=r.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function Fd(r,e,t){let i=r.length,n=new r.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let l=0;l!==e;++l)n[o++]=r[a+l]}return n}function o0(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=r[n++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=r[n++];while(s!==void 0)}var pn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let o;t:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=t[++i],e<n)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let o=0;o!==n;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ea=class extends pn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,o=e+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case jc:s=e,a=2*t-i;break;case Zc:s=n.length-2,a=t+n[s]-n[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:o=e,l=2*i-t;break;case Zc:o=1,l=i+n[1]-n[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),v=f*f,m=v*f,g=-d*m+2*d*v-d*f,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,S=(-1-p)*m+(1.5+p)*v+.5*f,_=p*m-p*v;for(let T=0;T!==a;++T)s[T]=g*o[u+T]+y*o[c+T]+S*o[l+T]+_*o[h+T];return s}},Sa=class extends pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(n-t),h=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*h+o[l+d]*u;return s}},wa=class extends pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Ta=class extends pn{interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let f=(i-t)/(n-t),v=1-f;for(let m=0;m!==a;++m)s[m]=o[c+m]*v+o[l+m]*f;return s}let d=a*2,p=e-1;for(let f=0;f!==a;++f){let v=o[c+f],m=o[l+f],g=p*d+f*2,y=h[g],S=h[g+1],_=e*d+f*2,T=u[_],E=u[_+1],x=l0(i,t,y,T,n);s[f]=Ap(x,v,S,E,m)}return s}};function Ap(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function a0(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function l0(r,e,t,i,n){let s=(r-e)/(n-e);for(let o=0;o<8;o++){let a=Ap(s,e,t,i,n)-r;if(Math.abs(a)<1e-10)break;let l=a0(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Ni=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zn(t,this.TimeBufferType),this.values=Zn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Zn(e.times,Array),values:Zn(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Fr(e.settings)&&(i.settings={inTangents:Zn(e.settings.inTangents,Array),outTangents:Zn(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ta(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case bs:t=this.InterpolantFactoryMethodLinear;break;case ra:t=this.InterpolantFactoryMethodSmooth;break;case qc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return bs;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return qc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Fr(this.settings)&&(Nd(this.settings.inTangents,e),Nd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Fr(this.settings)&&(Bd(this.settings.inTangents,e),Bd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(n!==void 0&&gm(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ra,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(n)l=!0;else{let h=a*i,d=h-i,p=h+i;for(let f=0;f!==i;++f){let v=t[h+f];if(v!==t[d+f]||v!==t[p+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Fr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Nd(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function Bd(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=bs;var In=class extends Ni{constructor(e,t,i){super(e,t,i)}};In.prototype.ValueTypeName="bool";In.prototype.ValueBufferType=Array;In.prototype.DefaultInterpolation=ys;In.prototype.InterpolantFactoryMethodLinear=void 0;In.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends Ni{constructor(e,t,i,n){super(e,t,i,n)}};Jr.prototype.ValueTypeName="color";var Ln=class extends Ni{constructor(e,t,i,n){super(e,t,i,n)}};Ln.prototype.ValueTypeName="number";var Ra=class extends pn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(n-t),c=e*a;for(let u=c+a;c!==u;c+=4)Je.slerpFlat(s,0,o,c-a,o,c,l);return s}},Dn=class extends Ni{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}};Dn.prototype.ValueTypeName="quaternion";Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends Ni{constructor(e,t,i){super(e,t,i)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=ys;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Ni{constructor(e,t,i,n){super(e,t,i,n)}};es.prototype.ValueTypeName="vector";var Qr=class{constructor(e="",t=-1,i=[],n=fp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=mn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(h0(i[o]).scale(n));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(Ni.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=r0(l);l=Fd(l,1,u),c=Fd(c,1,u),!n&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Ln(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],d=n[h];d||(n[h]=d=[]),d.push(c)}}let o=[];for(let a in n)o.push(this.CreateFromMorphTargetSequence(a,n[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function c0(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ln;case"vector":case"vector2":case"vector3":case"vector4":return es;case"color":return Jr;case"quaternion":return Dn;case"bool":case"boolean":return In;case"string":return Fn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function h0(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=c0(r.type);if(r.times===void 0){let i=[],n=[];o0(r.keys,i,n,"value"),r.times=i,r.values=n}let t;return e.parse!==void 0?t=e.parse(r):t=new e(r.name,r.times,r.values,r.interpolation),Fr(r.settings)&&(t.settings={inTangents:Zn(r.settings.inTangents,Float32Array),outTangents:Zn(r.settings.outTangents,Float32Array)}),t}var un={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Hd(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Hd(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Hd(r){try{let e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Aa=class{constructor(e,t,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&n.onStart!==void 0&&n.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,n.onProgress!==void 0&&n.onProgress(u,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(u){n.onError!==void 0&&n.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],f=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cp=new Aa,Vi=class{constructor(e){this.manager=e!==void 0?e:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tn={},$c=class extends Error{constructor(e,t){super(e),this.response=t}},Nn=class extends Vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=un.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Tn[e]!==void 0){Tn[e].push({onLoad:t,onProgress:i,onError:n});return}Tn[e]=[],Tn[e].push({onLoad:t,onProgress:i,onError:n});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Tn[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,v=0,m=new ReadableStream({start(g){y();function y(){h.read().then(({done:S,value:_})=>{if(S)g.close();else{v+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:f,loaded:v,total:p});for(let E=0,x=u.length;E<x;E++){let b=u[E];b.onProgress&&b.onProgress(T)}g.enqueue(_),y()}},S=>{g.error(S)})}}});return new Response(m)}else throw new $c(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(f=>p.decode(f))}}}).then(c=>{un.add(`file:${e}`,c);let u=Tn[e];delete Tn[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Tn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Tn[e];for(let h=0,d=u.length;h<d;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var js=new WeakMap,Ca=class extends Vi{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=un.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=js.get(o);h===void 0&&(h=[],js.set(o,h)),h.push({onLoad:t,onError:n})}return o}let a=tr("img");function l(){u(),t&&t(this);let h=js.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}js.delete(this),s.manager.itemEnd(e)}function c(h){u(),n&&n(h),un.remove(`image:${e}`);let d=js.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(h)}js.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),un.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var eo=class extends Vi{constructor(e){super(e)}load(e,t,i,n){let s=this,o=new pi,a=new Nn(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(u){n!==void 0?n(u):ze(u);return}s._applyTexData(o,c),t&&t(o,c)},i,n),o}createDataTexture(e){let t=new pi;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Ft,e.wrapT=t.wrapT!==void 0?t.wrapT:Ft,e.magFilter=t.magFilter!==void 0?t.magFilter:Ve,e.minFilter=t.minFilter!==void 0?t.minFilter:Ve,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Mi),t.mipmapCount===1&&(e.minFilter=Ve),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Es=class extends Vi{constructor(e){super(e)}load(e,t,i,n){let s=new Wt,o=new Ca(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,n),s}},ts=class extends ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},to=class extends ts{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vc=new Fe,Ud=new P,Od=new P,hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ud),Od.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Od),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Vc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===er||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},na=new P,sa=new Je,hn=new P,io=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(na,sa,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,sa,hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(na,sa,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,sa,hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},jn=new P,kd=new Re,zd=new Re,Ot=class extends io{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,kd,zd),t.subVectors(zd,kd)}setViewOffset(e,t,i,n,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jc=class extends hr{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Ms*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||n!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},no=class extends ts{constructor(e,t,i=0,n=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=i,this.angle=n,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Jc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qc=class extends hr{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends ts{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bn=class extends io{constructor(e=-1,t=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,o=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends hr{constructor(){super(new Bn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hn=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},so=class extends ts{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Un=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ur=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wc=new WeakMap,ro=class extends Vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=un.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{Wc.has(o)===!0?(n&&n(Wc.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(c),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(c){return un.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){n&&n(c),Wc.set(l,c),un.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});un.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Zs=-90,Ks=1,dr=class extends ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ot(Zs,Ks,e,t);n.layers=this.layers,this.add(n);let s=new Ot(Zs,Ks,e,t);s.layers=this.layers,this.add(s);let o=new Ot(Zs,Ks,e,t);o.layers=this.layers,this.add(o);let a=new Ot(Zs,Ks,e,t);a.layers=this.layers,this.add(a);let l=new Ot(Zs,Ks,e,t);l.layers=this.layers,this.add(l);let c=new Ot(Zs,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===er)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Pa=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lh="\\[\\]\\.:\\/",u0=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",d0="[^"+Lh.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",Dh),f0=/(WCOD+)?/.source.replace("WCOD",d0),m0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),g0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),x0=new RegExp("^"+p0+f0+m0+g0+"$"),v0=["material","materials","bones","map"],th=class{constructor(e,t,i){let n=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u0,"")}static parseTrackName(e){let t=x0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);v0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[n];if(o===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=th;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1);var Gd=new Fe,On=class{constructor(e,t,i=0,n=1/0){this.ray=new dn(e,t),this.near=i,this.far=n,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gd),this}intersectObject(e,t=!0,i=[]){return ih(e,this,i,t),i.sort(Vd),i}intersectObjects(e,t=!0,i=[]){for(let n=0,s=e.length;n<s;n++)ih(e[n],this,i,t);return i.sort(Vd),i}};function Vd(r,e){return r.distance-e.distance}function ih(r,e,t,i){let n=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)ih(s[o],e,t,!0)}}var pr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=it(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(it(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Oh=class Oh{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};Oh.prototype.isMatrix2=!0;var nh=Oh;var oo=class extends yi{constructor(e=10,t=10,i=4473924,n=8947848){i=new ce(i),n=new ce(n);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,p=0,f=-a;d<=t;d++,f+=o){l.push(-a,0,f,a,0,f),l.push(f,0,-a,f,0,a);let v=d===s?i:n;v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3,v.toArray(c,p),p+=3}let u=new $e;u.setAttribute("position",new ke(l,3)),u.setAttribute("color",new ke(c,3));let h=new zt({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var ws=class extends sn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Fh(r,e,t,i){let n=y0(i);switch(t){case bh:return r*e;case Oa:return r*e/n.components*n.byteLength;case ka:return r*e/n.components*n.byteLength;case ss:return r*e*2/n.components*n.byteLength;case za:return r*e*2/n.components*n.byteLength;case Mh:return r*e*3/n.components*n.byteLength;case At:return r*e*4/n.components*n.byteLength;case Ga:return r*e*4/n.components*n.byteLength;case co:case ho:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case uo:case po:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Wa:case qa:return Math.max(r,16)*Math.max(e,8)/4;case Va:case Xa:return Math.max(r,8)*Math.max(e,8)/2;case Ya:case ja:case Ka:case $a:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Za:case fo:case Ja:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ul:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case dl:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case pl:case fl:case ml:return Math.ceil(r/4)*Math.ceil(e/4)*16;case gl:case xl:return Math.ceil(r/4)*Math.ceil(e/4)*8;case mo:case vl:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(r){switch(r){case fi:case gh:return{byteLength:1,components:1};case xr:case xh:case si:return{byteLength:2,components:1};case Ha:case Ua:return{byteLength:2,components:4};case Ii:case Ba:case Jt:return{byteLength:4,components:1};case vh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $p(){let r=null,e=!1,t=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function M0(r){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<h.length;p++){let f=h[d],v=h[p];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,f=h.length;p<f;p++){let v=h[p];r.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,C0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,I0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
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
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ENVMAP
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
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,yg=`uniform sampler2D dfgLUT;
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
}`,bg=`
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ox=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lx=`#ifdef USE_SKINNING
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
#endif`,cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_x=`uniform sampler2D t2D;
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform float backgroundBlurriness;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Cx=`#define DISTANCE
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
}`,Px=`#define DISTANCE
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`uniform float scale;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Bx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Ux=`#define LAMBERT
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
}`,Ox=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,zx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define TOON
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
}`,jx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Jx=`uniform vec3 color;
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
}`,Qx=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:_0,alphahash_pars_fragment:E0,alphamap_fragment:S0,alphamap_pars_fragment:w0,alphatest_fragment:T0,alphatest_pars_fragment:R0,aomap_fragment:A0,aomap_pars_fragment:C0,batching_pars_vertex:P0,batching_vertex:I0,begin_vertex:L0,beginnormal_vertex:D0,bsdfs:F0,iridescence_fragment:N0,bumpmap_pars_fragment:B0,clipping_planes_fragment:H0,clipping_planes_pars_fragment:U0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:k0,color_fragment:z0,color_pars_fragment:G0,color_pars_vertex:V0,color_vertex:W0,common:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:Y0,displacementmap_vertex:j0,emissivemap_fragment:Z0,emissivemap_pars_fragment:K0,colorspace_fragment:$0,colorspace_pars_fragment:J0,envmap_fragment:Q0,envmap_common_pars_fragment:eg,envmap_pars_fragment:tg,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:ng,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:og,fog_pars_fragment:ag,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:dg,lights_toon_fragment:fg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:xg,lights_physical_fragment:vg,lights_physical_pars_fragment:yg,lights_fragment_begin:bg,lights_fragment_maps:Mg,lights_fragment_end:_g,lightprobes_pars_fragment:Eg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Rg,map_fragment:Ag,map_pars_fragment:Cg,map_particle_fragment:Pg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Fg,morphcolor_vertex:Ng,morphnormal_vertex:Bg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Ug,normal_fragment_begin:Og,normal_fragment_maps:kg,normal_pars_fragment:zg,normal_pars_vertex:Gg,normal_vertex:Vg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:jg,opaque_fragment:Zg,packing:Kg,premultiplied_alpha_fragment:$g,project_vertex:Jg,dithering_fragment:Qg,dithering_pars_fragment:ex,roughnessmap_fragment:tx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:sx,shadowmap_vertex:rx,shadowmask_pars_fragment:ox,skinbase_vertex:ax,skinning_pars_vertex:lx,skinning_vertex:cx,skinnormal_vertex:hx,specularmap_fragment:ux,specularmap_pars_fragment:dx,tonemapping_fragment:px,tonemapping_pars_fragment:fx,transmission_fragment:mx,transmission_pars_fragment:gx,uv_pars_fragment:xx,uv_pars_vertex:vx,uv_vertex:yx,worldpos_vertex:bx,background_vert:Mx,background_frag:_x,backgroundCube_vert:Ex,backgroundCube_frag:Sx,cube_vert:wx,cube_frag:Tx,depth_vert:Rx,depth_frag:Ax,distance_vert:Cx,distance_frag:Px,equirect_vert:Ix,equirect_frag:Lx,linedashed_vert:Dx,linedashed_frag:Fx,meshbasic_vert:Nx,meshbasic_frag:Bx,meshlambert_vert:Hx,meshlambert_frag:Ux,meshmatcap_vert:Ox,meshmatcap_frag:kx,meshnormal_vert:zx,meshnormal_frag:Gx,meshphong_vert:Vx,meshphong_frag:Wx,meshphysical_vert:Xx,meshphysical_frag:qx,meshtoon_vert:Yx,meshtoon_frag:jx,points_vert:Zx,points_frag:Kx,shadow_vert:$x,shadow_frag:Jx,sprite_vert:Qx,sprite_frag:ev},we={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},xn={basic:{uniforms:Ti([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Ti([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ce(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Ti([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Ti([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Ti([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ce(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Ti([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Ti([we.points,we.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Ti([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Ti([we.common,we.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Ti([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Ti([we.sprite,we.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:Ti([we.common,we.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:Ti([we.lights,we.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};xn.physical={uniforms:Ti([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Ml={r:0,b:0,g:0},tv=new Fe,Jp=new We;Jp.set(-1,0,0,0,1,0,0,0,1);function iv(r,e,t,i,n,s){let o=new ce(0),a=n===!0?0:1,l,c,u=null,h=0,d=null;function p(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let _=y.backgroundBlurriness>0;S=e.get(S,_)}return S}function f(y){let S=!1,_=p(y);_===null?m(o,a):_&&_.isColor&&(m(_,1),S=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(y,S){let _=p(S);_&&_.isCubeTexture?(c===void 0&&(c=new U(new le(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:Is(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jp),c.material.toneMapped=rt.getTransfer(_.colorSpace)!==_t,(u!==_||h!==_.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new U(new ct(2,2),new It({name:"BackgroundMaterial",uniforms:Is(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=rt.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==r.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,S){y.getRGB(Ml,Ih(r)),t.buffers.color.setClear(Ml.r,Ml.g,Ml.b,S,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:f,addToRenderList:v,dispose:g}}function nv(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null),s=n,o=!1;function a(L,F,O,I,N){let B=!1,G=h(L,I,O,F);s!==G&&(s=G,c(s.object)),B=p(L,I,O,N),B&&f(L,I,O,N),N!==null&&e.update(N,r.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,_(L,F,O,I),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return r.createVertexArray()}function c(L){return r.bindVertexArray(L)}function u(L){return r.deleteVertexArray(L)}function h(L,F,O,I){let N=I.wireframe===!0,B=i[F.id];B===void 0&&(B={},i[F.id]=B);let G=L.isInstancedMesh===!0?L.id:0,Z=B[G];Z===void 0&&(Z={},B[G]=Z);let k=Z[O.id];k===void 0&&(k={},Z[O.id]=k);let W=k[N];return W===void 0&&(W=d(l()),k[N]=W),W}function d(L){let F=[],O=[],I=[];for(let N=0;N<t;N++)F[N]=0,O[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:I,object:L,attributes:{},index:null}}function p(L,F,O,I){let N=s.attributes,B=F.attributes,G=0,Z=O.getAttributes();for(let k in Z)if(Z[k].location>=0){let K=N[k],ne=B[k];if(ne===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(ne=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(ne=L.instanceColor)),K===void 0||K.attribute!==ne||ne&&K.data!==ne.data)return!0;G++}return s.attributesNum!==G||s.index!==I}function f(L,F,O,I){let N={},B=F.attributes,G=0,Z=O.getAttributes();for(let k in Z)if(Z[k].location>=0){let K=B[k];K===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));let ne={};ne.attribute=K,K&&K.data&&(ne.data=K.data),N[k]=ne,G++}s.attributes=N,s.attributesNum=G,s.index=I}function v(){let L=s.newAttributes;for(let F=0,O=L.length;F<O;F++)L[F]=0}function m(L){g(L,0)}function g(L,F){let O=s.newAttributes,I=s.enabledAttributes,N=s.attributeDivisors;O[L]=1,I[L]===0&&(r.enableVertexAttribArray(L),I[L]=1),N[L]!==F&&(r.vertexAttribDivisor(L,F),N[L]=F)}function y(){let L=s.newAttributes,F=s.enabledAttributes;for(let O=0,I=F.length;O<I;O++)F[O]!==L[O]&&(r.disableVertexAttribArray(O),F[O]=0)}function S(L,F,O,I,N,B,G){G===!0?r.vertexAttribIPointer(L,F,O,N,B):r.vertexAttribPointer(L,F,O,I,N,B)}function _(L,F,O,I){v();let N=I.attributes,B=O.getAttributes(),G=F.defaultAttributeValues;for(let Z in B){let k=B[Z];if(k.location>=0){let W=N[Z];if(W===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){let K=W.normalized,ne=W.itemSize,xe=e.get(W);if(xe===void 0)continue;let X=xe.buffer,re=xe.type,_e=xe.bytesPerElement,fe=re===r.INT||re===r.UNSIGNED_INT||W.gpuType===Ba;if(W.isInterleavedBufferAttribute){let oe=W.data,se=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,st=W.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ae=0;Ae<k.locationSize;Ae++)g(k.location+Ae,oe.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ae=0;Ae<k.locationSize;Ae++)m(k.location+Ae);r.bindBuffer(r.ARRAY_BUFFER,X);for(let Ae=0;Ae<k.locationSize;Ae++)S(k.location+Ae,ne/k.locationSize,re,K,se*_e,(st+ne/k.locationSize*Ae)*_e,fe)}else{if(W.isInstancedBufferAttribute){for(let oe=0;oe<k.locationSize;oe++)g(k.location+oe,W.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let oe=0;oe<k.locationSize;oe++)m(k.location+oe);r.bindBuffer(r.ARRAY_BUFFER,X);for(let oe=0;oe<k.locationSize;oe++)S(k.location+oe,ne/k.locationSize,re,K,ne*_e,ne/k.locationSize*oe*_e,fe)}}else if(G!==void 0){let K=G[Z];if(K!==void 0)switch(K.length){case 2:r.vertexAttrib2fv(k.location,K);break;case 3:r.vertexAttrib3fv(k.location,K);break;case 4:r.vertexAttrib4fv(k.location,K);break;default:r.vertexAttrib1fv(k.location,K)}}}}y()}function T(){C();for(let L in i){let F=i[L];for(let O in F){let I=F[O];for(let N in I){let B=I[N];for(let G in B)u(B[G].object),delete B[G];delete I[N]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let O in F){let I=F[O];for(let N in I){let B=I[N];for(let G in B)u(B[G].object),delete B[G];delete I[N]}}delete i[L.id]}function x(L){for(let F in i){let O=i[F];for(let I in O){let N=O[I];if(N[L.id]===void 0)continue;let B=N[L.id];for(let G in B)u(B[G].object),delete B[G];delete N[L.id]}}}function b(L){for(let F in i){let O=i[F],I=L.isInstancedMesh===!0?L.id:0,N=O[I];if(N!==void 0){for(let B in N){let G=N[B];for(let Z in G)u(G[Z].object),delete G[Z];delete N[B]}delete O[I],Object.keys(O).length===0&&delete i[F]}}}function C(){A(),o=!0,s!==n&&(s=n,c(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function sv(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function rv(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==At&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let b=x===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==fi&&x!==Jt&&!b&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),S=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:T,samples:E}}function ov(r){let e=this,t=null,i=0,n=!1,s=!1,o=new Ci,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||n;return n=d,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let f=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,g=r.get(h);if(!n||f===null||f.length===0||s&&!m)s?u(null):c();else{let y=s?0:i,S=y*4,_=g.clippingState||null;l.value=_,_=u(f,d,S,p);for(let T=0;T!==S;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,f){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,f!==!0||m===null){let g=p+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,_=p;S!==v;++S,_+=4)o.copy(h[S]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var Mo=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Yr(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new le(5,5,5),s=new It({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bi,blending:Ts});s.uniforms.tEquirect.value=t;let o=new U(n,s),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=Ve),new dr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(s)}},Pp=256,av=3,lv=20,Qp=256,ef=16,cv=3,hv=new P,uv=new ce,rs=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dr(1,10,null),this._boxMesh=new U(new le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:o=256,position:a=hv}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(uv));let m=new dr(i,n,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pp,Ah(e))}_fromTexture(e,t){e.mapping===As||e.mapping===mr?this._setSize(e.image.length===0?Pp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ip(e,!1,!1),i=Math.log2(e)-av;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ip(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===As||e.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dv(),this._integrationMaterial=pv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ef);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-cv)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Qp*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fv());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}};function Ip(r,e,t){return new Mo(r,{minFilter:Mi,generateMipmaps:e,type:si,colorSpace:Nt,depthBuffer:t})}function _o(r,e,t){return new It({name:r,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:bi,blending:Ts,depthTest:!1,depthWrite:!1})}function dv(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qp}u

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
	`)}function pv(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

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
	`)}function fv(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lv}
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
	`)}function Lp(){return _o("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dp(){return _o("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mv(r){let e=new WeakMap,t=new WeakMap,i=null;function n(d,p=!1){return d==null?null:p?o(d):s(d)}function s(d){if(d&&d.isTexture){let p=d.mapping;if(p===Da||p===Fa)if(e.has(d)){let f=e.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let v=new Mo(f.height);return v.fromEquirectangularTexture(r,d),e.set(d,v),d.addEventListener("dispose",c),a(v.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Da||p===Fa,v=p===As||p===mr;if(f||v){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new rs(r)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return f&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new rs(r)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,p){return p===Da?d.mapping=As:p===Fa&&(d.mapping=mr),d}function l(d){let p=0,f=6;for(let v=0;v<f;v++)d[v]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function gv(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&vs("WebGLRenderer: "+i+" extension not supported."),n}}}function xv(r,e,t,i){let n={},s=new WeakMap,o=new FinalizationRegistry(f=>delete n[f]);function a(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete n[f.id],o.unregister(f);let v=s.get(f);v&&(e.remove(v),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,v){return n[v.id]!==void 0||(v.addEventListener("dispose",a),n[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(f){let v=f.attributes;for(let m in v)e.update(v[m],r.ARRAY_BUFFER)}function h(f){let v=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,S=m.count>=65535?Gr:zr,_=new S(Math.ceil(y/3)*6,1),T=_.array;if(v!==null){let x=v.array;g=v.version;for(let b=0,C=0;b<y;b+=3){let A=x[b+0],L=x[b+1],F=x[b+2];T[C++]=A,T[C++]=L,T[C++]=L,T[C++]=F,T[C++]=F,T[C++]=A}}else{g=m.version;for(let x=0,b=0;x<y;x+=3){let C=x+0,A=x+1,L=x+2;T[b++]=C,T[b++]=A,T[b++]=A,T[b++]=L,T[b++]=L,T[b++]=C}}_.version=g;let E=s.get(f);E&&e.remove(E),s.set(f,_)}function d(f){let v=s.get(f);if(v){let m=f.index;m!==null&&v.version<m.version&&h(f)}else h(f);return s.get(f)}function p(){for(let f in n){let v=n[f].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function vv(r,e,t){let i;function n(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,d){r.drawElements(i,d,s,h*o),t.update(d,i,1)}function c(h,d,p){p!==0&&(r.drawElementsInstanced(i,d,s,h*o,p),t.update(d,i,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,h,0,p);let v=0;for(let m=0;m<p;m++)v+=d[m];t.update(v,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yv(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function bv(r,e,t){let i=new WeakMap,n=new pt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;p===!0&&(S=1),f===!0&&(S=2),v===!0&&(S=3);let _=a.attributes.position.count*S,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*T*4*h),x=new Or(E,_,T,h);x.type=Jt,x.needsUpdate=!0;let b=S*4;for(let A=0;A<h;A++){let L=m[A],F=g[A],O=y[A],I=_*T*4*A;for(let N=0;N<L.count;N++){let B=N*b;p===!0&&(n.fromBufferAttribute(L,N),E[I+B+0]=n.x,E[I+B+1]=n.y,E[I+B+2]=n.z,E[I+B+3]=0),f===!0&&(n.fromBufferAttribute(F,N),E[I+B+4]=n.x,E[I+B+5]=n.y,E[I+B+6]=n.z,E[I+B+7]=0),v===!0&&(n.fromBufferAttribute(O,N),E[I+B+8]=n.x,E[I+B+9]=n.y,E[I+B+10]=n.z,E[I+B+11]=O.itemSize===4?n.w:1)}}d={count:h,texture:x,size:new Re(_,T)},i.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",f),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Mv(r,e,t,i,n){let s=new WeakMap;function o(c){let u=n.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var _v={[ch]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[dh]:"ACES_FILMIC_TONE_MAPPING",[lo]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[ph]:"CUSTOM_TONE_MAPPING"};function Ev(r,e,t,i,n,s){let o=new Xt(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new $e;u.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ke([0,2,0,0,2,0],2));let h=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new U(u,h),p=new Bn(-1,1,1,-1,0,1),f=null,v=null,m=!1,g,y=null,S=[],_=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),l!==null&&l.setSize(T,E);for(let x=0;x<S.length;x++){let b=S[x];b.setSize&&b.setSize(T,E)}},this.setEffects=function(T){S=T,_=S.length>0&&S[0].isRenderPass===!0;let E=o.width,x=o.height;S.length>0&&a===null&&(a=new Xt(E,x,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new Xt(E,x,{type:si,depthBuffer:!1,stencilBuffer:!1}));let b=n===!0&&S.some(C=>C.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new zi(E,x),s===!0&&(c.format=kn,c.type=Ps)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let C=0;C<S.length;C++){let A=S[C];A.setSize&&A.setSize(E,x),b&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,E){if(m||T.toneMapping===Bi&&S.length===0)return!1;if(y=E,E!==null){let x=E.width,b=E.height;(o.width!==x||o.height!==b)&&this.setSize(x,b)}return _===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=Bi,!0},this.hasRenderPass=function(){return _},this.end=function(T,E){T.toneMapping=g,m=!0;let x=o,b=a;for(let C=0;C<S.length;C++){let A=S[C];A.enabled!==!1&&(A.render(T,b,x,E),A.needsSwap!==!1&&(x=b,b=b===a?l:a))}if(f!==T.outputColorSpace||v!==T.toneMapping){f=T.outputColorSpace,v=T.toneMapping,h.defines={},rt.getTransfer(f)===_t&&(h.defines.SRGB_TRANSFER="");let C=_v[v];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(y),T.render(d,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var tf=new Wt,nf=new zi(1,1),sf=new jr(1),rf=new Or,of=new ga,af=new Yr,Fp=[],Np=[],Bp=new Float32Array(16),Hp=new Float32Array(9),Up=new Float32Array(4);function br(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Fp[n];if(s===void 0&&(s=new Float32Array(n),Fp[n]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function ri(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function oi(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function Sl(r,e){let t=Np[e];t===void 0&&(t=new Int32Array(e),Np[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Sv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function wv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;r.uniform2fv(this.addr,e),oi(t,e)}}function Tv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ri(t,e))return;r.uniform3fv(this.addr,e),oi(t,e)}}function Rv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;r.uniform4fv(this.addr,e),oi(t,e)}}function Av(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ri(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),oi(t,e)}else{if(ri(t,i))return;Up.set(i),r.uniformMatrix2fv(this.addr,!1,Up),oi(t,i)}}function Cv(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ri(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),oi(t,e)}else{if(ri(t,i))return;Hp.set(i),r.uniformMatrix3fv(this.addr,!1,Hp),oi(t,i)}}function Pv(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(ri(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),oi(t,e)}else{if(ri(t,i))return;Bp.set(i),r.uniformMatrix4fv(this.addr,!1,Bp),oi(t,i)}}function Iv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function Lv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;r.uniform2iv(this.addr,e),oi(t,e)}}function Dv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ri(t,e))return;r.uniform3iv(this.addr,e),oi(t,e)}}function Fv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;r.uniform4iv(this.addr,e),oi(t,e)}}function Nv(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Bv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ri(t,e))return;r.uniform2uiv(this.addr,e),oi(t,e)}}function Hv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ri(t,e))return;r.uniform3uiv(this.addr,e),oi(t,e)}}function Uv(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ri(t,e))return;r.uniform4uiv(this.addr,e),oi(t,e)}}function wl(r){return r.version===0&&(r.compareFunction=wh,r.needsUpdate=!0),r}function Ov(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=wl(nf):s=tf,t.setTexture2D(e||s,n)}function kv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||of,n)}function zv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=wl(sf):s=af,t.setTextureCube(e||s,n)}function Gv(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||rf,n)}function Vv(r){switch(r){case 5126:return Sv;case 35664:return wv;case 35665:return Tv;case 35666:return Rv;case 35674:return Av;case 35675:return Cv;case 35676:return Pv;case 5124:case 35670:return Iv;case 35667:case 35671:return Lv;case 35668:case 35672:return Dv;case 35669:case 35673:return Fv;case 5125:return Nv;case 36294:return Bv;case 36295:return Hv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Wv(r,e){r.uniform1fv(this.addr,e)}function Xv(r,e){let t=br(e,this.size,2);r.uniform2fv(this.addr,t)}function qv(r,e){let t=br(e,this.size,3);r.uniform3fv(this.addr,t)}function Yv(r,e){let t=br(e,this.size,4);r.uniform4fv(this.addr,t)}function jv(r,e){let t=br(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Zv(r,e){let t=br(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Kv(r,e){let t=br(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function $v(r,e){r.uniform1iv(this.addr,e)}function Jv(r,e){r.uniform2iv(this.addr,e)}function Qv(r,e){r.uniform3iv(this.addr,e)}function ey(r,e){r.uniform4iv(this.addr,e)}function ty(r,e){r.uniform1uiv(this.addr,e)}function iy(r,e){r.uniform2uiv(this.addr,e)}function ny(r,e){r.uniform3uiv(this.addr,e)}function sy(r,e){r.uniform4uiv(this.addr,e)}function ry(r,e,t){let i=this.cache,n=e.length,s=Sl(t,n);ri(i,s)||(r.uniform1iv(this.addr,s),oi(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=wl(nf):o=tf;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,s[a])}function oy(r,e,t){let i=this.cache,n=e.length,s=Sl(t,n);ri(i,s)||(r.uniform1iv(this.addr,s),oi(i,s));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||of,s[o])}function ay(r,e,t){let i=this.cache,n=e.length,s=Sl(t,n);ri(i,s)||(r.uniform1iv(this.addr,s),oi(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=wl(sf):o=af;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||o,s[a])}function ly(r,e,t){let i=this.cache,n=e.length,s=Sl(t,n);ri(i,s)||(r.uniform1iv(this.addr,s),oi(i,s));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||rf,s[o])}function cy(r){switch(r){case 5126:return Wv;case 35664:return Xv;case 35665:return qv;case 35666:return Yv;case 35674:return jv;case 35675:return Zv;case 35676:return Kv;case 5124:case 35670:return $v;case 35667:case 35671:return Jv;case 35668:case 35672:return Qv;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return iy;case 36295:return ny;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return oy;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return ly}}var Gh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vv(t.type)}},Vh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cy(t.type)}},Wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(e,t[a.id],i)}}},kh=/(\w+)(\])?(\[|\.)?/g;function Op(r,e){r.seq.push(e),r.map[e.id]=e}function hy(r,e,t){let i=r.name,n=i.length;for(kh.lastIndex=0;;){let s=kh.exec(i),o=kh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Op(t,c===void 0?new Gh(a,r,e):new Vh(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new Wh(a),Op(t,h)),t=h}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);hy(a,l,this)}let n=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let o=e[n];o.id in t&&i.push(o)}return i}};function kp(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var uy=37297,dy=0;function py(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var zp=new We;function fy(r){rt._getMatrix(zp,rt.workingColorSpace,r);let e=`mat3( ${zp.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(r)){case Hr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Gp(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+py(r.getShaderSource(e),a)}else return s}function my(r,e){let t=fy(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gy={[ch]:"Linear",[hh]:"Reinhard",[uh]:"Cineon",[dh]:"ACESFilmic",[lo]:"AgX",[fh]:"Neutral",[ph]:"Custom"};function xy(r,e){let t=gy[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _l=new P;function vy(){rt.getLuminanceCoefficients(_l);let r=_l.x.toFixed(4),e=_l.y.toFixed(4),t=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yy(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function by(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function My(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function bo(r){return r!==""}function Vp(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wp(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _y=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(r){return r.replace(_y,Ey)}function Ey(r,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xh(t)}var Sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xp(r){return r.replace(Sy,wy)}function wy(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function qp(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ty={[ao]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function Ry(r){return Ty[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ay={[mr]:"ENVMAP_MODE_REFRACTION"};function Cy(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Ay[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Py={[La]:"ENVMAP_BLENDING_MULTIPLY",[up]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function Iy(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Py[r.combine]||"ENVMAP_BLENDING_NONE"}function Ly(r,e,t,i){let n=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ry(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Cy(t),h=Iy(t),d=yy(t),p=by(s),f=n.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(bo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(bo).join(`
`),m.length>0&&(m+=`
`)):(v=[qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),m=[qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?nt.tonemapping_pars_fragment:"",t.toneMapping!==Bi?xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,my("linearToOutputTexel",t.outputColorSpace),vy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bo).join(`
`)),o=Xh(o),o=Vp(o,t),o=Wp(o,t),a=Xh(a),a=Vp(a,t),a=Wp(a,t),o=Xp(o),a=Xp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===vo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,S=g+m+a,_=kp(n,n.VERTEX_SHADER,y),T=kp(n,n.FRAGMENT_SHADER,S);n.attachShader(f,_),n.attachShader(f,T),t.index0AttributeName!==void 0?n.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function E(A){if(r.debug.checkShaderErrors){let L=n.getProgramInfoLog(f)||"",F=n.getShaderInfoLog(_)||"",O=n.getShaderInfoLog(T)||"",I=L.trim(),N=F.trim(),B=O.trim(),G=!0,Z=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(G=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,f,_,T);else{let k=Gp(n,_,"vertex"),W=Gp(n,T,"fragment");ze("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+k+`
`+W)}else I!==""?Ne("WebGLProgram: Program Info Log:",I):(N===""||B==="")&&(Z=!1);Z&&(A.diagnostics={runnable:G,programLog:I,vertexShader:{log:N,prefix:v},fragmentShader:{log:B,prefix:m}})}n.deleteShader(_),n.deleteShader(T),x=new yr(n,f),b=My(n,f)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(f,uy)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dy++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=T,this}var Dy=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yh(e),t.set(e,i)),i}},Yh=class{constructor(e){this.id=Dy++,this.code=e,this.usedTimes=0}};function Fy(r){return r===ss||r===fo||r===mo}function Ny(r,e,t,i,n,s){let o=new sr,a=new qh,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,b,C,A,L,F){let O=A.fog,I=L.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||N,B),Z=d[x.type],k=i.precision;x.precision!==null&&(k=i.getMaxPrecision(x.precision),k!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let W=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,K=W!==void 0?W.length:0,ne=0;I.morphAttributes.position!==void 0&&(ne=1),I.morphAttributes.normal!==void 0&&(ne=2),I.morphAttributes.color!==void 0&&(ne=3);let xe,X,re,_e;if(Z){let Se=xn[Z];xe=Se.vertexShader,X=Se.fragmentShader}else{xe=x.vertexShader,X=x.fragmentShader;let Se=a.getVertexShaderStage(x),St=a.getFragmentShaderStage(x);a.update(x,Se,St),re=Se.id,_e=St.id}let fe=r.getRenderTarget(),oe=r.state.buffers.depth.getReversed(),se=L.isInstancedMesh===!0,st=L.isBatchedMesh===!0,Ae=!!x.map,Xe=!!x.matcap,Ge=!!G,qe=Ge&&G.isPMREMTexture===!0,Vt=!!x.aoMap,Qe=!!x.lightMap,at=!!x.bumpMap&&x.wireframe===!1,lt=!!x.normalMap,ei=!!x.displacementMap,Mt=!!x.emissiveMap,ti=!!x.metalnessMap,gi=!!x.roughnessMap,jt=x.anisotropy>0,V=x.clearcoat>0,Lt=x.diffuseRoughness>0,wt=x.dispersion>0,Dt=x.retroreflectivity>0,Ee=x.iridescence>0,ii=x.sheen>0,Oe=x.transmission>0,je=jt&&!!x.anisotropyMap,D=V&&!!x.clearcoatMap,w=V&&!!x.clearcoatNormalMap,Y=V&&!!x.clearcoatRoughnessMap,ae=Lt&&!!x.diffuseRoughnessMap,ie=Ee&&!!x.iridescenceMap,de=Ee&&!!x.iridescenceThicknessMap,be=ii&&!!x.sheenColorMap,Q=ii&&!!x.sheenRoughnessMap,ee=!!x.specularMap,me=!!x.specularColorMap,H=!!x.specularIntensityMap,te=Oe&&!!x.transmissionMap,J=Oe&&!!x.thicknessMap,ge=!!x.gradientMap,ue=!!x.alphaMap,pe=x.alphaTest>0,Be=!!x.alphaHash,tt=!!x.extensions,he=Bi;x.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(he=r.toneMapping);let Ue=qe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,et={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:X,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:st,batchingColor:st&&L._colorsTexture!==null,instancing:se,instancingColor:se&&L.instanceColor!==null,instancingMorph:se&&L.morphTexture!==null,outputColorSpace:fe===null?r.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:Xe,envMap:Ge,envMapMode:Ge&&G.mapping,envMapPMREM:qe,envMapMaxLod:qe?Ue.length-1:null,envMapSize:qe?Ue[0].width:null,aoMap:Vt,lightMap:Qe,bumpMap:at,normalMap:lt,displacementMap:ei,emissiveMap:Mt,normalMapObjectSpace:lt&&x.normalMapType===mp,normalMapTangentSpace:lt&&x.normalMapType===xo,packedNormalMap:lt&&x.normalMapType===xo&&Fy(x.normalMap.format),metalnessMap:ti,roughnessMap:gi,anisotropy:jt,anisotropyMap:je,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:Lt,diffuseRoughnessMap:ae,dispersion:wt,retroreflection:Dt,iridescence:Ee,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:ii,sheenColorMap:be,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:me,specularIntensityMap:H,transmission:Oe,transmissionMap:te,thicknessMap:J,gradientMap:ge,opaque:x.transparent===!1&&x.blending===fn&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:pe,alphaHash:Be,combine:x.combine,mapUv:Ae&&p(x.map.channel),aoMapUv:Vt&&p(x.aoMap.channel),lightMapUv:Qe&&p(x.lightMap.channel),bumpMapUv:at&&p(x.bumpMap.channel),normalMapUv:lt&&p(x.normalMap.channel),displacementMapUv:ei&&p(x.displacementMap.channel),emissiveMapUv:Mt&&p(x.emissiveMap.channel),metalnessMapUv:ti&&p(x.metalnessMap.channel),roughnessMapUv:gi&&p(x.roughnessMap.channel),anisotropyMapUv:je&&p(x.anisotropyMap.channel),clearcoatMapUv:D&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(x.sheenRoughnessMap.channel),specularMapUv:ee&&p(x.specularMap.channel),specularColorMapUv:me&&p(x.specularColorMap.channel),specularIntensityMapUv:H&&p(x.specularIntensityMap.channel),transmissionMapUv:te&&p(x.transmissionMap.channel),thicknessMapUv:J&&p(x.thicknessMap.channel),alphaMapUv:ue&&p(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(lt||jt),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Ae||ue),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:oe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ne,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:he,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&rt.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:Mt&&x.emissiveMap.isVideoTexture===!0&&rt.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Et,flipSided:x.side===bi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:tt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&x.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function v(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)b.push(C),b.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(b,x),g(b,x),b.push(r.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function m(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let b=d[x.type],C;if(b){let A=xn[b];C=Rp.clone(A.uniforms)}else C=x.uniforms;return C}function S(x,b){let C=u.get(b);return C!==void 0?++C.usedTimes:(C=new Ly(r,b,x,n),c.push(C),u.set(b,C)),C}function _(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function E(){a.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:E}}function By(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function Hy(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Yp(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function jp(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,v,m,g){let y=r[e];return y===void 0?(y={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},r[e]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=f,y.materialVariant=o(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function l(d,p,f,v,m,g,y){y.reversedDepth===!0&&(m=-m);let S=a(d,p,f,v,m,g);f.transmission>0?i.push(S):f.transparent===!0?n.push(S):t.push(S)}function c(d,p,f,v,m,g){let y=a(d,p,f,v,m,g);f.transmission>0?i.unshift(y):f.transparent===!0?n.unshift(y):t.unshift(y)}function u(d,p){t.length>1&&t.sort(d||Hy),i.length>1&&i.sort(p||Yp),n.length>1&&n.sort(p||Yp)}function h(){for(let d=e,p=r.length;d<p;d++){let f=r[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:h,sort:u}}function Uy(){let r=new WeakMap;function e(i,n){let s=r.get(i),o;return s===void 0?(o=new jp,r.set(i,[o])):n>=s.length?(o=new jp,s.push(o)):o=s[n],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function Oy(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new ce};break;case"SpotLight":t={position:new P,direction:new P,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":t={color:new ce,position:new P,halfWidth:new P,halfHeight:new P};break}return r[e.id]=t,t}}}function ky(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var zy=0;function Gy(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function Vy(r){let e=new Oy,t=ky(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let n=new P,s=new Fe,o=new Fe;function a(c){let u=0,h=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,f=0,v=0,m=0,g=0,y=0,S=0,_=0,T=0,E=0,x=0,b=0,C=0,A=0;c.sort(Gy);for(let F=0,O=c.length;F<O;F++){let I=c[F],N=I.color,B=I.intensity,G=I.distance,Z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ss?Z=I.shadow.map.texture:Z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=N.r*B,h+=N.g*B,d+=N.b*B;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],B);A++}else if(I.isSunLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[f]=K,i.sunShadowMap[f]=Z;let ne=W.getViewportCount();for(let xe=0;xe<ne;xe++)i.sunShadowMatrix[v+xe]=W.getMatrix(xe),i.sunShadowCascade[v+xe]=W._cascadeData[xe];v+=ne,f++}i.sun[p]=k,p++}else if(I.isDirectionalLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=I.shadow.matrix,T++}i.directional[m]=k,m++}else if(I.isSpotLight){let k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(N).multiplyScalar(B),k.distance=G,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[y]=k;let W=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,W.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[y]=W.matrix,I.castShadow){let K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.spotShadow[y]=K,i.spotShadowMap[y]=Z,x++}y++}else if(I.isRectAreaLight){let k=e.get(I);k.color.copy(N).multiplyScalar(B),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[S]=k,S++}else if(I.isPointLight){let k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let W=I.shadow,K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,i.pointShadow[g]=K,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=I.shadow.matrix,E++}i.point[g]=k,g++}else if(I.isHemisphereLight){let k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(B),k.groundColor.copy(I.groundColor).multiplyScalar(B),i.hemi[_]=k,_++}}S>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let L=i.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==y||L.rectAreaLength!==S||L.hemiLength!==_||L.numSunShadows!==f||L.numDirectionalShadows!==T||L.numPointShadows!==E||L.numSpotShadows!==x||L.numSpotMaps!==b||L.numLightProbes!==A)&&(i.sun.length=p,i.directional.length=m,i.spot.length=y,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+b-C,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,L.sunLength=p,L.directionalLength=m,L.pointLength=g,L.spotLength=y,L.rectAreaLength=S,L.hemiLength=_,L.numSunShadows=f,L.numDirectionalShadows=T,L.numPointShadows=E,L.numSpotShadows=x,L.numSpotMaps=b,L.numLightProbes=A,i.version=zy++)}function l(c,u){let h=0,d=0,p=0,f=0,v=0,m=0,g=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let _=c[y];if(_.isSunLight){let T=i.sun[h];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),h++}else if(_.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),d++}else if(_.isSpotLight){let T=i.spot[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),f++}else if(_.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Zp(r){let e=new Vy(r),t=[],i=[],n=[];function s(h){u.camera=h,t.length=0,i.length=0,n.length=0}function o(h){h.isLightProbeGrid?n.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),n.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Wy(r){let e=new WeakMap;function t(n,s=0){let o=e.get(n),a;return o===void 0?(a=new Zp(r),e.set(n,[a])):s>=o.length?(a=new Zp(r),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
}`,Yy=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],jy=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Kp=new Fe,yo=new P,zh=new P;function Zy(r,e,t){let i=new Jn,n=new Re,s=new Re,o=new pt,a=new cr,l=new _a,c={},u=t.maxTextureSize,h={[ji]:bi,[bi]:ji,[Et]:Et},d=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Xy,fragmentShader:qy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new $e;f.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new U(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ao;let g=this.type;this.render=function(E,x,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===qd&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ao);let C=r.getRenderTarget(),A=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Ts),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let O=g!==this.type;O&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=E.length;I<N;I++){let B=E[I],G=B.shadow;if(G===void 0){Ne("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let Z=G.getFrameExtents();n.multiply(Z),s.copy(G.mapSize),(n.x>u||n.y>u)&&(n.x>u&&(s.x=Math.floor(u/Z.x),n.x=s.x*Z.x,G.mapSize.x=s.x),n.y>u&&(s.y=Math.floor(u/Z.y),n.y=s.y*Z.y,G.mapSize.y=s.y));let k=r.state.buffers.depth.getReversed();if(G.camera._reversedDepth=k,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===fr){if(B.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Xt(n.x,n.y,{format:ss,type:si,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new zi(n.x,n.y,Jt),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=ki,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gt,G.map.depthTexture.magFilter=gt}else B.isPointLight?(G.map=new Mo(n.x),G.map.depthTexture=new jr(n.x,Ii)):(G.map=new Xt(n.x,n.y),G.map.depthTexture=new zi(n.x,n.y,Ii)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=ki,this.type===ao?(G.map.depthTexture.compareFunction=k?Sh:Eh,G.map.depthTexture.minFilter=Ve,G.map.depthTexture.magFilter=Ve):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=gt,G.map.depthTexture.magFilter=gt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let W=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();B.isPointLight!==!0&&G.updateMatrices(B,b);let K=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let ne=0;ne<W;ne++){let xe=G.getCamera(ne);if(B.isPointLight){let X=G.camera,re=G.matrix,_e=B.distance||X.far;_e!==X.far&&(X.far=_e,X.updateProjectionMatrix()),yo.setFromMatrixPosition(B.matrixWorld),X.position.copy(yo),zh.copy(X.position),zh.add(Yy[ne]),X.up.copy(jy[ne]),X.lookAt(zh),X.updateMatrixWorld(),re.makeTranslation(-yo.x,-yo.y,-yo.z),Kp.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Kp,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,ne),r.clear();else{ne===0&&(r.setRenderTarget(G.map),r.clear());let X=G.getViewport(ne);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),F.viewport(o)}i=G.getFrustum(ne),_(x,b,xe,B,K,this.type)}G.isPointLightShadow!==!0&&this.type===fr&&y(G,b),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(C,A,L)};function y(E,x){let b=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Xt(n.x,n.y,{format:ss,type:si}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(x,null,b,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(x,null,b,p,v,null)}function S(E,x,b,C){let A=null,L=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)A=L;else if(A=b.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=A.uuid,O=x.uuid,I=c[F];I===void 0&&(I={},c[F]=I);let N=I[O];N===void 0&&(N=A.clone(),I[O]=N,x.addEventListener("dispose",T)),A=N}if(A.visible=x.visible,A.wireframe=x.wireframe,C===fr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:h[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=r.properties.get(A);F.light=b}return A}function _(E,x,b,C,A,L){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===fr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let I=e.update(E),N=E.material;if(Array.isArray(N)){let B=I.groups;for(let G=0,Z=B.length;G<Z;G++){let k=B[G],W=N[k.materialIndex];if(W&&W.visible){let K=S(E,W,C,L);E.onBeforeShadow(r,E,x,b,I,K,k),r.renderBufferDirect(b,null,I,K,E,k),E.onAfterShadow(r,E,x,b,I,K,k)}}}else if(N.visible){let B=S(E,N,C,L);E.onBeforeShadow(r,E,x,b,I,B,null),r.renderBufferDirect(b,null,I,B,E,null),E.onAfterShadow(r,E,x,b,I,B,null)}}let O=E.children;for(let I=0,N=O.length;I<N;I++)_(O[I],x,b,C,A,L)}function T(E){E.target.removeEventListener("dispose",T);for(let b in c){let C=c[b],A=E.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Ky(r,e){function t(){let H=!1,te=new pt,J=null,ge=new pt(0,0,0,0);return{setMask:function(ue){J!==ue&&!H&&(r.colorMask(ue,ue,ue,ue),J=ue)},setLocked:function(ue){H=ue},setClear:function(ue,pe,Be,tt,he){he===!0&&(ue*=tt,pe*=tt,Be*=tt),te.set(ue,pe,Be,tt),ge.equals(te)===!1&&(r.clearColor(ue,pe,Be,tt),ge.copy(te))},reset:function(){H=!1,J=null,ge.set(-1,0,0,0)}}}function i(){let H=!1,te=!1,J=null,ge=null,ue=null;return{setReversed:function(pe){if(te!==pe){let Be=e.get("EXT_clip_control");pe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),te=pe;let tt=ue;ue=null,this.setClear(tt)}},getReversed:function(){return te},setTest:function(pe){pe?oe(r.DEPTH_TEST):se(r.DEPTH_TEST)},setMask:function(pe){J!==pe&&!H&&(r.depthMask(pe),J=pe)},setFunc:function(pe){if(te&&(pe=wp[pe]),ge!==pe){switch(pe){case aa:r.depthFunc(r.NEVER);break;case la:r.depthFunc(r.ALWAYS);break;case ca:r.depthFunc(r.LESS);break;case Js:r.depthFunc(r.LEQUAL);break;case ha:r.depthFunc(r.EQUAL);break;case ua:r.depthFunc(r.GEQUAL);break;case da:r.depthFunc(r.GREATER);break;case pa:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ge=pe}},setLocked:function(pe){H=pe},setClear:function(pe){ue!==pe&&(ue=pe,te&&(pe=1-pe),r.clearDepth(pe))},reset:function(){H=!1,J=null,ge=null,ue=null,te=!1}}}function n(){let H=!1,te=null,J=null,ge=null,ue=null,pe=null,Be=null,tt=null,he=null;return{setTest:function(Ue){H||(Ue?oe(r.STENCIL_TEST):se(r.STENCIL_TEST))},setMask:function(Ue){te!==Ue&&!H&&(r.stencilMask(Ue),te=Ue)},setFunc:function(Ue,et,Se){(J!==Ue||ge!==et||ue!==Se)&&(r.stencilFunc(Ue,et,Se),J=Ue,ge=et,ue=Se)},setOp:function(Ue,et,Se){(pe!==Ue||Be!==et||tt!==Se)&&(r.stencilOp(Ue,et,Se),pe=Ue,Be=et,tt=Se)},setLocked:function(Ue){H=Ue},setClear:function(Ue){he!==Ue&&(r.clearStencil(Ue),he=Ue)},reset:function(){H=!1,te=null,J=null,ge=null,ue=null,pe=null,Be=null,tt=null,he=null}}}let s=new t,o=new i,a=new n,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,f=[],v=null,m=!1,g=null,y=null,S=null,_=null,T=null,E=null,x=null,b=new ce(0,0,0),C=0,A=!1,L=null,F=null,O=null,I=null,N=null,B=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,k=r.getParameter(r.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=Z>=2);let W=null,K={},ne=r.getParameter(r.SCISSOR_BOX),xe=r.getParameter(r.VIEWPORT),X=new pt().fromArray(ne),re=new pt().fromArray(xe);function _e(H,te,J,ge){let ue=new Uint8Array(4),pe=r.createTexture();r.bindTexture(H,pe),r.texParameteri(H,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(H,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Be=0;Be<J;Be++)H===r.TEXTURE_3D||H===r.TEXTURE_2D_ARRAY?r.texImage3D(te,0,r.RGBA,1,1,ge,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage2D(te+Be,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue);return pe}let fe={};fe[r.TEXTURE_2D]=_e(r.TEXTURE_2D,r.TEXTURE_2D,1),fe[r.TEXTURE_CUBE_MAP]=_e(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[r.TEXTURE_2D_ARRAY]=_e(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),fe[r.TEXTURE_3D]=_e(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(r.DEPTH_TEST),o.setFunc(Js),at(!1),lt(sh),oe(r.CULL_FACE),Vt(Ts);function oe(H){u[H]!==!0&&(r.enable(H),u[H]=!0)}function se(H){u[H]!==!1&&(r.disable(H),u[H]=!1)}function st(H,te){return d[H]!==te?(r.bindFramebuffer(H,te),d[H]=te,H===r.DRAW_FRAMEBUFFER&&(d[r.FRAMEBUFFER]=te),H===r.FRAMEBUFFER&&(d[r.DRAW_FRAMEBUFFER]=te),!0):!1}function Ae(H,te){let J=f,ge=!1;if(H){J=p.get(te),J===void 0&&(J=[],p.set(te,J));let ue=H.textures;if(J.length!==ue.length||J[0]!==r.COLOR_ATTACHMENT0){for(let pe=0,Be=ue.length;pe<Be;pe++)J[pe]=r.COLOR_ATTACHMENT0+pe;J.length=ue.length,ge=!0}}else J[0]!==r.BACK&&(J[0]=r.BACK,ge=!0);ge&&r.drawBuffers(J)}function Xe(H){return v!==H?(r.useProgram(H),v=H,!0):!1}let Ge={[Rs]:r.FUNC_ADD,[jd]:r.FUNC_SUBTRACT,[Zd]:r.FUNC_REVERSE_SUBTRACT};Ge[Kd]=r.MIN,Ge[$d]=r.MAX;let qe={[Jd]:r.ZERO,[Qd]:r.ONE,[ep]:r.SRC_COLOR,[ah]:r.SRC_ALPHA,[op]:r.SRC_ALPHA_SATURATE,[sp]:r.DST_COLOR,[ip]:r.DST_ALPHA,[tp]:r.ONE_MINUS_SRC_COLOR,[lh]:r.ONE_MINUS_SRC_ALPHA,[rp]:r.ONE_MINUS_DST_COLOR,[np]:r.ONE_MINUS_DST_ALPHA,[ap]:r.CONSTANT_COLOR,[lp]:r.ONE_MINUS_CONSTANT_COLOR,[cp]:r.CONSTANT_ALPHA,[hp]:r.ONE_MINUS_CONSTANT_ALPHA};function Vt(H,te,J,ge,ue,pe,Be,tt,he,Ue){if(H===Ts){m===!0&&(se(r.BLEND),m=!1);return}if(m===!1&&(oe(r.BLEND),m=!0),H!==Yd){if(H!==g||Ue!==A){if((y!==Rs||T!==Rs)&&(r.blendEquation(r.FUNC_ADD),y=Rs,T=Rs),Ue)switch(H){case fn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Wi:r.blendFunc(r.ONE,r.ONE);break;case rh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case oh:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ze("WebGLState: Invalid blending: ",H);break}else switch(H){case fn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Wi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case rh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",H);break}S=null,_=null,E=null,x=null,b.set(0,0,0),C=0,g=H,A=Ue}return}ue=ue||te,pe=pe||J,Be=Be||ge,(te!==y||ue!==T)&&(r.blendEquationSeparate(Ge[te],Ge[ue]),y=te,T=ue),(J!==S||ge!==_||pe!==E||Be!==x)&&(r.blendFuncSeparate(qe[J],qe[ge],qe[pe],qe[Be]),S=J,_=ge,E=pe,x=Be),(tt.equals(b)===!1||he!==C)&&(r.blendColor(tt.r,tt.g,tt.b,he),b.copy(tt),C=he),g=H,A=!1}function Qe(H,te){H.side===Et?se(r.CULL_FACE):oe(r.CULL_FACE);let J=H.side===bi;te&&(J=!J),at(J),H.blending===fn&&H.transparent===!1?Vt(Ts):Vt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let ge=H.stencilWrite;a.setTest(ge),ge&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Mt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):se(r.SAMPLE_ALPHA_TO_COVERAGE)}function at(H){L!==H&&(H?r.frontFace(r.CW):r.frontFace(r.CCW),L=H)}function lt(H){H!==Wd?(oe(r.CULL_FACE),H!==F&&(H===sh?r.cullFace(r.BACK):H===Xd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):se(r.CULL_FACE),F=H}function ei(H){H!==O&&(G&&r.lineWidth(H),O=H)}function Mt(H,te,J){H?(oe(r.POLYGON_OFFSET_FILL),(I!==te||N!==J)&&(I=te,N=J,o.getReversed()&&(te=-te,J=-J),r.polygonOffset(te,J))):se(r.POLYGON_OFFSET_FILL)}function ti(H){H?oe(r.SCISSOR_TEST):se(r.SCISSOR_TEST)}function gi(H){H===void 0&&(H=r.TEXTURE0+B-1),W!==H&&(r.activeTexture(H),W=H)}function jt(H,te,J){J===void 0&&(W===null?J=r.TEXTURE0+B-1:J=W);let ge=K[J];ge===void 0&&(ge={type:void 0,texture:void 0},K[J]=ge),(ge.type!==H||ge.texture!==te)&&(W!==J&&(r.activeTexture(J),W=J),r.bindTexture(H,te||fe[H]),ge.type=H,ge.texture=te)}function V(){let H=K[W];H!==void 0&&H.type!==void 0&&(r.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Lt(){try{r.compressedTexImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function wt(){try{r.compressedTexImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function Dt(){try{r.texSubImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function Ee(){try{r.texSubImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function ii(){try{r.compressedTexSubImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function Oe(){try{r.compressedTexSubImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function je(){try{r.texStorage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function D(){try{r.texStorage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function w(){try{r.texImage2D(...arguments)}catch(H){ze("WebGLState:",H)}}function Y(){try{r.texImage3D(...arguments)}catch(H){ze("WebGLState:",H)}}function ae(H){return h[H]!==void 0?h[H]:r.getParameter(H)}function ie(H,te){h[H]!==te&&(r.pixelStorei(H,te),h[H]=te)}function de(H){X.equals(H)===!1&&(r.scissor(H.x,H.y,H.z,H.w),X.copy(H))}function be(H){re.equals(H)===!1&&(r.viewport(H.x,H.y,H.z,H.w),re.copy(H))}function Q(H,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let ge=J.get(H);ge===void 0&&(ge=r.getUniformBlockIndex(te,H.name),r.uniformBlockBinding(te,ge,ge),J.set(H,ge))}function ee(H,te,J){let ue=c.get(te).get(H);l[ue]!==J&&(r.bindBufferBase(r.UNIFORM_BUFFER,ue,J),l[ue]=J)}function me(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},h={},W=null,K={},d={},l={},p=new WeakMap,f=[],v=null,m=!1,g=null,y=null,S=null,_=null,T=null,E=null,x=null,b=new ce(0,0,0),C=0,A=!1,L=null,F=null,O=null,I=null,N=null,X.set(0,0,r.canvas.width,r.canvas.height),re.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:oe,disable:se,bindFramebuffer:st,drawBuffers:Ae,useProgram:Xe,setBlending:Vt,setMaterial:Qe,setFlipSided:at,setCullFace:lt,setLineWidth:ei,setPolygonOffset:Mt,setScissorTest:ti,activeTexture:gi,bindTexture:jt,unbindTexture:V,compressedTexImage2D:Lt,compressedTexImage3D:wt,texImage2D:w,texImage3D:Y,pixelStorei:ie,getParameter:ae,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:je,texStorage3D:D,texSubImage2D:Dt,texSubImage3D:Ee,compressedTexSubImage2D:ii,compressedTexSubImage3D:Oe,scissor:de,viewport:be,reset:me}}function $y(r,e,t,i,n,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,h=new Set,d,p=new WeakMap,f=new Set,v=new FinalizationRegistry(D=>f.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,w){return m?new OffscreenCanvas(D,w):tr("canvas")}function y(D,w,Y){let ae=1,ie=je(D);if((ie.width>Y||ie.height>Y)&&(ae=Y/Math.max(ie.width,ie.height)),ae<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let de=Math.floor(ae*ie.width),be=Math.floor(ae*ie.height);d===void 0&&(d=g(de,be));let Q=w?g(de,be):d;return Q.width=de,Q.height=be,Q.getContext("2d").drawImage(D,0,0,de,be),Ne("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+be+")."),Q}else return"data"in D&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),D;return D}function S(D){return D.generateMipmaps}function _(D){r.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(D,w,Y,ae,ie,de=!1){if(D!==null){if(r[D]!==void 0)return r[D];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let be;ae&&(be=e.get("EXT_texture_norm16"),be||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===r.RED&&(Y===r.FLOAT&&(Q=r.R32F),Y===r.HALF_FLOAT&&(Q=r.R16F),Y===r.UNSIGNED_BYTE&&(Q=r.R8),Y===r.UNSIGNED_SHORT&&be&&(Q=be.R16_EXT),Y===r.SHORT&&be&&(Q=be.R16_SNORM_EXT)),w===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Q=r.R8UI),Y===r.UNSIGNED_SHORT&&(Q=r.R16UI),Y===r.UNSIGNED_INT&&(Q=r.R32UI),Y===r.BYTE&&(Q=r.R8I),Y===r.SHORT&&(Q=r.R16I),Y===r.INT&&(Q=r.R32I)),w===r.RG&&(Y===r.FLOAT&&(Q=r.RG32F),Y===r.HALF_FLOAT&&(Q=r.RG16F),Y===r.UNSIGNED_BYTE&&(Q=r.RG8),Y===r.UNSIGNED_SHORT&&be&&(Q=be.RG16_EXT),Y===r.SHORT&&be&&(Q=be.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Q=r.RG8UI),Y===r.UNSIGNED_SHORT&&(Q=r.RG16UI),Y===r.UNSIGNED_INT&&(Q=r.RG32UI),Y===r.BYTE&&(Q=r.RG8I),Y===r.SHORT&&(Q=r.RG16I),Y===r.INT&&(Q=r.RG32I)),w===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),Y===r.UNSIGNED_INT&&(Q=r.RGB32UI),Y===r.BYTE&&(Q=r.RGB8I),Y===r.SHORT&&(Q=r.RGB16I),Y===r.INT&&(Q=r.RGB32I)),w===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),Y===r.UNSIGNED_INT&&(Q=r.RGBA32UI),Y===r.BYTE&&(Q=r.RGBA8I),Y===r.SHORT&&(Q=r.RGBA16I),Y===r.INT&&(Q=r.RGBA32I)),w===r.RGB&&(Y===r.UNSIGNED_SHORT&&be&&(Q=be.RGB16_EXT),Y===r.SHORT&&be&&(Q=be.RGB16_SNORM_EXT),Y===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),Y===r.UNSIGNED_INT_10F_11F_11F_REV&&(Q=r.R11F_G11F_B10F)),w===r.RGBA){let ee=de?Hr:rt.getTransfer(ie);Y===r.FLOAT&&(Q=r.RGBA32F),Y===r.HALF_FLOAT&&(Q=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(Q=ee===_t?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT&&be&&(Q=be.RGBA16_EXT),Y===r.SHORT&&be&&(Q=be.RGBA16_SNORM_EXT),Y===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(D,w){let Y;return D?w===null||w===Ii||w===Ps?Y=r.DEPTH24_STENCIL8:w===Jt?Y=r.DEPTH32F_STENCIL8:w===xr&&(Y=r.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ii||w===Ps?Y=r.DEPTH_COMPONENT24:w===Jt?Y=r.DEPTH_COMPONENT32F:w===xr&&(Y=r.DEPTH_COMPONENT16),Y}function b(D,w){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==gt&&D.minFilter!==Ve?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function C(D){let w=new WeakRef(D);i.get(D).__ref=w,f.add(w),v.register(D,w,w)}function A(D){let w=i.get(D).__ref;w!==void 0&&(f.delete(w),v.unregister(w))}function L(D){O(D.target)}function F(D){I(D.target)}function O(D){D.removeEventListener("dispose",L),A(D),B(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&h.delete(D)}function I(D){D.removeEventListener("dispose",F),A(D),Z(D)}function N(){for(let D of f){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):O(w))}f.clear(),h.clear()}function B(D){let w=i.get(D);if(w.__webglInit===void 0)return;let Y=D.source,ae=p.get(Y);if(ae){let ie=ae[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&G(D),Object.keys(ae).length===0&&p.delete(Y)}i.remove(D)}function G(D){let w=i.get(D);r.deleteTexture(w.__webglTexture);let Y=D.source,ae=p.get(Y);delete ae[w.__cacheKey],o.memory.textures--}function Z(D){let w=i.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&O(Y),D.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let de=0;de<w.__webglFramebuffer[ie].length;de++)r.deleteFramebuffer(w.__webglFramebuffer[ie][de]);else r.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)r.deleteFramebuffer(w.__webglFramebuffer[ie]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ae=D.textures;for(let ie=0,de=ae.length;ie<de;ie++){let be=i.get(ae[ie]);be.__webglTexture&&(r.deleteTexture(be.__webglTexture),o.memory.textures--),i.remove(ae[ie])}i.remove(D)}let k=0;function W(){k=0}function K(){return k}function ne(D){k=D}function xe(){let D=k;return D>=n.maxTextures&&Ne("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,D}function X(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function re(D,w){let Y=i.get(D);if(D.isVideoTexture&&ii(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let ae=D.image;if(ae===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Qe(Y,D,w);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+w)}function _e(D,w){let Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){Qe(Y,D,w);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+w)}function fe(D,w){let Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){Qe(Y,D,w);return}t.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+w)}function oe(D,w){let Y=i.get(D);if(D.version>0&&Y.__version!==D.version){at(Y,D,w);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+w)}let se={[kt]:r.REPEAT,[Ft]:r.CLAMP_TO_EDGE,[Qs]:r.MIRRORED_REPEAT},st={[gt]:r.NEAREST,[Na]:r.NEAREST_MIPMAP_NEAREST,[Cs]:r.NEAREST_MIPMAP_LINEAR,[Ve]:r.LINEAR,[gr]:r.LINEAR_MIPMAP_NEAREST,[Mi]:r.LINEAR_MIPMAP_LINEAR},Ae={[xp]:r.NEVER,[wh]:r.ALWAYS,[vp]:r.LESS,[Eh]:r.LEQUAL,[yp]:r.EQUAL,[Sh]:r.GEQUAL,[bp]:r.GREATER,[Mp]:r.NOTEQUAL};function Xe(D,w){if(w.type===Jt&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Ve||w.magFilter===gr||w.magFilter===Cs||w.magFilter===Mi||w.minFilter===Ve||w.minFilter===gr||w.minFilter===Cs||w.minFilter===Mi)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,se[w.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,se[w.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,se[w.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,st[w.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,st[w.minFilter]),w.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,Ae[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gt||w.minFilter!==Cs&&w.minFilter!==Mi||w.type===Jt&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ge(D,w){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",L),C(w));let ae=w.source,ie=p.get(ae);ie===void 0&&(ie={},p.set(ae,ie));let de=X(w);if(de!==D.__cacheKey){ie[de]===void 0&&(ie[de]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ie[de].usedTimes++;let be=ie[D.__cacheKey];be!==void 0&&(ie[D.__cacheKey].usedTimes--,be.usedTimes===0&&G(w)),D.__cacheKey=de,D.__webglTexture=ie[de].texture}return Y}function qe(D,w,Y){return Math.floor(Math.floor(D/Y)/w)}function Vt(D,w,Y,ae){let de=D.updateRanges;if(de.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,Y,ae,w.data);else{de.sort((H,te)=>H.start-te.start);let be=0;for(let H=1;H<de.length;H++){let te=de[be],J=de[H],ge=te.start+te.count,ue=qe(J.start,w.width,4),pe=qe(te.start,w.width,4);J.start<=ge+1&&ue===pe&&qe(J.start+J.count-1,w.width,4)===ue?te.count=Math.max(te.count,J.start+J.count-te.start):(++be,de[be]=J)}de.length=be+1;let Q=t.getParameter(r.UNPACK_ROW_LENGTH),ee=t.getParameter(r.UNPACK_SKIP_PIXELS),me=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let H=0,te=de.length;H<te;H++){let J=de[H],ge=Math.floor(J.start/4),ue=Math.ceil(J.count/4),pe=ge%w.width,Be=Math.floor(ge/w.width),tt=ue,he=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(r.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(r.TEXTURE_2D,0,pe,Be,tt,he,Y,ae,w.data)}D.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Q),t.pixelStorei(r.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(r.UNPACK_SKIP_ROWS,me)}}function Qe(D,w,Y){let ae=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=r.TEXTURE_3D);let ie=Ge(D,w),de=w.source;t.bindTexture(ae,D.__webglTexture,r.TEXTURE0+Y);let be=i.get(de);if(de.version!==be.__version||ie===!0){if(t.activeTexture(r.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let he=rt.getPrimaries(rt.workingColorSpace),Ue=w.colorSpace===ln?null:rt.getPrimaries(w.colorSpace),et=w.colorSpace===ln||he===Ue?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let ee=y(w.image,!1,n.maxTextureSize);ee=Oe(w,ee);let me=s.convert(w.format,w.colorSpace),H=s.convert(w.type),te=E(w.internalFormat,me,H,w.normalized,w.colorSpace,w.isVideoTexture);Xe(ae,w);let J,ge=w.mipmaps,ue=w.isVideoTexture!==!0,pe=be.__version===void 0||ie===!0,Be=de.dataReady,tt=b(w,ee);if(w.isDepthTexture)te=x(w.format===kn,w.type),pe&&(ue?t.texStorage2D(r.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(r.TEXTURE_2D,0,te,ee.width,ee.height,0,me,H,null));else if(w.isDataTexture)if(ge.length>0){ue&&pe&&t.texStorage2D(r.TEXTURE_2D,tt,te,ge[0].width,ge[0].height);for(let he=0,Ue=ge.length;he<Ue;he++)J=ge[he],ue?Be&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,J.width,J.height,me,H,J.data):t.texImage2D(r.TEXTURE_2D,he,te,J.width,J.height,0,me,H,J.data);w.generateMipmaps=!1}else ue?(pe&&t.texStorage2D(r.TEXTURE_2D,tt,te,ee.width,ee.height),Be&&Vt(w,ee,me,H)):t.texImage2D(r.TEXTURE_2D,0,te,ee.width,ee.height,0,me,H,ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,tt,te,ge[0].width,ge[0].height,ee.depth);for(let he=0,Ue=ge.length;he<Ue;he++)if(J=ge[he],w.format!==At)if(me!==null)if(ue){if(Be)if(w.layerUpdates.size>0){let et=Fh(J.width,J.height,w.format,w.type);for(let Se of w.layerUpdates){let St=J.data.subarray(Se*et/J.data.BYTES_PER_ELEMENT,(Se+1)*et/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,Se,J.width,J.height,1,me,St)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,ee.depth,me,J.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,he,te,J.width,J.height,ee.depth,0,J.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Be&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,ee.depth,me,H,J.data):t.texImage3D(r.TEXTURE_2D_ARRAY,he,te,J.width,J.height,ee.depth,0,me,H,J.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ue&&pe&&t.texStorage2D(r.TEXTURE_2D,tt,te,ge[0].width,ge[0].height);for(let he=0,Ue=ge.length;he<Ue;he++)J=ge[he],w.format!==At?me!==null?ue?Be&&t.compressedTexSubImage2D(r.TEXTURE_2D,he,0,0,J.width,J.height,me,J.data):t.compressedTexImage2D(r.TEXTURE_2D,he,te,J.width,J.height,0,J.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Be&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,J.width,J.height,me,H,J.data):t.texImage2D(r.TEXTURE_2D,he,te,J.width,J.height,0,me,H,J.data)}else if(w.isDataArrayTexture)if(ue){if(pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,tt,te,ee.width,ee.height,ee.depth),Be)if(w.layerUpdates.size>0){let he=Fh(ee.width,ee.height,w.format,w.type);for(let Ue of w.layerUpdates){let et=ee.data.subarray(Ue*he/ee.data.BYTES_PER_ELEMENT,(Ue+1)*he/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Ue,ee.width,ee.height,1,me,H,et)}w.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,me,H,ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,me,H,ee.data);else if(w.isData3DTexture)ue?(pe&&t.texStorage3D(r.TEXTURE_3D,tt,te,ee.width,ee.height,ee.depth),Be&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,me,H,ee.data)):t.texImage3D(r.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,me,H,ee.data);else if(w.isFramebufferTexture){if(pe)if(ue)t.texStorage2D(r.TEXTURE_2D,tt,te,ee.width,ee.height);else{let he=ee.width,Ue=ee.height;for(let et=0;et<tt;et++)t.texImage2D(r.TEXTURE_2D,et,te,he,Ue,0,me,H,null),he>>=1,Ue>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in r){let he=r.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),ee.parentNode!==he){he.appendChild(ee),h.add(w),he.onpaint=Ue=>{let et=Ue.changedElements;for(let Se of h)et.includes(Se.image)&&(Se.needsUpdate=!0)},he.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,ee);else{let et=r.RGBA,Se=r.RGBA,St=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,et,Se,St,ee)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ge.length>0){if(ue&&pe){let he=je(ge[0]);t.texStorage2D(r.TEXTURE_2D,tt,te,he.width,he.height)}for(let he=0,Ue=ge.length;he<Ue;he++)J=ge[he],ue?Be&&t.texSubImage2D(r.TEXTURE_2D,he,0,0,me,H,J):t.texImage2D(r.TEXTURE_2D,he,te,me,H,J);w.generateMipmaps=!1}else if(ue){if(pe){let he=je(ee);t.texStorage2D(r.TEXTURE_2D,tt,te,he.width,he.height)}Be&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,me,H,ee)}else t.texImage2D(r.TEXTURE_2D,0,te,me,H,ee);S(w)&&w.mipmapsAutoUpdate===!0&&_(ae),be.__version=de.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function at(D,w,Y){if(w.image.length!==6)return;let ae=Ge(D,w),ie=w.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+Y);let de=i.get(ie);if(ie.version!==de.__version||ae===!0){t.activeTexture(r.TEXTURE0+Y);let be=rt.getPrimaries(rt.workingColorSpace),Q=w.colorSpace===ln?null:rt.getPrimaries(w.colorSpace),ee=w.colorSpace===ln||be===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let me=w.isCompressedTexture||w.image[0].isCompressedTexture,H=w.image[0]&&w.image[0].isDataTexture,te=[];for(let Se=0;Se<6;Se++)!me&&!H?te[Se]=y(w.image[Se],!0,n.maxCubemapSize):te[Se]=H?w.image[Se].image:w.image[Se],te[Se]=Oe(w,te[Se]);let J=te[0],ge=s.convert(w.format,w.colorSpace),ue=s.convert(w.type),pe=E(w.internalFormat,ge,ue,w.normalized,w.colorSpace),Be=w.isVideoTexture!==!0,tt=de.__version===void 0||ae===!0,he=ie.dataReady,Ue=b(w,J);Xe(r.TEXTURE_CUBE_MAP,w);let et;if(w.isDepthTexture){if(pe=x(w.format===kn,w.type),tt)if(Be)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,pe,J.width,J.height);else for(let Se=0;Se<6;Se++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,J.width,J.height,0,ge,ue,null)}else if(me){Be&&tt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ue,pe,J.width,J.height);for(let Se=0;Se<6;Se++){et=te[Se].mipmaps;for(let St=0;St<et.length;St++){let ci=et[St];w.format!==At?ge!==null?Be?he&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,0,0,ci.width,ci.height,ge,ci.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,pe,ci.width,ci.height,0,ci.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,0,0,ci.width,ci.height,ge,ue,ci.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St,pe,ci.width,ci.height,0,ge,ue,ci.data)}}}else{if(et=w.mipmaps,Be&&tt){et.length>0&&Ue++;let Se=je(te[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Ue,pe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(H){Be?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,te[Se].width,te[Se].height,ge,ue,te[Se].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,te[Se].width,te[Se].height,0,ge,ue,te[Se].data);for(let St=0;St<et.length;St++){let Gn=et[St].image[Se].image;Be?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,0,0,Gn.width,Gn.height,ge,ue,Gn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,pe,Gn.width,Gn.height,0,ge,ue,Gn.data)}}else{Be?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ge,ue,te[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,pe,ge,ue,te[Se]);for(let St=0;St<et.length;St++){let ci=et[St];Be?he&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,0,0,ge,ue,ci.image[Se]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,St+1,pe,ge,ue,ci.image[Se])}}}S(w)&&w.mipmapsAutoUpdate===!0&&_(r.TEXTURE_CUBE_MAP),de.__version=ie.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function lt(D,w,Y,ae,ie,de){let be=s.convert(Y.format,Y.colorSpace),Q=s.convert(Y.type),ee=E(Y.internalFormat,be,Q,Y.normalized,Y.colorSpace),me=i.get(w),H=i.get(Y);if(H.__renderTarget=w,!me.__hasExternalTextures){let te=Math.max(1,w.width>>de),J=Math.max(1,w.height>>de);ie===r.TEXTURE_3D||ie===r.TEXTURE_2D_ARRAY?t.texImage3D(ie,de,ee,te,J,w.depth,0,be,Q,null):t.texImage2D(ie,de,ee,te,J,0,be,Q,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),Ee(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ae,ie,H.__webglTexture,0,Dt(w)):(ie===r.TEXTURE_2D||ie>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ae,ie,H.__webglTexture,de),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ei(D,w,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,D),w.depthBuffer){let ae=w.depthTexture,ie=ae&&ae.isDepthTexture?ae.type:null,de=x(w.stencilBuffer,ie),be=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Ee(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Dt(w),de,w.width,w.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt(w),de,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,de,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,be,r.RENDERBUFFER,D)}else{let ae=w.textures;for(let ie=0;ie<ae.length;ie++){let de=ae[ie],be=s.convert(de.format,de.colorSpace),Q=s.convert(de.type),ee=E(de.internalFormat,be,Q,de.normalized,de.colorSpace);Ee(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Dt(w),ee,w.width,w.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Dt(w),ee,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ee,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Mt(D,w,Y){let ae=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(w.depthTexture);ie.__renderTarget=w;let de=ae?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||de.width!==w.width||de.height!==w.height)&&(de.width=w.width,de.height=w.height,w.depthTexture.needsUpdate=!0),ae?oe(w.depthTexture,0):re(w.depthTexture,0);let be=ie.__webglTexture,Q=Dt(w),ee=ae?r.TEXTURE_CUBE_MAP_POSITIVE_X+Y:r.TEXTURE_2D,me=w.depthTexture.format===kn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===ki)Ee(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,ee,be,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,me,ee,be,0);else if(w.depthTexture.format===kn)Ee(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,ee,be,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,me,ee,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ti(D){let w=i.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let ae=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",ie)};ae.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=ae}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ae=0;ae<6;ae++)Mt(w.__webglFramebuffer[ae],D,ae);else D.texture.mipmaps.length>0?Mt(w.__webglFramebuffer[0],D,0):Mt(w.__webglFramebuffer,D,0);else if(Y){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=r.createRenderbuffer(),ei(w.__webglDepthbuffer[ae],D,!1);else{let ie=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer[ae];r.bindRenderbuffer(r.RENDERBUFFER,de),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,de)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),ei(w.__webglDepthbuffer,D,!1);else{let ie=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,de),r.framebufferRenderbuffer(r.FRAMEBUFFER,ie,r.RENDERBUFFER,de)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function gi(D,w,Y){let ae=i.get(D);w!==void 0&&lt(ae.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&ti(D)}function jt(D){let w=D.texture,Y=i.get(D),ae=i.get(w);D.addEventListener("dispose",F),C(D);let ie=D.textures,de=D.isWebGLCubeRenderTarget===!0,be=ie.length>1;if(be||(ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture()),ae.__version=w.version,o.memory.textures++),de){Y.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){Y.__webglFramebuffer[Q]=[];for(let ee=0;ee<w.mipmaps.length;ee++)Y.__webglFramebuffer[Q][ee]=r.createFramebuffer()}else Y.__webglFramebuffer[Q]=r.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)Y.__webglFramebuffer[Q]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(be)for(let Q=0,ee=ie.length;Q<ee;Q++){let me=i.get(ie[Q]);me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture(),o.memory.textures++)}if(D.samples>0&&Ee(D)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];Y.__webglColorRenderbuffer[Q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[Q]);let me=s.convert(ee.format,ee.colorSpace),H=s.convert(ee.type),te=E(ee.internalFormat,me,H,ee.normalized,ee.colorSpace,D.isXRRenderTarget===!0),J=Dt(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,J,te,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,Y.__webglColorRenderbuffer[Q])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),ei(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(de){t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture),Xe(r.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)lt(Y.__webglFramebuffer[Q][ee],D,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else lt(Y.__webglFramebuffer[Q],D,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(w)?_(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(be){for(let Q=0,ee=ie.length;Q<ee;Q++){let me=ie[Q],H=i.get(me),te=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(te=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(te,H.__webglTexture),Xe(te,me),lt(Y.__webglFramebuffer,D,me,r.COLOR_ATTACHMENT0+Q,te,0),S(me)&&_(te)}t.unbindTexture()}else{let Q=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Q=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),Xe(Q,w),w.mipmaps.length>0)for(let ee=0;ee<w.mipmaps.length;ee++)lt(Y.__webglFramebuffer[ee],D,w,r.COLOR_ATTACHMENT0,Q,ee);else lt(Y.__webglFramebuffer,D,w,r.COLOR_ATTACHMENT0,Q,0);S(w)?_(Q):w.mipmaps.length>0&&r.texParameteri(Q,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&ti(D)}function V(D){let w=D.textures;for(let Y=0,ae=w.length;Y<ae;Y++){let ie=w[Y];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let de=T(D),be=i.get(ie).__webglTexture;t.bindTexture(de,be),_(de),t.unbindTexture()}}}let Lt=[];function wt(D){if(D.samples>0){if(Ee(D)===!1){let w=D.textures,Y=D.width,ae=D.height,ie=r.COLOR_BUFFER_BIT,de=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,be=i.get(D),Q=w.length>1;if(Q)for(let me=0;me<w.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,be.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,be.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let me=0;me<w.length;me++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ie|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ie|=r.STENCIL_BUFFER_BIT)),Q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,be.__webglColorRenderbuffer[me]);let H=i.get(w[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,H,0)}r.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,ie,r.NEAREST),l===!0&&(Lt.length=0,Lt.push(r.COLOR_ATTACHMENT0+me),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Lt.push(de),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Q)for(let me=0;me<w.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,be.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,be.__webglColorRenderbuffer[me]);let H=i.get(w[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,be.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,H,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Dt(D){return Math.min(n.maxSamples,D.samples)}function Ee(D){let w=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ii(D){let w=o.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function Oe(D,w){let Y=D.colorSpace,ae=D.format,ie=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==Nt&&Y!==ln&&(rt.getTransfer(Y)===_t?(ae!==At||ie!==fi)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",Y)),w}function je(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=W,this.getTextureUnits=K,this.setTextureUnits=ne,this.setTexture2D=re,this.setTexture2DArray=_e,this.setTexture3D=fe,this.setTextureCube=oe,this.rebindTextures=gi,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=ti,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Ee,this.dispose=N}function Jy(r,e){function t(i,n=ln){let s,o=rt.getTransfer(n);if(i===fi)return r.UNSIGNED_BYTE;if(i===Ha)return r.UNSIGNED_SHORT_4_4_4_4;if(i===Ua)return r.UNSIGNED_SHORT_5_5_5_1;if(i===vh)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===gh)return r.BYTE;if(i===xh)return r.SHORT;if(i===xr)return r.UNSIGNED_SHORT;if(i===Ba)return r.INT;if(i===Ii)return r.UNSIGNED_INT;if(i===Jt)return r.FLOAT;if(i===si)return r.HALF_FLOAT;if(i===bh)return r.ALPHA;if(i===Mh)return r.RGB;if(i===At)return r.RGBA;if(i===ki)return r.DEPTH_COMPONENT;if(i===kn)return r.DEPTH_STENCIL;if(i===Oa)return r.RED;if(i===ka)return r.RED_INTEGER;if(i===ss)return r.RG;if(i===za)return r.RG_INTEGER;if(i===Ga)return r.RGBA_INTEGER;if(i===co||i===ho||i===uo||i===po)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ho)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===po)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Va||i===Wa||i===Xa||i===qa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Va)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ya||i===ja||i===Za||i===Ka||i===$a||i===fo||i===Ja)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ya||i===ja)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Za)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ka)return s.COMPRESSED_R11_EAC;if(i===$a)return s.COMPRESSED_SIGNED_R11_EAC;if(i===fo)return s.COMPRESSED_RG11_EAC;if(i===Ja)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qa||i===el||i===tl||i===il||i===nl||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===dl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Qa)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===el)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===il)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ll)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ul)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dl)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pl||i===fl||i===ml)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pl)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gl||i===xl||i===mo||i===vl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===gl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ps?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}var Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eb=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new It({vertexShader:Qy,fragmentShader:eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new ct(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends sn{constructor(e,t){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,f=null,v=typeof XRWebGLBinding<"u",m=new jh,g={},y=t.getContextAttributes(),S=null,_=null,T=[],E=[],x=new Re,b=null,C=null,A=new Ot;A.viewport=new pt;let L=new Ot;L.viewport=new pt;let F=[A,L],O=new Pa,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let re=T[X];return re===void 0&&(re=new rr,T[X]=re),re.getTargetRaySpace()},this.getControllerGrip=function(X){let re=T[X];return re===void 0&&(re=new rr,T[X]=re),re.getGripSpace()},this.getHand=function(X){let re=T[X];return re===void 0&&(re=new rr,T[X]=re),re.getHandSpace()};function B(X){let re=E.indexOf(X.inputSource);if(re===-1)return;let _e=T[re];_e!==void 0&&(_e.update(X.inputSource,X.frame,c||o),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",Z);for(let X=0;X<T.length;X++){let re=E[X];re!==null&&(E[X]=null,T[X].disconnect(re))}I=null,N=null,m.reset();for(let X in g)delete g[X];if(e.setRenderTarget(S),p=null,d=null,h=null,n=null,_=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),C!==null){let X=C.camera;X.fov=C.fov,X.zoom=C.zoom,X.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(S=e.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",G),n.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,fe=null,oe=null;y.depth&&(oe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=y.stencil?kn:ki,fe=y.stencil?Ps:Ii);let se={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(se),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Xt(d.textureWidth,d.textureHeight,{format:At,type:fi,depthTexture:new zi(d.textureWidth,d.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _e={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,_e),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Xt(p.framebufferWidth,p.framebufferHeight,{format:At,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),xe.setContext(n),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(X){for(let re=0;re<X.removed.length;re++){let _e=X.removed[re],fe=E.indexOf(_e);fe>=0&&(E[fe]=null,T[fe].disconnect(_e))}for(let re=0;re<X.added.length;re++){let _e=X.added[re],fe=E.indexOf(_e);if(fe===-1){for(let se=0;se<T.length;se++)if(se>=E.length){E.push(_e),fe=se;break}else if(E[se]===null){E[se]=_e,fe=se;break}if(fe===-1)break}let oe=T[fe];oe&&oe.connect(_e)}}function k(X,re){re===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(re.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let re=X.near,_e=X.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),O.near=L.near=A.near=re,O.far=L.far=A.far=_e,(I!==O.near||N!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,N=O.far),O.layers.mask=X.layers.mask|6,A.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let fe=X.parent,oe=O.cameras;k(O,fe);for(let se=0;se<oe.length;se++)k(oe[se],fe);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&X.isPerspectiveCamera&&(C={camera:X,fov:X.fov,zoom:X.zoom}),W(X,O,fe)};function W(X,re,_e){_e===null?X.matrix.copy(re.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(re.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ms*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(X){return g[X]};let K=null;function ne(X,re){if(u=re.getViewerPose(c||o),f=re,u!==null){let _e=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let fe=!1;_e.length!==O.cameras.length&&(O.cameras.length=0,fe=!0);for(let Ae=0;Ae<_e.length;Ae++){let Xe=_e[Ae],Ge=null;if(p!==null)Ge=p.getViewport(Xe);else{let Vt=h.getViewSubImage(d,Xe);Ge=Vt.viewport,Ae===0&&(e.setRenderTargetTextures(_,Vt.colorTexture,Vt.depthStencilTexture),e.setRenderTarget(_))}let qe=F[Ae];qe===void 0&&(qe=new Ot,qe.layers.enable(Ae),qe.viewport=new pt,F[Ae]=qe),qe.matrix.fromArray(Xe.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(Xe.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Ae===0&&(O.matrix.copy(qe.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),fe===!0&&O.cameras.push(qe)}let oe=n.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Ae=h.getDepthInformation(_e[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,n.renderState)}if(oe&&oe.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Ae=0;Ae<_e.length;Ae++){let Xe=_e[Ae].camera;if(Xe){let Ge=g[Xe];Ge||(Ge=new Zr,g[Xe]=Ge);let qe=h.getCameraImage(Xe);Ge.sourceTexture=qe}}}}for(let _e=0;_e<T.length;_e++){let fe=E[_e],oe=T[_e];fe!==null&&oe!==void 0&&oe.update(fe,re,c||o)}K&&K(X,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),f=null}let xe=new $p;xe.setAnimationLoop(ne),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}},tb=new Fe,lf=new We;lf.set(-1,0,0,0,1,0,0,0,1);function ib(r,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Ih(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),f(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===bi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===bi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),S=y.envMap,_=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(tb.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function nb(r,e,t,i){let n={},s={};function o(y,S){let _=S.program;i.uniformBlockBinding(y,_,n[y.id])}function a(y,S){let _=n[y.id];_===void 0&&(f(y),_=l(y),n[y.id]=_,y.addEventListener("dispose",m));let T=S.program;i.updateUBOMapping(y,T);let E=e.render.frame;s[y.id]!==E&&(c(y),s[y.id]=E)}function l(y){let S=r.createBuffer(),_=y.__size,T=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,_,T),r.bindBuffer(r.UNIFORM_BUFFER,null),S}function c(y){let S=n[y.id],_=y.uniforms,T=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let E=0,x=_.length;E<x;E++){let b=_[E];if(Array.isArray(b))for(let C=0,A=b.length;C<A;C++)u(b[C],E,C,T);else u(b,E,0,T)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(y,S,_,T){if(d(y,S,_,T)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let C=0;C<x.length;C++){let A=x[C],L=v(A,!0);h(A,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,y.__data)}}function h(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function d(y,S,_,T){let E=y.value,x=S+"_"+_;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);let b=T[x],C=!1;for(let A=0;A<E.length;A++)p(E[A],b,A)===!0&&(C=!0);return C}return p(E,T,x)}function p(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let T=S[_];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function f(y){let S=y.uniforms,_=0,T=16;for(let x=0,b=S.length;x<b;x++){let C=Array.isArray(S[x])?S[x]:[S[x]];for(let A=0,L=C.length;A<L;A++){let F=C[A],O=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(S[x])||Array.isArray(F.value),N=_;for(let G=0,Z=O.length;G<Z;G++){let k=O[G],W=v(k,I),K=_%T,ne=K%W.boundary,xe=K+ne;_+=ne,xe!==0&&T-xe<W.storage&&(_+=T-xe),G===0&&(N=_),_+=W.storage}let B=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new B((_-N)/Float32Array.BYTES_PER_ELEMENT),F.__offset=N}}let E=_%T;return E>0&&(_+=T-E),y.__size=_,y.__cache={},this}function v(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let S=y.target;S.removeEventListener("dispose",m),r.deleteBuffer(n[S.id]),delete n[S.id],delete s[S.id]}function g(){for(let y in n)r.deleteBuffer(n[y]);n={},s={}}return{bind:o,update:a,dispose:g}}var sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gn=null;function rb(){return gn===null&&(gn=new pi(sb,16,16,ss,si),gn.name="DFG_LUT",gn.minFilter=Ve,gn.magFilter=Ve,gn.wrapS=Ft,gn.wrapT=Ft,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}var El=class{constructor(e={}){let{canvas:t=_p(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=fi}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let v=p,m=new Set([Ga,za,ka]),g=new Set([fi,Ii,xr,Ps,Ha,Ua]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,E=null,x=[],b=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,F=null,O=null,I=null,N=null;this._outputColorSpace=Ze;let B=0,G=0,Z=null,k=-1,W=null,K=new pt,ne=new pt,xe=null,X=new ce(0),re=0,_e=t.width,fe=t.height,oe=1,se=null,st=null,Ae=new pt(0,0,_e,fe),Xe=new pt(0,0,_e,fe),Ge=!1,qe=new Jn,Vt=new xa,Qe=!1,at=!1,lt=new Fe,ei=new P,Mt=new pt,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gi=!1;function jt(){return Z===null?oe:1}let V=i;function Lt(R,z){return t.getContext(R,z)}let wt,Dt,Ee,ii,Oe,je,D,w,Y,ae,ie,de,be,Q,ee,me,H,te,J,ge,ue,pe,Be;try{let R={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Se,!1),V===null){let z="webgl2";if(V=Lt(z,R),V===null)throw Lt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(R){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),ze("WebGLRenderer: "+R.message),R}function tt(){wt=new gv(V),wt.init(),ue=new Jy(V,wt),Dt=new rv(V,wt,e,ue),Ee=new Ky(V,wt),Dt.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),O=V.createFramebuffer(),I=V.createFramebuffer(),N=V.createFramebuffer(),ii=new yv(V),Oe=new By,je=new $y(V,wt,Ee,Oe,Dt,ue,ii),D=new mv(A),w=new M0(V),pe=new nv(V,w),Y=new xv(V,w,ii,pe),ae=new Mv(V,Y,w,pe,ii),te=new bv(V,Dt,je),ee=new ov(Oe),ie=new Ny(A,D,wt,Dt,pe,ee),de=new ib(A,Oe),be=new Uy,Q=new Wy(wt),H=new iv(A,D,Ee,ae,f,l),me=new Zy(A,ae,Dt),Be=new nb(V,ii,Dt,Ee),J=new sv(V,wt,ii),ge=new vv(V,wt,ii),ii.programs=ie.programs,A.capabilities=Dt,A.extensions=wt,A.properties=Oe,A.renderLists=be,A.shadowMap=me,A.state=Ee,A.info=ii}v!==fi&&(C=new Ev(v,t.width,t.height,a,n,s));let he=new Zh(A,V);this.xr=he,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=wt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=wt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(R){R!==void 0&&(oe=R,this.setSize(_e,fe,!1))},this.getSize=function(R){return R.set(_e,fe)},this.setSize=function(R,z,$=!0){if(he.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=R,fe=z,t.width=Math.floor(R*oe),t.height=Math.floor(z*oe),$===!0&&(t.style.width=R+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(_e*oe,fe*oe).floor()},this.setDrawingBufferSize=function(R,z,$){_e=R,fe=z,oe=$,t.width=Math.floor(R*$),t.height=Math.floor(z*$),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(v===fi){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(K)},this.getViewport=function(R){return R.copy(Ae)},this.setViewport=function(R,z,$,q){R.isVector4?Ae.set(R.x,R.y,R.z,R.w):Ae.set(R,z,$,q),Ee.viewport(K.copy(Ae).multiplyScalar(jt()).round())},this.getScissor=function(R){return R.copy(Xe)},this.setScissor=function(R,z,$,q){R.isVector4?Xe.set(R.x,R.y,R.z,R.w):Xe.set(R,z,$,q),Ee.scissor(ne.copy(Xe).multiplyScalar(jt()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(R){Ee.setScissorTest(Ge=R)},this.setOpaqueSort=function(R){se=R},this.setTransparentSort=function(R){st=R},this.getClearColor=function(R){return R.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,$=!0){let q=0;if(R){let j=!1;if(Z!==null){let Me=Z.texture.format;j=m.has(Me)}if(j){let Me=Z.texture.type,Ce=g.has(Me),ve=H.getClearColor(),Te=H.getClearAlpha(),De=ve.r,Ke=ve.g,ut=ve.b;Ce?(y[0]=De,y[1]=Ke,y[2]=ut,y[3]=Te,V.clearBufferuiv(V.COLOR,0,y)):(S[0]=De,S[1]=Ke,S[2]=ut,S[3]=Te,V.clearBufferiv(V.COLOR,0,S))}else q|=V.COLOR_BUFFER_BIT}z&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),H.dispose(),be.dispose(),Q.dispose(),je.dispose(),Oe.dispose(),D.dispose(),ae.dispose(),Y.dispose(),pe.dispose(),Be.dispose(),ie.dispose(),he.dispose(),he.removeEventListener("sessionstart",qu),he.removeEventListener("sessionend",Yu),us.stop()};function Ue(R){R.preventDefault(),Ur("WebGLRenderer: Context Lost."),L=!0}function et(){Ur("WebGLRenderer: Context Restored."),L=!1;let R=ii.autoReset,z=me.enabled,$=me.autoUpdate,q=me.needsUpdate,j=me.type;tt(),ii.autoReset=R,me.enabled=z,me.autoUpdate=$,me.needsUpdate=q,me.type=j}function Se(R){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function St(R){let z=R.target;z.removeEventListener("dispose",St),ci(z)}function ci(R){Gn(R),Oe.remove(R)}function Gn(R){let z=Oe.get(R).programs;z!==void 0&&(z.forEach(function($){ie.releaseProgram($)}),R.isShaderMaterial&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,$,q,j,Me){z===null&&(z=ti);let Ce=j.isMesh&&j.matrixWorld.determinantAffine()<0,ve=hm(R,z,$,q,j);Ee.setMaterial(q,Ce);let Te=$.index,De=1;if(q.wireframe===!0){if(Te=Y.getWireframeAttribute($),Te===void 0)return;De=2}let Ke=$.drawRange,ut=$.attributes.position,Ie=Ke.start*De,dt=(Ke.start+Ke.count)*De;Me!==null&&(Ie=Math.max(Ie,Me.start*De),dt=Math.min(dt,(Me.start+Me.count)*De)),Te!==null?(Ie=Math.max(Ie,0),dt=Math.min(dt,Te.count)):ut!=null&&(Ie=Math.max(Ie,0),dt=Math.min(dt,ut.count));let Zt=dt-Ie;if(Zt<0||Zt===1/0)return;pe.setup(j,q,ve,$,Te);let Pt,Tt=J;if(Te!==null&&(Pt=w.get(Te),Tt=ge,Tt.setIndex(Pt)),j.isMesh)q.wireframe===!0?(Ee.setLineWidth(q.wireframeLinewidth*jt()),Tt.setMode(V.LINES)):Tt.setMode(V.TRIANGLES);else if(j.isLine){let _i=q.linewidth;_i===void 0&&(_i=1),Ee.setLineWidth(_i*jt()),j.isLineSegments?Tt.setMode(V.LINES):j.isLineLoop?Tt.setMode(V.LINE_LOOP):Tt.setMode(V.LINE_STRIP)}else j.isPoints?Tt.setMode(V.POINTS):j.isSprite&&Tt.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let _i=j._multiDrawStarts,Le=j._multiDrawCounts,Ri=j._multiDrawCount,yt=Te?w.get(Te).bytesPerElement:1,ds=Oe.get(q).currentProgram.getUniforms();for(let Ei=0;Ei<Ri;Ei++)ds.setValue(V,"_gl_DrawID",Ei),Tt.render(_i[Ei]/yt,Le[Ei])}else if(j.isInstancedMesh)Tt.renderInstances(Ie,Zt,j.count);else if($.isInstancedBufferGeometry){let _i=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Le=Math.min($.instanceCount,_i);Tt.renderInstances(Ie,Zt,Le)}else Tt.render(Ie,Zt)};function Xu(R,z,$,q){F!==null&&R.isNodeMaterial&&F.setObject(q,R),Qe===!0&&ee.setState(R,$,!1),R.transparent===!0&&R.side===Et&&R.forceSinglePass===!1?(R.side=bi,R.needsUpdate=!0,wr(R,z,q),R.side=ji,R.needsUpdate=!0,wr(R,z,q),R.side=Et):wr(R,z,q)}this.compile=function(R,z,$=null){$===null&&($=R),F!==null&&F.renderStart(R,z,$),E=Q.get($),E.init(z),b.push(E),$.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),R!==$&&R.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),at=this.localClippingEnabled,Qe=ee.init(this.clippingPlanes,at),Qe===!0&&ee.setGlobalState(this.clippingPlanes,z),F!==null&&me.render(E.state.shadowsArray,$,z);let q=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Me=j.material;if(Me)if(Array.isArray(Me))for(let Ce=0;Ce<Me.length;Ce++){let ve=Me[Ce];Xu(ve,$,z,j),q.add(ve)}else Xu(Me,$,z,j),q.add(Me)}),E=b.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(R,z,$=null){let q=this.compile(R,z,$);return new Promise(j=>{function Me(){if(q.forEach(function(Ce){let Te=Oe.get(Ce).currentProgram;(Te===void 0||Te.isReady())&&q.delete(Ce)}),q.size===0){j(R);return}setTimeout(Me,10)}wt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let yc=null;function lm(R){yc&&yc(R)}function qu(){us.stop()}function Yu(){us.start()}let us=new $p;us.setAnimationLoop(lm),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(R){yc=R,he.setAnimationLoop(R),R===null?us.stop():us.start()},he.addEventListener("sessionstart",qu),he.addEventListener("sessionend",Yu),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(R,z);let $=he.enabled===!0&&he.isPresenting===!0,q=C!==null&&(Z===null||$)&&C.begin(A,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(z),z=he.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,z,Z),E=Q.get(R,b.length),E.init(z),E.state.textureUnits=je.getTextureUnits(),b.push(E),lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Vt.setFromArrayCamera(z):qe.setFromProjectionMatrix(lt,Yi,z.reversedDepth),at=this.localClippingEnabled,Qe=ee.init(this.clippingPlanes,at),T=be.get(R,x.length),T.init(),x.push(T),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ce=A.xr.getDepthSensingMesh();Ce!==null&&bc(Ce,z,-1/0,A.sortObjects)}bc(R,z,0,A.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(se,st),gi=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,gi&&H.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),Qe===!0&&ee.beginShadows();let j=E.state.shadowsArray;if(me.render(j,R,z),Qe===!0&&ee.endShadows(),(q&&C.hasRenderPass())===!1){let Ce=T.opaque,ve=T.transmissive;if(E.setupLights(),z.isArrayCamera){let Te=z.cameras;if(ve.length>0)for(let De=0,Ke=Te.length;De<Ke;De++){let ut=Te[De];Zu(Ce,ve,R,ut)}gi&&H.render(R);for(let De=0,Ke=Te.length;De<Ke;De++){let ut=Te[De];ju(T,R,ut,ut.viewport)}}else ve.length>0&&Zu(Ce,ve,R,z),gi&&H.render(R),ju(T,R,z)}Z!==null&&G===0&&(je.updateMultisampleRenderTarget(Z),je.updateRenderTargetMipmap(Z)),q&&C.end(A),R.isScene===!0&&R.onAfterRender(A,R,z),pe.resetDefaultState(),k=-1,W=null,b.pop(),b.length>0?(E=b[b.length-1],je.setTextureUnits(E.state.textureUnits),Qe===!0&&ee.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,F!==null&&F.renderEnd()};function bc(R,z,$,q){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Ce=z.isArrayCamera?Vt:qe;if(!R.frustumCulled||R.intersectsFrustum(Ce)){q&&Mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(lt);let ve=ae.update(R),Te=R.material;Te.visible&&T.push(R,ve,Te,$,Mt.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Ce=z.isArrayCamera?Vt:qe;if(!R.frustumCulled||R.intersectsFrustum(Ce)){let ve=ae.update(R),Te=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Mt.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Mt.copy(ve.boundingSphere.center)),Mt.applyMatrix4(R.matrixWorld).applyMatrix4(lt)),Array.isArray(Te)){let De=ve.groups;for(let Ke=0,ut=De.length;Ke<ut;Ke++){let Ie=De[Ke],dt=Te[Ie.materialIndex];dt&&dt.visible&&T.push(R,ve,dt,$,Mt.z,Ie,z)}}else Te.visible&&T.push(R,ve,Te,$,Mt.z,null,z)}}}let Me=R.children;for(let Ce=0,ve=Me.length;Ce<ve;Ce++)bc(Me[Ce],z,$,q)}function ju(R,z,$,q){let{opaque:j,transmissive:Me,transparent:Ce}=R;E.setupLightsView($),Qe===!0&&ee.setGlobalState(A.clippingPlanes,$),q&&Ee.viewport(K.copy(q)),j.length>0&&Lo(j,z,$),Me.length>0&&Lo(Me,z,$),Ce.length>0&&Lo(Ce,z,$),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Zu(R,z,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let Ie=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new Xt(1,1,{generateMipmaps:!0,type:Ie?si:fi,minFilter:Mi,samples:Math.max(4,Dt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Me=E.state.transmissionRenderTarget[q.id],Ce=q.viewport||K;Me.setSize(Ce.z*A.transmissionResolutionScale,Ce.w*A.transmissionResolutionScale);let ve=A.getRenderTarget(),Te=A.getActiveCubeFace(),De=A.getActiveMipmapLevel();A.setRenderTarget(Me),A.getClearColor(X),re=A.getClearAlpha(),re<1&&A.setClearColor(16777215,.5),A.clear(),gi&&H.render($);let Ke=A.toneMapping;A.toneMapping=Bi;let ut=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),Qe===!0&&ee.setGlobalState(A.clippingPlanes,q),Lo(R,$,q),je.updateMultisampleRenderTarget(Me),je.updateRenderTargetMipmap(Me),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let dt=0,Zt=z.length;dt<Zt;dt++){let Pt=z[dt],{object:Tt,geometry:_i,material:Le,group:Ri}=Pt;if(Le.side===Et&&Tt.layers.test(q.layers)){let yt=Le.side;Le.side=bi,Le.needsUpdate=!0,Ku(Tt,$,q,_i,Le,Ri),Le.side=yt,Le.needsUpdate=!0,Ie=!0}}Ie===!0&&(je.updateMultisampleRenderTarget(Me),je.updateRenderTargetMipmap(Me))}A.setRenderTarget(ve,Te,De),A.setClearColor(X,re),ut!==void 0&&(q.viewport=ut),A.toneMapping=Ke}function Lo(R,z,$){let q=z.isScene===!0?z.overrideMaterial:null;for(let j=0,Me=R.length;j<Me;j++){let Ce=R[j],{object:ve,geometry:Te,group:De}=Ce,Ke=Ce.material;Ke.allowOverride===!0&&q!==null&&(Ke=q),ve.layers.test($.layers)&&Ku(ve,z,$,Te,Ke,De)}}function Ku(R,z,$,q,j,Me){F!==null&&j.isNodeMaterial&&F.setObject(R,j),R.onBeforeRender(A,z,$,q,j,Me),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(A,z,$,q,R,Me),j.transparent===!0&&j.side===Et&&j.forceSinglePass===!1?(j.side=bi,j.needsUpdate=!0,A.renderBufferDirect($,z,q,j,R,Me),j.side=ji,j.needsUpdate=!0,A.renderBufferDirect($,z,q,j,R,Me),j.side=Et):A.renderBufferDirect($,z,q,j,R,Me),R.onAfterRender(A,z,$,q,j,Me)}function $u(R){let z=0;for(let $ of R)$.texture!==null&&z++;return z}function wr(R,z,$){z.isScene!==!0&&(z=ti);let q=Oe.get(R),j=E.state.lights,Me=E.state.shadowsArray,Ce=j.state.version,ve=ie.getParameters(R,j.state,Me,z,$,E.state.lightProbeGridArray),Te=ie.getProgramCacheKey(ve),De=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let Ke=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=D.get(R.envMap||q.environment,Ke),q.envMapRotation=q.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,De===void 0&&(R.addEventListener("dispose",St),De=new Map,q.programs=De,q.programVariants=new Map);let ut=De.get(Te);if(ut!==void 0){if(q.currentProgram===ut&&q.lightsStateVersion===Ce)return Qu(R,ve),ut}else ve.uniforms=ie.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,$,ve),R.onBeforeCompile(ve,A),ut=ie.acquireProgram(ve,Te),De.set(Te,ut),q.uniforms=ve.uniforms;let Ie=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=ee.uniform),Qu(R,ve),q.needsLights=dm(R),q.lightsStateVersion=Ce,q.needsLights&&(Ie.ambientLightColor.value=j.state.ambient,Ie.lightProbe.value=j.state.probe,Ie.sunLights.value=j.state.sun,Ie.sunLightShadows.value=j.state.sunShadow,Ie.directionalLights.value=j.state.directional,Ie.directionalLightShadows.value=j.state.directionalShadow,Ie.spotLights.value=j.state.spot,Ie.spotLightShadows.value=j.state.spotShadow,Ie.rectAreaLights.value=j.state.rectArea,Ie.ltc_1.value=j.state.rectAreaLTC1,Ie.ltc_2.value=j.state.rectAreaLTC2,Ie.pointLights.value=j.state.point,Ie.pointLightShadows.value=j.state.pointShadow,Ie.hemisphereLights.value=j.state.hemi,Ie.sunShadowMatrix.value=j.state.sunShadowMatrix,Ie.sunShadowCascade.value=j.state.sunShadowCascade,Ie.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ie.spotLightMatrix.value=j.state.spotLightMatrix,Ie.spotLightMap.value=j.state.spotLightMap,Ie.pointShadowMatrix.value=j.state.pointShadowMatrix),q.numLightProbeGrids=$u(E.state.lightProbeGridArray),q.currentProgram=ut,q.uniformsList=null,ut}function cm(R,z,$,q,j){let Me=Oe.get(R),Ce=Me.currentProgram.id+","+q+","+j,ve=Me.programVariants.get(Ce);return ve===void 0?(ve=wr(R,z,$),Me.programVariants.set(Ce,ve)):(Me.currentProgram=ve,Me.uniformsList=null,Me.outputColorSpace=q,Me.toneMapping=j),ve}function Ju(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=yr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function Qu(R,z){let $=Oe.get(R);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function hm(R,z,$,q,j){z.isScene!==!0&&(z=ti),je.resetTextureUnits();let Me=z.fog,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,ve=Z===null?A.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:rt.workingColorSpace,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,De=D.get(q.envMap||Ce,Te),Ke=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ut=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ie=!!$.morphAttributes.position,dt=!!$.morphAttributes.normal,Zt=!!$.morphAttributes.color,Pt=Bi;q.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Pt=A.toneMapping);let Tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_i=Tt!==void 0?Tt.length:0,Le=Oe.get(q),Ri=E.state.lights;if(Qe===!0&&(at===!0||R!==W)){let Ut=R===W&&q.id===k;ee.setState(q,R,Ut)}let yt=!1,ds=!1;q.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==Ri.state.version||j.isBatchedMesh&&Le.batching===!1||!j.isBatchedMesh&&Le.batching===!0||j.isBatchedMesh&&Le.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Le.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Le.instancing===!1||!j.isInstancedMesh&&Le.instancing===!0||j.isSkinnedMesh&&Le.skinning===!1||!j.isSkinnedMesh&&Le.skinning===!0||j.isInstancedMesh&&Le.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Le.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Le.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Le.instancingMorph===!1&&j.morphTexture!==null||Le.envMap!==De||q.fog===!0&&Le.fog!==Me||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ee.numPlanes||Le.numIntersection!==ee.numIntersection)||Le.vertexAlphas!==Ke||Le.vertexTangents!==ut||Le.morphTargets!==Ie||Le.morphNormals!==dt||Le.morphColors!==Zt||Le.morphTargetsCount!==_i||Le.numLightProbeGrids!==$u(E.state.lightProbeGridArray)?yt=!0:(Le.outputColorSpace!==ve||Le.toneMapping!==Pt)&&(ds=!0):(yt=!0,Le.__version=q.version);let Ei=Le.currentProgram;(yt===!0||ds===!0)&&(Ei=ds===!0?cm(q,z,j,ve,Pt):wr(q,z,j),F&&q.isNodeMaterial&&F.onUpdateProgram(q,Ei,Le));let Do=!1,Vn=!1,ps=!1,xt=Ei.getUniforms(),xi=Le.uniforms;if(Ee.useProgram(Ei.program)&&(Do=!0,Vn=!0,ps=!0),q.id!==k&&(k=q.id,Vn=!0),Do||W!==R){Ee.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xt.setValue(V,"projectionMatrix",R.projectionMatrix),xt.setValue(V,"viewMatrix",R.matrixWorldInverse);let hi=xt.map.cameraPosition;hi!==void 0&&hi.setValue(V,ei.setFromMatrixPosition(R.matrixWorld)),Dt.logarithmicDepthBuffer&&xt.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xt.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),W!==R&&(W=R,Vn=!0,ps=!0)}if(Le.needsLights&&(Ri.state.sunShadowMap.length>0&&xt.setValue(V,"sunShadowMap",Ri.state.sunShadowMap,je),Ri.state.directionalShadowMap.length>0&&xt.setValue(V,"directionalShadowMap",Ri.state.directionalShadowMap,je),Ri.state.spotShadowMap.length>0&&xt.setValue(V,"spotShadowMap",Ri.state.spotShadowMap,je),Ri.state.pointShadowMap.length>0&&xt.setValue(V,"pointShadowMap",Ri.state.pointShadowMap,je)),j.isSkinnedMesh){xt.setOptional(V,j,"bindMatrix"),xt.setOptional(V,j,"bindMatrixInverse");let Ut=j.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),xt.setValue(V,"boneTexture",Ut.boneTexture,je))}j.isBatchedMesh&&(xt.setOptional(V,j,"batchingTexture"),xt.setValue(V,"batchingTexture",j._matricesTexture,je),xt.setOptional(V,j,"batchingIdTexture"),xt.setValue(V,"batchingIdTexture",j._indirectTexture,je),xt.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&xt.setValue(V,"batchingColorTexture",j._colorsTexture,je));let Qi=$.morphAttributes;if((Qi.position!==void 0||Qi.normal!==void 0||Qi.color!==void 0)&&te.update(j,$,Ei),(Vn||Le.receiveShadow!==j.receiveShadow)&&(Le.receiveShadow=j.receiveShadow,xt.setValue(V,"receiveShadow",j.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(xi.envMapIntensity.value=z.environmentIntensity),xi.dfgLUT!==void 0&&(xi.dfgLUT.value=rb()),Vn){if(xt.setValue(V,"toneMappingExposure",A.toneMappingExposure),Le.needsLights&&um(xi,ps),Me&&q.fog===!0&&de.refreshFogUniforms(xi,Me),de.refreshMaterialUniforms(xi,q,oe,fe,E.state.transmissionRenderTarget[R.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Ut=_,hi=0;for(let bn of E.state.lightProbeGridArray)bn.texture!==null&&(Ut.textures[hi]=bn.texture,Ut.min[hi]=bn.boundingBox.min,Ut.max[hi]=bn.boundingBox.max,Ut.resolution[hi]=bn.resolution,hi++);for(let bn in Ut)Ut[bn].length=hi;xi.probesSH.value=Ut.textures,xi.probesMin.value=Ut.min,xi.probesMax.value=Ut.max,xi.probesResolution.value=Ut.resolution}yr.upload(V,Ju(Le),xi,je)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(yr.upload(V,Ju(Le),xi,je),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xt.setValue(V,"center",j.center),xt.setValue(V,"modelViewMatrix",j.modelViewMatrix),xt.setValue(V,"normalMatrix",j.normalMatrix),xt.setValue(V,"modelMatrix",j.matrixWorld),q.uniformsGroups!==void 0){let Ut=q.uniformsGroups;for(let hi=0,bn=Ut.length;hi<bn;hi++){let td=Ut[hi];Be.update(td,Ei),Be.bind(td,Ei)}}return Ei}function um(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function dm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,z,$){let q=Oe.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Oe.get(R.texture).__webglTexture=z,Oe.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let $=Oe.get(R);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,$=0){Z=R,B=z,G=$;let q=null,j=!1,Me=!1;if(R){let ve=Oe.get(R);if(ve.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(V.FRAMEBUFFER,ve.__webglFramebuffer),K.copy(R.viewport),ne.copy(R.scissor),xe=R.scissorTest,Ee.viewport(K),Ee.scissor(ne),Ee.setScissorTest(xe),k=-1;return}else if(ve.__webglFramebuffer===void 0)je.setupRenderTarget(R);else if(ve.__hasExternalTextures)je.rebindTextures(R,Oe.get(R.texture).__webglTexture,Oe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ke=R.depthTexture;if(ve.__boundDepthTexture!==Ke){if(Ke!==null&&Oe.has(Ke)&&(R.width!==Ke.image.width||R.height!==Ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(R)}}let Te=R.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Me=!0);let De=Oe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(De[z])?q=De[z][$]:q=De[z],j=!0):R.samples>0&&je.useMultisampledRTT(R)===!1?q=Oe.get(R).__webglMultisampledFramebuffer:Array.isArray(De)?q=De[$]:q=De,K.copy(R.viewport),ne.copy(R.scissor),xe=R.scissorTest}else K.copy(Ae).multiplyScalar(oe).floor(),ne.copy(Xe).multiplyScalar(oe).floor(),xe=Ge;if($!==0&&(q=O),Ee.bindFramebuffer(V.FRAMEBUFFER,q)&&Ee.drawBuffers(R,q),Ee.viewport(K),Ee.scissor(ne),Ee.setScissorTest(xe),j){let ve=Oe.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+z,ve.__webglTexture,$)}else if(Me){let ve=z;for(let Te=0;Te<R.textures.length;Te++){let De=Oe.get(R.textures[Te]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Te,De.__webglTexture,$,ve)}}else if(R!==null&&$!==0){let ve=Oe.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ve.__webglTexture,$)}k=-1};function ed(R){let z=Oe.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Dt.textureFormatReadable(R.format),z.__typeReadable=Dt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,$,q,j,Me,Ce,ve=0){if(!(R&&R.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Oe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce],Array.isArray(Te)&&(Te=Te[0])),Te){Ee.bindFramebuffer(V.FRAMEBUFFER,Te);try{let De=R.textures[ve],Ke=De.format,ut=De.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ve);let Ie=ed(De);if(Ie.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-q&&$>=0&&$<=R.height-j&&V.readPixels(z,$,q,j,ue.convert(Ke),ue.convert(ut),Me)}finally{let De=Z!==null?Oe.get(Z).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(R,z,$,q,j,Me,Ce,ve=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Oe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ce!==void 0&&(Te=Te[Ce],Array.isArray(Te)&&(Te=Te[0])),Te)if(z>=0&&z<=R.width-q&&$>=0&&$<=R.height-j){Ee.bindFramebuffer(V.FRAMEBUFFER,Te);let De=R.textures[ve],Ke=De.format,ut=De.type;R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+ve);let Ie=ed(De);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,dt),V.bufferData(V.PIXEL_PACK_BUFFER,Me.byteLength,V.STREAM_READ),V.readPixels(z,$,q,j,ue.convert(Ke),ue.convert(ut),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Zt=Z!==null?Oe.get(Z).__webglFramebuffer:null;Ee.bindFramebuffer(V.FRAMEBUFFER,Zt);let Pt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Sp(V,Pt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,dt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Me),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(dt),V.deleteSync(Pt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,$=0){let q=Math.pow(2,-$),j=Math.floor(R.image.width*q),Me=Math.floor(R.image.height*q),Ce=z!==null?z.x:0,ve=z!==null?z.y:0;je.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,Ce,ve,j,Me),Ee.unbindTexture()},this.copyTextureToTexture=function(R,z,$=null,q=null,j=0,Me=0){let Ce,ve,Te,De,Ke,ut,Ie,dt,Zt,Pt=R.isCompressedTexture?R.mipmaps[Me]:R.image;if($!==null)Ce=$.max.x-$.min.x,ve=$.max.y-$.min.y,Te=$.isBox3?$.max.z-$.min.z:1,De=$.min.x,Ke=$.min.y,ut=$.isBox3?$.min.z:0;else{let xt=Math.pow(2,-j);Ce=Math.floor(Pt.width*xt),ve=Math.floor(Pt.height*xt),R.isDataArrayTexture?Te=Pt.depth:R.isData3DTexture?Te=Math.floor(Pt.depth*xt):Te=1,De=0,Ke=0,ut=0}q!==null?(Ie=q.x,dt=q.y,Zt=q.z):(Ie=0,dt=0,Zt=0);let Tt=ue.convert(z.format),_i=ue.convert(z.type),Le;z.isData3DTexture?(je.setTexture3D(z,0),Le=V.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(je.setTexture2DArray(z,0),Le=V.TEXTURE_2D_ARRAY):(je.setTexture2D(z,0),Le=V.TEXTURE_2D),Ee.activeTexture(V.TEXTURE0),Ee.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,z.flipY),Ee.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Ee.pixelStorei(V.UNPACK_ALIGNMENT,z.unpackAlignment);let Ri=Ee.getParameter(V.UNPACK_ROW_LENGTH),yt=Ee.getParameter(V.UNPACK_IMAGE_HEIGHT),ds=Ee.getParameter(V.UNPACK_SKIP_PIXELS),Ei=Ee.getParameter(V.UNPACK_SKIP_ROWS),Do=Ee.getParameter(V.UNPACK_SKIP_IMAGES);Ee.pixelStorei(V.UNPACK_ROW_LENGTH,Pt.width),Ee.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Pt.height),Ee.pixelStorei(V.UNPACK_SKIP_PIXELS,De),Ee.pixelStorei(V.UNPACK_SKIP_ROWS,Ke),Ee.pixelStorei(V.UNPACK_SKIP_IMAGES,ut);let Vn=R.isDataArrayTexture||R.isData3DTexture,ps=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let xt=Oe.get(R),xi=Oe.get(z),Qi=Oe.get(xt.__renderTarget),Ut=Oe.get(xi.__renderTarget);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,Qi.__webglFramebuffer),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let hi=0;hi<Te;hi++)Vn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Oe.get(R).__webglTexture,j,ut+hi),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Oe.get(z).__webglTexture,Me,Zt+hi)),V.blitFramebuffer(De,Ke,De+Ce,Ke+ve,Ie,dt,Ie+Ce,dt+ve,V.DEPTH_BUFFER_BIT,V.NEAREST);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||Oe.has(R)){let xt=Oe.get(R),xi=Oe.get(z);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,I),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,N);for(let Qi=0;Qi<Te;Qi++)Vn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xt.__webglTexture,j,ut+Qi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xt.__webglTexture,j),ps?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xi.__webglTexture,Me,Zt+Qi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xi.__webglTexture,Me),j!==0?V.blitFramebuffer(De,Ke,De+Ce,Ke+ve,Ie,dt,Ie+Ce,dt+ve,V.COLOR_BUFFER_BIT,V.NEAREST):ps?V.copyTexSubImage3D(Le,Me,Ie,dt,Zt+Qi,De,Ke,Ce,ve):V.copyTexSubImage2D(Le,Me,Ie,dt,De,Ke,Ce,ve);Ee.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ps?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Le,Me,Ie,dt,Zt,Ce,ve,Te,Tt,_i,Pt.data):z.isCompressedArrayTexture?V.compressedTexSubImage3D(Le,Me,Ie,dt,Zt,Ce,ve,Te,Tt,Pt.data):V.texSubImage3D(Le,Me,Ie,dt,Zt,Ce,ve,Te,Tt,_i,Pt):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Me,Ie,dt,Ce,ve,Tt,_i,Pt.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Me,Ie,dt,Pt.width,Pt.height,Tt,Pt.data):V.texSubImage2D(V.TEXTURE_2D,Me,Ie,dt,Ce,ve,Tt,_i,Pt);Ee.pixelStorei(V.UNPACK_ROW_LENGTH,Ri),Ee.pixelStorei(V.UNPACK_IMAGE_HEIGHT,yt),Ee.pixelStorei(V.UNPACK_SKIP_PIXELS,ds),Ee.pixelStorei(V.UNPACK_SKIP_ROWS,Ei),Ee.pixelStorei(V.UNPACK_SKIP_IMAGES,Do),Me===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&V.generateMipmap(Le),Ee.unbindTexture()},this.initRenderTarget=function(R){Oe.get(R).__webglFramebuffer===void 0&&je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?je.setTextureCube(R,0):R.isData3DTexture?je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?je.setTexture2DArray(R,0):je.setTexture2D(R,0),Ee.unbindTexture()},this.resetState=function(){B=0,G=0,Z=null,Ee.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var hf={off:0,light:.25,medium:.55,packed:1};function uf(r){return r<=.05?"off":r<=.38?"light":r<=.75?"medium":"packed"}var Ls={off:0,light:.22,medium:.56,heavy:.96};function df(r){return r<=.02?"off":r<=.38?"light":r<=.76?"medium":"heavy"}function ai(r){return`${r.fixtureId}:${r.member}`}function Ds(){return{panRad:0,tiltRad:0,dimmer:0,colorA:[1,1,1],colorB:[1,1,1],splitMix:0,goboSlot:0,goboAngle:0,goboRpm:0,prismFacets:1,prismSpread:0,prismAngle:0,prismRpm:0,prismLinear:!1,zoomRad:16*Math.PI/180,focus:0,frost:0,iris:1,beamEdge:.14,strobeHz:0,strobeOn:!0}}function ob(r){return!Number.isFinite(r)||r<=0?12:r>100?Math.min(32,Math.pow(r/1e3,.72)*1.45):r}function $h(r){let e=r.scene,t=new Map;for(let l of e.models??[])t.set(l.id,l);let i=[],n=[];for(let l of e.structures??[]){let[c,u,h]=l.size;if(l.kind==="truss"||l.kind==="pipe"||l.kind==="totem"){let d=l.kind==="totem"||u>c&&u>h,p=d?"vertical":c>=h?"x":"z",f=d?u:Math.max(c,h),v=d?Math.max(c,h):l.kind==="pipe"?.06:Math.max(.12,Math.min(u,Math.min(c,h)));i.push({id:l.id,name:l.name,kind:l.kind,position:[...l.position],rotation:[...l.rotation],length:Math.max(.5,f),orientation:p,size:v})}else{let d=l.kind==="booth"?"dj_booth":l.kind==="stage"?"stage":l.kind==="table"?Math.abs(c-h)<.15?"table_round":"table_rect":"speaker",[p,f,v,m]=l.rotation,g=Math.atan2(2*(m*f+p*v),1-2*(f*f+v*v));n.push({id:l.id,name:l.name,kind:d,position:[...l.position],rotationY:g,width:Math.max(.1,c),height:Math.max(.05,u),depth:Math.max(.1,h)})}}let s=e.fixtures.map(l=>{let c=t.get(l.modelId),u=l.address>0?l.address:0,h=u>0?Math.floor((u-1)/512)+1:0,d=u>0?(u-1)%512+1:0,p=c?.category??"moving_head";return{fixtureId:l.fixtureId,member:l.member,name:l.name,modelId:l.modelId,dmxAddress:d||void 0,universe:h||void 0,category:p,position:[...l.position],rotation:[...l.rotation],mount:"world",panRangeDeg:c?.panRangeDeg??540,tiltRangeDeg:c?.tiltRangeDeg??270,minBeamDeg:c?.minBeamDeg??6,maxBeamDeg:c?.maxBeamDeg??28,maxFlux:ob(c?.maxFlux??14),rangeM:c?.rangeM??16,castsShadow:c?.castsShadow??!0,throwsLight:c?.throwsLight??!0,hiddenByRig:!l.visible,pixelCount:c?.pixelCount??1,physical:c?{widthM:c.size[0],heightM:c.size[1],depthM:c.size[2],source:c.source}:void 0}}),o=Array.isArray(e.objects)?e.objects.filter(l=>l&&typeof l.id=="string"&&Array.isArray(l.position)).map(l=>{let c=(l.modelRef??l.model??"").trim(),u=Array.isArray(l.rotation)&&l.rotation.length===4?[l.rotation[0],l.rotation[1],l.rotation[2],l.rotation[3]]:[0,0,0,1],h=Array.isArray(l.scale)&&l.scale.length===3?[Math.max(.001,l.scale[0]),Math.max(.001,l.scale[1]),Math.max(.001,l.scale[2])]:[1,1,1];return{id:l.id,name:typeof l.name=="string"?l.name:l.id,modelRef:c,position:[l.position[0],l.position[1],l.position[2]],rotation:u,scale:h,color:l.color??null,visible:l.visible!==!1,...l.preserveModelOrigin===!0?{preserveModelOrigin:!0}:{}}}).filter(l=>l.modelRef.length>0):[],a=Array.isArray(e.screens)?e.screens.filter(l=>l&&typeof l.id=="string"&&Array.isArray(l.position)).map(l=>({id:l.id,name:typeof l.name=="string"?l.name:l.id,position:[l.position[0],l.position[1],l.position[2]],rotation:Array.isArray(l.rotation)&&l.rotation.length===4?[l.rotation[0],l.rotation[1],l.rotation[2],l.rotation[3]]:[0,0,0,1],width:Math.max(.4,Number(l.width)||4),height:Math.max(.3,Number(l.height)||2.25),cols:l.cols?Math.max(2,Math.min(256,Math.round(l.cols))):48,rows:l.rows?Math.max(2,Math.min(128,Math.round(l.rows))):24,cabinetCols:l.cabinetCols,cabinetRows:l.cabinetRows,mode:l.mode??"pattern",pattern:l.pattern??"spectrum",mediaUrl:l.mediaUrl??null,pixels:Array.isArray(l.pixels)?l.pixels:void 0,brightness:typeof l.brightness=="number"&&Number.isFinite(l.brightness)?Math.max(0,Math.min(2.5,l.brightness)):1.35,lightRoom:l.lightRoom!==!1,visible:l.visible!==!1})):[];return{venueId:e.venueId,rigId:e.rigId,name:e.name,generation:r.generation,revision:r.sceneRevision,patchRevision:r.patchRevision,room:{...e.room},trusses:i,props:n,objects:o,crowdDensity:e.crowdDensity,screens:a,focusPoints:(e.focusPoints??[]).map(l=>({id:l.id,name:l.name,position:[...l.position]})),cameras:(e.cameras??[]).map(l=>({...l,position:[...l.position],target:[...l.target]})),fixtures:s,modelsById:t,diagnostics:[...e.diagnostics??[]]}}var ab=1515608147,lb=1,Kh=32,pf=64,cb=8192,cf=65535;var hb=4;var ub=32;function db(r){if(r.byteLength<Kh)return null;let e=new DataView(r);if(e.getUint32(0,!0)!==ab)return null;let i=e.getUint16(4,!0);if(i!==lb)return null;let n=e.getUint16(6,!0),s=e.getUint32(8,!0),o=e.getFloat64(12,!0),a=e.getUint16(20,!0),l=e.getUint32(22,!0),c=e.getUint32(26,!0),u=e.getUint16(30,!0);return u!==pf||a>cb||r.byteLength!==Kh+a*u?null:{version:i,flags:n,sequence:s,clockMs:o,fixtureCount:a,generation:l,patchRevision:c,stride:u}}function ff(r){let e=db(r);if(!e)return null;let t=new DataView(r),i=new Array(e.fixtureCount);for(let n=0;n<e.fixtureCount;n++){let s=Kh+n*pf,o=t.getUint8(s+49),a=o&15,l=a>=2?Math.min(8,a):1,c=(o&128)!==0,u=t.getUint8(s+50),h=l>=2?u>0?u*.25:c?14:10:0,d=l>=2?t.getInt8(s+51):0,p=t.getUint32(s+0,!0),f=(p&ub)!==0,v=f?.12+(p>>>8&255)/255*.88:void 0,m=f?(p>>>16&255)/255:void 0,g=f?(p>>>24&255)/255:void 0;i[n]={slotIndex:n,flags:p,panDeg:t.getFloat32(s+4,!0),tiltDeg:t.getFloat32(s+8,!0),dimmer:t.getFloat32(s+12,!0),c0:t.getFloat32(s+16,!0),c1:t.getFloat32(s+20,!0),c2:t.getFloat32(s+24,!0),white:t.getFloat32(s+28,!0),amber:t.getFloat32(s+32,!0),uv:t.getFloat32(s+36,!0),beamAngleDeg:t.getFloat32(s+40,!0),wheel1Id:t.getUint16(s+44,!0),wheel2Id:t.getUint16(s+46,!0),shutterMode:t.getUint8(s+48),strobeRateHz:t.getFloat32(s+52,!0),openDuty:t.getFloat32(s+56,!0),shutterAnchorMs:t.getUint32(s+60,!0),prismFacets:l,prismLinear:c,prismSpreadDeg:h,prismRpm:d,...f?{iris:v,frost:m,beamEdge:g}:{}}}return{header:e,records:i}}function Ki(r){return r<0?0:r>1?1:r}function mf(r,e,t){let i=e?.mixer??"rgb",n=1,s=1,o=1;i==="rgb"?(n=Ki(r.c0+r.white*.92+r.amber*1+r.uv*.35),s=Ki(r.c1+r.white*.92+r.amber*.55+r.uv*.05),o=Ki(r.c2+r.white*.92+r.uv*.95)):i==="cmy"&&(n=Ki(1-r.c0+r.white*.35+r.amber*.45),s=Ki(1-r.c1+r.white*.35+r.amber*.2),o=Ki(1-r.c2+r.white*.35+r.uv*.45));let a=[n,s,o],l=[n,s,o],c=0;if(e&&r.wheel1Id!==cf){let x=e.wheel1.find(b=>b.id===r.wheel1Id);x&&(a=[n*x.colorA[0],s*x.colorA[1],o*x.colorA[2]],l=[n*x.colorB[0],s*x.colorB[1],o*x.colorB[2]],c=Ki(x.splitMix))}if(e&&r.wheel2Id!==cf){let x=e.wheel2.find(b=>b.id===r.wheel2Id);x&&(a=[a[0]*x.colorA[0],a[1]*x.colorA[1],a[2]*x.colorA[2]],l=[l[0]*x.colorB[0],l[1]*x.colorB[1],l[2]*x.colorB[2]],c=Math.max(c,Ki(x.splitMix)))}let u=!0,h=Ki(r.dimmer),d=Ki(r.openDuty>0?r.openDuty:.35);if((r.flags&hb)!==0)h=0,u=!1;else if(r.shutterMode===1)u=!1;else if(r.shutterMode===2&&r.strobeRateHz>.05)u=Math.max(0,(t-r.shutterAnchorMs)*.001)*r.strobeRateHz%1<d;else if(r.shutterMode===3&&r.strobeRateHz>.05){let b=Math.max(0,(t-r.shutterAnchorMs)*.001)*r.strobeRateHz%1,C=b<.5?b*2:(1-b)*2;h*=.15+.85*C,u=!0}else if(r.shutterMode===4&&r.strobeRateHz>.05){let x=Math.max(0,(t-r.shutterAnchorMs)*.001),b=Math.floor(x*r.strobeRateHz),C=Math.sin((b+1)*12.9898+r.slotIndex*78.233)*43758.5453;u=C-Math.floor(C)<d}let p=r.beamAngleDeg>.5?r.beamAngleDeg:e?.minBeamDeg??16,f=r.prismFacets!==void 0&&r.prismFacets>=2?Math.min(8,Math.round(r.prismFacets)):1,v=f>=2?!!r.prismLinear:!1,m=f>=2?r.prismSpreadDeg&&r.prismSpreadDeg>0?r.prismSpreadDeg:v?14:10:0,g=f>=2?r.prismRpm??0:0,y=f>=2&&Math.abs(g)>.01?t*.001*(g*Math.PI*2/60)%(Math.PI*2):0,S=e?.category==="wash"||e?.category==="uplight"?.72:.14,_=r.iris!==void 0?Math.max(.12,Math.min(1,r.iris)):1,T=r.frost!==void 0?Ki(r.frost):0,E=r.beamEdge!==void 0?Ki(r.beamEdge):S;return{panRad:r.panDeg*Math.PI/180,tiltRad:r.tiltDeg*Math.PI/180,dimmer:h,colorA:a,colorB:l,splitMix:c,goboSlot:0,goboAngle:0,goboRpm:0,prismFacets:f,prismSpread:m*Math.PI/180,prismAngle:y,prismRpm:g,prismLinear:v,zoomRad:Math.max(1.5,Math.min(140,p))*Math.PI/180,focus:0,frost:T,iris:_,beamEdge:E,strobeHz:r.shutterMode===2?r.strobeRateHz:0,strobeOn:u,shutterMode:r.shutterMode,openDuty:d,shutterAnchorMs:r.shutterAnchorMs}}function gf(r,e){let t=new Map(e.map(n=>[n.id,n]));return{objects:r.filter(n=>{if(!["led_wall","builtin:led_wall"].includes(n.modelRef))return!0;let s=t.get(n.id);return t.set(n.id,{id:n.id,name:n.name,position:n.position,rotation:n.rotation,width:4*n.scale[0],height:2.25*n.scale[1],pattern:"grid",...s,visible:n.visible&&s?.visible!==!1,objectId:n.id}),!1}),screens:[...t.values()]}}var pb=/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/i,fb=/^data:video\/(webm|mp4);base64,[A-Za-z0-9+/=]+$/i;function Al(r){if(!r||typeof r!="string")return null;let e=r.trim();return!e||e.length>4e6?null:e==="demo://video"||pb.test(e)||fb.test(e)||e.startsWith("blob:")?e:e.includes("..")||e.includes("\\")||e.startsWith("//")||/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e)?null:e.startsWith("/")||e.startsWith("./")?e:null}function mb(r){if(!r||r.length===0)return{color:[0,0,0],luminance:0};let e=0,t=0,i=0;for(let c=0;c<r.length;c++){let u=r[c];e+=Math.max(0,Math.min(1,u[0])),t+=Math.max(0,Math.min(1,u[1])),i+=Math.max(0,Math.min(1,u[2]))}let n=1/r.length,s=e*n,o=t*n,a=i*n,l=.2126*s+.7152*o+.0722*a;return{color:[s,o,a],luminance:l}}function gb(r){let e=Math.floor(r.length/4);if(e<=0)return{color:[0,0,0],luminance:0};let t=0,i=0,n=0;for(let u=0;u<e*4;u+=4)t+=r[u],i+=r[u+1],n+=r[u+2];let s=1/(e*255),o=t*s,a=i*s,l=n*s,c=.2126*o+.7152*a+.0722*l;return{color:[o,a,l],luminance:c}}function Tl(r,e,t){let i=(r%1+1)%1,n=(1-Math.abs(2*t-1))*e,s=n*(1-Math.abs(i*6%2-1)),o=t-n*.5,a=0,l=0,c=0,u=Math.floor(i*6);return u===0?(a=n,l=s):u===1?(a=s,l=n):u===2?(l=n,c=s):u===3?(l=s,c=n):u===4?(a=s,c=n):(a=n,c=s),[a+o,l+o,c+o]}function Jh(r,e,t,i,n){let s=0,o=0,a=0,l=e*t;for(let p=0;p<t;p++){let f=t>1?p/(t-1):.5;for(let v=0;v<e;v++){let m=e>1?v/(e-1):.5,g=0,y=0,S=0;if(r==="spectrum"){let T=Math.floor(m*16),E=Math.abs(m-.5)*2,x=.32+.34*Math.sin(i*3.1+T*.72)*.5+.34*Math.cos(i*2.1-T*.45)*.5+.22*(1-E),b=Math.max(.12,Math.min(.96,x));if(f<=b){let C=.54-f*.48+Math.sin(i*.35)*.06,A=.92,L=.42+f*.22;[g,y,S]=Tl(C,A,L)}else f<=b+1.2/Math.max(4,t)?(g=1,y=.92,S=.72):(g=.03,y=.05,S=.12)}else if(r==="wave"){let T=Math.sin(m*7.5+i*1.45),E=Math.cos(f*5.2-i*1.15),x=Math.sin(m*4.5+f*3.5-i*1.8),b=(T+E+x)/3,C=.56+b*.24+i*.04,A=.38+.26*Math.pow(Math.max(0,b*.5+.5),1.4);[g,y,S]=Tl(C,.92,A)}else if(r==="bars"){let T=Math.sin((m*6-i*1.6)*Math.PI),E=T>.18?Math.pow((T-.18)/.82,.7):.05,x=(Math.floor(m*6-i*1.6)*.17+.58)%1;[g,y,S]=Tl(x,.95,.52*E+.03)}else if(r==="grid"){let T=v===0||p===0||v===e-1||p===t-1,E=Math.abs(m-.5)<.03||Math.abs(f-.5)<.05,x=v%4===0||p%4===0;if(T)g=.98,y=.38,S=.18;else if(E)g=.25,y=.95,S=.88;else if(x)g=.26,y=.44,S=.82;else{let b=.1+.08*Math.sin(i*2+m*6+f*4);g=b*.6,y=b*.85,S=b*1.4}}else{let T=(m-.5)*(e/Math.max(1,t)),E=f-.5,x=Math.abs(T)+Math.abs(E);if(Math.abs(x-(.34+.03*Math.sin(i*2.2)))<.055)g=.96,y=.78,S=.28;else if(x<.22)g=.15,y=.76,S=.98;else{let C=.5+.5*Math.sin(m*4.5+i*.9);g=.08+C*.16,y=.12+(1-f)*.24,S=.32+C*.26}}let _=(p*e+v)*4;n[_]=Math.round(Math.max(0,Math.min(1,g))*255),n[_+1]=Math.round(Math.max(0,Math.min(1,y))*255),n[_+2]=Math.round(Math.max(0,Math.min(1,S))*255),n[_+3]=255,s+=g,o+=y,a+=S}}let c=1/Math.max(1,l),u=s*c,h=o*c,d=a*c;return{color:[u,h,d],luminance:.2126*u+.7152*h+.0722*d}}var xb=`
varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,vb=`
uniform sampler2D uMap;
uniform vec2 uPixelGrid;
uniform vec2 uCabinetGrid;
uniform float uBrightness;
uniform float uPixelMaskStrength;

varying vec2 vUv;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

void main() {
  vec2 uv = clamp(vUv, 0.001, 0.999);
  vec3 texRgb = texture2D(uMap, uv).rgb;

  // Distance-adaptive SMD LED diode mask (crisp rounded LED cells close up, smooth anti-aliased far away)
  vec2 cellCoord = uv * uPixelGrid;
  vec2 cellFrac = fract(cellCoord) - 0.5;
  vec2 fw = fwidth(cellCoord);
  float pixelFilter = 1.0 - smoothstep(0.32, 0.95, max(fw.x, fw.y));

  // Rounded-square SMD diode emitter shape inside black louver bezel
  vec2 q = abs(cellFrac) - vec2(0.24, 0.24);
  float dist = length(max(q, 0.0)) - 0.11;
  float diodeMask = 1.0 - smoothstep(-0.04, 0.05, dist);
  float mask = mix(0.84, mix(0.14, 1.18, diodeMask), pixelFilter * uPixelMaskStrength);

  // Subtle 500x500 mm modular LED cabinet seam lines
  vec2 cabCoord = uv * uCabinetGrid;
  vec2 cabEdge = min(fract(cabCoord), 1.0 - fract(cabCoord));
  float seam = smoothstep(0.0, 0.014, min(cabEdge.x, cabEdge.y));
  float cabMask = mix(0.55, 1.0, seam);

  // Slight off-axis viewing curve like real touring LED louvers
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float ndotv = clamp(abs(dot(normalize(vWorldNormal), viewDir)), 0.0, 1.0);
  float angleGain = 0.72 + 0.28 * pow(ndotv, 0.5);

  vec3 basePanel = vec3(0.012, 0.015, 0.022);
  vec3 lit = max(basePanel, texRgb * mask * cabMask * angleGain * uBrightness);
  gl_FragColor = vec4(lit, 1.0);
}
`,Rl=class{constructor(e){M(this,"group",new Pe);M(this,"lightsGroup",new Pe);M(this,"callbacks");M(this,"screens",new Map);M(this,"disposables",[]);M(this,"tier","balanced");M(this,"activeBounceLum",0);this.callbacks=e,this.group.name="LedScreensRoot",this.lightsGroup.name="LedScreenLightsRoot"}setTier(e){this.tier=e,this.syncRoomLightBudget()}getAimableObjects(){return[this.group]}getScreenCount(){return this.screens.size}getStats(){let e=0,t={};for(let[i,n]of this.screens)t[i]=n.spec.mode??"pattern",n.pointLight&&n.pointLight.visible&&n.pointLight.intensity>.05&&e++;return{screenCount:this.screens.size,roomLightsActive:e,averageBounceLuminance:Number(this.activeBounceLum.toFixed(3)),modes:t}}loadScreens(e,t){this.tier=t,this.clear();let i=[];for(let n of e){if(n.visible===!1)continue;let s={...n,position:[...n.position],rotation:[...n.rotation],width:Math.max(.4,n.width||4),height:Math.max(.3,n.height||2.25),cols:Math.max(2,Math.min(256,Math.round(n.cols??48))),rows:Math.max(2,Math.min(128,Math.round(n.rows??24))),mode:n.mode??(n.pixels&&n.pixels.length>0?"pixels":"pattern"),pattern:n.pattern??"spectrum",brightness:n.brightness??1.35,lightRoom:n.lightRoom!==!1,visible:!0};this.createScreenInstance(s,i)}i.length>0&&this.callbacks.onPatchMaterials(i),this.syncRoomLightBudget(),this.callbacks.onContentChanged()}applyPatch(e){let t=[];if(e.screenId){let i=this.screens.get(e.screenId);i&&t.push(i)}else for(let i of this.screens.values())t.push(i);for(let i of t)e.mode!==void 0&&(i.spec.mode=e.mode),e.pattern!==void 0&&(i.spec.pattern=e.pattern),e.brightness!==void 0&&(i.spec.brightness=Math.max(0,Math.min(2.5,e.brightness)),i.panelMat.uniforms.uBrightness.value=i.spec.brightness),e.lightRoom!==void 0&&(i.spec.lightRoom=e.lightRoom),e.pixels!==void 0&&(i.spec.pixels=e.pixels),e.mediaUrl!==void 0&&(i.spec.mediaUrl=e.mediaUrl),this.applyContentMode(i);this.syncRoomLightBudget()}update(e,t){if(this.screens.size===0){this.activeBounceLum=0;return}let i=0,n=1-Math.exp(-Math.max(.001,e)*6.5);for(let s of this.screens.values()){let o=s.spec.mode??"pattern",a=null;if(o==="pattern"?(a=Jh(s.spec.pattern??"spectrum",s.cols,s.rows,t,s.pixelBytes),s.dataTex.needsUpdate=!0):o==="pixels"?s.spec.pixels&&s.spec.pixels.length>0?(a=this.writePixelArray(s,s.spec.pixels),s.dataTex.needsUpdate=!0):(a=Jh("bars",s.cols,s.rows,t,s.pixelBytes),s.dataTex.needsUpdate=!0):o==="video"?s.demoCanvas&&s.demoCtx&&s.demoTex?(a=this.renderBroadcastDemoVideo(s,t),s.demoTex.needsUpdate=!0):s.videoEl&&s.videoEl.readyState>=2&&t-s.lastSampleTime>=.1&&(s.lastSampleTime=t,a=this.sampleMediaSource(s,s.videoEl)):o==="image"&&s.mediaReady&&s.mediaTex?.image&&t-s.lastSampleTime>=.4&&(s.lastSampleTime=t,a=this.sampleMediaSource(s,s.mediaTex.image)),a&&(s.smoothColor.r+=(a.color[0]-s.smoothColor.r)*n,s.smoothColor.g+=(a.color[1]-s.smoothColor.g)*n,s.smoothColor.b+=(a.color[2]-s.smoothColor.b)*n,s.smoothLum+=(a.luminance-s.smoothLum)*n),s.pointLight&&s.pointLight.visible){let l=s.spec.brightness??1.35,c=Math.min(2.2,Math.sqrt(s.spec.width*s.spec.height/6)),u=this.tier==="lite"?.85:this.tier==="balanced"?1.05:1.25,h=Math.max(.25,s.smoothLum)*l*c*u*6.8;s.pointLight.color.setRGB(Math.min(1,s.smoothColor.r*1.15+.04),Math.min(1,s.smoothColor.g*1.15+.04),Math.min(1,s.smoothColor.b*1.15+.04)),s.pointLight.intensity=h,i+=s.smoothLum}}this.activeBounceLum=i/this.screens.size}dispose(){this.clear()}clear(){for(let e of this.screens.values())this.cleanupMedia(e),e.dataTex.dispose(),e.panelMat.dispose();this.screens.clear(),this.group.clear(),this.lightsGroup.clear();for(let e of this.disposables)e.dispose();this.disposables.length=0}track(e){return this.disposables.push(e),e}createScreenInstance(e,t){let i=e.width,n=e.height,s=e.cols??48,o=e.rows??24,a=Math.max(1,e.cabinetCols??Math.round(i/.5)),l=Math.max(1,e.cabinetRows??Math.round(n/.5)),c=new Pe;c.name=e.name||e.id,e.objectId&&(c.userData.venueObjectId=e.objectId),c.position.set(e.position[0],e.position[1],e.position[2]),c.quaternion.set(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]).normalize();let u=this.track(new ht({color:1382691,roughness:.44,metalness:.65})),h=this.track(new ht({color:7108234,roughness:.34,metalness:.85}));t.push(u,h);let d=.14,p=new U(this.track(new le(i+.14,n+.14,d)),u);p.position.set(0,n*.5,d*.5),c.add(p);let f=new U(this.track(new le(i+.2,.08,.12)),h);f.position.set(0,n+.09,d*.5),c.add(f);let v=Math.max(2,Math.min(5,Math.round(i/1.5)+1)),m=this.track(new le(.05,n+.08,.05));for(let A=0;A<v;A++){let F=((v===1?.5:A/(v-1))-.5)*(i-.35),O=new U(m,h);O.position.set(F,n*.5,d+.03),c.add(O)}let g=new Uint8Array(s*o*4);Jh(e.pattern??"spectrum",s,o,0,g);let y=new pi(g,s,o,At);y.colorSpace=Ze,y.magFilter=gt,y.minFilter=Ve,y.generateMipmaps=!1,y.needsUpdate=!0;let S=new It({vertexShader:xb,fragmentShader:vb,uniforms:{uMap:{value:y},uPixelGrid:{value:new Re(s,o)},uCabinetGrid:{value:new Re(a,l)},uBrightness:{value:e.brightness??1.35},uPixelMaskStrength:{value:1}},toneMapped:!0}),_=this.track(new ct(i,n)),T=new U(_,S);T.name=`LedPanel_${e.id}`,T.position.set(0,n*.5,-.008),T.rotation.y=Math.PI,c.add(T),this.group.add(c);let E=new P(0,n*.5,-.95);c.updateMatrixWorld(!0);let x=E.applyMatrix4(c.matrixWorld),b=new Ss(6728447,0,Math.max(10.5,i*2.7),1.55);b.position.copy(x),b.castShadow=!1,this.lightsGroup.add(b);let C={spec:e,root:c,panelMesh:T,panelMat:S,dataTex:y,pixelBytes:g,cols:s,rows:o,mediaTex:null,videoEl:null,demoCanvas:null,demoCtx:null,demoTex:null,sampleCanvas:null,sampleCtx:null,pointLight:b,smoothColor:new ce(.2,.5,.9),smoothLum:.45,lastSampleTime:-10,loadedMediaUrl:null,mediaReady:!1};this.screens.set(e.id,C),this.applyContentMode(C)}applyContentMode(e){let t=e.spec.mode??"pattern",i=Math.max(1,e.spec.cabinetCols??Math.round(e.spec.width/.5)),n=Math.max(1,e.spec.cabinetRows??Math.round(e.spec.height/.5));if(t==="pixels"||t==="pattern"){if(this.cleanupMedia(e),e.panelMat.uniforms.uMap.value=e.dataTex,e.panelMat.uniforms.uPixelGrid.value.set(e.cols,e.rows),e.panelMat.uniforms.uPixelMaskStrength.value=1,t==="pixels"&&e.spec.pixels&&e.spec.pixels.length>0){let o=this.writePixelArray(e,e.spec.pixels);e.dataTex.needsUpdate=!0,e.smoothColor.setRGB(o.color[0],o.color[1],o.color[2]),e.smoothLum=o.luminance}return}let s=Al(e.spec.mediaUrl);if(t==="image"){if(s&&s===e.loadedMediaUrl&&e.mediaTex){e.panelMat.uniforms.uMap.value=e.mediaTex,e.panelMat.uniforms.uPixelGrid.value.set(i*24,n*24),e.panelMat.uniforms.uPixelMaskStrength.value=.72;return}if(this.cleanupMedia(e),!s||typeof Image>"u"){e.panelMat.uniforms.uMap.value=e.dataTex;return}e.loadedMediaUrl=s;let o=new Image;o.crossOrigin="anonymous",o.onload=()=>{if(e.loadedMediaUrl!==s)return;let a=new Wt(o);a.colorSpace=Ze,a.minFilter=Mi,a.magFilter=Ve,a.needsUpdate=!0,e.mediaTex=a,e.mediaReady=!0,e.lastSampleTime=-10,e.panelMat.uniforms.uMap.value=a,e.panelMat.uniforms.uPixelGrid.value.set(i*24,n*24),e.panelMat.uniforms.uPixelMaskStrength.value=.72;let l=this.sampleMediaSource(e,o);e.smoothColor.setRGB(l.color[0],l.color[1],l.color[2]),e.smoothLum=l.luminance},o.src=s;return}if(t==="video")if(this.cleanupMedia(e),e.panelMat.uniforms.uPixelGrid.value.set(i*24,n*24),e.panelMat.uniforms.uPixelMaskStrength.value=.72,s&&s!=="demo://video"&&typeof document<"u"){let o=document.createElement("video");o.src=s,o.loop=!0,o.muted=!0,o.playsInline=!0,o.crossOrigin="anonymous";let a=new qr(o);a.colorSpace=Ze,a.minFilter=Ve,a.magFilter=Ve,e.videoEl=o,e.mediaTex=a,e.loadedMediaUrl=s,e.panelMat.uniforms.uMap.value=a,o.play().catch(()=>{e.videoEl===o&&this.attachBroadcastDemoVideo(e)})}else this.attachBroadcastDemoVideo(e)}attachBroadcastDemoVideo(e){if(typeof document>"u")return;this.cleanupMedia(e);let t=document.createElement("canvas");t.width=256,t.height=128;let i=t.getContext("2d");if(!i)return;let n=new Bt(t);n.colorSpace=Ze,n.minFilter=Ve,n.magFilter=Ve,e.demoCanvas=t,e.demoCtx=i,e.demoTex=n,e.panelMat.uniforms.uMap.value=n;let s=this.renderBroadcastDemoVideo(e,0);e.smoothColor.setRGB(s.color[0],s.color[1],s.color[2]),e.smoothLum=s.luminance,n.needsUpdate=!0}renderBroadcastDemoVideo(e,t){let i=e.demoCanvas,n=e.demoCtx,s=i.width,o=i.height,a=(t*24%360+360)%360,l=(a+115)%360,c=n.createLinearGradient(0,0,s*(.65+.35*Math.cos(t*.9)),o);c.addColorStop(0,`hsl(${a}, 92%, 34%)`),c.addColorStop(.5,`hsl(${(a+55)%360}, 95%, 44%)`),c.addColorStop(1,`hsl(${l}, 90%, 30%)`),n.fillStyle=c,n.fillRect(0,0,s,o),n.save(),n.globalCompositeOperation="screen";for(let p=0;p<4;p++){let f=s*(.2+.6*(.5+.5*Math.sin(t*(.8+p*.25)+p*1.7))),v=o*(.5+.28*Math.cos(t*(1.1-p*.15)+p*2.1)),m=26+18*Math.sin(t*1.6+p),g=n.createRadialGradient(f,v,2,f,v,m);g.addColorStop(0,"rgba(255,255,255,0.95)"),g.addColorStop(.45,`hsla(${(l+p*45)%360}, 100%, 62%, 0.65)`),g.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=g,n.beginPath(),n.arc(f,v,m,0,Math.PI*2),n.fill()}n.strokeStyle="rgba(255,255,255,0.85)",n.lineWidth=3,n.beginPath();for(let p=0;p<=s;p+=8){let f=o*.5+Math.sin(p*.045+t*4.2)*24*Math.cos(t*1.3);p===0?n.moveTo(p,f):n.lineTo(p,f)}n.stroke(),n.fillStyle="rgba(255,255,255,0.92)",n.font="bold 18px system-ui, sans-serif",n.textAlign="center",n.fillText("SX LIVE VIDEO",s*.5,o*.55),n.restore();let[u,h,d]=Tl((a+45)%360/360,.88,.56);return{color:[u,h,d],luminance:.2126*u+.7152*h+.0722*d}}sampleMediaSource(e,t){if(typeof document>"u")return{color:[.3,.5,.8],luminance:.45};e.sampleCanvas||(e.sampleCanvas=document.createElement("canvas"),e.sampleCanvas.width=8,e.sampleCanvas.height=4,e.sampleCtx=e.sampleCanvas.getContext("2d",{willReadFrequently:!0}));let i=e.sampleCtx;if(!i)return{color:[.3,.5,.8],luminance:.45};try{i.drawImage(t,0,0,8,4);let n=i.getImageData(0,0,8,4);return gb(n.data)}catch{return{color:[.3,.5,.8],luminance:.45}}}writePixelArray(e,t){let i=e.cols*e.rows,n=Math.min(i,t.length);for(let s=0;s<i;s++){let o=s<n?t[s]:[0,0,0],a=s*4;e.pixelBytes[a]=Math.round(Math.max(0,Math.min(1,o[0]))*255),e.pixelBytes[a+1]=Math.round(Math.max(0,Math.min(1,o[1]))*255),e.pixelBytes[a+2]=Math.round(Math.max(0,Math.min(1,o[2]))*255),e.pixelBytes[a+3]=255}return mb(t)}cleanupMedia(e){e.videoEl&&(e.videoEl.pause(),e.videoEl.removeAttribute("src"),e.videoEl.load(),e.videoEl=null),e.mediaTex&&(e.mediaTex.dispose(),e.mediaTex=null),e.demoTex&&(e.demoTex.dispose(),e.demoTex=null),e.demoCanvas=null,e.demoCtx=null,e.loadedMediaUrl=null,e.mediaReady=!1}syncRoomLightBudget(){let e=this.tier==="lite"?1:this.tier==="balanced"?2:4,t=0;for(let i of this.screens.values()){if(!i.pointLight)continue;let n=i.spec.lightRoom!==!1&&t<e;i.pointLight.visible=n,n?t++:i.pointLight.intensity=0}}};var yb=new Set(["home","top","front","side","fit"]),bb=new Set(["auto","lite","balanced","ultra"]),xf=new Set(["off","light","medium","heavy"]),Mb=new Set(["off","light","medium","packed"]),_b=new Set(["off","name","id","address","selected"]),Eb=new Set(["live","setup"]),vf=new Set(["pixels","image","video","pattern"]),yf=new Set(["spectrum","wave","bars","grid","logo"]),Sb=new Set(["fan","sheet","tunnel"]),wb=new Set(["select","move","rotate","aim"]),bf=new Set(["hung","upright","floor","side","world"]);function os(r){return Array.isArray(r)&&r.length===3&&typeof r[0]=="number"&&typeof r[1]=="number"&&typeof r[2]=="number"&&Number.isFinite(r[0])&&Number.isFinite(r[1])&&Number.isFinite(r[2])}function Qh(r){return Array.isArray(r)&&r.length===4&&typeof r[0]=="number"&&typeof r[1]=="number"&&typeof r[2]=="number"&&typeof r[3]=="number"&&Number.isFinite(r[0])&&Number.isFinite(r[1])&&Number.isFinite(r[2])&&Number.isFinite(r[3])}function Tb(r,e,t,i,n){return!i||i===t||r!==i?!1:n&&n!=="null"?e===n:!0}var Cl=class{constructor(){M(this,"handlers",new Set);M(this,"onMessageBound");M(this,"disposed",!1);this.onMessageBound=e=>{this.disposed||Tb(e.source,e.origin,window,window.parent,window.location.origin)&&this.handleRawInbound(e.data)},window.addEventListener("message",this.onMessageBound),window.sxViz={...window.sxViz??{},receive:e=>{this.disposed||this.handleRawInbound(e)}}}onMessage(e){return this.handlers.add(e),()=>{this.handlers.delete(e)}}send(e){if(this.disposed)return;let t=JSON.stringify(e);try{let i=window.chrome?.webview;if(i&&typeof i.postMessage=="function"){i.postMessage(t);return}let n=window.webkit?.messageHandlers?.sx;if(n&&typeof n.postMessage=="function"){n.postMessage(t);return}if(window.parent&&typeof window.parent.postMessage=="function"&&window.parent!==window){let s=window.location.origin&&window.location.origin!=="null"?window.location.origin:"*";window.parent.postMessage(t,s)}}catch(i){console.error("[sxViz] bridge send failed:",i)}}sendError(e){this.send({type:"error",message:e})}dispose(){this.disposed=!0,window.removeEventListener("message",this.onMessageBound),this.handlers.clear()}handleRawInbound(e){let t=e;if(typeof e=="string"){let n=e.trim();if(!n.startsWith("{"))return;try{t=JSON.parse(n)}catch(s){this.sendError(`Invalid JSON message: ${String(s)}`);return}}let i=Rb(t);if(i)for(let n of this.handlers)try{n(i)}catch(s){this.sendError(`Bridge handler error: ${String(s)}`)}}};function Rb(r){if(!r||typeof r!="object")return null;let e=r,t=e.type;if(typeof t!="string")return null;switch(t){case"active.set":return typeof e.active!="boolean"?null:{type:"active.set",active:e.active};case"view.options":{let i={type:"view.options"};if(typeof e.tier=="string"&&bb.has(e.tier)&&(i.tier=e.tier),typeof e.fpsCap=="number"&&Number.isFinite(e.fpsCap)&&(i.fpsCap=Math.max(0,Math.min(120,e.fpsCap))),typeof e.haze=="number"&&Number.isFinite(e.haze))i.haze=Math.max(0,Math.min(1,e.haze));else if(typeof e.haze=="string"&&xf.has(e.haze)){let n=e.haze;i.hazePreset=n,i.haze=Ls[n]}if(typeof e.hazePreset=="string"&&xf.has(e.hazePreset)){let n=e.hazePreset;i.hazePreset=n,i.haze=Ls[n]}return typeof e.ambient=="number"&&Number.isFinite(e.ambient)&&(i.ambient=Math.max(0,Math.min(1,e.ambient))),typeof e.exposure=="number"&&Number.isFinite(e.exposure)&&(i.exposure=Math.max(.2,Math.min(3,e.exposure))),typeof e.labels=="boolean"&&(i.labels=e.labels),typeof e.labelMode=="string"&&_b.has(e.labelMode)&&(i.labelMode=e.labelMode),typeof e.lineMode=="boolean"&&(i.lineMode=e.lineMode),typeof e.showPeople=="boolean"&&(i.showPeople=e.showPeople),typeof e.crowdDensity=="string"&&Mb.has(e.crowdDensity)?i.crowdDensity=e.crowdDensity:typeof e.crowdDensity=="number"&&Number.isFinite(e.crowdDensity)&&(i.crowdDensity=Math.max(0,Math.min(1,e.crowdDensity))),i}case"camera.preset":{if(typeof e.name=="string"){let i=e.name.trim();if(yb.has(i)||i.length>0&&i.length<=64&&/^[a-zA-Z0-9 _-]+$/.test(i))return{type:"camera.preset",name:i}}return null}case"select.set":{if(!Array.isArray(e.ids))return null;let i=[];for(let n of e.ids)if(n&&typeof n=="object"&&typeof n.fixtureId=="string"){let s=n,o=typeof s.member=="number"&&Number.isFinite(s.member)?Math.max(0,Math.floor(s.member)):0;i.push({fixtureId:s.fixtureId,member:o})}return{type:"select.set",ids:i}}case"mode.set":return typeof e.mode=="string"&&Eb.has(e.mode)?{type:"mode.set",mode:e.mode}:null;case"tool.set":return typeof e.tool=="string"&&wb.has(e.tool)?{type:"tool.set",tool:e.tool}:null;case"scene":return e.version===1&&e.scene&&typeof e.scene=="object"?{type:"scene.load",envelope:e}:null;case"scene.load":{if(e.envelope&&typeof e.envelope=="object")return{type:"scene.load",envelope:e.envelope};if(e.scene&&typeof e.scene=="object"){let i=e.scene;if(i.type==="scene"&&i.version===1&&i.scene)return{type:"scene.load",envelope:i};if(i.room&&Array.isArray(i.fixtures))return{type:"scene.load",scene:e.scene,revision:typeof e.revision=="number"?e.revision:void 0,patchRevision:typeof e.patchRevision=="number"?e.patchRevision:void 0}}return null}case"scene.patch":{let i=[];if(Array.isArray(e.fixtures))for(let n of e.fixtures){if(!n||typeof n!="object")continue;let s=n;if(typeof s.fixtureId!="string")continue;let o={fixtureId:s.fixtureId,member:typeof s.member=="number"&&Number.isFinite(s.member)?Math.max(0,Math.floor(s.member)):0};os(s.position)&&(o.position=s.position),Qh(s.rotation)&&(o.rotation=s.rotation),typeof s.mount=="string"&&bf.has(s.mount)&&(o.mount=s.mount),(typeof s.parentId=="string"||s.parentId===null)&&(o.parentId=s.parentId),typeof s.distanceAlongM=="number"&&Number.isFinite(s.distanceAlongM)&&(o.distanceAlongM=s.distanceAlongM),typeof s.hiddenByRig=="boolean"&&(o.hiddenByRig=s.hiddenByRig),typeof s.throwsLight=="boolean"&&(o.throwsLight=s.throwsLight),typeof s.locked=="boolean"&&(o.locked=s.locked),i.push(o)}return{type:"scene.patch",revision:typeof e.revision=="number"?e.revision:void 0,room:e.room&&typeof e.room=="object"?e.room:void 0,fixtures:i}}case"preview.ghost":{if(!Array.isArray(e.items))return null;let i=[];for(let n of e.items){if(!n||typeof n!="object")continue;let s=n;if(!os(s.position)||!Qh(s.rotation))continue;let o=typeof s.mount=="string"&&bf.has(s.mount)?s.mount:"hung";i.push({label:typeof s.label=="string"?s.label:void 0,position:s.position,rotation:s.rotation,mount:o})}return{type:"preview.ghost",items:i}}case"stream.open":return typeof e.streamPath!="string"||e.streamPath.length===0?null:{type:"stream.open",version:typeof e.version=="number"?e.version:1,streamPath:e.streamPath};case"stream.close":return{type:"stream.close"};case"aim.set":{if(typeof e.enabled!="boolean")return null;let i={type:"aim.set",enabled:e.enabled};return e.target===null?i.target=null:os(e.target)&&(i.target=e.target),typeof e.aimPath=="string"&&e.aimPath.startsWith("/")&&(i.aimPath=e.aimPath),i}case"media.snapshot":return{type:"media.snapshot"};case"media.record":{if(e.action!=="start"&&e.action!=="stop")return null;let i=typeof e.fps=="number"&&Number.isFinite(e.fps)?Math.max(15,Math.min(30,e.fps)):void 0;return{type:"media.record",action:e.action,fps:i}}case"camera.path":{let i=e.action;if(i!=="addKey"&&i!=="clear"&&i!=="play"&&i!=="stop"&&i!=="setKeys")return null;let n=Array.isArray(e.keys)?e.keys.filter(s=>!!s&&typeof s=="object").filter(s=>os(s.position)&&os(s.target)).map(s=>({position:s.position,target:s.target,fovDeg:typeof s.fovDeg=="number"&&Number.isFinite(s.fovDeg)?Math.max(15,Math.min(100,s.fovDeg)):void 0,durationSec:typeof s.durationSec=="number"&&Number.isFinite(s.durationSec)?Math.max(.2,Math.min(60,s.durationSec)):void 0})):void 0;return{type:"camera.path",action:i,keys:n,loop:typeof e.loop=="boolean"?e.loop:void 0}}case"view.presentation":return typeof e.enabled!="boolean"?null:{type:"view.presentation",enabled:e.enabled};case"screen.set":{let i={type:"screen.set"};if(typeof e.screenId=="string"&&e.screenId.trim().length>0&&(i.screenId=e.screenId.trim()),typeof e.mode=="string"&&vf.has(e.mode)&&(i.mode=e.mode),typeof e.pattern=="string"&&yf.has(e.pattern)&&(i.pattern=e.pattern),e.mediaUrl===null)i.mediaUrl=null;else if(typeof e.mediaUrl=="string"){let n=Al(e.mediaUrl);n&&(i.mediaUrl=n)}if(typeof e.brightness=="number"&&Number.isFinite(e.brightness)&&(i.brightness=Math.max(0,Math.min(2.5,e.brightness))),typeof e.lightRoom=="boolean"&&(i.lightRoom=e.lightRoom),Array.isArray(e.pixels)){let n=[];for(let s of e.pixels)os(s)&&n.push(s);i.pixels=n}if(Array.isArray(e.screens)){let n=[];for(let s of e.screens){if(!s||typeof s!="object")continue;let o=s;typeof o.id!="string"||!os(o.position)||n.push({id:o.id,name:typeof o.name=="string"?o.name:o.id,position:o.position,rotation:Qh(o.rotation)?o.rotation:[0,0,0,1],width:typeof o.width=="number"&&Number.isFinite(o.width)?Math.max(.4,o.width):4,height:typeof o.height=="number"&&Number.isFinite(o.height)?Math.max(.3,o.height):2.25,cols:typeof o.cols=="number"&&Number.isFinite(o.cols)?Math.max(2,Math.min(256,Math.round(o.cols))):48,rows:typeof o.rows=="number"&&Number.isFinite(o.rows)?Math.max(2,Math.min(128,Math.round(o.rows))):24,mode:typeof o.mode=="string"&&vf.has(o.mode)?o.mode:"pattern",pattern:typeof o.pattern=="string"&&yf.has(o.pattern)?o.pattern:"spectrum",mediaUrl:typeof o.mediaUrl=="string"?Al(o.mediaUrl):null,brightness:typeof o.brightness=="number"&&Number.isFinite(o.brightness)?Math.max(0,Math.min(2.5,o.brightness)):1.35,lightRoom:typeof o.lightRoom=="boolean"?o.lightRoom:!0,visible:typeof o.visible=="boolean"?o.visible:!0})}i.screens=n}return i}case"atmosphere.set":{let i={type:"atmosphere.set"},n=u=>{if(typeof u=="boolean")return u?1:0;if(typeof u=="number"&&Number.isFinite(u))return Math.max(0,Math.min(1,u))};typeof e.hazerAuto=="boolean"&&(i.hazerAuto=e.hazerAuto);let s=n(e.hazerOutput);s!==void 0&&(i.hazerOutput=s);let o=n(e.lowFog);o!==void 0&&(i.lowFog=o);let a=n(e.co2);a!==void 0&&(i.co2=a);let l=n(e.sparkulars);l!==void 0&&(i.sparkulars=l);let c=n(e.lasers);return c!==void 0&&(i.lasers=c),typeof e.laserPattern=="string"&&Sb.has(e.laserPattern)&&(i.laserPattern=e.laserPattern),os(e.laserColor)&&(i.laserColor=[Math.max(0,Math.min(1,e.laserColor[0])),Math.max(0,Math.min(1,e.laserColor[1])),Math.max(0,Math.min(1,e.laserColor[2]))]),i}default:return null}}var Ab=/^[A-Za-z0-9._~-]{8,256}$/;function Mf(r){if(!r)return null;let e=r.trim();return!e.startsWith("/")||e.startsWith("//")||/[\r\n]/.test(e)?null:e}function Cb(r){let e=Mf(r.get("streamPath"));if(e&&e.startsWith("/api/viz/stream"))return e;let t=(r.get("ticket")??r.get("streamTicket")??"").trim();return t&&Ab.test(t)?`/api/viz/stream?ticket=${encodeURIComponent(t)}`:null}function _f(r){try{let e=new URL(r),t=!1;for(let i of["ticket","streamTicket","streamPath"])e.searchParams.has(i)&&(e.searchParams.delete(i),t=!0);return t?e.toString():r}catch{return r}}function Ef(r){let e=new URLSearchParams(r),t=e.get("host"),i="standalone";(t==="webview"||t==="iframe"||t==="window"||t==="dock")&&(i=t);let n=e.get("tier"),s=n==="lite"||n==="balanced"||n==="ultra"||n==="auto"?n:"auto",o=Cb(e),l=e.get("mock")==="1"||i==="standalone"&&o===null,c=i==="dock",u=e.get("standalone")==="1"||i==="standalone"&&e.get("standalone")!=="0",h=e.get("hazeBar")!=="0",d=e.get("mediaBar")==="1"||!c&&e.get("mediaBar")!=="0"&&h,p=e.get("fpsCap"),f=p!==null?Number(p):NaN,v=Number.isFinite(f)&&f>=0?f:null,m=Mf(e.get("aimRoute"));return{mock:l,requestedTier:s,host:i,standaloneHud:u,showHazeBar:h,showMediaBar:d,initialFpsCap:v,initialStreamPath:o,aimRoute:m}}function Pb(r,e,t){let i=e.found,n=e.found>0?e.output:r.hazerOutput,s=r.hazerAuto,o=r.hazerManualOverride;e.found>0&&!o&&(s=!0);let a=r.hazerDensity,l=!1;if(s){let c=Db(a,n,t);Math.abs(c-a)>.002&&(a=c,l=!0)}return{hazerAuto:s,hazerManualOverride:o,hazerOutput:n,hazerDensity:a,hazerFixtureCount:i,hazeDriven:l}}var Ib=/\b(haze|hazer|fog|fogger|mdg|antari|unique\s*2|smoke)\b/i;function Lb(r,e){let t=0,i=0;for(let n of r){let s=`${n.name||""} ${n.fixtureId||""} ${n.modelId||""}`;if(!Ib.test(s))continue;t++;let o=e.get(ai(n));o&&Number.isFinite(o.dimmer)&&(i=Math.max(i,Math.max(0,Math.min(1,o.dimmer))))}return{found:t,output:i}}function Db(r,e,t){let i=Math.max(0,Math.min(.25,t)),n=Math.max(0,Math.min(1,r)),s=Math.max(0,Math.min(.98,e*.96)),o=s>n?3.2:18,a=1-Math.exp(-i/o);return Math.max(0,Math.min(1,n+(s-n)*a))}var Fb=`
varying vec2 vUv;
varying vec3 vWorldPos;

void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Nb=`
uniform float uTime;
uniform float uDensity;
uniform float uLayerHeight;
uniform vec3 uTintA;
uniform vec3 uTintB;

varying vec2 vUv;
varying vec3 vWorldPos;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float amp = 0.52;
  for (int i = 0; i < 4; i++) {
    v += amp * valueNoise(p);
    p = p * 2.03 + vec2(17.1, 9.7);
    amp *= 0.5;
  }
  return v;
}

void main() {
  if (uDensity <= 0.01) discard;

  // Soft elliptical radial falloff across dance floor so zero hard edges exist
  vec2 centered = (vUv - 0.5) * 2.0;
  float r = length(centered);
  float radial = 1.0 - smoothstep(0.42, 0.98, r);
  if (radial <= 0.005) discard;

  // Slow billowing dry-ice curl drift
  vec2 p = vWorldPos.xz * 0.42;
  vec2 driftA = vec2(uTime * 0.14, -uTime * 0.11);
  vec2 driftB = vec2(-uTime * 0.09, uTime * 0.16);
  float n1 = fbm(p + driftA + uLayerHeight * 2.7);
  float n2 = fbm(p * 1.45 + driftB - uLayerHeight * 1.9);
  float billow = smoothstep(0.24, 0.86, n1 * 0.62 + n2 * 0.52);

  // Upper layers are wispier than dense floor-hugging base layer
  float layerFade = mix(0.68, 0.28, uLayerHeight);
  float alpha = radial * billow * uDensity * layerFade;
  if (alpha < 0.01) discard;

  // Pick up warm/cool stage light spill across the rolling fog billows
  float colorMix = clamp(0.5 + 0.5 * sin(vWorldPos.x * 0.35 + uTime * 0.25 + n1 * 2.2), 0.0, 1.0);
  vec3 spill = mix(uTintA, uTintB, colorMix);
  vec3 baseFog = vec3(0.66, 0.74, 0.86);
  vec3 col = mix(baseFog, spill * 1.25 + vec3(0.28), 0.55) * (0.72 + 0.38 * n2);

  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.72));
}
`,Bb=`
varying vec2 vUv;
varying float vDist;

void main() {
  vUv = uv;
  vDist = length(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Hb=`
uniform float uTime;
uniform float uIntensity;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uMode; // 0 = fan, 1 = sheet, 2 = tunnel
uniform float uHazeGain;

varying vec2 vUv;
varying float vDist;

void main() {
  if (uIntensity <= 0.01) discard;

  // vUv.y = 0 at laser projector aperture, 1 at far end
  float along = clamp(vUv.y, 0.0, 1.0);
  float across = vUv.x; // 0..1 across fan width

  // Aperture hotspot + smooth distance fade
  float lengthAtten = smoothstep(0.0, 0.04, along) * pow(1.0 - along * 0.72, 1.35);
  float edgeFade = smoothstep(0.0, 0.05, across) * smoothstep(1.0, 0.95, across);

  float pattern = 0.0;
  vec3 col = uColorA;

  if (uMode < 0.5) {
    // 'fan': 13 razor-sharp individual laser rays + subtle atmospheric veil
    float rayCount = 13.0;
    float phase = across * rayCount + sin(uTime * 1.4) * 0.35;
    float cell = abs(fract(phase) - 0.5) * 2.0;
    float sharpRay = pow(clamp(1.0 - cell, 0.0, 1.0), 12.0);
    float coreRay = pow(clamp(1.0 - cell, 0.0, 1.0), 34.0);
    float veil = 0.08 * uHazeGain;
    pattern = (sharpRay * 0.9 + coreRay * 1.45 + veil) * edgeFade;
    col = mix(uColorA, uColorB, smoothstep(0.15, 0.85, across));
  } else if (uMode < 1.5) {
    // 'sheet': undulating liquid-sky laser sheet with bright scanline waves
    float wave = 0.5 + 0.5 * sin(across * 18.0 + uTime * 4.5 + along * 5.0);
    float fine = 0.5 + 0.5 * sin(across * 62.0 - uTime * 9.0);
    float edgeBoost = pow(abs(across - 0.5) * 2.0, 2.2) * 0.55;
    pattern = (0.34 + 0.42 * wave + 0.25 * fine + edgeBoost) * edgeFade * (0.65 + 0.45 * uHazeGain);
    col = mix(uColorA, uColorB, 0.5 + 0.5 * sin(uTime * 0.8 + across * 4.0));
  } else {
    // 'tunnel': crisp spinning multi-beam laser cone rays
    float spokes = 16.0;
    float ang = across * spokes + uTime * 1.8;
    float c = abs(fract(ang) - 0.5) * 2.0;
    float ray = pow(clamp(1.0 - c, 0.0, 1.0), 10.0);
    float pulse = 0.72 + 0.28 * sin(along * 14.0 - uTime * 7.5);
    pattern = (ray * 1.3 + 0.14 * uHazeGain) * pulse;
    col = mix(uColorA, uColorB, fract(across * 2.0 + uTime * 0.25));
  }

  float energy = pattern * lengthAtten * uIntensity * 1.85;
  if (energy < 0.008) discard;

  // Blazing white-hot laser core at peaks
  vec3 finalCol = col * energy + vec3(1.0) * pow(clamp(energy * 0.65, 0.0, 1.4), 2.4) * 0.55;
  gl_FragColor = vec4(finalCol, clamp(energy, 0.0, 1.0));
}
`;function Ub(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),i=64*.5,n=t.createRadialGradient(i,i,2,i,i,i);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.35,"rgba(235,244,255,0.72)"),n.addColorStop(.7,"rgba(205,222,245,0.22)"),n.addColorStop(1,"rgba(180,205,240,0.0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new Bt(e);return s.colorSpace=Ze,s}function Ob(){let t=document.createElement("canvas");t.width=32,t.height=64;let i=t.getContext("2d"),n=i.createRadialGradient(32*.5,64*.28,1,32*.5,64*.5,64*.5);n.addColorStop(0,"rgba(255,255,255,1.0)"),n.addColorStop(.28,"rgba(255,232,165,0.95)"),n.addColorStop(.65,"rgba(255,168,55,0.45)"),n.addColorStop(1,"rgba(255,110,10,0.0)"),i.fillStyle=n,i.fillRect(0,0,32,64);let s=new Bt(t);return s.colorSpace=Ze,s}var Pl=240,Sf=72,Il=class{constructor(e){M(this,"hardwareGroup",new Pe);M(this,"effectsGroup",new Pe);M(this,"callbacks");M(this,"disposables",[]);M(this,"tier","balanced");M(this,"roomBounds",{minX:-9,maxX:9,minY:0,maxY:4.5,minZ:-12,maxZ:12});M(this,"state",{hazerAuto:!1,hazerManualOverride:!1,hazerOutput:0,hazerDensity:.56,hazerFixtureCount:0,lowFog:0,co2:0,sparkulars:0,lasers:0,laserPattern:"fan",laserColor:[.1,1,.45]});M(this,"lowFogGroup",new Pe);M(this,"lowFogMats",[]);M(this,"co2Mesh");M(this,"co2Origins",[]);M(this,"co2HardwareGroup",new Pe);M(this,"sparkMesh");M(this,"sparkOrigins",[]);M(this,"sparkParticles",[]);M(this,"sparkHardwareGroup",new Pe);M(this,"laserGroup",new Pe);M(this,"laserHardwareGroup",new Pe);M(this,"laserMats",[]);M(this,"laserMeshes",[]);M(this,"laserFanGeo");M(this,"laserTunnelGeo");M(this,"tmpMat",new Fe);M(this,"tmpPos",new P);M(this,"tmpQuat",new Je);M(this,"tmpScale",new P);M(this,"tmpDir",new P);M(this,"tmpCol",new ce);M(this,"upVec",new P(0,1,0));M(this,"tintA",new ce(.35,.65,1));M(this,"tintB",new ce(.95,.35,.75));M(this,"rngSeed",1337);this.callbacks=e,this.hardwareGroup.name="AtmosphereHardware",this.effectsGroup.name="AtmosphereEffects";let t=this.track(new ct(10.6,10.2,1,1));t.rotateX(-Math.PI*.5);let i=[.07,.21,.38];for(let u=0;u<i.length;u++){let h=this.track(new It({vertexShader:Fb,fragmentShader:Nb,uniforms:{uTime:{value:0},uDensity:{value:0},uLayerHeight:{value:u/(i.length-1)},uTintA:{value:this.tintA.clone()},uTintB:{value:this.tintB.clone()}},transparent:!0,depthWrite:!1,side:Et})),d=new U(t,h);d.position.set(0,i[u],.3),d.renderOrder=14+u,this.lowFogMats.push(h),this.lowFogGroup.add(d)}this.lowFogGroup.visible=!1,this.effectsGroup.add(this.lowFogGroup);let n=this.track(Ub()),s=this.track(new ct(1,1)),o=this.track(new mt({map:n,color:16054783,transparent:!0,opacity:.78,depthWrite:!1,blending:fn,side:Et}));this.co2Mesh=new ni(s,o,Sf),this.co2Mesh.count=0,this.co2Mesh.visible=!1,this.co2Mesh.frustumCulled=!1,this.co2Mesh.renderOrder=19,this.effectsGroup.add(this.co2Mesh),this.hardwareGroup.add(this.co2HardwareGroup);let a=this.track(Ob()),l=this.track(new ct(.055,.28)),c=this.track(new mt({map:a,color:16777215,transparent:!0,opacity:.98,depthWrite:!1,blending:Wi,side:Et}));this.sparkMesh=new ni(l,c,Pl),this.sparkMesh.count=0,this.sparkMesh.visible=!1,this.sparkMesh.frustumCulled=!1,this.sparkMesh.renderOrder=21,this.effectsGroup.add(this.sparkMesh),this.hardwareGroup.add(this.sparkHardwareGroup);for(let u=0;u<Pl;u++)this.sparkParticles.push({emitterIdx:u%4,pos:new P,vel:new P,age:u/Pl*1.1,life:.8+u%7*.08,size:.75+u%5*.16});this.laserFanGeo=this.track(this.buildLaserFanGeometry(13,52)),this.laserTunnelGeo=this.track(this.buildLaserTunnelGeometry(13,22)),this.effectsGroup.add(this.laserGroup),this.hardwareGroup.add(this.laserHardwareGroup),this.rebuildHardwareLayout()}getState(){return{...this.state,laserColor:[...this.state.laserColor]}}getStats(){return{hazerAuto:this.state.hazerAuto,hazerManualOverride:this.state.hazerManualOverride,hazerOutput:Number(this.state.hazerOutput.toFixed(2)),hazerDensity:Number(this.state.hazerDensity.toFixed(2)),hazerFixtureCount:this.state.hazerFixtureCount,lowFog:Number(this.state.lowFog.toFixed(2)),co2:Number(this.state.co2.toFixed(2)),sparkulars:Number(this.state.sparkulars.toFixed(2)),lasers:Number(this.state.lasers.toFixed(2)),laserPattern:this.state.laserPattern,activeSparkCount:this.sparkMesh.visible?this.sparkMesh.count:0,activeCo2Puffs:this.co2Mesh.visible?this.co2Mesh.count:0}}setRoomBounds(e){this.roomBounds={...e},this.rebuildHardwareLayout()}setTier(e){this.tier=e;for(let t=0;t<this.lowFogGroup.children.length;t++)this.lowFogGroup.children[t].visible=e!=="lite"||t<2}setManualHazeBaseline(e){this.state.hazerDensity=Math.max(0,Math.min(1,e))}applyPatch(e){let t=(i,n)=>i===void 0?n:typeof i=="boolean"?i?1:0:Math.max(0,Math.min(1,Number.isFinite(i)?i:n));if(typeof e.hazerAuto=="boolean"&&(this.state.hazerAuto=e.hazerAuto,this.state.hazerManualOverride=!e.hazerAuto),typeof e.hazerOutput=="number"&&Number.isFinite(e.hazerOutput)&&(this.state.hazerOutput=Math.max(0,Math.min(1,e.hazerOutput)),e.hazerAuto===void 0&&(this.state.hazerAuto=!0,this.state.hazerManualOverride=!1)),this.state.lowFog=t(e.lowFog,this.state.lowFog),this.state.co2=t(e.co2,this.state.co2),this.state.sparkulars=t(e.sparkulars,this.state.sparkulars),this.state.lasers=t(e.lasers,this.state.lasers),e.laserPattern){let i=this.state.laserPattern!==e.laserPattern;this.state.laserPattern=e.laserPattern,i&&this.syncLaserGeometryMode()}e.laserColor&&(this.state.laserColor=[Math.max(0,Math.min(1,e.laserColor[0])),Math.max(0,Math.min(1,e.laserColor[1])),Math.max(0,Math.min(1,e.laserColor[2]))]),this.co2HardwareGroup.visible=this.state.co2>.01,this.sparkHardwareGroup.visible=this.state.sparkulars>.01,this.laserHardwareGroup.visible=this.state.lasers>.01}update(e,t,i,n,s,o,a){let l=this.state.hazerAuto,c=this.state.hazerFixtureCount,u=Lb(n,s),h=Pb(this.state,u,e);if(this.state.hazerFixtureCount=h.hazerFixtureCount,this.state.hazerOutput=h.hazerOutput,this.state.hazerAuto=h.hazerAuto,this.state.hazerDensity=h.hazerDensity,h.hazeDriven&&this.callbacks.onHazeDriven(h.hazerDensity),(l!==this.state.hazerAuto||c>0!=this.state.hazerFixtureCount>0)&&this.callbacks.onHazerStateChanged&&this.callbacks.onHazerStateChanged(),this.extractStageTint(o),this.state.lowFog>.01){this.lowFogGroup.visible=!0;for(let d of this.lowFogMats)d.uniforms.uTime.value=t,d.uniforms.uDensity.value=this.state.lowFog,d.uniforms.uTintA.value.copy(this.tintA),d.uniforms.uTintB.value.copy(this.tintB)}else this.lowFogGroup.visible=!1;this.updateCo2Jets(t,i),this.updateSparkulars(e,i),this.updateLasers(t,a)}dispose(){for(let e of this.disposables)e.dispose();this.disposables.length=0}nextRand(){return this.rngSeed=this.rngSeed*1664525+1013904223>>>0,this.rngSeed/4294967295}track(e){return this.disposables.push(e),e}extractStageTint(e){let t=!1;for(let i=0;i<e.length;i++){let n=e[i];if(!(n.intensity<.5))if(!t)this.tintA.setRGB(n.colorA[0],n.colorA[1],n.colorA[2]),t=!0;else{this.tintB.setRGB(n.colorA[0],n.colorA[1],n.colorA[2]);return}}t||(this.tintA.setRGB(.45,.68,1),this.tintB.setRGB(.72,.42,.96))}buildLaserFanGeometry(e,t){let i=Math.tan(t*Math.PI/180)*e,n=.04,s=new Float32Array([-n,0,0,n,0,0,i,0,-e,-i,0,-e]),o=new Float32Array([0,0,1,0,1,1,0,1]),a=[0,1,2,0,2,3],l=new $e;return l.setAttribute("position",new vt(s,3)),l.setAttribute("uv",new vt(o,2)),l.setIndex(a),l.computeVertexNormals(),l}buildLaserTunnelGeometry(e,t){let n=Math.tan(t*Math.PI/180)*e,s=.04,o=[],a=[],l=[];for(let u=0;u<=32;u++){let h=u/32,d=h*Math.PI*2,p=Math.cos(d),f=Math.sin(d);if(o.push(p*s,f*s,0),a.push(h,0),o.push(p*n,f*n,-e),a.push(h,1),u<32){let v=u*2;l.push(v,v+1,v+3,v,v+3,v+2)}}let c=new $e;return c.setAttribute("position",new ke(o,3)),c.setAttribute("uv",new ke(a,2)),c.setIndex(l),c.computeVertexNormals(),c}rebuildHardwareLayout(){this.co2HardwareGroup.clear(),this.sparkHardwareGroup.clear(),this.laserHardwareGroup.clear(),this.laserGroup.clear(),this.laserMats.length=0,this.laserMeshes.length=0;let e=(this.roomBounds.maxX-this.roomBounds.minX)*.5,t=Math.min(5.2,this.roomBounds.maxZ-2.2),i=Math.min(3.38,this.roomBounds.maxY-.85),n=this.track(new ht({color:1777707,roughness:.42,metalness:.72})),s=this.track(new ht({color:11056328,roughness:.25,metalness:.9}));this.callbacks.onPatchMaterials([n,s]);let o=Math.min(3.3,e*.42);this.co2Origins.length=0,this.co2Origins.push(new P(-o,.24,t-.15),new P(o,.24,t-.15));let a=this.track(new ye(.055,.075,.26,12)),l=this.track(new le(.26,.12,.26));for(let m of this.co2Origins){let g=new Pe;g.position.set(m.x,0,m.z);let y=new U(l,n);y.position.y=.06;let S=new U(a,s);S.position.y=.19,g.add(y,S),this.co2HardwareGroup.add(g)}this.sparkOrigins.length=0;let c=Math.min(2.1,e*.26),u=Math.min(4.3,e*.52);this.sparkOrigins.push(new P(-c,.28,t+.1),new P(c,.28,t+.1),new P(-u,.28,t+.35),new P(u,.28,t+.35));let h=this.track(new le(.24,.27,.24)),d=this.track(new ye(.045,.045,.04,12));for(let m of this.sparkOrigins){let g=new Pe;g.position.set(m.x,0,m.z);let y=new U(h,n);y.position.y=.135;let S=new U(d,s);S.position.y=.28,g.add(y,S),this.sparkHardwareGroup.add(g)}let p=[-Math.min(2.2,e*.28),Math.min(2.2,e*.28)],f=Math.min(3.6,t-1.2),v=this.track(new le(.32,.18,.28));for(let m=0;m<p.length;m++){let g=p[m],y=new U(v,n);y.position.set(g,i,f),this.laserHardwareGroup.add(y);let S=this.track(new It({vertexShader:Bb,fragmentShader:Hb,uniforms:{uTime:{value:0},uIntensity:{value:0},uColorA:{value:new ce(.1,1,.45)},uColorB:{value:new ce(.15,.82,1)},uMode:{value:0},uHazeGain:{value:.6}},transparent:!0,depthWrite:!1,blending:Wi,side:Et})),_=new U(this.laserFanGeo,S);_.position.set(g,i-.04,f-.14),_.renderOrder=22,_.frustumCulled=!1,this.laserMats.push(S),this.laserMeshes.push(_),this.laserGroup.add(_)}this.syncLaserGeometryMode(),this.co2HardwareGroup.visible=this.state.co2>.01,this.sparkHardwareGroup.visible=this.state.sparkulars>.01,this.laserHardwareGroup.visible=this.state.lasers>.01}syncLaserGeometryMode(){let e=this.state.laserPattern==="tunnel",t=this.state.laserPattern==="fan"?0:this.state.laserPattern==="sheet"?1:2;for(let i=0;i<this.laserMeshes.length;i++)this.laserMeshes[i].geometry=e?this.laserTunnelGeo:this.laserFanGeo,this.laserMats[i].uniforms.uMode.value=t}updateCo2Jets(e,t){if(this.state.co2<=.01||this.co2Origins.length===0){this.co2Mesh.visible=!1,this.co2Mesh.count=0;return}let i=this.tier==="lite"?14:this.tier==="balanced"?24:36,n=2.6+1.35*this.state.co2,s=0;for(let o=0;o<this.co2Origins.length;o++){let a=this.co2Origins[o],l=a.x<0?-1:1;for(let c=0;c<i&&s<Sf;c++){let u=(c/i+e*2.35+o*.37)%1,h=Math.pow(u,.78)*n,d=l*(.12*h)+Math.sin(e*9+c*2.1)*(.04+u*.24),p=Math.cos(e*8.2+c*1.7)*(.03+u*.22);this.tmpPos.set(a.x+d,a.y+h,a.z+p),this.tmpQuat.copy(t.quaternion);let f=(.24+Math.pow(u,.85)*1.35)*(.65+.35*this.state.co2),v=f*(1.28-u*.35);this.tmpScale.set(f,v,1),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.co2Mesh.setMatrixAt(s,this.tmpMat);let g=(.52+.48*Math.sin(u*Math.PI))*this.state.co2;this.tmpCol.setRGB(Math.min(1.4,(.86+this.tintA.r*.25)*g),Math.min(1.4,(.92+this.tintA.g*.22)*g),Math.min(1.4,(.98+this.tintA.b*.2)*g)),this.co2Mesh.setColorAt(s,this.tmpCol),s++}}this.co2Mesh.count=s,this.co2Mesh.visible=s>0,this.co2Mesh.instanceMatrix.needsUpdate=!0,this.co2Mesh.instanceColor&&(this.co2Mesh.instanceColor.needsUpdate=!0)}respawnSpark(e,t){let i=e.emitterIdx%t,n=this.sparkOrigins[i];e.pos.set(n.x+(this.nextRand()-.5)*.06,n.y,n.z+(this.nextRand()-.5)*.06);let s=(5.2+this.nextRand()*3.1)*(.65+.45*this.state.sparkulars),o=.55+this.nextRand()*.75,a=this.nextRand()*Math.PI*2;e.vel.set(Math.cos(a)*o,s,Math.sin(a)*o),e.age=0,e.life=.55+this.nextRand()*.65,e.size=.72+this.nextRand()*.75}updateSparkulars(e,t){if(this.state.sparkulars<=.01||this.sparkOrigins.length===0){this.sparkMesh.visible=!1,this.sparkMesh.count=0;return}let i=this.tier==="lite"?88:this.tier==="balanced"?160:Pl,n=this.tier==="lite"?2:4,s=Math.max(.004,Math.min(.05,e)),o=t.position;for(let a=0;a<i;a++){let l=this.sparkParticles[a];l.age+=s,l.age>=l.life||l.pos.y<.02||l.vel.lengthSq()<.001?this.respawnSpark(l,n):(l.vel.y-=9.6*s,l.vel.multiplyScalar(1-.35*s),l.pos.addScaledVector(l.vel,s));let c=Math.min(1,l.age/Math.max(.05,l.life)),u=l.vel.length();this.tmpDir.copy(l.vel).normalize(),this.tmpQuat.setFromUnitVectors(this.upVec,this.tmpDir);let h=o.x-l.pos.x,d=o.z-l.pos.z,p=Math.atan2(h,d),f=new Je().setFromAxisAngle(this.upVec,p);this.tmpQuat.multiply(f);let v=Math.max(.45,Math.min(2.1,u*.24))*l.size,m=1-Math.pow(c,1.5);this.tmpScale.set(l.size*(.7+.4*m),v,1),this.tmpMat.compose(l.pos,this.tmpQuat,this.tmpScale),this.sparkMesh.setMatrixAt(a,this.tmpMat);let g=(1.35+1.15*m)*this.state.sparkulars;this.tmpCol.setRGB(g*1.15,g*(.95-c*.46),g*Math.max(.06,.72-c*.75)),this.sparkMesh.setColorAt(a,this.tmpCol)}this.sparkMesh.count=i,this.sparkMesh.visible=!0,this.sparkMesh.instanceMatrix.needsUpdate=!0,this.sparkMesh.instanceColor&&(this.sparkMesh.instanceColor.needsUpdate=!0)}updateLasers(e,t){if(this.state.lasers<=.01){this.laserGroup.visible=!1;return}this.laserGroup.visible=!0;let i=Math.max(.25,t),n=this.state.laserColor,s=[Math.min(1,n[2]*.85+.12),Math.min(1,n[0]*.55+n[1]*.65),Math.min(1,n[1]*.95+.15)];for(let o=0;o<this.laserMeshes.length;o++){let a=this.laserMeshes[o],l=this.laserMats[o],c=o===0?1:-1;this.state.laserPattern==="fan"?a.rotation.set(-.24+Math.sin(e*.85+o*1.4)*.14,c*.12+Math.cos(e*.6)*.08,Math.sin(e*1.1+o*1.8)*.24):this.state.laserPattern==="sheet"?a.rotation.set(-.11+Math.sin(e*.7+o)*.07,c*.06,Math.sin(e*.9+o*Math.PI)*.12):a.rotation.set(-.21+Math.sin(e*.65)*.06,c*.08,0),l.uniforms.uTime.value=e+o*.65,l.uniforms.uIntensity.value=this.state.lasers,l.uniforms.uColorA.value.setRGB(n[0],n[1],n[2]),l.uniforms.uColorB.value.setRGB(s[0],s[1],s[2]),l.uniforms.uHazeGain.value=i}}};var kb=`
uniform mat4 uTextureMatrix;
varying vec4 vReflUv;
varying vec3 vWorldPos;

void main() {
  vec4 worldPos = modelMatrix * vec4( position, 1.0 );
  vWorldPos = worldPos.xyz;
  vReflUv = uTextureMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * viewMatrix * worldPos;
}
`,zb=`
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

  // Soft-compress extreme white hotspots so glossy black marble gleams without milky blowout
  vec3 richCol = col / ( vec3( 1.0 ) + col * 0.34 );
  gl_FragColor = vec4( richCol * 0.76, clamp( alpha, 0.0, 0.36 ) );
}
`,Ll=class{constructor(e){M(this,"mesh");M(this,"tier","balanced");M(this,"halfFloatSupported");M(this,"renderTarget",null);M(this,"material");M(this,"virtualCamera",new Ot);M(this,"reflectorPlane",new Ci);M(this,"normal",new P);M(this,"reflectorWorldPosition",new P);M(this,"cameraWorldPosition",new P);M(this,"rotationMatrix",new Fe);M(this,"lookAtPosition",new P(0,0,-1));M(this,"clipPlane",new pt);M(this,"view",new P);M(this,"target",new P);M(this,"q",new pt);M(this,"textureMatrix",new Fe);M(this,"dummyTex");this.halfFloatSupported=e,this.dummyTex=new pi(new Uint8Array([0,0,0,255]),1,1,At),this.dummyTex.needsUpdate=!0,this.material=new It({vertexShader:kb,fragmentShader:zb,uniforms:{uReflectionMap:{value:this.dummyTex},uTextureMatrix:{value:this.textureMatrix},uTexelSize:{value:new Re(1/512,1/512)},uDanceRect:{value:new pt(0,0,4.25,4.25)},uDanceStrength:{value:.34},uOuterStrength:{value:.1}},transparent:!0,depthWrite:!1,blending:fn,toneMapped:!1});let t=new ct(18,24);this.mesh=new U(t,this.material),this.mesh.rotation.x=-Math.PI*.5,this.mesh.position.y=.008,this.mesh.renderOrder=2,this.mesh.name="FloorReflectionOverlay",this.mesh.visible=!1}isEnabled(){return this.tier!=="lite"&&this.renderTarget!==null}setTier(e){this.tier=e,this.rebuildTarget()}setRoom(e){let t=this.mesh.geometry;this.mesh.geometry=new ct(e.width,e.length),t.dispose();let i=e.danceFloorOffsetX??0,n=e.danceFloorOffsetZ??0,s=Math.max(0,e.danceFloorWidth*.5),o=Math.max(0,e.danceFloorLength*.5);this.material.uniforms.uDanceRect.value.set(i,n,s,o)}forceRebuild(){this.rebuildTarget()}render(e,t,i,n=[]){if(this.tier==="lite"||!this.renderTarget){this.mesh.visible=!1;return}if(i.updateMatrixWorld(),this.mesh.updateMatrixWorld(),this.reflectorWorldPosition.setFromMatrixPosition(this.mesh.matrixWorld),this.cameraWorldPosition.setFromMatrixPosition(i.matrixWorld),this.rotationMatrix.extractRotation(this.mesh.matrixWorld),this.normal.set(0,0,1).applyMatrix4(this.rotationMatrix),this.view.subVectors(this.reflectorWorldPosition,this.cameraWorldPosition),this.view.dot(this.normal)>0||this.cameraWorldPosition.y<=.04){this.mesh.visible=!1;return}this.view.reflect(this.normal).negate(),this.view.add(this.reflectorWorldPosition),this.rotationMatrix.extractRotation(i.matrixWorld),this.lookAtPosition.set(0,0,-1).applyMatrix4(this.rotationMatrix),this.lookAtPosition.add(this.cameraWorldPosition),this.target.subVectors(this.reflectorWorldPosition,this.lookAtPosition),this.target.reflect(this.normal).negate(),this.target.add(this.reflectorWorldPosition),this.virtualCamera.position.copy(this.view),this.virtualCamera.up.set(0,1,0).applyMatrix4(this.rotationMatrix),this.virtualCamera.up.reflect(this.normal),this.virtualCamera.lookAt(this.target),this.virtualCamera.near=i.near,this.virtualCamera.far=i.far,this.virtualCamera.fov=i.fov,this.virtualCamera.aspect=i.aspect,this.virtualCamera.updateMatrixWorld(),this.virtualCamera.projectionMatrix.copy(i.projectionMatrix),this.virtualCamera.projectionMatrix.elements[8]*=-1,this.virtualCamera.projectionMatrix.elements[12]*=-1,this.textureMatrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.textureMatrix.multiply(this.virtualCamera.projectionMatrix),this.textureMatrix.multiply(this.virtualCamera.matrixWorldInverse),this.textureMatrix.multiply(this.mesh.matrixWorld),this.reflectorPlane.setFromNormalAndCoplanarPoint(this.normal,this.reflectorWorldPosition),this.reflectorPlane.applyMatrix4(this.virtualCamera.matrixWorldInverse),this.clipPlane.set(this.reflectorPlane.normal.x,this.reflectorPlane.normal.y,this.reflectorPlane.normal.z,this.reflectorPlane.constant);let s=this.virtualCamera.projectionMatrix;this.q.x=(Math.sign(this.clipPlane.x)+s.elements[8])/s.elements[0],this.q.y=(Math.sign(this.clipPlane.y)+s.elements[9])/s.elements[5],this.q.z=-1,this.q.w=(1+s.elements[10])/s.elements[14];let o=this.clipPlane.dot(this.q);Math.abs(o)>1e-6&&(this.clipPlane.multiplyScalar(2/o),s.elements[2]=this.clipPlane.x,s.elements[6]=this.clipPlane.y,s.elements[10]=this.clipPlane.z+1-.004,s.elements[14]=this.clipPlane.w);let a=n.map(u=>u.visible);for(let u of n)u.visible=!1;this.mesh.visible=!1;let l=e.getRenderTarget(),c=e.toneMapping;e.toneMapping=Bi,e.setRenderTarget(this.renderTarget),e.setViewport(0,0,this.renderTarget.width,this.renderTarget.height),e.clear(!0,!0,!1),e.render(t,this.virtualCamera),e.toneMapping=c,e.setRenderTarget(l);for(let u=0;u<n.length;u++)n[u].visible=a[u];this.mesh.visible=!0}dispose(){this.disposeTarget(),this.mesh.geometry.dispose(),this.material.dispose(),this.dummyTex.dispose()}rebuildTarget(){if(this.disposeTarget(),this.tier==="lite"){this.mesh.visible=!1,this.material.uniforms.uReflectionMap.value=this.dummyTex;return}let e=this.tier==="ultra"?768:512,t=this.halfFloatSupported?si:fi;this.renderTarget=new Xt(e,e,{type:t,format:At,minFilter:Ve,magFilter:Ve,depthBuffer:!0,stencilBuffer:!1}),this.material.uniforms.uReflectionMap.value=this.renderTarget.texture,this.material.uniforms.uTexelSize.value.set(1/e,1/e),this.material.uniforms.uDanceStrength.value=this.tier==="ultra"?.36:.32,this.material.uniforms.uOuterStrength.value=this.tier==="ultra"?.1:.08}disposeTarget(){this.renderTarget&&(this.renderTarget.dispose(),this.renderTarget=null)}};var Dl=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`,Gb=`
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
`,Vb=`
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
`,Wb=`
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
`,Xb=`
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
  // Subtle studio camera lens vignette adds architectural depth without darkening center action
  float vigR = length( ( vUv - 0.5 ) * vec2( 1.32, 1.18 ) );
  float vignette = mix( 1.0, 0.85, smoothstep( 0.46, 1.18, vigR ) );
  hdr *= uExposure * vignette;

  vec3 mapped = agxToneMap( hdr );
  gl_FragColor = vec4( linearToSrgb( mapped ), 1.0 );
}
`,Fl=class{constructor(e){M(this,"tier","balanced");M(this,"width",1);M(this,"height",1);M(this,"exposure",1.12);M(this,"halfFloatSupported",!0);M(this,"hdrTarget",null);M(this,"hdrDepthTex",null);M(this,"volTarget",null);M(this,"bloomDownTargets",[]);M(this,"bloomUpTargets",[]);M(this,"quadScene",new rn);M(this,"quadCamera",new Bn(-1,1,1,-1,0,1));M(this,"quadGeo",new ct(2,2));M(this,"quadMesh");M(this,"brightMat");M(this,"downMat");M(this,"upMat");M(this,"compositeMat");M(this,"dummyTex");this.halfFloatSupported=e,this.dummyTex=new pi(new Uint8Array([0,0,0,255]),1,1,At),this.dummyTex.needsUpdate=!0,this.brightMat=new It({vertexShader:Dl,fragmentShader:Gb,uniforms:{uInput:{value:this.dummyTex},uVolumetric:{value:this.dummyTex},uUseVolumetric:{value:0},uThreshold:{value:.92},uKnee:{value:.4}},depthTest:!1,depthWrite:!1}),this.downMat=new It({vertexShader:Dl,fragmentShader:Vb,uniforms:{uInput:{value:this.dummyTex},uTexelSize:{value:new Re(1,1)}},depthTest:!1,depthWrite:!1}),this.upMat=new It({vertexShader:Dl,fragmentShader:Wb,uniforms:{uInput:{value:this.dummyTex},uHigher:{value:this.dummyTex},uTexelSize:{value:new Re(1,1)},uBlend:{value:.85}},depthTest:!1,depthWrite:!1}),this.compositeMat=new It({vertexShader:Dl,fragmentShader:Xb,uniforms:{uScene:{value:this.dummyTex},uBloom:{value:this.dummyTex},uVolumetric:{value:this.dummyTex},uVolTexelSize:{value:new Re(1/640,1/400)},uUseVolumetric:{value:0},uBloomStrength:{value:.34},uExposure:{value:this.exposure}},depthTest:!1,depthWrite:!1}),this.quadMesh=new U(this.quadGeo,this.compositeMat),this.quadMesh.frustumCulled=!1,this.quadScene.add(this.quadMesh)}setExposure(e){this.exposure=Math.max(.2,Math.min(3,e)),this.compositeMat.uniforms.uExposure.value=this.exposure}setTier(e,t,i){let n=e!==this.tier||t!==this.width||i!==this.height;this.tier=e,this.width=Math.max(2,Math.floor(t)),this.height=Math.max(2,Math.floor(i)),n&&this.rebuildTargets()}forceRebuild(e,t){this.width=Math.max(2,Math.floor(e)),this.height=Math.max(2,Math.floor(t)),this.rebuildTargets()}resize(e,t){let i=Math.max(2,Math.floor(e)),n=Math.max(2,Math.floor(t));i===this.width&&n===this.height||(this.width=i,this.height=n,this.tier!=="lite"&&this.rebuildTargets())}render(e,t,i,n){if(this.tier==="lite"||!this.hdrTarget||this.bloomDownTargets.length===0){e.toneMapping=lo,e.toneMappingExposure=this.exposure*1.45,e.setRenderTarget(null),e.setViewport(0,0,e.domElement.width/e.getPixelRatio(),e.domElement.height/e.getPixelRatio()),e.clear(!0,!0,!1),e.render(t,i);return}e.toneMapping=Bi,e.setRenderTarget(this.hdrTarget),e.setViewport(0,0,this.hdrTarget.width,this.hdrTarget.height),e.clear(!0,!0,!1),e.render(t,i);let s=!1;this.tier==="ultra"&&this.volTarget&&this.hdrDepthTex&&(n.renderUltraPass(e,i,this.volTarget,this.hdrDepthTex),s=!0),this.brightMat.uniforms.uInput.value=this.hdrTarget.texture,this.brightMat.uniforms.uVolumetric.value=s?this.volTarget.texture:this.dummyTex,this.brightMat.uniforms.uUseVolumetric.value=s?1:0,this.renderPass(e,this.brightMat,this.bloomDownTargets[0]);for(let l=1;l<this.bloomDownTargets.length;l++){let c=this.bloomDownTargets[l-1],u=this.bloomDownTargets[l];this.downMat.uniforms.uInput.value=c.texture,this.downMat.uniforms.uTexelSize.value.set(1/c.width,1/c.height),this.renderPass(e,this.downMat,u)}let o=this.bloomDownTargets.length-1,a=this.bloomDownTargets[o].texture;for(let l=o-1;l>=0;l--){let c=this.bloomDownTargets[l],u=this.bloomUpTargets[l],h=l===o-1?this.bloomDownTargets[o]:this.bloomUpTargets[l+1];this.upMat.uniforms.uInput.value=h.texture,this.upMat.uniforms.uHigher.value=c.texture,this.upMat.uniforms.uTexelSize.value.set(1/h.width,1/h.height),this.renderPass(e,this.upMat,u),a=u.texture}this.compositeMat.uniforms.uScene.value=this.hdrTarget.texture,this.compositeMat.uniforms.uBloom.value=a,this.compositeMat.uniforms.uVolumetric.value=s?this.volTarget.texture:this.dummyTex,s&&this.volTarget&&this.compositeMat.uniforms.uVolTexelSize.value.set(1/this.volTarget.width,1/this.volTarget.height),this.compositeMat.uniforms.uUseVolumetric.value=s?1:0,this.compositeMat.uniforms.uBloomStrength.value=this.tier==="ultra"?.42:.32,this.compositeMat.uniforms.uExposure.value=this.exposure*1.45,this.renderPass(e,this.compositeMat,null)}dispose(){this.disposeTargets(),this.quadGeo.dispose(),this.brightMat.dispose(),this.downMat.dispose(),this.upMat.dispose(),this.compositeMat.dispose(),this.dummyTex.dispose()}renderPass(e,t,i){if(this.quadMesh.material=t,e.setRenderTarget(i),i)e.setViewport(0,0,i.width,i.height);else{let n=e.getPixelRatio();e.setViewport(0,0,e.domElement.width/n,e.domElement.height/n)}e.render(this.quadScene,this.quadCamera)}rebuildTargets(){if(this.disposeTargets(),this.tier==="lite")return;let e=this.halfFloatSupported?si:fi;this.tier==="ultra"&&(this.hdrDepthTex=new zi(this.width,this.height),this.hdrDepthTex.format=ki,this.hdrDepthTex.type=Ii,this.hdrDepthTex.minFilter=gt,this.hdrDepthTex.magFilter=gt);let t={type:e,format:At,minFilter:Ve,magFilter:Ve,depthBuffer:!0,stencilBuffer:!1};if(this.hdrDepthTex&&(t.depthTexture=this.hdrDepthTex),this.hdrTarget=new Xt(this.width,this.height,t),this.tier==="ultra"){let o=Math.max(2,Math.floor(this.width*.5)),a=Math.max(2,Math.floor(this.height*.5));this.volTarget=new Xt(o,a,{type:e,format:At,minFilter:Ve,magFilter:Ve,depthBuffer:!1,stencilBuffer:!1})}let i=this.tier==="ultra"?7:5,n=Math.max(2,Math.floor(this.width*.5)),s=Math.max(2,Math.floor(this.height*.5));for(let o=0;o<i;o++)this.bloomDownTargets.push(new Xt(n,s,{type:e,format:At,minFilter:Ve,magFilter:Ve,depthBuffer:!1,stencilBuffer:!1})),o<i-1&&this.bloomUpTargets.push(new Xt(n,s,{type:e,format:At,minFilter:Ve,magFilter:Ve,depthBuffer:!1,stencilBuffer:!1})),n=Math.max(2,Math.floor(n*.5)),s=Math.max(2,Math.floor(s*.5))}disposeTargets(){this.hdrDepthTex&&(this.hdrDepthTex.dispose(),this.hdrDepthTex=null),this.hdrTarget&&(this.hdrTarget.dispose(),this.hdrTarget=null),this.volTarget&&(this.volTarget.dispose(),this.volTarget=null);for(let e of this.bloomDownTargets)e.dispose();for(let e of this.bloomUpTargets)e.dispose();this.bloomDownTargets.length=0,this.bloomUpTargets.length=0}};var Nl=["open","dots","star","tunnel","bars","breakup","triangle","spiral","rings","grid"],Mr=2048,as=8,Eo=Mr/as,Bl=class{constructor(e=4){M(this,"texture");M(this,"canvas");M(this,"ctx");this.canvas=document.createElement("canvas"),this.canvas.width=Mr,this.canvas.height=Mr;let t=this.canvas.getContext("2d");if(!t)throw new Error("Could not create 2D canvas context for GoboAtlas");this.ctx=t,this.drawStockGobos(),this.texture=new Bt(this.canvas),this.texture.flipY=!1,this.texture.generateMipmaps=!0,this.texture.minFilter=Mi,this.texture.magFilter=Ve,this.texture.wrapS=Ft,this.texture.wrapT=Ft,this.texture.anisotropy=Math.min(4,e),this.texture.needsUpdate=!0}getSlotRect(e){if(e<=0||e>=as*as)return{u0:0,v0:0,uSize:0,vSize:0};let t=e%as,i=Math.floor(e/as),n=10/Mr,s=1/as;return{u0:t*s+n,v0:i*s+n,uSize:s-n*2,vSize:s-n*2}}matchSlotByName(e){let t=e.toLowerCase();for(let i=1;i<Nl.length;i++)if(t.includes(Nl[i]))return i;return 0}dispose(){this.texture.dispose()}drawStockGobos(){let e=this.ctx;e.fillStyle="#000000",e.fillRect(0,0,Mr,Mr);for(let t=0;t<Nl.length;t++){let i=t%as,n=Math.floor(t/as),s=i*Eo,o=n*Eo,a=s+Eo*.5,l=o+Eo*.5,c=Eo*.41;switch(e.save(),e.beginPath(),e.arc(a,l,c,0,Math.PI*2),e.clip(),e.fillStyle="#ffffff",e.strokeStyle="#ffffff",Nl[t]){case"open":{e.beginPath(),e.arc(a,l,c,0,Math.PI*2),e.fill();break}case"dots":{this.fillCircle(e,a,l,c*.14);for(let u=0;u<8;u++){let h=u/8*Math.PI*2;this.fillCircle(e,a+Math.cos(h)*c*.68,l+Math.sin(h)*c*.68,c*.13)}for(let u=0;u<4;u++){let h=u/4*Math.PI*2+Math.PI*.25;this.fillCircle(e,a+Math.cos(h)*c*.36,l+Math.sin(h)*c*.36,c*.1)}break}case"star":{e.beginPath();for(let h=0;h<16;h++){let d=h%2===0?c*.94:c*.34,p=h/16*Math.PI*2-Math.PI*.5,f=a+Math.cos(p)*d,v=l+Math.sin(p)*d;h===0?e.moveTo(f,v):e.lineTo(f,v)}e.closePath(),e.fill();break}case"tunnel":{let u=[.24,.48,.72,.9];for(let h=0;h<u.length;h++){let d=c*u[h],p=6+h*2;e.lineWidth=c*.095;for(let f=0;f<p;f++){let v=f/p*Math.PI*2+h*.25,m=v+Math.PI*2/(p*1.85);e.beginPath(),e.arc(a,l,d,v,m),e.stroke()}}break}case"bars":{let h=c*2/9;for(let d=0;d<5;d++){let p=a-c+d*h*2;e.fillRect(p,l-c,h*.92,c*2)}break}case"breakup":{let u=1337,h=()=>(u=u*16807%2147483647,(u-1)/2147483646);for(let d=0;d<34;d++){let p=h()*Math.PI*2,f=Math.sqrt(h())*c*.82,v=c*(.07+h()*.13);e.save(),e.translate(a+Math.cos(p)*f,l+Math.sin(p)*f),e.rotate(h()*Math.PI),e.beginPath(),e.ellipse(0,0,v*1.4,v*.7,0,0,Math.PI*2),e.fill(),e.restore()}break}case"triangle":{for(let u=0;u<3;u++){let h=u/3*Math.PI*2-Math.PI*.5,d=a+Math.cos(h)*c*.44,p=l+Math.sin(h)*c*.44;e.beginPath();for(let f=0;f<3;f++){let v=h+f/3*Math.PI*2,m=d+Math.cos(v)*c*.34,g=p+Math.sin(v)*c*.34;f===0?e.moveTo(m,g):e.lineTo(m,g)}e.closePath(),e.fill()}break}case"spiral":{for(let h=0;h<6;h++){let d=h/6*Math.PI*2;e.beginPath(),e.moveTo(a,l),e.quadraticCurveTo(a+Math.cos(d+.45)*c*.55,l+Math.sin(d+.45)*c*.55,a+Math.cos(d+.12)*c*.94,l+Math.sin(d+.12)*c*.94),e.lineTo(a+Math.cos(d+.44)*c*.94,l+Math.sin(d+.44)*c*.94),e.quadraticCurveTo(a+Math.cos(d+.72)*c*.55,l+Math.sin(d+.72)*c*.55,a,l),e.closePath(),e.fill()}break}case"rings":{e.lineWidth=c*.1;for(let u of[.22,.5,.78])e.beginPath(),e.arc(a,l,c*u,0,Math.PI*2),e.stroke();break}case"grid":{let h=c*1.6,d=h/4,p=d*.24;for(let f=0;f<4;f++)for(let v=0;v<4;v++)e.fillRect(a-h*.5+v*d+p*.5,l-h*.5+f*d+p*.5,d-p,d-p);break}}e.restore()}}fillCircle(e,t,i,n){e.beginPath(),e.arc(t,i,n,0,Math.PI*2),e.fill()}};var Xi=16,eu=4,Hl=class{constructor(){M(this,"matrices",[]);M(this,"tilesRedrawnThisFrame",0);M(this,"target",null);M(this,"depthTexture",null);M(this,"fallbackDepthTex");M(this,"shadowCamera",new Ot(45,1,.25,25));M(this,"depthMaterial",new cr({depthPacking:yl}));M(this,"cache",[]);M(this,"tmpTarget",new P);M(this,"tmpUp",new P);M(this,"tmpMatrix",new Fe);M(this,"atlasSize",0);M(this,"enabled",!1);M(this,"maxTilesPerFrame",6);let e=new Uint8Array([255,255,255,255]);this.fallbackDepthTex=new pi(e,1,1,At),this.fallbackDepthTex.needsUpdate=!0;for(let t=0;t<Xi;t++)this.matrices.push(new Fe),this.cache.push({pos:new P,dir:new P(0,-1,0),fovRad:.5,rangeM:15,sceneVersion:-1,valid:!1})}setTier(e){let t=e==="ultra"?4096:e==="balanced"?2048:0;this.maxTilesPerFrame=e==="ultra"?10:6,!(t===this.atlasSize&&this.enabled===t>0)&&(this.disposeTarget(),this.atlasSize=t,this.enabled=t>0,this.enabled&&(this.depthTexture=new zi(t,t),this.depthTexture.format=ki,this.depthTexture.type=Ii,this.depthTexture.minFilter=gt,this.depthTexture.magFilter=gt,this.depthTexture.generateMipmaps=!1,this.target=new Xt(t,t,{minFilter:gt,magFilter:gt,depthBuffer:!0,stencilBuffer:!1,depthTexture:this.depthTexture})),this.invalidateAll())}isEnabled(){return this.enabled&&this.target!==null}getTexture(){return this.depthTexture??this.fallbackDepthTex}getTexelSize(){return this.atlasSize>0?1/this.atlasSize:1}invalidateAll(){for(let e of this.cache)e.valid=!1}update(e,t,i,n,s){if(this.tilesRedrawnThisFrame=0,!this.enabled||!this.target)return 0;let o=[];for(let m of i){if(!m.active||m.slotIndex<0||m.slotIndex>=Xi)continue;let g=this.cache[m.slotIndex];(!g.valid||m.dirty||g.sceneVersion!==n||g.pos.distanceToSquared(m.position)>1e-4||g.dir.distanceToSquared(m.direction)>5e-4||Math.abs(g.fovRad-m.fovRad)>.002||Math.abs(g.rangeM-m.rangeM)>.05)&&o.push(m)}if(o.length===0)return 0;let a=e.getRenderTarget(),l=e.autoClear,c=t.overrideMaterial,u=new pt;e.getViewport(u);let h=new pt;e.getScissor(h);let d=e.getScissorTest(),p=[];for(let m of s)p.push(m.visible),m.visible=!1;e.setRenderTarget(this.target),e.autoClear=!1,t.overrideMaterial=this.depthMaterial;let f=this.atlasSize/eu,v=Math.min(o.length,this.maxTilesPerFrame);for(let m=0;m<v;m++){let g=o[m],y=g.slotIndex,S=y%eu,_=Math.floor(y/eu),T=He.clamp(He.radToDeg(g.fovRad)*1.15,10,130);this.shadowCamera.fov=T,this.shadowCamera.aspect=1,this.shadowCamera.near=.18,this.shadowCamera.far=Math.max(4,g.rangeM+1),this.shadowCamera.position.copy(g.position),this.tmpUp.crossVectors(g.direction,g.right).normalize(),this.tmpUp.lengthSq()<.01&&this.tmpUp.set(0,1,0),this.shadowCamera.up.copy(this.tmpUp),this.tmpTarget.copy(g.position).add(g.direction),this.shadowCamera.lookAt(this.tmpTarget),this.shadowCamera.updateProjectionMatrix(),this.shadowCamera.updateMatrixWorld(!0),this.tmpMatrix.multiplyMatrices(this.shadowCamera.projectionMatrix,this.shadowCamera.matrixWorldInverse),this.matrices[y].copy(this.tmpMatrix);let E=S*f,x=_*f;e.setScissorTest(!0),e.setScissor(E,x,f,f),e.setViewport(E,x,f,f),e.clear(!1,!0,!1),e.render(t,this.shadowCamera);let b=this.cache[y];b.pos.copy(g.position),b.dir.copy(g.direction),b.fovRad=g.fovRad,b.rangeM=g.rangeM,b.sceneVersion=n,b.valid=!0,this.tilesRedrawnThisFrame++}e.setScissorTest(d),e.setScissor(h),e.setViewport(u),t.overrideMaterial=c,e.autoClear=l,e.setRenderTarget(a);for(let m=0;m<s.length;m++)s[m].visible=p[m];return this.tilesRedrawnThisFrame}dispose(){this.disposeTarget(),this.fallbackDepthTex.dispose(),this.depthMaterial.dispose()}disposeTarget(){this.depthTexture&&(this.depthTexture.dispose(),this.depthTexture=null),this.target&&(this.target.dispose(),this.target=null)}};var qb=`
varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;
`,Yb=`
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
`,jb=`
uniform sampler2D uStageLightState;
uniform int uStageLightCount;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Xi}];
uniform float uShadowsEnabled;
uniform float uShadowTexelSize;

varying vec3 vStageWorldPos;
varying vec3 vStageWorldNormal;

float sxSampleShadowTile( int tileIndex, vec3 worldPos, vec3 worldNormal, vec3 lightDir ) {
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${Xi} ) {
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
`,Zb=`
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
`;function wf(r,e){r.userData.sxStagePatched||(r.userData.sxStagePatched=!0,r.customProgramCacheKey=()=>"sx_stage_pbr_v1",r.onBeforeCompile=t=>{t.uniforms.uStageLightState=e.uStageLightState,t.uniforms.uStageLightCount=e.uStageLightCount,t.uniforms.uGoboAtlas=e.uGoboAtlas,t.uniforms.uShadowAtlas=e.uShadowAtlas,t.uniforms.uShadowMatrices=e.uShadowMatrices,t.uniforms.uShadowsEnabled=e.uShadowsEnabled,t.uniforms.uShadowTexelSize=e.uShadowTexelSize,t.vertexShader=qb+t.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${Yb}`),t.fragmentShader=jb+t.fragmentShader.replace("#include <lights_fragment_end>",Zb)},r.needsUpdate=!0)}var cn=64,tu=8;function Kb(r,e,t,i,n,s,o){let a=He.clamp(r,.013,1.25),l=He.clamp(e,.12,1),c=He.clamp(t,0,1),u=He.clamp(i,0,1),h=He.clamp(n,0,1),d=Math.max(.012,a*(.18+.82*l)),p=Math.max(.016,s*(.36+.64*l)),f=.35+.65*l,v=Math.min(1.36,d+c*.22),m=He.clamp(Math.max(u,c*.94),0,1),g=He.lerp(.94,.18,m),y=v*g,S=2*Math.PI*(1-Math.cos(.15707963)),_=Math.max(1e-4,2*Math.PI*(1-Math.cos(a))),T=1/(1+c*.52),E=He.clamp(Math.pow(S/_,.38)*T,.38,3.3),x=o*f,b=o*f*He.clamp(Math.pow(S/_,.42)*T,.52,4.2),C=He.clamp(h*3.8+c*4.2+m*.85,0,5.5);return{outerHalfRad:v,innerHalfRad:y,edgeSoftness:m,effectiveLensRadiusM:p,collimationGain:E,surfaceIntensity:b,beamIntensity:x,focusLod:C}}function Tf(r){let e=0,t=0,i=0,n=0;for(let p=0;p<r.length;p++){let f=r[p];if(f.intensity<=.05)continue;let m=(.28+.72*Math.max(0,-f.fixture.worldDir.y))*Math.min(24,f.intensity),g=f.colorA[0]*(1-f.splitMix)+f.colorB[0]*f.splitMix,y=f.colorA[1]*(1-f.splitMix)+f.colorB[1]*f.splitMix,S=f.colorA[2]*(1-f.splitMix)+f.colorB[2]*f.splitMix;e+=g*m,t+=y*m,i+=S*m,n+=m}if(n<=1e-4)return{color:[.35,.42,.54],energy:0};let s=e/n,o=t/n,a=i/n,l=Math.max(s,o,a,.001),c=Math.min(1,s/l),u=Math.min(1,o/l),h=Math.min(1,a/l),d=Math.min(1,1-Math.exp(-n/95));return{color:[c,u,h],energy:d}}var Ul=class{constructor(e=4){M(this,"stateTexture");M(this,"goboAtlas");M(this,"shadowAtlas");M(this,"uniforms");M(this,"activeSlots",[]);M(this,"stateData");M(this,"shadowEntries",[]);M(this,"activeLightCount",0);this.stateData=new Float32Array(tu*cn*4),this.stateTexture=new pi(this.stateData,tu,cn,At,Jt),this.stateTexture.minFilter=gt,this.stateTexture.magFilter=gt,this.stateTexture.wrapS=Ft,this.stateTexture.wrapT=Ft,this.stateTexture.generateMipmaps=!1,this.stateTexture.needsUpdate=!0,this.goboAtlas=new Bl(e),this.shadowAtlas=new Hl,this.uniforms={uStageLightState:{value:this.stateTexture},uStageLightCount:{value:0},uGoboAtlas:{value:this.goboAtlas.texture},uShadowAtlas:{value:this.shadowAtlas.getTexture()},uShadowMatrices:{value:this.shadowAtlas.matrices},uShadowsEnabled:{value:0},uShadowTexelSize:{value:1}}}setTier(e){this.shadowAtlas.setTier(e),this.uniforms.uShadowAtlas.value=this.shadowAtlas.getTexture(),this.uniforms.uShadowsEnabled.value=this.shadowAtlas.isEnabled()?1:0,this.uniforms.uShadowTexelSize.value=this.shadowAtlas.getTexelSize()}patchMaterials(e){for(let t of e)wf(t,this.uniforms)}getActiveLightCount(){return this.activeLightCount}update(e,t,i,n,s,o){this.activeSlots.length=0,this.shadowEntries.length=0;let a=i.slice().sort((h,d)=>{let p=h.currentState.strobeOn?h.currentState.dimmer:0,f=d.currentState.strobeOn?d.currentState.dimmer:0,v=p>.005&&h.spec.castsShadow&&h.spec.throwsLight?1:0,m=f>.005&&d.spec.castsShadow&&d.spec.throwsLight?1:0;return v!==m?m-v:f-p}),l=0,c=0;for(let h of a){if(c>=cn)break;let d=h.currentState,p=d.strobeOn?d.dimmer:0,f=d.iris!==void 0?d.iris:1,v=d.beamEdge!==void 0?d.beamEdge:h.spec.category==="wash"||h.spec.category==="uplight"?.72:.14,m=Kb(d.zoomRad*.5,f,d.frost,v,d.focus,h.lensRadiusM,p*h.spec.maxFlux),g=m.outerHalfRad,y=m.innerHalfRad,S=Math.cos(g),_=Math.cos(y),T=m.collimationGain,E=m.beamIntensity,x=m.surfaceIntensity,b=-1;h.spec.castsShadow&&l<Xi&&(b=l++,this.shadowEntries.push({slotIndex:b,position:h.worldPos,direction:h.worldDir,right:h.worldRight,fovRad:g*2+(d.prismFacets>1.5?d.prismSpread*2:0),rangeM:h.spec.rangeM,active:p>.005&&h.spec.throwsLight,dirty:h.poseDirty}));let C=this.goboAtlas.getSlotRect(d.goboSlot),A=m.focusLod,L=0;h.spec.throwsLight&&(L|=1),d.strobeOn&&(L|=2),o&&(L|=4),d.prismLinear&&(L|=8);let F=d.colorA[0],O=d.colorA[1],I=d.colorA[2];if(d.pixels&&d.pixels.length>0){F=0,O=0,I=0;for(let Z of d.pixels)F+=Z[0],O+=Z[1],I+=Z[2];let G=1/d.pixels.length;F*=G,O*=G,I*=G}let N=c*tu*4,B=this.stateData;B[N+0]=h.worldPos.x,B[N+1]=h.worldPos.y,B[N+2]=h.worldPos.z,B[N+3]=x,B[N+4]=h.worldDir.x,B[N+5]=h.worldDir.y,B[N+6]=h.worldDir.z,B[N+7]=S,B[N+8]=h.worldRight.x,B[N+9]=h.worldRight.y,B[N+10]=h.worldRight.z,B[N+11]=_,B[N+12]=F,B[N+13]=O,B[N+14]=I,B[N+15]=d.splitMix,B[N+16]=d.colorB[0],B[N+17]=d.colorB[1],B[N+18]=d.colorB[2],B[N+19]=A,B[N+20]=C.u0,B[N+21]=C.v0,B[N+22]=C.uSize,B[N+23]=C.vSize,B[N+24]=d.goboAngle,B[N+25]=d.prismFacets,B[N+26]=d.prismSpread,B[N+27]=d.prismAngle,B[N+28]=b,B[N+29]=h.spec.rangeM,B[N+30]=m.edgeSoftness,B[N+31]=L,p>.005&&this.activeSlots.push({slotIndex:c,fixture:h,intensity:E,collimationGain:T,lensRadiusM:m.effectiveLensRadiusM,outerAngleRad:g,innerAngleRad:y,colorA:[F,O,I],colorB:[d.colorB[0],d.colorB[1],d.colorB[2]],splitMix:d.splitMix,rangeM:h.spec.rangeM,goboSlot:d.goboSlot,goboAngle:d.goboAngle,prismFacets:d.prismFacets,prismSpread:d.prismSpread,prismAngle:d.prismAngle,prismLinear:!!d.prismLinear,shadowTile:b,frost:d.frost,iris:f,beamEdge:v,edgeSoftness:m.edgeSoftness,focusLod:A}),h.poseDirty=!1,c++}this.activeLightCount=c,this.uniforms.uStageLightCount.value=c,this.stateTexture.needsUpdate=!0;let u=this.shadowAtlas.update(e,t,this.shadowEntries,n,s);return this.uniforms.uShadowAtlas.value=this.shadowAtlas.getTexture(),this.uniforms.uShadowsEnabled.value=this.shadowAtlas.isEnabled()?1:0,this.uniforms.uShadowTexelSize.value=this.shadowAtlas.getTexelSize(),u}dispose(){this.stateTexture.dispose(),this.goboAtlas.dispose(),this.shadowAtlas.dispose()}};var ls=384;function $b(r,e,t,i,n,s){let o=t>1.5?Math.max(2,Math.min(8,Math.round(t))):1;if(o<=1||i<=1e-4)return[{dir:[r[0],r[1],r[2]],right:[e[0],e[1],e[2]]}];let a=r[1]*e[2]-r[2]*e[1],l=r[2]*e[0]-r[0]*e[2],c=r[0]*e[1]-r[1]*e[0],u=Math.hypot(a,l,c)||1;a/=u,l/=u,c/=u;let h=Math.tan(Math.min(.95,i)),d=[];for(let p=0;p<o;p++){let f,v;if(s){let b=o>1?p/(o-1)*2-1:0;f=Math.cos(n)*b*h,v=Math.sin(n)*b*h}else{let b=n+p/o*Math.PI*2;f=Math.cos(b)*h,v=Math.sin(b)*h}let m=r[0]+e[0]*f+a*v,g=r[1]+e[1]*f+l*v,y=r[2]+e[2]*f+c*v,S=Math.hypot(m,g,y)||1;m/=S,g/=S,y/=S;let _=l*y-c*g,T=c*m-a*y,E=a*g-l*m,x=Math.hypot(_,T,E);x<1e-4&&(_=e[0],T=e[1],E=e[2],x=Math.hypot(_,T,E)||1),_/=x,T/=x,E/=x,d.push({dir:[m,g,y],right:[_,T,E]})}return d}var Jb=`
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
`,Qb=`
uniform float uHaze;
uniform float uTime;
uniform float uUseNoise;
uniform float uTierGain;
uniform vec3 uRoomMin;
uniform vec3 uRoomMax;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Xi}];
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
  for ( int idx = 0; idx < ${Xi}; idx++ ) {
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

  // Clip cleanly at room interior walls, floor and ceiling with a silky 36 cm melt
  // so beams blend seamlessly into bright floor/wall pools without a plastic ring lip.
  vec3 dMin = worldPos - uRoomMin;
  vec3 dMax = uRoomMax - worldPos;
  float minEdge = min( min( min( dMin.x, dMin.y ), dMin.z ), min( min( dMax.x, dMax.y ), dMax.z ) );
  if ( minEdge <= -0.015 ) discard;
  float roomFade = pow( smoothstep( -0.015, 0.36, minEdge ), 0.85 );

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
  if ( uShadowsEnabled > 0.5 && shadowTile >= 0 && shadowTile < ${Xi} ) {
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

  // Velvety two-zone optical beam profile (crisp collimated core + Gaussian haze shoulder)
  float edgeInner = mix( 0.74, 0.16, edgeSoftness );
  float crispEdge = smoothstep( 1.0, edgeInner, normR );
  float gaussShoulder = exp( -normR * normR * mix( 2.1, 3.8, edgeSoftness ) );
  float solidWall = mix( pow( chord, mix( 0.58, 1.38, edgeSoftness ) ) * gaussShoulder, crispEdge * ( 0.45 + 0.55 * gaussShoulder ), mix( 0.58, 0.22, edgeSoftness ) );
  float axialCore = pow( chord, max( 2.2, corePower * mix( 1.08, 1.56, edgeSoftness ) ) );

  // Calibrated inverse-square photometric falloff along throw length (hot near lens, true 1/d^2 taper)
  float lengthCoreFalloff = 1.0 / ( 0.44 + 0.24 * zEval + 0.052 * zEval * zEval );
  float profile = solidWall * mix( 0.64, 0.54, edgeSoftness ) + axialCore * ( 0.46 + 0.92 * lengthCoreFalloff );

  // Conservation of flux along the shaft: brightness falls smoothly as beam cross-section expands
  float widthRatio = clamp( lensR / max( localR, lensR ), 0.0, 1.0 );
  float widthFalloff = pow( widthRatio, 0.54 );
  float tipFade = smoothstep( 0.0, 0.03, zEval );
  float rangeFade = pow( clamp( 1.0 - zFrac * zFrac, 0.0, 1.0 ), 0.85 );
  float camNearFade = smoothstep( 0.22, 1.05, fragDist );

  // Henyey-Greenstein forward scattering in haze (looking toward rig brightens shafts)
  float cosView = dot( rd, dir );
  float g = 0.60;
  float hg = ( 1.0 - g * g ) / ( 12.56637 * pow( max( 1.0 + g * g - 2.0 * g * cosView, 0.07 ), 1.5 ) );
  float scatter = mix( 0.72, 1.68, clamp( hg * 1.55, 0.0, 1.0 ) );

  // Height-stratified + multi-octave slow drifting volumetric haze turbulence
  float heightStrat = mix( 1.16, 0.78, smoothstep( 0.25, max( uRoomMax.y - 0.25, 1.0 ), worldPos.y ) );
  float modFactor = heightStrat;
  if ( uUseNoise > 0.5 ) {
    vec3 np1 = worldPos * 0.24 + vec3( uTime * 0.044, uTime * 0.018, -uTime * 0.030 );
    vec3 np2 = worldPos * 0.68 + vec3( -uTime * 0.028, uTime * 0.036, uTime * 0.024 );
    float drift = noise3( np1 ) * 0.62 + noise3( np2 ) * 0.38;
    float driftDepth = mix( 0.20, 0.42, clamp( uHaze, 0.0, 1.0 ) );
    modFactor *= mix( 1.0 - driftDepth, 1.0 + driftDepth, drift );
  }

  // Subtle angular gobo ray structure when a gobo is active without prism
  if ( goboStreak > 0.5 ) {
    float s = 0.5 + 0.5 * cos( ( angle + goboRot ) * 6.0 );
    modFactor *= mix( 0.66, 1.20, s );
  }

  float splitMix = vColorA.w;
  float split = splitMix > 0.01 ? smoothstep( -0.22, 0.22, cos( angle ) ) * clamp( splitMix * 2.0, 0.0, 1.0 ) : 0.0;
  vec3 baseCol = mix( vColorA.rgb, vColorB.rgb, split );

  // Incandescent white-hot core confined near lens aperture so mid/far shafts stay richly saturated
  float nearLens = smoothstep( 3.2, 0.22, zEval );
  float hotCore = pow( chord, 4.4 ) * nearLens * clamp( 0.58 + vCollimation * 0.24, 0.5, 1.15 ) * mix( 1.0, 0.48, edgeSoftness );
  vec3 col = mix( baseCol, vec3( 1.0 ), clamp( hotCore * 0.52, 0.0, 0.52 ) ) + baseCol * ( hotCore * 0.36 );

  float hazeCurve = pow( clamp( uHaze, 0.0, 1.0 ), 1.12 );
  float alpha = vColorB.w * hazeCurve * uTierGain * profile * widthFalloff * tipFade * rangeFade * roomFade * camNearFade * scatter * modFactor * shadowVis;
  if ( alpha <= 0.0005 ) discard;

  gl_FragColor = vec4( col * alpha, 1.0 );
}
`,eM=`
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

  // Luminous corona off-axis; blossoms into crisp optical starburst + anamorphic flare facing camera
  float dynScale = aFlarePosScale.w * mix( 0.52, 1.52 + directGlare * 0.62 * uUltraFlare, viewAlign );
  vColor = aFlareColorAlpha.rgb;
  vAlpha = aFlareColorAlpha.a * mix( 0.34, 1.05 + directGlare * 1.25 * uUltraFlare, viewAlign );
  vFacing = viewAlign * ( 0.38 + 0.62 * directGlare );

  vec3 camRight = vec3( viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0] );
  vec3 camUp = vec3( viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1] );
  // Nudge 6 cm forward along beam axis so the fixture's own bezel never clips its flare
  vec3 worldPos = flarePos + beamDir * 0.06 + ( camRight * position.x + camUp * position.y ) * dynScale;

  gl_Position = projectionMatrix * viewMatrix * vec4( worldPos, 1.0 );
}
`,tM=`
uniform float uUltraFlare;

varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
varying float vFacing;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length( p );
  if ( r >= 1.0 ) discard;

  // Blazing optical core + soft atmospheric corona halo + subtle chromatic ring
  float core = exp( -r * r * 38.0 );
  float halo = pow( max( 0.0, 1.0 - r ), 2.9 ) * 0.58;
  float ring = exp( -pow( ( r - 0.34 ) * 9.5, 2.0 ) ) * 0.14 * vFacing;

  float rays = 0.0;
  float streak = 0.0;
  if ( uUltraFlare > 0.5 && vFacing > 0.06 ) {
    // 6-point camera-aperture diffraction starburst + delicate anamorphic horizontal streak
    float ang = atan( p.y, p.x );
    float star6 = pow( abs( cos( ang * 3.0 ) ), 22.0 );
    rays = star6 * pow( max( 0.0, 1.0 - r ), 1.9 ) * 0.78 * vFacing;
    streak = exp( -abs( p.y ) * 26.0 ) * pow( max( 0.0, 1.0 - abs( p.x ) ), 1.8 ) * 0.52 * vFacing;
  }

  float mask = core * 1.55 + halo + ring + rays + streak;
  float a = mask * vAlpha;
  if ( a <= 0.001 ) discard;

  vec3 col = mix( vColor, vec3( 1.0 ), clamp( core * 0.85, 0.0, 0.9 ) );
  gl_FragColor = vec4( col * a, 1.0 );
}
`,iM=`
out vec3 vWorldPos;
out vec4 vClipPos;

void main() {
  vec4 wp = modelMatrix * vec4( position, 1.0 );
  vWorldPos = wp.xyz;
  vClipPos = projectionMatrix * viewMatrix * wp;
  gl_Position = vClipPos;
}
`,nM=`
precision highp float;
precision highp sampler2D;

uniform sampler2D uStageLightState;
uniform sampler2D uGoboAtlas;
uniform sampler2D uShadowAtlas;
uniform mat4 uShadowMatrices[${Xi}];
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
  if ( uShadowsEnabled < 0.5 || tileIndex < 0 || tileIndex >= ${Xi} ) {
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

  // Henyey-Greenstein forward scattering phase (stronger cinematic backlight glow in haze)
  float cosView = dot( rd, beamDir );
  float g = 0.62;
  float phase = ( 1.0 - g * g ) / ( 12.56637 * pow( max( 1.0 + g * g - 2.0 * g * cosView, 0.055 ), 1.5 ) );
  phase = mix( 0.26, phase, 0.72 );

  float effectiveOuterTan = prismFacets > 1.5 ? tanOuter * 0.80 : tanOuter;
  float lensR = prismFacets > 1.5 ? uLensRadius * 0.68 : uLensRadius;
  float edgeSoftness = clamp( t7.z, 0.0, 1.0 );
  // Velvety optical beam edge: distinct collimated profile (0.76) vs plush wash (0.16), zero plastic rim
  float edgeSharpness = mix( 0.76, 0.16, edgeSoftness );
  float coreExp = mix( 2.1, 3.6, edgeSoftness );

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

    // Height-stratified + multi-octave slow drifting volumetric haze clouds (billowing 3m + fine 1.1m wisps)
    float heightStrat = mix( 1.18, 0.74, smoothstep( 0.25, max( uRoomMax.y - 0.25, 1.0 ), p.y ) );
    vec3 np1 = p * 0.24 + vec3( uTime * 0.042, uTime * 0.018, -uTime * 0.030 );
    vec3 np2 = p * 0.68 + vec3( -uTime * 0.026, uTime * 0.034, uTime * 0.022 );
    float drift = noise3( np1 ) * 0.62 + noise3( np2 ) * 0.38;
    float driftAmp = mix( 0.22, 0.44, clamp( uHaze, 0.0, 1.0 ) );
    float density = mix( 1.0 - driftAmp, 1.0 + driftAmp, drift ) * heightStrat;

    float splitF = t3.w > 0.01 ? smoothstep( -tanOuter * 0.15, tanOuter * 0.15, localProj.x ) * clamp( t3.w * 2.0, 0.0, 1.0 ) : 0.0;
    vec3 baseCol = mix( t3.rgb, t4.rgb, splitF );
    // Keep rich chromatic color along the shaft; confine incandescent white core tightly near the lens
    float nearLens = smoothstep( 3.2, 0.24, zAxis );
    float hotWhite = clamp( pow( coreEnergy, 1.3 ) * nearLens * 0.48, 0.0, 0.50 );
    vec3 col = mix( baseCol, vec3( 1.0 ), hotWhite );

    // Silky contact melt near solid floor/walls so volumetric shafts blend smoothly into bright floor pools
    float contactFade = pow( smoothstep( 0.0, 0.42, tScene - t ), 0.85 );
    accum += col * ( intensity * atten * mask * sh * density * contactFade * stepLen );
  }

  float hazeCurve = pow( clamp( uHaze, 0.0, 1.0 ), 1.12 );
  vec3 finalRgb = accum * ( hazeCurve * phase * 0.128 * uCollimation );
  if ( dot( finalRgb, vec3( 1.0 ) ) <= 0.0002 ) discard;
  fragColor = vec4( finalRgb, 1.0 );
}
`,Ol=class{constructor(e){M(this,"group",new Pe);M(this,"ultraScene",new rn);M(this,"shaftGeo");M(this,"shaftMat");M(this,"shaftMesh");M(this,"attrOriginLen");M(this,"attrDirLens");M(this,"attrRightEndR");M(this,"attrColorA");M(this,"attrColorB");M(this,"attrParams");M(this,"attrOptics");M(this,"flareGeo");M(this,"flareMat");M(this,"flareMesh");M(this,"flareTexture");M(this,"attrFlarePosScale");M(this,"attrFlareColorAlpha");M(this,"attrFlareDirAngle");M(this,"ultraPool",[]);M(this,"closedConeGeo");M(this,"lineSegments");M(this,"linePositions");M(this,"lineColors");M(this,"roomMin",new P(-9,0,-12));M(this,"roomMax",new P(9,4.5,12));M(this,"roomDiagM",30.5);M(this,"tier","balanced");M(this,"haze",.55);M(this,"lineMode",!1);M(this,"tmpQuat",new Je);M(this,"tmpZ",new P(0,0,1));M(this,"tmpEnd",new P);M(this,"tmpInvProj",new Fe);M(this,"tmpInvView",new Fe);this.group.name="VolumetricBeams";let t=new ye(1,1,1,16,1,!0);t.translate(0,-.5,0),t.rotateX(-Math.PI*.5),this.shaftGeo=new ur,this.shaftGeo.index=t.index,this.shaftGeo.attributes.position=t.attributes.position,this.shaftGeo.instanceCount=0,this.attrOriginLen=new $t(new Float32Array(ls*4),4),this.attrDirLens=new $t(new Float32Array(ls*4),4),this.attrRightEndR=new $t(new Float32Array(ls*4),4),this.attrColorA=new $t(new Float32Array(ls*4),4),this.attrColorB=new $t(new Float32Array(ls*4),4),this.attrParams=new $t(new Float32Array(ls*4),4),this.attrOptics=new $t(new Float32Array(ls*4),4),this.attrOriginLen.setUsage(Zi),this.attrDirLens.setUsage(Zi),this.attrRightEndR.setUsage(Zi),this.attrColorA.setUsage(Zi),this.attrColorB.setUsage(Zi),this.attrParams.setUsage(Zi),this.attrOptics.setUsage(Zi),this.shaftGeo.setAttribute("aOriginLen",this.attrOriginLen),this.shaftGeo.setAttribute("aDirLens",this.attrDirLens),this.shaftGeo.setAttribute("aRightEndR",this.attrRightEndR),this.shaftGeo.setAttribute("aColorA",this.attrColorA),this.shaftGeo.setAttribute("aColorB",this.attrColorB),this.shaftGeo.setAttribute("aParams",this.attrParams),this.shaftGeo.setAttribute("aOptics",this.attrOptics),this.shaftMat=new It({vertexShader:Jb,fragmentShader:Qb,uniforms:{uHaze:{value:this.haze},uTime:{value:0},uUseNoise:{value:1},uTierGain:{value:1},uRoomMin:{value:this.roomMin},uRoomMax:{value:this.roomMax},uShadowAtlas:e.uniforms.uShadowAtlas,uShadowMatrices:e.uniforms.uShadowMatrices,uShadowsEnabled:e.uniforms.uShadowsEnabled},transparent:!0,blending:Wi,depthWrite:!1,side:ji}),this.shaftMesh=new U(this.shaftGeo,this.shaftMat),this.shaftMesh.visible=!1,this.shaftMesh.frustumCulled=!1,this.shaftMesh.renderOrder=20,this.group.add(this.shaftMesh),this.flareTexture=this.createFlareTexture();let i=new ct(1,1);this.flareGeo=new ur,this.flareGeo.index=i.index,this.flareGeo.attributes.position=i.attributes.position,this.flareGeo.attributes.uv=i.attributes.uv,this.flareGeo.instanceCount=0,this.attrFlarePosScale=new $t(new Float32Array(cn*4),4),this.attrFlareColorAlpha=new $t(new Float32Array(cn*4),4),this.attrFlareDirAngle=new $t(new Float32Array(cn*4),4),this.attrFlarePosScale.setUsage(Zi),this.attrFlareColorAlpha.setUsage(Zi),this.attrFlareDirAngle.setUsage(Zi),this.flareGeo.setAttribute("aFlarePosScale",this.attrFlarePosScale),this.flareGeo.setAttribute("aFlareColorAlpha",this.attrFlareColorAlpha),this.flareGeo.setAttribute("aFlareDirAngle",this.attrFlareDirAngle),this.flareMat=new It({vertexShader:eM,fragmentShader:tM,uniforms:{uUltraFlare:{value:0}},transparent:!0,blending:Wi,depthTest:!0,depthWrite:!1}),this.flareMesh=new U(this.flareGeo,this.flareMat),this.flareMesh.visible=!1,this.flareMesh.frustumCulled=!1,this.flareMesh.renderOrder=25,this.group.add(this.flareMesh),this.closedConeGeo=this.createClosedBoundingConeGeometry(18);for(let o=0;o<cn;o++){let a=new It({glslVersion:vo,vertexShader:iM,fragmentShader:nM,uniforms:{uStageLightState:e.uniforms.uStageLightState,uGoboAtlas:e.uniforms.uGoboAtlas,uShadowAtlas:e.uniforms.uShadowAtlas,uShadowMatrices:e.uniforms.uShadowMatrices,uShadowsEnabled:e.uniforms.uShadowsEnabled,uSceneDepth:{value:null},uInvProjection:{value:this.tmpInvProj},uInvView:{value:this.tmpInvView},uCameraNear:{value:.1},uCameraFar:{value:100},uLightSlot:{value:o},uLensRadius:{value:.075},uCollimation:{value:1},uHaze:{value:this.haze},uTime:{value:0},uRoomMin:{value:this.roomMin},uRoomMax:{value:this.roomMax}},transparent:!0,blending:Wi,depthTest:!1,depthWrite:!1,side:bi}),l=new U(this.closedConeGeo,a);l.visible=!1,l.frustumCulled=!1,this.ultraScene.add(l),this.ultraPool.push({ultraMesh:l,ultraMat:a})}this.linePositions=new Float32Array(cn*2*3),this.lineColors=new Float32Array(cn*2*3);let n=new $e;n.setAttribute("position",new vt(this.linePositions,3)),n.setAttribute("color",new vt(this.lineColors,3));let s=new zt({vertexColors:!0,transparent:!0,opacity:.85,blending:Wi,depthWrite:!1});this.lineSegments=new yi(n,s),this.lineSegments.visible=!1,this.lineSegments.frustumCulled=!1,this.lineSegments.renderOrder=30,this.group.add(this.lineSegments)}setRoomBounds(e){this.roomMin.set(e.minX,e.minY,e.minZ),this.roomMax.set(e.maxX,e.maxY,e.maxZ);let t=e.maxX-e.minX,i=e.maxY-e.minY,n=e.maxZ-e.minZ;this.roomDiagM=Math.max(16,Math.hypot(t,i,n))}setTier(e){this.tier=e}setHaze(e){this.haze=Math.max(0,Math.min(1,e))}setLineMode(e){this.lineMode=e}getLastShaftInstanceCount(){return this.shaftGeo.instanceCount}setReflectionPass(e){if(this.tier==="ultra"){let t=!this.lineMode&&this.haze>.005&&this.shaftGeo.instanceCount>0;this.shaftMesh.visible=e&&t}}update(e,t){let i=this.tier==="ultra"&&!this.lineMode&&this.haze>.005,n=this.tier==="balanced"&&!this.lineMode&&this.haze>.005,s=this.tier==="lite"&&!this.lineMode&&this.haze>.005,o=0,a=0,l=0,c=this.attrOriginLen.array,u=this.attrDirLens.array,h=this.attrRightEndR.array,d=this.attrColorA.array,p=this.attrColorB.array,f=this.attrParams.array,v=this.attrOptics.array,m=this.attrFlarePosScale.array,g=this.attrFlareColorAlpha.array,y=this.attrFlareDirAngle.array,S=Math.min(36,this.roomDiagM+2.5),_=Math.max(4.6,this.roomMax.y-this.roomMin.y+1.2);for(let T=0;T<cn;T++){let E=this.ultraPool[T];if(T>=e.length){E.ultraMesh.visible=!1;continue}let x=e[T],b=x.fixture,C=b.spec.category==="uplight",A=b.spec.category==="strobe",L=b.spec.category==="pixel_bar",F=C?Math.min(x.rangeM,_):Math.min(Math.max(x.rangeM,18),S),O=x.prismFacets>1.5&&x.prismSpread>1e-4,I=Math.max(.03,x.lensRadiusM),N=Math.min(2.4,x.intensity*.12);if(this.lineMode){this.tmpEnd.copy(b.worldPos).addScaledVector(b.worldDir,F);let B=o*3;this.linePositions[B+0]=b.worldPos.x,this.linePositions[B+1]=b.worldPos.y,this.linePositions[B+2]=b.worldPos.z,this.linePositions[B+3]=this.tmpEnd.x,this.linePositions[B+4]=this.tmpEnd.y,this.linePositions[B+5]=this.tmpEnd.z;let G=Math.min(1,x.colorA[0]*1.4+.15),Z=Math.min(1,x.colorA[1]*1.4+.15),k=Math.min(1,x.colorA[2]*1.4+.15);this.lineColors[B+0]=G,this.lineColors[B+1]=Z,this.lineColors[B+2]=k,this.lineColors[B+3]=G*.3,this.lineColors[B+4]=Z*.3,this.lineColors[B+5]=k*.3,o+=2}if(s||n||i){let B=A?.08:L?.07:C?.14:.34,G=He.clamp((.18-x.outerAngleRad)/.15,0,1),Z=He.lerp(2.4,1.75,G),k=O?$b([b.worldDir.x,b.worldDir.y,b.worldDir.z],[b.worldRight.x,b.worldRight.y,b.worldRight.z],x.prismFacets,x.prismSpread,x.prismAngle,x.prismLinear):[{dir:[b.worldDir.x,b.worldDir.y,b.worldDir.z],right:[b.worldRight.x,b.worldRight.y,b.worldRight.z]}],W=k.length,K=W>1?1/Math.pow(W,.52):1,ne=W>1?I*.65:I,xe=W>1?Math.min(1.1,x.outerAngleRad*.76):Math.min(1.22,x.outerAngleRad),X=ne+Math.tan(xe)*F,re=B*N*x.collimationGain*K,_e=n&&!O&&x.goboSlot>0?1:0;for(let fe=0;fe<W&&!(a>=ls);fe++){let oe=k[fe],se=a*4;c[se+0]=b.worldPos.x,c[se+1]=b.worldPos.y,c[se+2]=b.worldPos.z,c[se+3]=F,u[se+0]=oe.dir[0],u[se+1]=oe.dir[1],u[se+2]=oe.dir[2],u[se+3]=ne,h[se+0]=oe.right[0],h[se+1]=oe.right[1],h[se+2]=oe.right[2],h[se+3]=X,d[se+0]=x.colorA[0],d[se+1]=x.colorA[1],d[se+2]=x.colorA[2],d[se+3]=x.splitMix,p[se+0]=x.colorB[0],p[se+1]=x.colorB[1],p[se+2]=x.colorB[2],p[se+3]=re,f[se+0]=Z,f[se+1]=_e,f[se+2]=x.goboAngle,f[se+3]=x.collimationGain,v[se+0]=x.shadowTile,v[se+1]=x.edgeSoftness,v[se+2]=x.frost,v[se+3]=x.iris,a++}}if(!L&&!this.lineMode&&N>.05){let B=l*4,Z=(A?1.05:this.tier==="ultra"?.92:this.tier==="balanced"?.62:.58)*Math.min(1.5,.58+N*.45);m[B+0]=b.worldPos.x,m[B+1]=b.worldPos.y,m[B+2]=b.worldPos.z,m[B+3]=Z;let k=this.tier==="ultra"?1.05:this.tier==="balanced"?.62:.78,W=Math.min(1.45,(.32+N*.42)*k);g[B+0]=Math.min(1.8,x.colorA[0]*1.25+.16),g[B+1]=Math.min(1.8,x.colorA[1]*1.25+.16),g[B+2]=Math.min(1.8,x.colorA[2]*1.25+.16),g[B+3]=W,y[B+0]=b.worldDir.x,y[B+1]=b.worldDir.y,y[B+2]=b.worldDir.z,y[B+3]=x.outerAngleRad,l++}if(i&&!L){this.tmpQuat.setFromUnitVectors(this.tmpZ,b.worldDir);let B=O?x.prismSpread:0,G=Math.min(1.36,x.outerAngleRad+B+.025),Z=I+Math.tan(G)*F,k=Math.max(Z*1.08,I*3);E.ultraMesh.visible=!0,E.ultraMesh.position.copy(b.worldPos).addScaledVector(b.worldDir,-.12),E.ultraMesh.quaternion.copy(this.tmpQuat),E.ultraMesh.scale.set(k,k,F+.16);let W=E.ultraMat.uniforms;W.uLightSlot.value=x.slotIndex,W.uLensRadius.value=I,W.uCollimation.value=x.collimationGain,W.uHaze.value=this.haze,W.uTime.value=t}else E.ultraMesh.visible=!1}if(this.shaftGeo.instanceCount=a,this.shaftMesh.visible=(s||n)&&a>0,a>0&&(this.attrOriginLen.needsUpdate=!0,this.attrDirLens.needsUpdate=!0,this.attrRightEndR.needsUpdate=!0,this.attrColorA.needsUpdate=!0,this.attrColorB.needsUpdate=!0,this.attrParams.needsUpdate=!0,this.attrOptics.needsUpdate=!0,this.shaftMat.uniforms.uHaze.value=this.haze,this.shaftMat.uniforms.uTime.value=t,this.shaftMat.uniforms.uUseNoise.value=n||i?1:0,this.shaftMat.uniforms.uTierGain.value=s?1.08:.92),this.flareGeo.instanceCount=l,this.flareMesh.visible=l>0,l>0&&(this.attrFlarePosScale.needsUpdate=!0,this.attrFlareColorAlpha.needsUpdate=!0,this.attrFlareDirAngle.needsUpdate=!0,this.flareMat.uniforms.uUltraFlare.value=this.tier==="ultra"?1:0),this.lineSegments.visible=this.lineMode&&o>0,this.lineSegments.visible){let T=this.lineSegments.geometry;T.setDrawRange(0,o),T.attributes.position.needsUpdate=!0,T.attributes.color.needsUpdate=!0}}renderUltraPass(e,t,i,n){this.tmpInvProj.copy(t.projectionMatrixInverse),this.tmpInvView.copy(t.matrixWorld);for(let l of this.ultraPool){if(!l.ultraMesh.visible)continue;let c=l.ultraMat.uniforms;c.uSceneDepth.value=n,c.uCameraNear.value=t.near,c.uCameraFar.value=t.far}let s=e.getRenderTarget(),o=e.getClearColor(new ce),a=e.getClearAlpha();e.setRenderTarget(i),e.setViewport(0,0,i.width,i.height),e.setClearColor(0,0),e.clear(!0,!1,!1),e.render(this.ultraScene,t),e.setClearColor(o,a),e.setRenderTarget(s)}dispose(){this.shaftGeo.dispose(),this.shaftMat.dispose(),this.flareGeo.dispose(),this.flareMat.dispose(),this.flareTexture.dispose(),this.closedConeGeo.dispose(),this.lineSegments.geometry.dispose(),this.lineSegments.material.dispose();for(let e of this.ultraPool)e.ultraMat.dispose();this.ultraPool.length=0}createClosedBoundingConeGeometry(e){let t=new ye(.25,1,1,e,1,!1);return t.translate(0,-.5,0),t.rotateX(-Math.PI*.5),t}createFlareTexture(){let t=document.createElement("canvas");t.width=128,t.height=128;let i=t.getContext("2d"),n=128*.5,s=i.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255,255,255,1.0)"),s.addColorStop(.16,"rgba(255,255,255,0.72)"),s.addColorStop(.45,"rgba(255,255,255,0.18)"),s.addColorStop(1,"rgba(255,255,255,0.0)"),i.fillStyle=s,i.fillRect(0,0,128,128);let o=new Bt(t);return o.needsUpdate=!0,o}};var kl=["Slow Look","Fast Sweep","Gobo & Prism","Strobe Burst","Pixel Bar Chase","Full White Stress"],sM=6;function So(r,e,t){let i=new Je().setFromEuler(new Di(r,e,t,"YXZ"));return[i.x,i.y,i.z,i.w]}function Rf(){let r={width:18,length:24,height:4.5,danceFloorWidth:8.5,danceFloorLength:8.5},e=[{id:"truss_front",name:"Front Truss",position:[0,3.5,3.6],length:11.2,orientation:"x",size:.29},{id:"truss_back",name:"Back Truss",position:[0,3.5,-3.2],length:11.2,orientation:"x",size:.29},{id:"totem_left",name:"Left Totem",position:[-4.1,1.1,6.4],length:2.2,orientation:"vertical",size:.29},{id:"totem_right",name:"Right Totem",position:[4.1,1.1,6.4],length:2.2,orientation:"vertical",size:.29}],t=[],i=[0,0,0,1],n=3.5-.15,s=[-4.6,-1.65,1.65,4.6];for(let h=0;h<4;h++)t.push({fixtureId:`hybrid_${h+1}`,member:0,name:`Hybrid F${h+1}`,category:"moving_head",position:[s[h],n,3.6],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:28,maxFlux:16,rangeM:16,castsShadow:!0,throwsLight:!0});for(let h=0;h<4;h++)t.push({fixtureId:`hybrid_${h+5}`,member:0,name:`Hybrid B${h+1}`,category:"moving_head",position:[s[h],n,-3.2],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:28,maxFlux:16,rangeM:16,castsShadow:!0,throwsLight:!0});let o=[["wash_1","Wash FL",-3.15,3.6],["wash_2","Wash FR",3.15,3.6],["wash_3","Wash BL",-3.15,-3.2],["wash_4","Wash BR",3.15,-3.2]];for(let[h,d,p,f]of o)t.push({fixtureId:h,member:0,name:d,category:"wash",position:[p,n,f],rotation:i,mount:"hung",panRangeDeg:540,tiltRangeDeg:240,minBeamDeg:18,maxBeamDeg:52,maxFlux:12,rangeM:13,castsShadow:!0,throwsLight:!0});let a=So(Math.PI,0,0);t.push({fixtureId:"totem_mh_1",member:0,name:"Totem Head L",category:"moving_head",position:[-4.1,2.22,6.4],rotation:a,mount:"upright",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:26,maxFlux:15,rangeM:16,castsShadow:!0,throwsLight:!0},{fixtureId:"totem_mh_2",member:0,name:"Totem Head R",category:"moving_head",position:[4.1,2.22,6.4],rotation:a,mount:"upright",panRangeDeg:540,tiltRangeDeg:270,minBeamDeg:5,maxBeamDeg:26,maxFlux:15,rangeM:16,castsShadow:!0,throwsLight:!0});let l=So(.75,0,0);t.push({fixtureId:"strobe_1",member:0,name:"Strobe L",category:"strobe",position:[-.65,n-.08,3.6],rotation:l,mount:"hung",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:75,maxBeamDeg:75,maxFlux:22,rangeM:15,castsShadow:!1,throwsLight:!0},{fixtureId:"strobe_2",member:0,name:"Strobe R",category:"strobe",position:[.65,n-.08,3.6],rotation:l,mount:"hung",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:75,maxBeamDeg:75,maxFlux:22,rangeM:15,castsShadow:!1,throwsLight:!0});let c=So(Math.PI*.5+.14,0,0);t.push({fixtureId:"pixel_bar_1",member:0,name:"Pixel Bar 8",category:"pixel_bar",position:[0,1.54,9.54],rotation:c,mount:"upright",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:65,maxBeamDeg:65,maxFlux:9,rangeM:10,castsShadow:!1,throwsLight:!0,pixelCount:8});let u=[-7.2,-2.4,2.4,7.2];for(let h=0;h<4;h++)t.push({fixtureId:"uplight_wall",member:h,name:`Uplight L${h+1}`,category:"uplight",position:[-8.65,.01,u[h]],rotation:So(Math.PI,0,.14),mount:"floor",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:38,maxBeamDeg:38,maxFlux:7.5,rangeM:5.5,castsShadow:!1,throwsLight:!0});for(let h=0;h<4;h++)t.push({fixtureId:"uplight_wall",member:h+4,name:`Uplight R${h+1}`,category:"uplight",position:[8.65,.01,u[h]],rotation:So(Math.PI,0,-.14),mount:"floor",panRangeDeg:0,tiltRangeDeg:0,minBeamDeg:38,maxBeamDeg:38,maxFlux:7.5,rangeM:5.5,castsShadow:!1,throwsLight:!0});return{room:r,trusses:e,fixtures:t}}function wo(r,e,t){let i=new ce().setHSL((r%1+1)%1,e,t);return[i.r,i.g,i.b]}var zl=class{constructor(e){M(this,"states",new Map);M(this,"specs");M(this,"pinnedPhase",null);M(this,"currentPhase",0);this.specs=e;for(let t of e){let i=Ds();t.category==="pixel_bar"&&(i.pixels=Array.from({length:t.pixelCount??8},()=>[0,0,0])),this.states.set(ai(t),i)}}setPinnedPhase(e){this.pinnedPhase=e}getCurrentPhase(){return this.currentPhase}getCurrentPhaseName(){return kl[this.currentPhase]??"Slow Look"}update(e){let t=kl.length,i=Math.floor(e/sM)%t,n=this.pinnedPhase!==null?(this.pinnedPhase%t+t)%t:i;this.currentPhase=n;let s=0,o=0,a=0;for(let l of this.specs){let c=this.states.get(ai(l));if(c.strobeHz=0,c.strobeOn=!0,c.splitMix=0,c.goboSlot=0,c.goboRpm=0,c.prismFacets=1,c.prismSpread=0,c.prismRpm=0,c.prismLinear=!1,c.focus=0,c.frost=0,l.category==="moving_head"){let u=l.mount==="upright",h=u?a++:s++,d=l.position[0]>=0?1:-1,p=l.position[2]>=0?1:-1;if(n===0)c.dimmer=.82,c.zoomRad=He.degToRad(13),c.panRad=Math.sin(e*.42+h*.65)*.55,c.tiltRad=u?1.18+Math.sin(e*.35+h)*.18:p*.36+Math.cos(e*.38+h*.5)*.22,c.colorA=h%2===0?[1,.56,.14]:[.88,.14,.58],c.colorB=[1,.85,.45],c.splitMix=h%3===0?.4:0,c.goboSlot=h%2===0?1:0,c.goboRpm=5;else if(n===1)c.dimmer=.96,c.zoomRad=He.degToRad(4.5),c.panRad=Math.sin(e*2.4+h*.7)*1.05,c.tiltRad=u?1.25+Math.sin(e*4.8+h*.7)*.38:Math.sin(e*4.8+h*.7)*.68,c.colorA=h%2===0?[.08,.88,1]:[.16,.32,1];else if(n===2){c.dimmer=1,c.zoomRad=He.degToRad(7.5),c.panRad=d*.38+Math.sin(e*.5+h)*.28,c.tiltRad=u?1.32+Math.sin(e*.6+h)*.15:p*.42+Math.cos(e*.45+h)*.18,c.colorA=h%2===0?[.95,.2,.85]:[.15,.95,.72],c.colorB=[1,.72,.12],c.splitMix=.3,c.goboSlot=[2,3,7,1][h%4],c.goboRpm=(h%2===0?1:-1)*14;let f=h%2===1;c.prismLinear=f,c.prismFacets=f?6:8,c.prismSpread=He.degToRad(f?14:11),c.prismRpm=(h%2===0?-1:1)*10}else n===3?(c.dimmer=1,c.zoomRad=He.degToRad(10),c.panRad=d*.25*Math.sin(e*1.4+h),c.tiltRad=u?1.25:p*.35,c.colorA=[.78,.92,1],c.strobeHz=h%2===0?7.5:5):n===4?(c.dimmer=.72,c.zoomRad=He.degToRad(16),c.panRad=Math.sin(e*.7+h*.5)*.42,c.tiltRad=u?1.35:p*.3,c.colorA=wo(e*.18+h*.12,.9,.52),c.goboSlot=8,c.goboRpm=8):(c.dimmer=1,c.zoomRad=He.degToRad(18),c.panRad=Math.sin(e*.9+h*.6)*.5,c.tiltRad=u?1.26:p*.32+Math.cos(e*.9+h)*.2,c.colorA=[1,1,1],c.goboSlot=h%2===0?2:3,c.goboRpm=12,c.prismFacets=8,c.prismSpread=He.degToRad(10),c.prismRpm=-10)}else if(l.category==="wash"){let u=o++,h=l.position[2]>=0?1:-1;c.zoomRad=He.degToRad(44),c.frost=.55,c.panRad=0,c.tiltRad=h*.22,n===0?(c.dimmer=.75,c.colorA=u<2?[.95,.38,.18]:[.55,.16,.85]):n===1?(c.dimmer=.65,c.colorA=[.08,.32,.95]):n===2?(c.dimmer=.55,c.colorA=[.24,.12,.65]):n===3?(c.dimmer=.8,c.colorA=[.65,.8,1],c.strobeHz=6):n===4?(c.dimmer=.75,c.colorA=wo(e*.22+u*.25,.85,.5)):(c.dimmer=1,c.colorA=[1,1,1])}else if(l.category==="uplight"){c.zoomRad=He.degToRad(40),c.frost=.45;let u=l.member;if(n===0)c.dimmer=.85,c.colorA=[1,.42,.12];else if(n===1)c.dimmer=.85,c.colorA=[.06,.45,1];else if(n===2)c.dimmer=.78,c.colorA=[.58,.08,.82];else if(n===3)c.dimmer=.9,c.colorA=[.85,.92,1],c.strobeHz=8;else if(n===4){let h=.5+.5*Math.sin(e*4.5-u*.75);c.dimmer=.35+.65*h,c.colorA=wo(e*.28+u*.125,.95,.5)}else c.dimmer=1,c.colorA=[1,1,1]}else if(l.category==="strobe")c.zoomRad=He.degToRad(74),c.frost=.6,n===3?(c.dimmer=1,c.colorA=[1,.97,.95],c.strobeHz=l.fixtureId==="strobe_1"?11:9):n===5?(c.dimmer=1,c.colorA=[1,1,1]):(c.dimmer=0,c.colorA=[1,1,1]);else if(l.category==="pixel_bar"){c.zoomRad=He.degToRad(62),c.frost=.5;let u=l.pixelCount??8;if((!c.pixels||c.pixels.length!==u)&&(c.pixels=Array.from({length:u},()=>[0,0,0])),n===4){c.dimmer=1;let h=e*7.5%u;for(let d=0;d<u;d++){let p=Math.min(Math.abs(d-h),u-Math.abs(d-h)),f=Math.max(.18,Math.exp(-p*.85)),v=wo(e*.35+d/u,.96,.52);c.pixels[d][0]=v[0]*f,c.pixels[d][1]=v[1]*f,c.pixels[d][2]=v[2]*f}}else if(n===5){c.dimmer=1;for(let h=0;h<u;h++)c.pixels[h][0]=1,c.pixels[h][1]=1,c.pixels[h][2]=1}else if(n===3){c.dimmer=1,c.strobeHz=10;for(let h=0;h<u;h++)c.pixels[h][0]=.9,c.pixels[h][1]=.95,c.pixels[h][2]=1}else{c.dimmer=.85;for(let h=0;h<u;h++){let d=wo(e*.1+h*.08+n*.2,.85,.46);c.pixels[h][0]=d[0],c.pixels[h][1]=d[1],c.pixels[h][2]=d[2]}}}}return this.states}};var rM=/iPhone|iPad|iPod|Android|Mobile/i,oM=/SwiftShader|llvmpipe|Software|Basic Render|Microsoft Basic|WARP/i,aM=/Intel\(R\) HD Graphics [234]000|Intel GMA|Mali-4|Mali-T[67]|Adreno \(TM\) [234]\d\d|PowerVR SGX/i,lM=/NVIDIA|GeForce|RTX|GTX|Quadro|Radeon Pro|Radeon RX|RX \d{3,4}|AMD Radeon\(TM\) RX|Apple M[1-9]|Intel\(R\) Arc/i;function Af(r,e){let t=rM.test(e.userAgent||""),i=oM.test(r.renderer||""),n=aM.test(r.renderer||""),s=Math.min(e.screenWidth??e.viewportWidth,e.screenHeight??e.viewportHeight),o=!!e.coarsePointer&&s<900,a=e.viewportWidth>0&&e.viewportWidth<500;if(!r.webgl2||t||o||a||i||n||r.maxTextureUnits<16||!r.halfFloatRenderTarget)return"lite";if(e.host==="dock"){let c=e.viewportWidth>0&&e.viewportHeight>0?e.viewportWidth*e.viewportHeight:0;return c>0&&c<26e4?"lite":"balanced"}return lM.test(r.renderer||"")&&r.maxTextureSize>=8192?"ultra":"balanced"}var Gl=class{constructor(e,t,i){M(this,"canvas");M(this,"ctx");M(this,"bannerEl");M(this,"bannerTextEl");M(this,"spec",null);M(this,"selectedKeys",new Set);M(this,"labelsVisible",!0);M(this,"active",!1);M(this,"hits",[]);M(this,"onPick",null);M(this,"onClickBound");this.canvas=e;let n=e.getContext("2d");if(!n)throw new Error("Could not initialize 2D fallback canvas context");this.ctx=n,this.bannerEl=t,this.bannerTextEl=i,this.onClickBound=s=>this.handleClick(s),this.canvas.addEventListener("click",this.onClickBound)}setOnPick(e){this.onPick=e}setScene(e){this.spec=e}setSelection(e){this.selectedKeys=new Set(e.map(ai))}setLabelsVisible(e){this.labelsVisible=e}show(e){this.active=!0,this.canvas.style.display="block",this.bannerEl&&(this.bannerEl.style.display="flex"),this.bannerTextEl&&(this.bannerTextEl.textContent=`2D plan view active: ${e}`),this.resize()}hide(){this.active=!1,this.canvas.style.display="none",this.bannerEl&&(this.bannerEl.style.display="none")}isActive(){return this.active}resize(){let e=this.canvas.getBoundingClientRect(),t=Math.min(window.devicePixelRatio||1,2),i=Math.max(1,Math.floor(e.width*t)),n=Math.max(1,Math.floor(e.height*t));(this.canvas.width!==i||this.canvas.height!==n)&&(this.canvas.width=i,this.canvas.height=n)}render(e){if(!this.active||!this.spec)return;this.resize();let t=this.ctx,i=Math.min(window.devicePixelRatio||1,2),n=this.canvas.width/i,s=this.canvas.height/i;t.save(),t.scale(i,i),t.fillStyle="#0f131b",t.fillRect(0,0,n,s);let o=this.spec.room,a=42,l=Math.min((n-a*2)/o.width,(s-a*2)/o.length),c=n*.5,u=s*.5,h=(E,x)=>[c+E*l,u-x*l],[d,p]=h(-o.width*.5,o.length*.5),f=o.width*l,v=o.length*l;t.fillStyle="#171c26",t.strokeStyle="#3c4a62",t.lineWidth=2,t.fillRect(d,p,f,v),t.strokeRect(d,p,f,v),t.strokeStyle="rgba(255,255,255,0.05)",t.lineWidth=1,t.beginPath();for(let E=-Math.floor(o.width/2);E<=Math.floor(o.width/2);E+=2){let[x,b]=h(E,o.length*.5),[,C]=h(E,-o.length*.5);t.moveTo(x,b),t.lineTo(x,C)}for(let E=-Math.floor(o.length/2);E<=Math.floor(o.length/2);E+=2){let[x,b]=h(-o.width*.5,E),[C]=h(o.width*.5,E);t.moveTo(x,b),t.lineTo(C,b)}t.stroke();let[m,g]=h(-o.danceFloorWidth*.5,o.danceFloorLength*.5);if(t.fillStyle="#202736",t.strokeStyle="#4c5c78",t.lineWidth=1.5,t.fillRect(m,g,o.danceFloorWidth*l,o.danceFloorLength*l),t.strokeRect(m,g,o.danceFloorWidth*l,o.danceFloorLength*l),this.spec.props&&this.spec.props.length>0)for(let E of this.spec.props){let[x,b]=h(E.position[0],E.position[2]);if(t.fillStyle=E.kind.startsWith("table")?"#354054":"#2b3447",t.strokeStyle="#4c5c78",t.lineWidth=1,E.kind==="table_round")t.beginPath(),t.arc(x,b,E.width*.5*l,0,Math.PI*2),t.fill(),t.stroke();else{let C=E.width*l,A=E.depth*l;t.fillRect(x-C*.5,b-A*.5,C,A),t.strokeRect(x-C*.5,b-A*.5,C,A)}}else{let[E,x]=h(0,o.length*.5-2.2);t.fillStyle="#2b3447",t.fillRect(E-1.5*l,x-.5*l,3*l,1*l),t.fillStyle="#8fa4c6",t.font="600 11px system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("DJ / FRONT (+Z)",E,x)}if(this.spec.focusPoints&&this.spec.focusPoints.length>0){t.strokeStyle="#f59e0b",t.lineWidth=1.25;for(let E of this.spec.focusPoints){let[x,b]=h(E.position[0],E.position[2]);t.beginPath(),t.arc(x,b,5,0,Math.PI*2),t.stroke()}}for(let E of this.spec.trusses){let[x,b]=h(E.position[0],E.position[2]);if(t.strokeStyle="#7c8ca6",t.lineWidth=2,E.orientation==="x"){let C=E.length*.5*l,A=Math.max(5,E.size*l);t.strokeRect(x-C,b-A*.5,C*2,A)}else if(E.orientation==="z"){let C=E.length*.5*l,A=Math.max(5,E.size*l);t.strokeRect(x-A*.5,b-C,A,C*2)}else{let C=Math.max(8,E.size*l*1.4);t.strokeRect(x-C*.5,b-C*.5,C,C)}}this.hits=[];for(let E=0;E<this.spec.fixtures.length;E++){let x=this.spec.fixtures[E];if(x.hiddenByRig)continue;let b=ai(x),C=e.get(b),[A,L]=h(x.position[0],x.position[2]),F=this.selectedKeys.has(b),O=C&&C.strobeOn?C.dimmer:0,I=C?C.colorA:[1,1,1],N=Math.min(255,Math.round(Math.pow(I[0],1/2.2)*255)),B=Math.min(255,Math.round(Math.pow(I[1],1/2.2)*255)),G=Math.min(255,Math.round(Math.pow(I[2],1/2.2)*255));if(O>.02&&C){let k=C.panRad,W=(x.category==="uplight"?1.8:4.5)*l,K=Math.max(.025,C.zoomRad*.5),ne=-Math.PI*.5+k,xe=C.prismFacets>1.5&&C.prismSpread>.005?Math.min(8,Math.round(C.prismFacets)):1,X=C.prismSpread,re=xe>1?Math.max(.02,K*.72):K,_e=.48*O/Math.pow(xe,.45);t.save();for(let fe=0;fe<xe;fe++){let oe=xe>1?(fe/(xe-1)*2-1)*X:0,se=ne+oe;t.beginPath(),t.moveTo(A,L),t.arc(A,L,W,se-re,se+re),t.closePath();let st=t.createRadialGradient(A,L,2,A,L,W);st.addColorStop(0,`rgba(${N}, ${B}, ${G}, ${_e.toFixed(3)})`),st.addColorStop(1,`rgba(${N}, ${B}, ${G}, 0)`),t.fillStyle=st,t.fill()}t.restore()}let Z=x.category==="pixel_bar"?8:6.5;if(this.hits.push({spec:x,sx:A,sy:L,radius:Z+6}),t.beginPath(),t.arc(A,L,Z,0,Math.PI*2),t.fillStyle=O>.05?`rgb(${N}, ${B}, ${G})`:"#334055",t.fill(),t.lineWidth=F?2.5:1.25,t.strokeStyle=F?"#60a5fa":"#cbd5e1",t.stroke(),this.labelsVisible||F){let k=E%2===1&&x.category!=="uplight";t.fillStyle=F?"#93c5fd":"#c7d2e3",t.font="600 10px system-ui, sans-serif",t.textAlign="center",t.textBaseline=k?"top":"bottom",t.fillText(x.name,A,k?L+Z+4:L-Z-4)}}let y=4,S=y*l,_=20,T=s-20;t.strokeStyle="#94a3b8",t.lineWidth=2,t.beginPath(),t.moveTo(_,T),t.lineTo(_+S,T),t.stroke(),t.fillStyle="#94a3b8",t.font="11px system-ui, sans-serif",t.textAlign="left",t.textBaseline="bottom",t.fillText(`${y} m`,_,T-4),t.restore()}dispose(){this.canvas.removeEventListener("click",this.onClickBound)}handleClick(e){if(!this.active||!this.onPick)return;let t=this.canvas.getBoundingClientRect(),i=e.clientX-t.left,n=e.clientY-t.top,s=null,o=1/0;for(let a of this.hits){let l=i-a.sx,c=n-a.sy,u=l*l+c*c;u<=a.radius*a.radius&&u<o&&(s=a,o=u)}if(s){let a=e.shiftKey||e.ctrlKey||e.metaKey;this.onPick(s.spec.fixtureId,s.spec.member,a)}}};var cM=6.5,hM=6,Cf=1e-4,Vl=5e-4;function mi(r){let e=[],t=0;for(let a of r){let l=a.index?a.toNonIndexed():a;l.getAttribute("normal")||l.computeVertexNormals();let c=l.getAttribute("position");c&&c.count>0&&(e.push(l),t+=c.count),l!==a&&a.dispose()}let i=new Float32Array(t*3),n=new Float32Array(t*3),s=0;for(let a of e){let l=a.getAttribute("position"),c=a.getAttribute("normal"),u=l.count;for(let h=0;h<u;h++){let d=(s+h)*3;i[d+0]=l.getX(h),i[d+1]=l.getY(h),i[d+2]=l.getZ(h),n[d+0]=c.getX(h),n[d+1]=c.getY(h),n[d+2]=c.getZ(h)}s+=u,a.dispose()}let o=new $e;return o.setAttribute("position",new vt(i,3)),o.setAttribute("normal",new vt(n,3)),o}function Ye(r,e=0,t=0,i=0,n=0,s=0,o=0){return n!==0&&r.rotateX(n),s!==0&&r.rotateY(s),o!==0&&r.rotateZ(o),(e!==0||t!==0||i!==0)&&r.translate(e,t,i),r}function uM(r,e,t,i,n,s){let o=Math.min(.11,(e-r)*.28),a=Math.min(.11,(i-t)*.28),l=Math.min(.11,(s-n)*.28),c=[],u=(d,p,f,v,m,g)=>{c.push(d,p,f,v,m,g)};for(let d of[-1,1]){let p=d<0?r:e;for(let f of[-1,1]){let v=f<0?t:i;for(let m of[-1,1]){let g=m<0?n:s;u(p,v,g,p-d*o,v,g),u(p,v,g,p,v-f*a,g),u(p,v,g,p,v,g-m*l)}}}let h=new $e;return h.setAttribute("position",new ke(c,3)),h}function dM(){if(typeof document>"u")return null;let r=128,e=document.createElement("canvas");e.width=r,e.height=r;let t=e.getContext("2d");if(!t)return null;let i=r*.5,n=t.createRadialGradient(i,i,2,i,i,i);n.addColorStop(0,"rgba(255,255,255,1.0)"),n.addColorStop(.32,"rgba(248,250,255,0.98)"),n.addColorStop(.68,"rgba(196,208,228,0.92)"),n.addColorStop(.88,"rgba(110,126,154,0.85)"),n.addColorStop(1,"rgba(32,40,56,0.92)"),t.fillStyle=n,t.fillRect(0,0,r,r),t.strokeStyle="rgba(255,255,255,0.14)",t.lineWidth=1.5;for(let o of[.36,.56,.74])t.beginPath(),t.arc(i,i,i*o,0,Math.PI*2),t.stroke();let s=new Bt(e);return s.colorSpace=Ze,s}var Wl=class{constructor(e){M(this,"group",new Pe);M(this,"fixtures",[]);M(this,"byKey",new Map);M(this,"labelsContainer");M(this,"selectedKeys",new Set);M(this,"labelMode","off");M(this,"setupMode",!1);M(this,"chassisMat");M(this,"accentMat");M(this,"clampMat");M(this,"lcdMat");M(this,"selectLineMat");M(this,"frontArrowMat");M(this,"opticalLensTex");M(this,"fixtureGeometries",[]);M(this,"tmpPos",new P);M(this,"tmpDir",new P);M(this,"tmpRight",new P);M(this,"tmpProj",new P);M(this,"tmpColor",new ce);this.group.name="FixtureRig",this.labelsContainer=e,this.chassisMat=new ht({color:2501430,roughness:.44,metalness:.34}),this.accentMat=new ht({color:4739686,roughness:.32,metalness:.68}),this.clampMat=new ht({color:12240084,roughness:.26,metalness:.84}),this.lcdMat=new mt({color:3903096}),this.selectLineMat=new zt({color:10741301,transparent:!0,opacity:.95,depthTest:!1}),this.frontArrowMat=new mt({color:10741301,side:Et}),this.opticalLensTex=dM()}loadFixtures(e){this.clearFixtures();for(let t of e){let i=this.buildFixture(t);i.frontArrow.visible=this.setupMode,i.root.visible=!t.hiddenByRig,this.fixtures.push(i),this.byKey.set(i.key,i),this.group.add(i.root)}this.group.updateMatrixWorld(!0);for(let t of this.fixtures)this.syncWorldBasis(t,!0);this.refreshLabelText()}applyPosePatches(e){let t=!1;for(let i of e){let n=this.byKey.get(ai(i));n&&(i.position&&(n.spec.position=[...i.position],n.root.position.set(i.position[0],i.position[1],i.position[2]),t=!0),i.rotation&&(n.spec.rotation=[...i.rotation],n.root.quaternion.set(i.rotation[0],i.rotation[1],i.rotation[2],i.rotation[3]),t=!0),i.mount&&i.mount!==n.spec.mount&&(n.spec.mount=i.mount),i.parentId!==void 0&&(n.spec.parentId=i.parentId),i.distanceAlongM!==void 0&&(n.spec.distanceAlongM=i.distanceAlongM),i.hiddenByRig!==void 0&&(n.spec.hiddenByRig=i.hiddenByRig,n.root.visible=!i.hiddenByRig,t=!0),i.throwsLight!==void 0&&(n.spec.throwsLight=i.throwsLight),i.locked!==void 0&&(n.spec.locked=i.locked),n.poseDirty=!0)}if(t){this.group.updateMatrixWorld(!0);for(let i of this.fixtures)this.syncWorldBasis(i,!0)}}setSetupMode(e){this.setupMode=e;for(let t of this.fixtures)t.frontArrow.visible=e}setSelection(e){this.selectedKeys.clear();for(let t of e)this.selectedKeys.add(ai(t));for(let t of this.fixtures){let i=this.selectedKeys.has(t.key);t.selectionOutline.visible=i,t.labelEl&&t.labelEl.classList.toggle("selected",i)}}setLabelsVisible(e){this.setLabelMode(e?"name":"off")}setLabelMode(e){if(this.labelMode=e,this.refreshLabelText(),e==="off"&&this.labelsContainer)for(let t of this.fixtures)t.labelEl&&!this.selectedKeys.has(t.key)&&(t.labelEl.style.display="none")}setOverlaysVisibleForReflection(e){for(let t of this.fixtures)t.selectionOutline.visible=e&&this.selectedKeys.has(t.key),t.frontArrow.visible=e&&this.setupMode}getPickableObjects(){return this.fixtures.filter(e=>e.root.visible).map(e=>e.root)}getVisibleFixtures(){return this.fixtures.filter(e=>e.root.visible)}update(e,t,i=!1){let n=Math.min(Math.max(e,0),.1);for(let s of this.fixtures){if(!s.root.visible)continue;let o=t.get(s.key);if(!o)continue;let a=s.currentState,l=a.zoomRad,c=a.prismFacets,u=a.prismSpread,h=!!a.prismLinear;if(i||n===0)a.panRad=o.panRad,a.tiltRad=o.tiltRad,a.goboAngle=o.goboAngle,a.prismAngle=o.prismAngle;else{let p=cM*n,f=o.panRad-a.panRad;a.panRad+=Math.abs(f)<=p?f:Math.sign(f)*p;let v=hM*n,m=o.tiltRad-a.tiltRad;a.tiltRad+=Math.abs(m)<=v?m:Math.sign(m)*v,Math.abs(o.goboRpm)>.001?a.goboAngle+=o.goboRpm*Math.PI*2/60*n:a.goboAngle=o.goboAngle,Math.abs(o.prismRpm)>.001?a.prismAngle+=o.prismRpm*Math.PI*2/60*n:a.prismAngle=o.prismAngle}if(a.dimmer=o.dimmer,a.colorA[0]=o.colorA[0],a.colorA[1]=o.colorA[1],a.colorA[2]=o.colorA[2],a.colorB[0]=o.colorB[0],a.colorB[1]=o.colorB[1],a.colorB[2]=o.colorB[2],a.splitMix=o.splitMix,a.goboSlot=o.goboSlot,a.goboRpm=o.goboRpm,a.prismFacets=o.prismFacets,a.prismSpread=o.prismSpread,a.prismRpm=o.prismRpm,a.prismLinear=!!o.prismLinear,a.zoomRad=o.zoomRad,a.focus=o.focus,a.frost=o.frost,a.iris=o.iris!==void 0?He.clamp(o.iris,.12,1):1,a.beamEdge=o.beamEdge!==void 0?He.clamp(o.beamEdge,0,1):s.spec.category==="wash"||s.spec.category==="uplight"?.72:.14,a.strobeHz=o.strobeHz,a.pixels=o.pixels,o.shutterMode===1)a.strobeOn=!1;else if(o.strobeHz>.1){let p=o.openDuty!==void 0&&o.openDuty>0?o.openDuty:.36;if(s.strobePhase=(s.strobePhase+o.strobeHz*n)%1,o.shutterMode===3){let f=s.strobePhase<.5?s.strobePhase*2:(1-s.strobePhase)*2;a.dimmer=o.dimmer*(.15+.85*f),a.strobeOn=!0}else a.strobeOn=s.strobePhase<p}else s.strobePhase=0,a.strobeOn=o.strobeOn;(s.spec.category==="moving_head"||s.spec.category==="wash")&&(s.yokeGroup.rotation.y=a.panRad,s.headGroup.rotation.x=-a.tiltRad);let d=a.strobeOn?a.dimmer:0;if(s.pixelMaterials.length>0)for(let p=0;p<s.pixelMaterials.length;p++){let f=a.pixels?.[p]??a.colorA;if(d>.005){let v=.14+d*2.8;this.tmpColor.setRGB(f[0]*v,f[1]*v,f[2]*v,Nt)}else this.tmpColor.setRGB(.035,.048,.072,Nt);s.pixelMaterials[p].color.copy(this.tmpColor)}else{if(d>.005){let p=.18+d*3.1,f=(a.colorA[0]*(1-a.splitMix)+a.colorB[0]*a.splitMix)*p,v=(a.colorA[1]*(1-a.splitMix)+a.colorB[1]*a.splitMix)*p,m=(a.colorA[2]*(1-a.splitMix)+a.colorB[2]*a.splitMix)*p;this.tmpColor.setRGB(f,v,m,Nt)}else this.tmpColor.setRGB(.035,.052,.082,Nt);s.lensMaterial.color.copy(this.tmpColor)}(Math.abs(a.zoomRad-l)>.001||a.prismFacets!==c||Math.abs(a.prismSpread-u)>.001||!!a.prismLinear!==h)&&(s.poseDirty=!0)}this.group.updateMatrixWorld(!0);for(let s of this.fixtures)s.root.visible&&this.syncWorldBasis(s,i)}updateLabels(e,t,i){if(!this.labelsContainer)return;let n=[];for(let o of this.fixtures){let a=o.labelEl;if(!a)continue;let l=this.selectedKeys.has(o.key);if(!(o.root.visible&&(l||this.labelMode!=="off"&&this.labelMode!=="selected"))){a.style.display="none";continue}if(this.tmpProj.copy(o.root.position),this.tmpProj.y+=.36,this.tmpProj.project(e),this.tmpProj.z>1||this.tmpProj.z<-1){a.style.display="none";continue}let u=(this.tmpProj.x*.5+.5)*t,h=(-this.tmpProj.y*.5+.5)*i;if(u<-80||u>t+80||h<-36||h>i+36){a.style.display="none";continue}let d=Math.min(200,Math.max(54,(a.textContent?.length??6)*6.4+18));n.push({el:a,x:u,y:h,w:d,h:22,selected:l,depth:this.tmpProj.z})}n.sort((o,a)=>o.selected!==a.selected?o.selected?-1:1:o.depth-a.depth);let s=[];for(let o of n){let a=o.y,l=o.w*.5;for(let c=0;c<5;c++){let u=o.x-l-3,h=o.x+l+3,d=a-o.h-2,p=a+2;if(!s.some(v=>u<v.x1&&h>v.x0&&d<v.y1&&p>v.y0)){s.push({x0:u,x1:h,y0:d,y1:p});break}a-=o.h+4}a=Math.max(24,Math.min(i-6,a)),o.el.style.display="block",o.el.style.left=`${o.x.toFixed(1)}px`,o.el.style.top=`${a.toFixed(1)}px`}}dispose(){this.clearFixtures(),this.chassisMat.dispose(),this.accentMat.dispose(),this.clampMat.dispose(),this.lcdMat.dispose(),this.selectLineMat.dispose(),this.frontArrowMat.dispose()}clearFixtures(){for(let e of this.fixtures){e.lensMaterial.dispose();for(let t of e.pixelMaterials)t.dispose();e.labelEl&&e.labelEl.remove(),this.group.remove(e.root)}for(let e of this.fixtureGeometries)e.dispose();this.fixtureGeometries.length=0,this.fixtures.length=0,this.byKey.clear()}refreshLabelText(){for(let e of this.fixtures)if(e.labelEl)if(this.labelMode==="id")e.labelEl.textContent=e.key;else if(this.labelMode==="address"&&e.spec.dmxAddress){let t=e.spec.universe??1;e.labelEl.textContent=`${e.spec.name} U${t}.${String(e.spec.dmxAddress).padStart(3,"0")}`}else e.labelEl.textContent=e.spec.name}trackGeo(e){return this.fixtureGeometries.push(e),e}buildFixture(e){let t=ai(e),i=new Pe;i.name=`Fixture_${t}`,i.position.set(e.position[0],e.position[1],e.position[2]),i.quaternion.set(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]);let n=new Pe,s=new Pe,o=new Pe,a=new Pe,l=new ft;i.add(n),n.add(s),s.add(o),o.add(a),a.add(l);let c=e.physical,u=new mt({color:922656,map:this.opticalLensTex,toneMapped:!1}),h=[],d,p=.072,f=-.18,v=.18,m=-.46,g=.04,y=-.16,S=.16;if(e.category==="moving_head"||e.category==="wash"){let A=e.category==="wash",L=c?.widthM??(A?.25:.3),F=c?.depthM??(A?.22:.26),O=c?.heightM??(A?.36:.48),I=O*(A?.26:.23),N=[];N.push(Ye(new le(L*.62,.018,.055),0,-.009,0)),N.push(Ye(new ye(.032,.032,.036,10),0,.022,0,Math.PI*.5,0,0)),N.push(Ye(new le(.032,.028,.04),0,.005,0));for(let Qe of[-1,1]){let at=Qe*(L*.5+.014),lt=-(.018+I*.52);N.push(Ye(new ye(.007,.007,F*.46,6),at,lt,0,Math.PI*.5,0,0)),N.push(Ye(new le(.018,.014,.016),Qe*(L*.5+.006),lt,-F*.2)),N.push(Ye(new le(.018,.014,.016),Qe*(L*.5+.006),lt,F*.2))}let B=new U(this.trackGeo(mi(N)),this.clampMat);n.add(B);let G=[],Z=I*.72,k=I*.28;G.push(Ye(new le(L,Z,F),0,-(.018+Z*.5),0)),G.push(Ye(new le(L*.9,k,F*.88),0,-(.018+Z+k*.5),0));for(let Qe of[-1,1])for(let at of[-1,1])G.push(Ye(new ye(.018,.016,Z*.94,6),Qe*(L*.5-.008),-(.018+Z*.5),at*(F*.5-.008)));let W=new U(this.trackGeo(mi(G)),this.chassisMat);s.add(W);let K=this.trackGeo(new ct(L*.28,I*.34)),ne=new U(K,this.lcdMat);ne.position.set(0,-(.018+Z*.52),F*.5+.002),s.add(ne),o.position.y=-(.018+I);let xe=A?O*.44:O*.58,X=c?.lensRadiusM?c.lensRadiusM*1.24:A?Math.max(.092,L*.42):Math.max(.082,L*.33),re=Math.max(O*(A?.52:.56),xe*.56+.055),_e=Math.max(L*.46,X+.044),fe=.042,oe=.105,se=.078,st=[],Ae=[];Ae.push(Ye(new ye(L*.27,L*.3,.024,16),0,-.012,0)),st.push(Ye(new le(_e*2+fe*.9,.044,oe),0,-.036,0));for(let Qe of[-1,1]){let at=Qe*_e;st.push(Ye(new le(fe*1.15,re*.46,oe*.96),at,-(.046+re*.23),0)),st.push(Ye(new le(fe,re*.54,se),at,-(.046+re*.46+re*.27),0)),st.push(Ye(new ye(se*.5,se*.5,fe,12),at,-(.046+re),0,0,0,Math.PI*.5)),Ae.push(Ye(new le(.008,re*.62,se*.62),at+Qe*(fe*.54),-(.046+re*.48),0)),Ae.push(Ye(new ye(se*.34,se*.34,fe+.022,12),at,-(.046+re),0,0,0,Math.PI*.5))}o.add(new U(this.trackGeo(mi(st)),this.chassisMat),new U(this.trackGeo(mi(Ae)),this.accentMat)),a.position.y=-(.046+re);let Xe=[],Ge=[];if(A){let Qe=xe*.64,at=xe*.24,lt=xe*.16;Xe.push(Ye(new ye(X*.72,X*.94,at,14),0,Qe*.5+at*.5,0));for(let Lt=0;Lt<3;Lt++)Ge.push(Ye(new ye(X*(.86-Lt*.06),X*(.86-Lt*.06),.01,14),0,Qe*.5+at*(.25+Lt*.28),0));Xe.push(new ye(X*.98,X*1.04,Qe,16)),Ge.push(Ye(new ye(.026,.026,_e*2-fe,10),0,0,0,0,0,Math.PI*.5)),Ge.push(Ye(new ye(X*1.03,X*1.06,lt,16),0,-(Qe*.5+lt*.45),0)),a.add(new U(this.trackGeo(mi(Xe)),this.chassisMat),new U(this.trackGeo(mi(Ge)),this.accentMat));let ei=-(Qe*.5+lt*.88),Mt=c?.lensRadiusM??X*.86;p=Mt;let ti=Mt*.27,gi=Mt*.62,jt=[],V=()=>new Gi(ti,12,6,0,Math.PI*2,0,Math.PI*.42);jt.push(Ye(V(),0,ei,0,Math.PI,0,0));for(let Lt=0;Lt<6;Lt++){let wt=Lt/6*Math.PI*2;jt.push(Ye(V(),Math.cos(wt)*gi,ei,Math.sin(wt)*gi,Math.PI,0,0))}d=new U(this.trackGeo(mi(jt)),u),a.add(d),l.position.set(0,ei-ti*.35,0),l.rotation.x=Math.PI*.5}else{let Qe=xe*.28,at=xe*.46,lt=xe*.26,ei=-at*.5,Mt=-(at*.5+lt);Xe.push(Ye(new ye(X*.68,X*.96,Qe,14),0,at*.5+Qe*.5,0));for(let jt=0;jt<4;jt++){let V=(jt+.5)/4,Lt=X*(.98-V*.22);Ge.push(Ye(new ye(Lt,Lt,.009,14),0,at*.5+Qe*V,0))}Xe.push(new ye(X,X*.97,at,16)),Xe.push(new le(X*1.98,at*.82,X*1.15)),Ge.push(Ye(new ye(.024,.024,_e*2-fe,10),0,0,0,0,0,Math.PI*.5)),Xe.push(Ye(new ye(X*.95,X*.88,lt,16),0,ei-lt*.5,0)),Ge.push(Ye(new an(X*.82,.013,8,20),0,Mt+.004,0,Math.PI*.5,0,0)),Ge.push(Ye(new ye(X*.92,X*.9,.022,16),0,Mt+.014,0)),a.add(new U(this.trackGeo(mi(Xe)),this.chassisMat),new U(this.trackGeo(mi(Ge)),this.accentMat));let ti=c?.lensRadiusM??X*.78;p=ti;let gi=Ye(new Gi(ti,18,8,0,Math.PI*2,0,Math.PI*.34),0,Mt+ti*.54,0,Math.PI,0,0);d=new U(this.trackGeo(gi),u),a.add(d),l.position.set(0,Mt-.012,0),l.rotation.x=Math.PI*.5}let qe=Math.max(_e+fe,L*.54),Vt=-(.018+I+.046+re+xe*.55);f=-qe-.03,v=qe+.03,m=Vt-.03,g=.045,y=-Math.max(F*.54,X)-.03,S=Math.max(F*.54,X)+.03}else if(e.category==="uplight"){let A=c?.widthM?c.widthM*.5:.115,L=c?.heightM??.165,F=[],O=[],I=[];F.push(Ye(new ye(A*.88,A,L*.78,8),0,-(L*.39+.016),0)),O.push(Ye(new ye(A*1.02,A*.98,L*.24,8),0,-(L*.88+.016),0));for(let K=0;K<3;K++)O.push(Ye(new ye(A*(.82-K*.12),A*(.82-K*.12),.008,8),0,-(.02+K*.014),0));I.push(Ye(new le(A*2.28,.016,.036),0,-.008,0));for(let K of[-1,1])I.push(Ye(new le(.014,L*.62,.032),K*(A+.014),-(L*.31+.008),0)),O.push(Ye(new ye(.018,.018,.022,8),K*(A+.028),-(L*.55+.008),0,0,0,Math.PI*.5));a.add(new U(this.trackGeo(mi(F)),this.chassisMat),new U(this.trackGeo(mi(O)),this.accentMat),new U(this.trackGeo(mi(I)),this.clampMat));let N=c?.lensRadiusM??A*.82;p=N;let B=N*.26,G=N*.58,Z=-(L+.015),k=[],W=()=>new ye(B,B*.9,.008,10);k.push(Ye(W(),0,Z,0));for(let K=0;K<6;K++){let ne=K/6*Math.PI*2;k.push(Ye(W(),Math.cos(ne)*G,Z,Math.sin(ne)*G))}d=new U(this.trackGeo(mi(k)),u),a.add(d),l.position.set(0,Z-.008,0),l.rotation.x=Math.PI*.5,f=-(A+.045),v=A+.045,m=-(L+.03),g=.02,y=-(A+.03),S=A+.03}else if(e.category==="strobe"){let A=c?.widthM??.46,L=c?.depthM??.13,F=c?.heightM??.14,O=[],I=[],N=[];O.push(Ye(new le(A,L*.86,F),0,-(L*.43+.018),0));let B=6;for(let Z=0;Z<B;Z++){let k=-A*.42+Z/(B-1)*A*.84;I.push(Ye(new le(.012,.018,F*.88),k,-.014,0))}I.push(Ye(new le(A*1.02,L*.2,F*1.03),0,-(L*.92+.018),0)),N.push(Ye(new le(A+.06,.016,.034),0,-.008,0));for(let Z of[-1,1])N.push(Ye(new le(.014,L*.6,.032),Z*(A*.5+.024),-(L*.3+.008),0));a.add(new U(this.trackGeo(mi(O)),this.chassisMat),new U(this.trackGeo(mi(I)),this.accentMat),new U(this.trackGeo(mi(N)),this.clampMat)),p=Math.max(A,F)*.34;let G=this.trackGeo(new ct(A*.9,F*.7));d=new U(G,u),d.position.y=-(L+.022),d.rotation.x=Math.PI*.5,a.add(d),l.position.set(0,-(L+.026),0),l.rotation.x=Math.PI*.5,f=-(A*.5+.04),v=A*.5+.04,m=-(L+.035),g=.02,y=-(F*.5+.03),S=F*.5+.03}else{let A=e.pixelCount??8,L=c?.widthM??1.08,F=c?.depthM??.1,O=c?.heightM??.1,I=[],N=[];I.push(Ye(new le(L,F*.88,O),0,-(F*.44+.012),0));for(let k of[-1,1])N.push(Ye(new le(.024,F*1.04,O*1.06),k*(L*.5),-(F*.5+.012),0)),N.push(Ye(new le(.04,.016,O*1.25),k*(L*.36),-.008,0));let B=(L-.06)/A;for(let k=0;k<=A;k++){let W=-L*.5+.03+k*B;N.push(Ye(new le(.01,.016,O*.88),W,-(F+.006),0))}a.add(new U(this.trackGeo(mi(I)),this.chassisMat),new U(this.trackGeo(mi(N)),this.accentMat));let G=this.trackGeo(new ct(B*.82,O*.72));for(let k=0;k<A;k++){let W=new mt({color:922656,toneMapped:!1});h.push(W);let K=new U(G,W),ne=-L*.5+.03+(k+.5)*B;K.position.set(ne,-(F+.012),0),K.rotation.x=Math.PI*.5,a.add(K)}p=Math.max(F,O)*.6;let Z=this.trackGeo(new ct(.01,.01));d=new U(Z,u),d.visible=!1,a.add(d),l.position.set(0,-(F+.018),0),l.rotation.x=Math.PI*.5,f=-(L*.5+.03),v=L*.5+.03,m=-(F+.03),g=.02,y=-(O*.5+.03),S=O*.5+.03}let _=this.trackGeo(new Pn(.06,.18,3));_.rotateX(Math.PI*.5);let T=new U(_,this.frontArrowMat);T.position.set(0,-.1,S+.14),T.visible=!1,i.add(T);let E=this.trackGeo(uM(f,v,m,g,y,S)),x=new yi(E,this.selectLineMat);x.visible=!1,x.renderOrder=999,i.add(x);let b={fixtureId:e.fixtureId,member:e.member};i.traverse(A=>{A.userData.fixtureKey=b});let C=null;return this.labelsContainer&&(C=document.createElement("div"),C.className="viz-label",C.textContent=e.name,C.style.display="none",this.labelsContainer.appendChild(C)),{key:t,spec:e,root:i,mountGroup:n,baseGroup:s,yokeGroup:o,headGroup:a,frontArrow:T,lensMesh:d,lensMaterial:u,pixelMaterials:h,beamAnchor:l,selectionOutline:x,currentState:Ds(),worldPos:new P,worldDir:new P(0,-1,0),worldRight:new P(1,0,0),lensRadiusM:p,strobePhase:0,poseDirty:!0,labelEl:C}}syncWorldBasis(e,t){let n=e.beamAnchor.matrixWorld.elements;this.tmpPos.set(n[12],n[13],n[14]),this.tmpDir.set(n[8],n[9],n[10]).normalize(),this.tmpRight.set(n[0],n[1],n[2]).normalize(),(t||e.worldPos.distanceToSquared(this.tmpPos)>Cf*Cf||e.worldDir.distanceToSquared(this.tmpDir)>Vl*Vl||e.worldRight.distanceToSquared(this.tmpRight)>Vl*Vl)&&(e.worldPos.copy(this.tmpPos),e.worldDir.copy(this.tmpDir),e.worldRight.copy(this.tmpRight),e.poseDirty=!0)}};function iu(r,e){if(e===_h)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===vr||e===go){let t=r.getIndex();if(t===null){let s=[],o=r.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);r.setIndex(s),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let i=t.count-2,n=[];if(e===vr)for(let s=1;s<=i;s++)n.push(t.getX(0)),n.push(t.getX(s)),n.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(n.push(t.getX(s)),n.push(t.getX(s+1)),n.push(t.getX(s+2))):(n.push(t.getX(s+2)),n.push(t.getX(s+1)),n.push(t.getX(s)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),r.setIndex(n),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}function Pf(r){let e=new Map,t=new Map,i=r.clone();return If(r,i,function(n,s){e.set(s,n),t.set(n,s)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let s=n,o=e.get(n),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),i}function If(r,e,t){t(r,e);for(let i=0;i<r.children.length;i++)If(r.children[i],e.children[i],t)}var Xl=class extends Vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new ql(t,ot.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ql(t,ot.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Eu(t)})}load(e,t,i,n){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Un.extractUrlBase(e);o=Un.resolveURL(c,this.path)}else o=Un.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){n?n(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Nn(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Bf){try{o[ot.KHR_BINARY_GLTF]=new Su(e)}catch(h){n&&n(h);return}s=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Iu(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],d=s.extensionsRequired||[];switch(h){case ot.KHR_MATERIALS_UNLIT:o[h]=new au;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[h]=new wu(s,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[h]=new Tu;break;case ot.KHR_MESH_QUANTIZATION:o[h]=new Ru;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,s){i.parse(e,t,n,s)})}};function pM(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}function Gt(r,e,t){let i=r.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ou=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new ce(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Nt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Hn(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ss(u),c.distance=h;break;case"spot":c=new no(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),vn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),n=Promise.resolve(c),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},au=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,i){let n=[];e.color=new ce(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nt),e.opacity=o[3]}s.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",s.baseColorTexture,Ze))}return Promise.all(n)}},lu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},cu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Re(s,s)}return Promise.all(n)}},hu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(n)}},uu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}},pu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(t.sheenColor=new ce(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Nt)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Ze)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}},fu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}},mu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new ce().setRGB(s[0],s[1],s[2],Nt),Promise.all(n)}},gu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},xu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new ce().setRGB(s[0],s[1],s[2],Nt),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Ze)),Promise.all(n)}},vu=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}},yu=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?Pi:null}extendMaterialParams(e,t){let i=Gt(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}},bu=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let s=n.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Mu=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=n.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},_u=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,s=n.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=n.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},ql=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],s=this.parser.getDependency("buffer",n.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=n.byteOffset||0,c=n.byteLength||0,u=n.count,h=n.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,n.mode,n.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,d,n.mode,n.filter),p})})}else return null}},Eu=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let c of n.primitives)if(c.mode!==$i.TRIANGLES&&c.mode!==$i.TRIANGLE_STRIP&&c.mode!==$i.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(let f of h){let v=new Fe,m=new P,g=new Je,y=new P(1,1,1),S=new ni(f.geometry,f.material,d);for(let T=0;T<d;T++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,T),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,T),l.SCALE&&y.fromBufferAttribute(l.SCALE,T),S.setMatrixAt(T,v.compose(m,g,y));let _=null;for(let T in l)if(T==="_COLOR_0"){let E=l[T];S.instanceColor=new $t(E.array,E.itemSize,E.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(_===null){let x=S.geometry;_=new $e,_.name=x.name;for(let b in x.attributes)_.setAttribute(b,x.attributes[b]);for(let b in x.morphAttributes)_.morphAttributes[b]=x.morphAttributes[b];x.index!==null&&_.setIndex(x.index),_.morphTargetsRelative=x.morphTargetsRelative;for(let b of x.groups)_.addGroup(b.start,b.count,b.materialIndex);x.boundingBox!==null&&(_.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(_.boundingSphere=x.boundingSphere.clone()),_.drawRange.start=x.drawRange.start,_.drawRange.count=x.drawRange.count,_.userData=Object.assign({},x.userData),S.geometry=_}let E=l[T];_.setAttribute(T,new $t(E.array,E.itemSize,E.normalized))}ft.prototype.copy.call(S,f),this.parser.assignFinalMaterial(S),p.push(S)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},Bf="glTF",To=12,Lf={JSON:1313821514,BIN:5130562},Su=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,To),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-To,s=new DataView(e,To),o=0;for(;o<n;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===Lf.JSON){let c=new Uint8Array(e,To+o,a);this.content=i.decode(c)}else if(l===Lf.BIN){let c=To+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},wu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Cu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Cu[u]||u.toLowerCase();if(o[u]!==void 0){let d=i.accessors[e.attributes[u]],p=_r[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,d){n.decodeDracoFile(u,function(p){for(let f in p.attributes){let v=p.attributes[f],m=l[f];m!==void 0&&(v.normalized=m)}h(p)},a,c,Nt,d)})})}},Tu=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ru=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},Yl=class extends pn{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n*3+n;for(let o=0;o!==n;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=n-t,h=(i-t)/u,d=h*h,p=d*h,f=e*c,v=f-c,m=-2*p+3*d,g=p-d,y=1-m,S=g-d+h;for(let _=0;_!==a;_++){let T=o[v+_+a],E=o[v+_+l]*u,x=o[f+_+a],b=o[f+_]*u;s[_]=y*T+S*E+m*x+g*b}return s}},fM=new Je,Au=class extends Yl{interpolate_(e,t,i,n){let s=super.interpolate_(e,t,i,n);return fM.fromArray(s).normalize().toArray(s),s}},$i={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_r={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Df={9728:gt,9729:Ve,9984:Na,9985:gr,9986:Cs,9987:Mi},Ff={33071:Ft,33648:Qs,10497:kt},nu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mM={CUBICSPLINE:void 0,LINEAR:bs,STEP:ys},su={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gM(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ht({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ji})),r.DefaultMaterial}function Fs(r,e,t){for(let i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function vn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xM(r,e,t){let i=!1,n=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(n=!0),h.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):r.attributes.position;o.push(d)}if(n){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):r.attributes.normal;a.push(d)}if(s){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return i&&(r.morphAttributes.position=u),n&&(r.morphAttributes.normal=h),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function vM(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function yM(r){let e,t=r.extensions&&r.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ru(t.attributes):e=r.indices+":"+ru(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)e+=":"+ru(r.targets[i]);return e}function ru(r){let e="",t=Object.keys(r).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+r[t[i]]+";";return e}function Pu(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function bM(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":r.search(/\.ktx2($|\?)/i)>0||r.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var MM=new Fe,Iu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new pM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||s&&o<98?(this.textureLoader=new Es(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ro(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nn(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][n.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:n.asset,parser:i,userData:{}};return Fs(s,a,n),vn(a,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,s=t.length;n<s;n++){let o=t[n].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let n=0,s=e.length;n<s;n++){let o=e[n];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let s=e(t[n]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":n=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(s,o){i.load(Un.resolveURL(t.uri,n.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let o=nu[n.type],a=_r[n.componentType],l=n.normalized===!0,c=new a(n.count*o);return Promise.resolve(new vt(c,o,l))}let s=[];return n.bufferView!==void 0?s.push(this.getDependency("bufferView",n.bufferView)):s.push(null),n.sparse!==void 0&&(s.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=nu[n.type],c=_r[n.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=n.byteOffset||0,p=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,f=n.normalized===!0,v,m;if(p&&p!==h){let g=Math.floor(d/p),y="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+g+":"+n.count,S=t.cache.get(y);S||(v=new c(a,g*p,n.count*p/u),S=new or(v,p/u),t.cache.add(y,S)),m=new ar(S,l,d%p/u,f)}else a===null?v=new c(n.count*l):v=new c(a,d,n.count*l),m=new vt(v,l,f);if(n.sparse!==void 0){let g=nu.SCALAR,y=_r[n.sparse.indices.componentType],S=n.sparse.indices.byteOffset||0,_=n.sparse.values.byteOffset||0,T=new y(o[1],S,n.sparse.count*g),E=new c(o[2],_,n.sparse.count*l);a!==null&&(m=new vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,b=T.length;x<b;x++){let C=T[x];if(m.setX(C,E[x*l]),l>=2&&m.setY(C,E[x*l+1]),l>=3&&m.setZ(C,E[x*l+2]),l>=4&&m.setW(C,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=f}return m})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let n=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return u.magFilter=Df[d.magFilter]||Ve,u.minFilter=Df[d.minFilter]||Mi,u.wrapS=Ff[d.wrapS]||kt,u.wrapT=Ff[d.wrapT]||kt,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==gt&&u.minFilter!==Ve,n.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,n=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=n.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(p,f){t.parse(d,p,f)})});else{if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let p=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(p),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(p,f){let v=p;t.isImageBitmapLoader===!0&&(v=function(m){let g=new Wt(m);g.needsUpdate=!0,p(g)}),t.load(Un.resolveURL(d,s.path),v,void 0,f)})})}let h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),vn(d,o),d.userData.mimeType=o.mimeType||bM(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[ot.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return n!==void 0&&(o.colorSpace=n),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new on,di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new zt,di.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(n||s||o){let a="ClonedMaterial:"+i.uuid+":";n&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return ht}loadMaterial(e){let t=this,i=this.json,n=this.extensions,s=i.materials[e],o,a={},l=s.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let h=n[ot.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Nt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ze)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Et);let u=s.alphaMode||su.OPAQUE;if(u===su.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===su.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Re(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==mt){let h=s.emissiveFactor;a.emissive=new ce().setRGB(h[0],h[1],h[2],Nt)}return s.emissiveTexture!==void 0&&o!==mt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Ze)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),vn(h,s),t.associations.set(h,{materials:e}),s.extensions&&Fs(n,h,s),h})}createUniqueName(e){let t=Rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function s(a){return i[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Nf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=yM(c),h=n[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=Nf(new $e,c,t),c.mode===$i.TRIANGLE_STRIP?d=d.then(p=>iu(p,go)):c.mode===$i.TRIANGLE_FAN&&(d=d.then(p=>iu(p,vr))),n[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,n=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?gM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,f=u.length;p<f;p++){let v=u[p],m=o[p],g,y=c[p];if(m.mode===$i.TRIANGLES||m.mode===$i.TRIANGLE_STRIP||m.mode===$i.TRIANGLE_FAN||m.mode===void 0){let S=s.isSkinnedMesh===!0,_=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");S&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=S&&_?new Vr(v,y):new U(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===$i.LINES)g=new yi(v,y);else if(m.mode===$i.LINE_STRIP)g=new Yt(v,y);else if(m.mode===$i.LINE_LOOP)g=new Xr(v,y);else if(m.mode===$i.POINTS)g=new Cn(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&vM(g,s),g.name=t.createUniqueName(s.name||"mesh_"+e),vn(g,s),m.extensions&&Fs(n,g,m),t.assignFinalMaterial(g),h.push(g)}for(let p=0,f=h.length;p<f;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return s.extensions&&Fs(n,h[0],s),h[0];let d=new Pe;s.extensions&&Fs(n,d,s),t.associations.set(d,{meshes:e});for(let p=0,f=h.length;p<f;p++)d.add(h[p]);return d})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Ot(He.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new Bn(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),vn(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,s=t.joints.length;n<s;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let s=n.pop(),o=n,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Fe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Wr(a,l)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],s=n.name?n.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=n.channels.length;h<d;h++){let p=n.channels[h],f=n.samplers[p.sampler],v=p.target,m=v.node,g=n.parameters!==void 0?n.parameters[f.input]:f.input,y=n.parameters!==void 0?n.parameters[f.output]:f.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(f),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],p=h[1],f=h[2],v=h[3],m=h[4],g=[];for(let S=0,_=d.length;S<_;S++){let T=d[S],E=p[S],x=f[S],b=v[S],C=m[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let A=i._createAnimationTracks(T,E,x,b,C);if(A)for(let L=0;L<A.length;L++)g.push(A[L])}let y=new Qr(s,void 0,g);return vn(y,n),y})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,n.mesh,s);return n.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=n.weights.length;l<c;l++)a.morphTargetInfluences[l]=n.weights[l]}),o})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=n.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,MM)});for(let p=0,f=h.length;p<f;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){let p=u.userData.pivot,f=h[0];u.pivot=new P().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],f.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?n.createUniqueName(s.name):"",a=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(n.getDependency("camera",s.camera).then(function(c){return n._getNodeRef(n.cameraCache,s.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new lr:c.length>1?u=new Pe:c.length===1?u=c[0]:u=new ft,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),vn(u,s),s.extensions&&Fs(i,u,s),s.matrix!==void 0){let h=new Fe;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!n.associations.has(u))n.associations.set(u,{});else if(s.mesh!==void 0&&n.meshCache.refs[s.mesh]>1){let h=n.associations.get(u);n.associations.set(u,{...h})}return n.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,s=new Pe;i.name&&(s.name=n.createUniqueName(i.name)),vn(s,i),i.extensions&&Fs(t,s,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(n.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){let d=l[u];d.parent!==null?s.add(Pf(d)):s.add(d)}let c=u=>{let h=new Map;for(let[d,p]of n.associations)(d instanceof di||d instanceof Wt)&&h.set(d,p);return u.traverse(d=>{let p=n.associations.get(d);p!=null&&h.set(d,p)}),h};return n.associations=c(s),s})}_createAnimationTracks(e,t,i,n,s){let o=[],a=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}cs[s.path]===cs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(cs[s.path]){case cs.weights:u=Ln;break;case cs.rotation:u=Dn;break;case cs.translation:case cs.scale:u=es;break;default:i.itemSize===1?u=Ln:u=es;break}let h=n.interpolation!==void 0?mM[n.interpolation]:bs,d=this._getArrayFromAccessor(i);for(let p=0,f=l.length;p<f;p++){let v=new u(l[p]+"."+cs[s.path],t.array,d,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),o.push(v)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Pu(t.constructor),n=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)n[s]=t[s]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof Dn?Au:Yl;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _M(r,e,t){let i=e.attributes,n=new vi;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(n.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),a.normalized){let u=Pu(_r[a.componentType]);n.min.multiplyScalar(u),n.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new P,l=new P;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let v=Pu(_r[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(a)}r.boundingBox=n;let o=new Fi;n.getCenter(o.center),o.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=o}function Nf(r,e,t){let i=e.attributes,n=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){r.setAttribute(a,l)})}for(let o in i){let a=Cu[o]||o.toLowerCase();a in r.attributes||n.push(s(i[o],a))}if(e.indices!==void 0&&!r.index){let o=t.getDependency("accessor",e.indices).then(function(a){r.setIndex(a)});n.push(o)}return rt.workingColorSpace!==Nt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),vn(r,e),_M(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?xM(r,e.targets,t):r})}var EM=/^[og]\s*(.+)?/,SM=/^mtllib /,wM=/^usemtl /,TM=/^usemap /,jl=/\s+/,Hf=new P,Lu=new P,Uf=new P,Of=new P,Ji=new P,Zl=new ce;function RM(){let r={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(n,s){let o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);let a={index:this.materials.length,name:n||"",mtllib:Array.isArray(s)&&s.length>0?s[s.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(l){let c={index:typeof l=="number"?l:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(n){let s=this.currentMaterial();if(s&&s.groupEnd===-1&&(s.groupEnd=this.geometry.vertices.length/3,s.groupCount=s.groupEnd-s.groupStart,s.inherited=!1),n&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return n&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),s}},i&&i.name&&typeof i.clone=="function"){let n=i.clone(0);n.inherited=!0,this.object.materials.push(n)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseNormalIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseUVIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/2)*2},addVertex:function(e,t,i){let n=this.vertices,s=this.object.geometry.vertices;s.push(n[e+0],n[e+1],n[e+2]),s.push(n[t+0],n[t+1],n[t+2]),s.push(n[i+0],n[i+1],n[i+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,i){let n=this.normals,s=this.object.geometry.normals;s.push(n[e+0],n[e+1],n[e+2]),s.push(n[t+0],n[t+1],n[t+2]),s.push(n[i+0],n[i+1],n[i+2])},addFaceNormal:function(e,t,i){let n=this.vertices,s=this.object.geometry.normals;Hf.fromArray(n,e),Lu.fromArray(n,t),Uf.fromArray(n,i),Ji.subVectors(Uf,Lu),Of.subVectors(Hf,Lu),Ji.cross(Of),Ji.normalize(),s.push(Ji.x,Ji.y,Ji.z),s.push(Ji.x,Ji.y,Ji.z),s.push(Ji.x,Ji.y,Ji.z)},addColor:function(e,t,i){let n=this.colors,s=this.object.geometry.colors;n[e]!==void 0&&s.push(n[e+0],n[e+1],n[e+2]),n[t]!==void 0&&s.push(n[t+0],n[t+1],n[t+2]),n[i]!==void 0&&s.push(n[i+0],n[i+1],n[i+2])},addUV:function(e,t,i){let n=this.uvs,s=this.object.geometry.uvs;s.push(n[e+0],n[e+1]),s.push(n[t+0],n[t+1]),s.push(n[i+0],n[i+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,i,n,s,o,a,l,c){let u=this.vertices.length,h=this.parseVertexIndex(e,u),d=this.parseVertexIndex(t,u),p=this.parseVertexIndex(i,u);if(this.addVertex(h,d,p),this.addColor(h,d,p),a!==void 0&&a!==""){let f=this.normals.length;h=this.parseNormalIndex(a,f),d=this.parseNormalIndex(l,f),p=this.parseNormalIndex(c,f),this.addNormal(h,d,p)}else this.addFaceNormal(h,d,p);if(n!==void 0&&n!==""){let f=this.uvs.length;h=this.parseUVIndex(n,f),d=this.parseUVIndex(s,f),p=this.parseUVIndex(o,f),this.addUV(h,d,p),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";let t=this.vertices.length;for(let i=0,n=e.length;i<n;i++){let s=this.parseVertexIndex(e[i],t);this.addVertexPoint(s),this.addColor(s)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";let i=this.vertices.length,n=this.uvs.length;for(let s=0,o=e.length-1;s<o;s++)this.addVertexLine(this.parseVertexIndex(e[s],i)),this.addVertexLine(this.parseVertexIndex(e[s+1],i));for(let s=0,o=t.length-1;s<o;s++)this.addUVLine(this.parseUVIndex(t[s],n)),this.addUVLine(this.parseUVIndex(t[s+1],n))}};return r.startObject("",!1),r}var Kl=class extends Vi{constructor(e){super(e),this.materials=null}load(e,t,i,n){let s=this,o=new Nn(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(l){n?n(l):console.error(l),s.manager.itemError(e)}},i,n)}setMaterials(e){return this.materials=e,this}parse(e){let t=new RM;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));let i=e.split(`
`),n=[];for(let a=0,l=i.length;a<l;a++){let c=i[a].trimStart();if(c.length===0)continue;let u=c.charAt(0);if(u!=="#")if(u==="v"){let h=c.split(jl);switch(h[0]){case"v":t.vertices.push(parseFloat(h[1]),parseFloat(h[2]),parseFloat(h[3])),h.length>=7?(Zl.setRGB(parseFloat(h[4]),parseFloat(h[5]),parseFloat(h[6]),Ze),t.colors.push(Zl.r,Zl.g,Zl.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(h[1]),parseFloat(h[2]),parseFloat(h[3]));break;case"vt":t.uvs.push(parseFloat(h[1]),parseFloat(h[2]));break}}else if(u==="f"){let d=c.slice(1).trim().split(jl),p=[];for(let v=0,m=d.length;v<m;v++){let g=d[v];if(g.length>0){let y=g.split("/");p.push(y)}}let f=p[0];for(let v=1,m=p.length-1;v<m;v++){let g=p[v],y=p[v+1];t.addFace(f[0],g[0],y[0],f[1],g[1],y[1],f[2],g[2],y[2])}}else if(u==="l"){let h=c.substring(1).trim().split(jl),d=[],p=[];if(c.indexOf("/")===-1)d=h;else for(let f=0,v=h.length;f<v;f++){let m=h[f].split("/");m[0]!==""&&d.push(m[0]),m[1]!==""&&p.push(m[1])}t.addLineGeometry(d,p)}else if(u==="p"){let d=c.slice(1).trim().split(jl);t.addPointGeometry(d)}else if((n=EM.exec(c))!==null){let h=(" "+n[0].slice(1).trim()).slice(1);t.startObject(h)}else if(wM.test(c))t.object.startMaterial(c.substring(7).trim(),t.materialLibraries);else if(SM.test(c))t.materialLibraries.push(c.substring(7).trim());else if(TM.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(u==="s"){if(n=c.split(" "),n.length>1){let d=n[1].trim().toLowerCase();t.object.smooth=d!=="0"&&d!=="off"}else t.object.smooth=!0;let h=t.object.currentMaterial();h&&(h.smooth=t.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}t.finalize();let s=new Pe;if(s.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let a=0,l=t.objects.length;a<l;a++){let c=t.objects[a],u=c.geometry,h=c.materials,d=u.type==="Line",p=u.type==="Points",f=!1;if(u.vertices.length===0)continue;let v=new $e;v.setAttribute("position",new ke(u.vertices,3)),u.normals.length>0&&v.setAttribute("normal",new ke(u.normals,3)),u.colors.length>0&&(f=!0,v.setAttribute("color",new ke(u.colors,3))),u.hasUVIndices===!0&&v.setAttribute("uv",new ke(u.uvs,2));let m=[];for(let y=0,S=h.length;y<S;y++){let _=h[y],T=_.name+"_"+_.smooth+"_"+f,E=t.materials[T];if(this.materials!==null){if(E=this.materials.create(_.name),d&&E&&!(E instanceof zt)){let x=new zt;di.prototype.copy.call(x,E),x.color.copy(E.color),E=x}else if(p&&E&&!(E instanceof on)){let x=new on({size:10,sizeAttenuation:!1});di.prototype.copy.call(x,E),x.color.copy(E.color),x.map=E.map,E=x}}E===void 0&&(d?E=new zt:p?E=new on({size:1,sizeAttenuation:!1}):E=new $r,E.name=_.name,E.flatShading=!_.smooth,E.vertexColors=f,t.materials[T]=E),m.push(E)}let g;if(m.length>1){for(let y=0,S=h.length;y<S;y++){let _=h[y];v.addGroup(_.groupStart,_.groupCount,y)}d?g=new yi(v,m):p?g=new Cn(v,m):g=new U(v,m)}else d?g=new yi(v,m[0]):p?g=new Cn(v,m[0]):g=new U(v,m[0]);g.name=c.name,s.add(g)}else if(t.vertices.length>0){let a=new on({size:1,sizeAttenuation:!1}),l=new $e;l.setAttribute("position",new ke(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(l.setAttribute("color",new ke(t.colors,3)),a.vertexColors=!0);let c=new Cn(l,a);s.add(c)}return s}};function AM(r){let e=[],t=0;for(let a of r){let l=a.index?a.toNonIndexed():a;l.getAttribute("normal")||l.computeVertexNormals();let c=l.getAttribute("position");c&&c.count>0&&(e.push(l),t+=c.count),l!==a&&a.dispose()}let i=new Float32Array(t*3),n=new Float32Array(t*3),s=0;for(let a of e){let l=a.getAttribute("position"),c=a.getAttribute("normal"),u=l.count;for(let h=0;h<u;h++){let d=(s+h)*3;i[d+0]=l.getX(h),i[d+1]=l.getY(h),i[d+2]=l.getZ(h),n[d+0]=c.getX(h),n[d+1]=c.getY(h),n[d+2]=c.getZ(h)}s+=u,a.dispose()}let o=new $e;return o.setAttribute("position",new vt(i,3)),o.setAttribute("normal",new vt(n,3)),o.computeBoundingSphere(),o}function Li(r,e=0,t=0,i=0,n=0,s=0,o=0){return n!==0&&r.rotateX(n),s!==0&&r.rotateY(s),o!==0&&r.rotateZ(o),(e!==0||t!==0||i!==0)&&r.translate(e,t,i),r}function zn(r="standing",e=1.75){let t=e/1.75,i=[];for(let s of[-1,1]){let o=s*.11*t,a=r==="performer"&&s===1?.08*t:0;i.push(Li(new le(.1*t,.075*t,.24*t),o,.0375*t,.04*t+a)),i.push(Li(new ye(.056*t,.045*t,.44*t,10),o,.29*t,a*.7)),i.push(Li(new ye(.072*t,.058*t,.43*t,10),o*.96,.71*t,a*.3))}i.push(Li(new ye(.145*t,.155*t,.18*t,12),0,.95*t,0)),i.push(Li(new ye(.185*t,.135*t,.46*t,12),0,1.25*t,0)),i.push(Li(new ye(.072*t,.072*t,.39*t,10),0,1.42*t,0,0,0,Math.PI*.5));for(let s of[-1,1])i.push(Li(new Gi(.068*t,10,8),s*.2*t,1.41*t,0));i.push(Li(new ye(.052*t,.058*t,.09*t,10),0,1.51*t,0));let n=new Gi(.108*t,12,10);if(n.scale(.92,1.08,.98),i.push(Li(n,0,1.64*t,.01*t)),r==="dj")for(let s of[-1,1]){let o=s*.22*t;i.push(Li(new ye(.048*t,.042*t,.3*t,8),o,1.29*t,.06*t,-.38,0,s*.14)),i.push(Li(new ye(.04*t,.034*t,.29*t,8),o*.82,1.12*t,.22*t,-1.15,0,-s*.18))}else if(r==="performer")i.push(Li(new ye(.048*t,.036*t,.56*t,8),-.23*t,1.16*t,0,.06,0,-.12)),i.push(Li(new ye(.048*t,.04*t,.3*t,8),.23*t,1.32*t,.07*t,-.55,0,.24)),i.push(Li(new ye(.038*t,.032*t,.28*t,8),.16*t,1.48*t,.18*t,-1.05,0,-.38));else for(let s of[-1,1])i.push(Li(new ye(.048*t,.036*t,.58*t,8),s*.23*t,1.15*t,0,.04,0,s*.1));return AM(i)}var Er={dj_booth:"./assets/models/dj_booth.glb",banquet_table_round:"./assets/models/banquet_table_round.glb",table_round:"./assets/models/banquet_table_round.glb",cocktail_table:"./assets/models/cocktail_table.glb",chiavari_chair:"./assets/models/chiavari_chair.glb",chair:"./assets/models/chiavari_chair.glb",pa_column_array:"./assets/models/pa_column_array.glb",pa_sub_stack:"./assets/models/pa_sub_stack.glb",stage_monitor:"./assets/models/stage_monitor.glb",mic_stand:"./assets/models/mic_stand.glb",floral_centerpiece:"./assets/models/floral_centerpiece.glb",chandelier_8arm:"./assets/models/chandelier_8arm.glb",ceremony_arch:"./assets/models/ceremony_arch.glb",person:"./assets/models/person_standing_man.glb",person_standing_man:"./assets/models/person_standing_man.glb",person_standing_woman:"./assets/models/person_standing_woman.glb",person_guest_seated:"./assets/models/person_guest_seated.glb"},kf=new Set(["table_long","table_rect","led_wall","pillar","mirror_ball","stage"]),$l=/^[A-Za-z0-9._-]{1,128}\.(glb|gltf|obj)$/i;function CM(r){let e=(r||"").trim();if(!e||e.includes("..")||e.includes("\\"))return null;if(/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(e)){if(e.startsWith("builtin:")){let i=e.slice(8).trim().toLowerCase();return i in Er?{kind:"builtin",builtinId:i,glbUrl:Er[i]}:kf.has(i)?{kind:"builtin",builtinId:i,glbUrl:null}:null}if(e.startsWith("file:")){let i=e.slice(5).trim();return $l.test(i)?{kind:"external",format:i.toLowerCase().endsWith(".obj")?"obj":"gltf",url:`/api/viz/models/${i}`}:null}return null}if(e.startsWith("upload/")){let i=e.slice(7);return $l.test(i)?{kind:"external",format:i.toLowerCase().endsWith(".obj")?"obj":"gltf",url:`/viz/models/${i}`}:null}if(e.startsWith("/")){if(e.startsWith("//"))return null;if(e.startsWith("/viz/models/")){let i=e.slice(12);return $l.test(i)?{kind:"external",format:i.toLowerCase().endsWith(".obj")?"obj":"gltf",url:e}:null}if(e.startsWith("/api/viz/models/")){let i=e.slice(16);return $l.test(i)?{kind:"external",format:i.toLowerCase().endsWith(".obj")?"obj":"gltf",url:e}:null}return null}let t=e.toLowerCase();return t in Er?{kind:"builtin",builtinId:t,glbUrl:Er[t]}:kf.has(t)?{kind:"builtin",builtinId:t,glbUrl:null}:null}function PM(r){if(!r)return null;if(typeof r=="string"){let e=r.trim();return/^#[0-9a-fA-F]{6}$/.test(e)?new ce(e):null}return Array.isArray(r)&&r.length===3&&Number.isFinite(r[0])&&Number.isFinite(r[1])&&Number.isFinite(r[2])?new ce(He.clamp(r[0],0,1),He.clamp(r[1],0,1),He.clamp(r[2],0,1)):null}function IM(r,e){let t=typeof r=="number"?He.clamp(r,0,1):hf[r]??0;return t<=.02?0:Math.max(2,Math.round(t*(e==="lite"?12:e==="balanced"?26:40)))}function LM(r,e,t){let i=[],n=0;for(let s of t){if(s.intensity<=.05)continue;let o=s.fixture,a=r.x-o.worldPos.x,l=r.y-o.worldPos.y,c=r.z-o.worldPos.z,u=a*o.worldDir.x+l*o.worldDir.y+c*o.worldDir.z;if(u<=.1||u>s.rangeM)continue;let h=a*a+l*l+c*c,d=Math.max(0,h-u*u),f=s.lensRadiusM+Math.tan(Math.min(1.2,s.outerAngleRad))*u+e*1.15;if(d>f*f)continue;let v=Math.sqrt(d),m=He.clamp(1-v/Math.max(f,.05),.15,1),g=1/(1+.04*h),y=Math.min(2.5,s.intensity*.14*m*g);y<=.02||(n+=y,i.push({color:[Math.min(1,s.colorA[0]*1.15+.12),Math.min(1,s.colorA[1]*1.15+.12),Math.min(1,s.colorA[2]*1.15+.12)],weight:y}))}return{totalEnergy:n,colors:i}}function DM(){let t=document.createElement("canvas");t.width=256,t.height=128;let i=t.getContext("2d");i.fillStyle="#181e28",i.fillRect(0,0,256,128);let n=32,s=16,o=256/n,a=128/s;for(let c=0;c<s;c++)for(let u=0;u<n;u++){let h=185+(c*37+u*73)%68;i.fillStyle=`rgb(${h},${Math.min(255,h+6)},${Math.min(255,h+14)})`,i.fillRect(u*o+.8,c*a+.8,o-1.6,a-1.6)}let l=new Bt(t);return l.colorSpace=Ze,l.wrapS=kt,l.wrapT=Ft,l}function FM(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),i=64/2,n=t.createRadialGradient(i,i,0,i,i,i);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.28,"rgba(255,255,255,0.92)"),n.addColorStop(.62,"rgba(220,238,255,0.28)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64);let s=new Bt(e);return s.colorSpace=Ze,s}function NM(r,e,t,i,n){let s=1/0,o=0,a=1,l=0;if(Math.abs(e.x)>1e-5){let c=((e.x>0?t.maxX:t.minX)-r.x)/e.x;c>.1&&c<s&&(s=c,o=e.x>0?-1:1,a=0,l=0)}if(Math.abs(e.y)>1e-5){let c=((e.y>0?t.maxY:t.minY)-r.y)/e.y;c>.1&&c<s&&(s=c,o=0,a=e.y>0?-1:1,l=0)}if(Math.abs(e.z)>1e-5){let c=((e.z>0?t.maxZ:t.minZ)-r.z)/e.z;c>.1&&c<s&&(s=c,o=0,a=0,l=e.z>0?-1:1)}return Number.isFinite(s)?(n.set(o,a,l),i.copy(r).addScaledVector(e,s).addScaledVector(n,.025),!0):!1}var Ro=128,Jl=class{constructor(e){M(this,"group",new Pe);M(this,"effectsGroup",new Pe);M(this,"callbacks");M(this,"gltfLoader",new Xl);M(this,"objLoader",new Kl);M(this,"templateCache",new Map);M(this,"disposables",[]);M(this,"objectsGroup",new Pe);M(this,"crowdGroup",new Pe);M(this,"mirrorBalls",[]);M(this,"sparkleMesh");M(this,"sparkleRays",[]);M(this,"tmpDir",new P);M(this,"tmpPos",new P);M(this,"tmpNorm",new P);M(this,"tmpQuat",new Je);M(this,"tmpScale",new P);M(this,"tmpMat",new Fe);M(this,"tmpCol",new ce);M(this,"zAxis",new P(0,0,1));M(this,"currentObjects",[]);M(this,"crowdDensity","off");M(this,"tier","balanced");M(this,"roomBounds",{minX:-9,maxX:9,minY:0,maxY:4.5,minZ:-12,maxZ:12});M(this,"loadGeneration",0);M(this,"pendingLoads",0);M(this,"loadedExternalCount",0);M(this,"crowdManGeo",null);M(this,"crowdWomanGeo",null);M(this,"crowdLoadStarted",!1);this.callbacks=e,this.group.name="VenueObjectsRoot",this.objectsGroup.name="VenuePlacedObjects",this.crowdGroup.name="VenueInstancedCrowd",this.effectsGroup.name="VenueObjectEffects",this.group.add(this.objectsGroup,this.crowdGroup);let t=Math.PI*(3-Math.sqrt(5));for(let o=0;o<Ro;o++){let a=1-o/(Ro-1)*1.85-.05,l=Math.sqrt(Math.max(.01,1-a*a)),c=t*o,u=new P(Math.cos(c)*l,a,Math.sin(c)*l).normalize();this.sparkleRays.push({dir:u,size:.14+o%5*.035,phase:o*.6180339%1})}let i=new ct(1,1),n=FM(),s=new mt({map:n,color:16777215,transparent:!0,opacity:.92,blending:Wi,depthWrite:!1,side:Et});this.sparkleMesh=new ni(i,s,Ro),this.sparkleMesh.count=0,this.sparkleMesh.visible=!1,this.sparkleMesh.frustumCulled=!1,this.sparkleMesh.renderOrder=22,this.effectsGroup.add(this.sparkleMesh)}getCrowdDensity(){return this.crowdDensity}getObjectCount(){return this.currentObjects.filter(e=>e.visible).length}getCrowdInstanceCount(){let e=0;return this.crowdGroup.traverse(t=>{t instanceof ni&&(e+=t.count)}),e}getMirrorBallCount(){return this.mirrorBalls.length}getActiveSparkleCount(){return this.sparkleMesh.visible?this.sparkleMesh.count:0}getAimableObjects(){return[this.objectsGroup,this.crowdGroup]}getPickableObjects(){return[this.objectsGroup]}getPendingLoads(){return this.pendingLoads}getLoadedExternalCount(){return this.loadedExternalCount}setTier(e,t){let i=this.tier!==e;this.tier=e,this.roomBounds={...t},i&&(this.rebuildCrowd(),this.currentObjects.length>0&&this.loadObjects(this.currentObjects,e,t))}setCrowdDensity(e,t,i){this.crowdDensity=e,this.tier=t,this.roomBounds={...i},this.rebuildCrowd(),this.callbacks.onContentChanged()}loadObjects(e,t,i){this.tier=t,this.roomBounds={...i},this.currentObjects=e.map(o=>({...o,position:[...o.position],rotation:[...o.rotation],scale:[...o.scale]})),this.loadGeneration++;let n=this.loadGeneration;this.pendingLoads=0,this.loadedExternalCount=0,this.clearObjectsOnly();let s=[];for(let o of this.currentObjects){if(!o.visible)continue;let a=CM(o.modelRef);if(!a||this.tier==="lite"&&a.kind==="builtin"&&(a.builtinId==="chiavari_chair"||a.builtinId==="chair"))continue;let l=new Pe;l.name=o.name||o.id,l.userData.venueObjectId=o.id,l.userData.modelRef=o.modelRef,l.position.set(o.position[0],o.position[1],o.position[2]),l.quaternion.set(o.rotation[0],o.rotation[1],o.rotation[2],o.rotation[3]).normalize(),l.scale.set(o.scale[0],o.scale[1],o.scale[2]),this.objectsGroup.add(l);let c=PM(o.color);if(a.kind==="builtin"&&!a.glbUrl)this.buildProceduralBuiltin(a.builtinId,o,l,c,s);else{let u=this.buildFallbackPlaceholder(a.kind==="builtin"?a.builtinId:"custom",c,s);l.add(u);let h=a.kind==="builtin"?a.glbUrl:a.url,d=a.kind==="builtin"?"gltf":a.format,p=a.kind==="builtin"&&a.builtinId.startsWith("person");this.pendingLoads++,this.loadExternalTemplate(h,d).then(f=>{if(n===this.loadGeneration&&(this.pendingLoads=Math.max(0,this.pendingLoads-1)),!f||n!==this.loadGeneration)return;this.loadedExternalCount++,l.remove(u);let v=this.cloneAndPrepareModel(f,c,p);o.preserveModelOrigin||this.groundModelToFloor(v);let m=[];v.traverse(g=>{if(g.userData.venueObjectId=o.id,g instanceof U){let y=Array.isArray(g.material)?g.material:[g.material];for(let S of y)S instanceof ht&&m.push(S)}}),m.length>0&&this.callbacks.onPatchMaterials(m),l.add(v),this.callbacks.onContentChanged()})}}s.length>0&&this.callbacks.onPatchMaterials(s),this.callbacks.onContentChanged()}update(e,t,i){if(this.roomBounds={...i},this.mirrorBalls.length===0){this.sparkleMesh.visible=!1,this.sparkleMesh.count=0;return}let n=this.tier==="lite"?48:this.tier==="balanced"?88:Ro,s=Math.max(12,Math.floor(n/this.mirrorBalls.length)),o=0;for(let a of this.mirrorBalls){a.spinAngle=(a.spinAngle+e*.58)%(Math.PI*2),a.sphereMesh.rotation.y=a.spinAngle,a.sphereMesh.getWorldPosition(a.worldCenter);let l=LM(a.worldCenter,a.radius,t);if(l.totalEnergy<=.04||l.colors.length===0)continue;let c=He.clamp(.55+l.totalEnergy*.65,.4,1.55),u=Math.cos(a.spinAngle),h=Math.sin(a.spinAngle);for(let d=0;d<s&&o<Ro;d++){let p=this.sparkleRays[d%this.sparkleRays.length];if(this.tmpDir.set(p.dir.x*u-p.dir.z*h,p.dir.y,p.dir.x*h+p.dir.z*u),!NM(a.worldCenter,this.tmpDir,this.roomBounds,this.tmpPos,this.tmpNorm))continue;let f=l.colors[d%l.colors.length],v=.7+.3*Math.sin(a.spinAngle*6+p.phase*Math.PI*2),m=p.size*(.85+.25*v);this.tmpQuat.setFromUnitVectors(this.zAxis,this.tmpNorm),this.tmpScale.set(m,m,1),this.tmpMat.compose(this.tmpPos,this.tmpQuat,this.tmpScale),this.sparkleMesh.setMatrixAt(o,this.tmpMat),this.tmpCol.setRGB(f.color[0]*c*v,f.color[1]*c*v,f.color[2]*c*v,Nt),this.sparkleMesh.setColorAt(o,this.tmpCol),o++}}this.sparkleMesh.count=o,this.sparkleMesh.visible=o>0,o>0&&(this.sparkleMesh.instanceMatrix.needsUpdate=!0,this.sparkleMesh.instanceColor&&(this.sparkleMesh.instanceColor.needsUpdate=!0))}dispose(){this.clearObjectsOnly(),this.crowdGroup.clear(),this.crowdManGeo?.dispose(),this.crowdWomanGeo?.dispose(),this.sparkleMesh.geometry.dispose(),this.sparkleMesh.material.dispose()}clearObjectsOnly(){this.objectsGroup.clear(),this.mirrorBalls.length=0;for(let e of this.disposables)e.dispose();this.disposables.length=0,this.sparkleMesh.count=0,this.sparkleMesh.visible=!1}track(e){return this.disposables.push(e),e}buildProceduralBuiltin(e,t,i,n,s){if(e==="mirror_ball"){let a=this.track(new Gi(.28,28,16)),l=this.track(DM()),c=this.track(new ht({color:n??new ce(15791871),map:l,roughness:.08,metalness:.96,flatShading:!0}));s.push(c);let u=new U(a,c);u.name="MirrorBallSphere",u.userData.venueObjectId=t.id,i.add(u);let h=Math.max(.25,this.roomBounds.maxY-t.position[1]-.28),d=this.track(new ye(.012,.012,h,8)),p=this.track(new ye(.07,.085,.14,14)),f=this.track(new ht({color:1975344,roughness:.45,metalness:.75}));s.push(f);let v=new U(d,f);v.position.y=.28+h*.5;let m=new U(p,f);m.position.y=.28+Math.min(h,.28),i.add(v,m);let g=(t.scale[0]+t.scale[1]+t.scale[2])/3;this.mirrorBalls.push({objectId:t.id,sphereMesh:u,worldCenter:new P(...t.position),radius:.28*g,spinAngle:0});return}if(e==="pillar"){let o=Math.max(2.4,this.roomBounds.maxY),a=this.track(new ht({color:n??new ce(4870756),roughness:.62,metalness:.08})),l=this.track(new ht({color:n?n.clone().multiplyScalar(.8):new ce(3159878),roughness:.5,metalness:.18}));s.push(a,l);let c=new U(this.track(new le(.68,.34,.68)),l);c.position.y=.17;let u=new U(this.track(new ye(.26,.28,o-.6,16)),a);u.position.y=o*.5;let h=new U(this.track(new le(.7,.26,.7)),l);h.position.y=o-.13,i.add(c,u,h);return}if(e==="table_long"||e==="table_rect"){let c=this.track(new ht({color:n??new ce(3818066),roughness:.84,metalness:.02})),u=this.track(new ht({color:n?n.clone().offsetHSL(0,0,.06):new ce(5002859),roughness:.68,metalness:.04}));s.push(c,u);let h=new U(this.track(new le(2.44-.06,.76-.05,.9-.06)),c);h.position.y=(.76-.05)*.5;let d=new U(this.track(new le(2.44,.06,.9)),u);d.position.y=.76-.03,i.add(h,d);return}if(e==="led_wall"){let c=this.track(new ht({color:1580068,roughness:.42,metalness:.78})),u=this.track(new ht({color:n??new ce(1450552),emissive:n?n.clone().multiplyScalar(.35):new ce(1322068),emissiveIntensity:.9,roughness:.24,metalness:.15}));s.push(c,u);let h=new U(this.track(new le(4,2.25,.16)),c);h.position.y=2.25*.5;let d=new U(this.track(new ct(4-.1,2.25-.1)),u);d.position.set(0,2.25*.5,-(.16*.5+.005)),d.rotation.y=Math.PI,i.add(h,d);return}if(e==="stage"){let c=this.track(new ht({color:n??new ce(2633275),roughness:.52,metalness:.14})),u=this.track(new ht({color:1448482,roughness:.88,metalness:.02})),h=this.track(new ht({color:10134710,roughness:.34,metalness:.82}));s.push(c,u,h);let d=new U(this.track(new le(6-.06,.45-.04,3-.06)),u);d.position.y=(.45-.04)*.5;let p=new U(this.track(new le(6,.045,3)),c);p.position.y=.45-.0225;let f=new U(this.track(new le(6+.02,.032,.03)),h);f.position.set(0,.45-.016,-(3*.5+.01)),i.add(d,p,f)}}buildFallbackPlaceholder(e,t,i){let n=this.track(new ht({color:t??new ce(3818068),roughness:.72,metalness:.08}));if(i.push(n),e.startsWith("person")){let a=this.track(zn("standing",1.74));return new U(a,n)}if(e==="table_round"||e==="banquet_table_round"){let a=this.track(new ye(.9,.9,.76,20)),l=new U(a,n);return l.position.y=.38,l}if(e==="cocktail_table"){let a=this.track(new ye(.4,.35,1.1,16)),l=new U(a,n);return l.position.y=.55,l}let s=this.track(new le(1.2,1,.8)),o=new U(s,n);return o.position.y=.5,o}loadExternalTemplate(e,t){let i=this.templateCache.get(e);if(i)return i;let n=new Promise(s=>{t==="obj"?this.objLoader.load(e,o=>{o.traverse(a=>{a instanceof U&&(a.geometry.getAttribute("normal")||a.geometry.computeVertexNormals(),a.material=new ht({color:10134712,roughness:.62,metalness:.14}))}),s(o)},void 0,()=>s(null)):this.gltfLoader.load(e,o=>{let a=o.scene||new Pe;a.traverse(l=>{l instanceof U&&!l.geometry.getAttribute("normal")&&l.geometry.computeVertexNormals()}),s(a)},void 0,()=>s(null))});return this.templateCache.set(e,n),n}groundModelToFloor(e){e.updateMatrixWorld(!0);let t=new vi().setFromObject(e);!t.isEmpty()&&Number.isFinite(t.min.y)&&(e.position.y-=t.min.y)}cloneAndPrepareModel(e,t,i){let n=e.clone(!0);return n.traverse(s=>{if(s instanceof U){let o=Array.isArray(s.material)?s.material[0]:s.material,a=o instanceof ht?o.clone():new ht({color:9345453,roughness:.65,metalness:.1});i?(a.color.copy(t??new ce(3094086)),a.roughness=.82,a.metalness=.06):t&&a.color.copy(t),a.userData={...a.userData,sxStagePatched:!1},s.material=a}}),n}ensureCrowdGeometriesLoaded(){if(this.crowdLoadStarted||typeof window>"u")return;this.crowdLoadStarted=!0;let e=t=>{if(!t)return null;let i=null;return t.traverse(n=>{if(!i&&n instanceof U&&n.geometry){let s=n.geometry.clone();s.computeBoundingBox(),s.boundingBox&&s.translate(0,-s.boundingBox.min.y,0),i=s}}),i};Promise.all([this.loadExternalTemplate(Er.person_standing_man,"gltf"),this.loadExternalTemplate(Er.person_standing_woman,"gltf")]).then(([t,i])=>{this.crowdManGeo=e(t),this.crowdWomanGeo=e(i),(this.crowdManGeo||this.crowdWomanGeo)&&(this.rebuildCrowd(),this.callbacks.onContentChanged())})}rebuildCrowd(){this.crowdGroup.clear();let e=IM(this.crowdDensity,this.tier);if(e<=0)return;this.ensureCrowdGeometriesLoaded();let t=this.crowdManGeo??zn("standing",1.78),i=this.crowdWomanGeo??zn("performer",1.66),n=new ht({color:3291466,roughness:.78,metalness:.06});this.callbacks.onPatchMaterials([n]);let s=Math.ceil(e/2),o=Math.floor(e/2),a=new ni(t,n,Math.max(1,s)),l=new ni(i,n,Math.max(1,o));a.name="InstancedCrowdMen",l.name="InstancedCrowdWomen";let c=Math.min(7.6,(this.roomBounds.maxX-this.roomBounds.minX)*.44),u=Math.min(7.4,(this.roomBounds.maxZ-this.roomBounds.minZ)*.34),h=0,d=0,p=new ft;for(let f=0;f<e;f++){let v=((f*.75487766625+.13)%1-.5)*c,m=((f*.56984029099+.29)%1-.5)*u+.35,g=Math.sin(f*2.37)*.55,y=.94+f*19%13*.011;p.position.set(v,0,m),p.rotation.set(0,g,0),p.scale.set(y,y,y),p.updateMatrix(),f%2===0&&h<s?a.setMatrixAt(h++,p.matrix):d<o&&l.setMatrixAt(d++,p.matrix)}a.count=h,l.count=d,a.instanceMatrix.needsUpdate=!0,l.instanceMatrix.needsUpdate=!0,h>0&&this.crowdGroup.add(a),d>0&&this.crowdGroup.add(l)}};var Ql=class extends eo{constructor(e){super(e),this.type=si}parse(e){let o=function(b,C){switch(b){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},h=function(b,C,A){C=C||1024;let F=b.pos,O=-1,I=0,N="",B=String.fromCharCode.apply(null,new Uint16Array(b.subarray(F,F+128)));for(;0>(O=B.indexOf(`
`))&&I<C&&F<b.byteLength;)N+=B,I+=B.length,F+=128,B=String.fromCharCode.apply(null,new Uint16Array(b.subarray(F,F+128)));return-1<O?(A!==!1&&(b.pos+=I+O+1),N+B.slice(0,O)):!1},d=function(b){let C=/^#\?(\S+)/,A=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,O=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},N,B;for((b.pos>=b.byteLength||!(N=h(b)))&&o(1,"no header found"),(B=N.match(C))||o(3,"bad initial token"),I.valid|=1,I.programtype=B[1],I.string+=N+`
`;N=h(b),N!==!1;){if(I.string+=N+`
`,N.charAt(0)==="#"){I.comments+=N+`
`;continue}if((B=N.match(A))&&(I.gamma=parseFloat(B[1])),(B=N.match(L))&&(I.exposure=parseFloat(B[1])),(B=N.match(F))&&(I.valid|=2,I.format=B[1]),(B=N.match(O))&&(I.valid|=4,I.height=parseInt(B[1],10),I.width=parseInt(B[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||o(3,"missing format specifier"),I.valid&4||o(3,"missing image size specifier"),I},p=function(b,C,A){let L=C;if(L<8||L>32767||b[0]!==2||b[1]!==2||b[2]&128)return new Uint8Array(b);L!==(b[2]<<8|b[3])&&o(3,"wrong scanline width");let F=new Uint8Array(4*C*A);F.length||o(4,"unable to allocate buffer space");let O=0,I=0,N=4*L,B=new Uint8Array(4),G=new Uint8Array(N),Z=A;for(;Z>0&&I<b.byteLength;){I+4>b.byteLength&&o(1),B[0]=b[I++],B[1]=b[I++],B[2]=b[I++],B[3]=b[I++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=L)&&o(3,"bad rgbe scanline format");let k=0,W;for(;k<N&&I<b.byteLength;){W=b[I++];let ne=W>128;if(ne&&(W-=128),(W===0||k+W>N)&&o(3,"bad scanline data"),ne){let xe=b[I++];for(let X=0;X<W;X++)G[k++]=xe}else G.set(b.subarray(I,I+W),k),k+=W,I+=W}let K=L;for(let ne=0;ne<K;ne++){let xe=0;F[O]=G[ne+xe],xe+=L,F[O+1]=G[ne+xe],xe+=L,F[O+2]=G[ne+xe],xe+=L,F[O+3]=G[ne+xe],O+=4}Z--}return F},f=function(b,C,A,L){let F=b[C+3],O=Math.pow(2,F-128)/255;A[L+0]=b[C+0]*O,A[L+1]=b[C+1]*O,A[L+2]=b[C+2]*O,A[L+3]=1},v=function(b,C,A,L){let F=b[C+3],O=Math.pow(2,F-128)/255;A[L+0]=$n.toHalfFloat(Math.min(b[C+0]*O,65504)),A[L+1]=$n.toHalfFloat(Math.min(b[C+1]*O,65504)),A[L+2]=$n.toHalfFloat(Math.min(b[C+2]*O,65504)),A[L+3]=$n.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let g=d(m),y=g.width,S=g.height,_=p(m.subarray(m.pos),y,S),T,E,x;switch(this.type){case Jt:x=_.length/4;let b=new Float32Array(x*4);for(let A=0;A<x;A++)f(_,A*4,b,A*4);T=b,E=Jt;break;case si:x=_.length/4;let C=new Uint16Array(x*4);for(let A=0;A<x;A++)v(_,A*4,C,A*4);T=C,E=si;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:S,data:T,header:g.string,gamma:g.gamma,exposure:g.exposure,type:E,colorSpace:Nt,minFilter:Ve,magFilter:Ve,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var ec=class extends Ql{constructor(e){console.warn("RGBELoader has been deprecated. Please use HDRLoader instead."),super(e)}};function zf(r){return r==="lite"?{loadNormalMaps:!1,loadHdri:!1,maxAnisotropy:2}:r==="balanced"?{loadNormalMaps:!0,loadHdri:!0,maxAnisotropy:4}:{loadNormalMaps:!0,loadHdri:!0,maxAnisotropy:8}}var tc=class{constructor(){M(this,"texLoader",new Es);M(this,"rgbeLoader",new ec);M(this,"cache",new Map);M(this,"hdriEnvMap",null);M(this,"hdriRequested",!1)}applyToMaterial(e,t,i,n){if(typeof window>"u"||typeof Image>"u")return;let s=zf(i),o=Math.min(n.anisotropy??s.maxAnisotropy,s.maxAnisotropy),a=`./assets/materials/${t}`,l=(u,h)=>{u.wrapS=kt,u.wrapT=kt,u.repeat.set(n.repeatX,n.repeatY),u.anisotropy=o,u.colorSpace=h?Ze:ln,u.needsUpdate=!0},c=(u,h,d,p)=>{let f=`${t}:${n.repeatX.toFixed(2)}:${n.repeatY.toFixed(2)}`,v=this.cache.get(f);if(v||(v={},this.cache.set(f,v)),v[u]){p(v[u]);return}this.texLoader.load(`${a}/${h}`,m=>{l(m,d),v[u]=m,p(m)},void 0,()=>{})};c("albedo","albedo.webp",!0,u=>{e.map=u,e.needsUpdate=!0}),n.skipArm||c("arm","arm.webp",!1,u=>{e.roughnessMap=u,n.isMetal&&(e.metalnessMap=u),e.needsUpdate=!0}),s.loadNormalMaps?c("normal","normal.webp",!1,u=>{e.normalMap=u;let h=n.normalScale??.55;e.normalScale.set(h,h),e.needsUpdate=!0}):e.normalMap&&(e.normalMap=null,e.needsUpdate=!0)}loadStudioHdri(e,t,i){if(!(!zf(t).loadHdri||typeof window>"u")){if(this.hdriEnvMap){i(this.hdriEnvMap);return}this.hdriRequested||(this.hdriRequested=!0,this.rgbeLoader.setDataType(Jt),this.rgbeLoader.load("./assets/hdri/env_studio_dark.hdr",s=>{try{let o=s.image?.data;if(o instanceof Float32Array){for(let c=0;c<o.length;c+=4){let u=o[c],h=o[c+1],d=o[c+2],p=Math.max(u,h,d);if(p>1.2){let f=(1.2+(p-1.2)/(1+(p-1.2)*.55))/p;o[c]=u*f,o[c+1]=h*f,o[c+2]=d*f}}s.needsUpdate=!0}let a=new rs(e);a.compileEquirectangularShader();let l=a.fromEquirectangular(s);s.dispose(),a.dispose(),this.hdriEnvMap=l.texture,i(this.hdriEnvMap)}catch{s.dispose()}},void 0,()=>{this.hdriRequested=!1}))}}dispose(){for(let e of this.cache.values())e.albedo?.dispose(),e.arm?.dispose(),e.normal?.dispose();this.cache.clear(),this.hdriEnvMap?.dispose(),this.hdriEnvMap=null,this.hdriRequested=!1}};var ic=.3048;function Du(r){let e=new rs(r);e.compileEquirectangularShader();let t=new rn;t.background=new ce(1448742);let i=[],n=[],s=(l,c,u,h,d)=>{let p=new ct(l,c),f=new mt({color:d,side:Et}),v=new U(p,f);v.position.set(u[0],u[1],u[2]),v.rotation.set(h[0],h[1],h[2]),t.add(v),i.push(p),n.push(f)};s(14,2.2,[0,7.5,3.2],[Math.PI*.5,0,0],14477047),s(14,2.2,[0,7.5,-3.2],[Math.PI*.5,0,0],13162736),s(9,5,[-8,3.8,5],[0,Math.PI*.35,0],15785668),s(9,5,[8,4.2,-5],[0,-Math.PI*.65,0],9352422),s(18,18,[0,-5.5,0],[-Math.PI*.5,0,0],2896706);let a=e.fromScene(t,.04).texture;for(let l of i)l.dispose();for(let l of n)l.dispose();return e.dispose(),a}var nc=class{constructor(e){M(this,"group",new Pe);M(this,"stageMaterials",[]);M(this,"shadowCasters",[]);M(this,"sceneVersion",1);M(this,"room");M(this,"trusses",[]);M(this,"tier","balanced");M(this,"ambientLevel",.5);M(this,"setupMode",!1);M(this,"showPeople",!0);M(this,"pbrAssets",new tc);M(this,"pbrBindings",[]);M(this,"baseBounceColor",new ce(3819616));M(this,"baseGroundColor",new ce(2041138));M(this,"smoothBounceColor",new ce(3819616));M(this,"smoothBounceEnergy",0);M(this,"contentGroup",new Pe);M(this,"peopleGroup",new Pe);M(this,"ceilingRiggingGroup",new Pe);M(this,"setupGuidesGroup",new Pe);M(this,"ambientLight");M(this,"fillLight");M(this,"keyLight");M(this,"rimLight");M(this,"ceilingBounceLight");M(this,"disposables",[]);this.room={...e.room},this.group.name="VenueScene",this.contentGroup.name="VenueContent",this.peopleGroup.name="VenuePeople",this.ceilingRiggingGroup.name="VenueCeilingRigging",this.setupGuidesGroup.name="VenueSetupGuides",this.setupGuidesGroup.visible=!1,this.ambientLight=new to(8165058,2041138,.36),this.fillLight=new so(1712690,.11),this.keyLight=new Hn(16772824,.48),this.keyLight.position.set(-10,14,-8),this.rimLight=new Hn(7050444,.3),this.rimLight.position.set(11,10,11),this.ceilingBounceLight=new Hn(3819616,.2),this.ceilingBounceLight.position.set(2,-10,-2),this.group.add(this.ambientLight,this.fillLight,this.keyLight,this.rimLight,this.ceilingBounceLight,this.contentGroup,this.peopleGroup,this.ceilingRiggingGroup,this.setupGuidesGroup),this.rebuild(e)}rebuild(e){this.clearContent(),this.room={...e.room},this.trusses=e.trusses.map(i=>({...i,position:[...i.position],rotation:i.rotation?[...i.rotation]:void 0}));let t=Math.max(this.room.width,this.room.length,14);this.keyLight.position.set(-t*.55,Math.max(8,this.room.height*2.4),-t*.45),this.rimLight.position.set(t*.6,Math.max(7,this.room.height*1.9),t*.55),this.buildRoom(this.room),this.buildTrusses(this.trusses,this.room.height),e.props&&e.props.length>0?this.buildCustomProps(e.props):this.buildDefaultBanquetProps(this.room),this.buildDefaultPeople(e),this.peopleGroup.visible=this.showPeople,this.buildSetupGuides(this.room,this.trusses,e.focusPoints??[]),this.setupGuidesGroup.visible=this.setupMode,this.sceneVersion++}setShowPeople(e){this.showPeople!==e&&(this.showPeople=e,this.peopleGroup.visible=e,this.sceneVersion++)}setSetupMode(e){this.setupMode=e,this.setupGuidesGroup.visible=e}setCeilingRiggingVisible(e){this.ceilingRiggingGroup.visible=e}getRoom(){return this.room}getTrusses(){return this.trusses}getSetupGuidesGroup(){return this.setupGuidesGroup}getAimableObjects(){return this.showPeople?[this.contentGroup,this.peopleGroup]:[this.contentGroup]}getRoomBounds(){return{minX:-this.room.width*.5,maxX:this.room.width*.5,minY:0,maxY:this.room.height,minZ:-this.room.length*.5,maxZ:this.room.length*.5}}setTier(e){this.tier=e;for(let t of this.pbrBindings)this.pbrAssets.applyToMaterial(t.mat,t.id,this.tier,t.opts)}getPbrAssets(){return this.pbrAssets}applyFloorBounce(e,t,i,n,s){let o=Math.max(.001,Math.min(.1,s)),a=1-Math.exp(-o*4.5),l=Math.max(0,Math.min(1,n));this.smoothBounceEnergy+=(l-this.smoothBounceEnergy)*a;let c=this.smoothBounceEnergy*.88,u=this.baseBounceColor.r+(e-this.baseBounceColor.r)*c,h=this.baseBounceColor.g+(t-this.baseBounceColor.g)*c,d=this.baseBounceColor.b+(i-this.baseBounceColor.b)*c;this.smoothBounceColor.r+=(u-this.smoothBounceColor.r)*a,this.smoothBounceColor.g+=(h-this.smoothBounceColor.g)*a,this.smoothBounceColor.b+=(d-this.smoothBounceColor.b)*a,this.ceilingBounceLight.color.copy(this.smoothBounceColor);let p=.08+this.ambientLevel*.16;this.ceilingBounceLight.intensity=p+this.smoothBounceEnergy*.62,this.ambientLight.groundColor.copy(this.baseGroundColor).lerp(this.smoothBounceColor,this.smoothBounceEnergy*.65)}setAmbient(e){let t=Math.max(0,Math.min(1,e));this.ambientLevel=t,this.ambientLight.intensity=.18+t*.44,this.fillLight.intensity=.07+t*.18,this.keyLight.intensity=.2+t*.44,this.rimLight.intensity=.07+t*.14,this.ceilingBounceLight.intensity=.08+t*.16+this.smoothBounceEnergy*.62}dispose(){this.clearContent(),this.pbrAssets.dispose(),this.ambientLight.dispose(),this.fillLight.dispose(),this.keyLight.dispose(),this.rimLight.dispose(),this.ceilingBounceLight.dispose()}clearContent(){this.contentGroup.clear(),this.peopleGroup.clear(),this.ceilingRiggingGroup.clear(),this.setupGuidesGroup.clear();for(let e of this.disposables)e.dispose();this.disposables.length=0,this.pbrBindings.length=0,this.stageMaterials.length=0,this.shadowCasters.length=0}bindPbrMaterial(e,t,i){this.pbrBindings.push({mat:e,id:t,opts:i}),this.pbrAssets.applyToMaterial(e,t,this.tier,i)}track(e){return this.disposables.push(e),e}createStageMaterial(e){let t=this.track(new ht(e));return this.stageMaterials.push(t),t}createFeetGridFloorTexture(){let t=document.createElement("canvas");t.width=512,t.height=512;let i=t.getContext("2d");i.fillStyle="#252a34",i.fillRect(0,0,512,512);let n=512/2;i.fillStyle="rgba(255, 255, 255, 0.014)",i.fillRect(0,0,n,n),i.fillRect(n,n,n,n),i.fillStyle="rgba(0, 0, 0, 0.018)",i.fillRect(n,0,n,n),i.fillRect(0,n,n,n);let s=512/10;i.lineWidth=1;for(let l=1;l<10;l++){let c=Math.round(l*s)+.5,u=l===5;i.strokeStyle=u?"rgba(164, 186, 218, 0.14)":"rgba(150, 172, 204, 0.055)",i.beginPath(),i.moveTo(c,0),i.lineTo(c,512),i.stroke(),i.beginPath(),i.moveTo(0,c),i.lineTo(512,c),i.stroke()}i.strokeStyle="rgba(182, 206, 238, 0.24)",i.lineWidth=2,i.strokeRect(.5,.5,511,511),i.strokeStyle="rgba(205, 224, 248, 0.36)",i.lineWidth=2;let o=10;i.beginPath(),i.moveTo(0,0),i.lineTo(o,0),i.moveTo(0,0),i.lineTo(0,o),i.moveTo(512-o,0),i.lineTo(512,0),i.moveTo(0,512-o),i.lineTo(0,512),i.stroke();let a=this.track(new Bt(t));return a.wrapS=kt,a.wrapT=kt,a.colorSpace=Ze,a.anisotropy=8,a}createFeetGridLinesOnlyTexture(){let t=document.createElement("canvas");t.width=512,t.height=512;let i=t.getContext("2d");i.clearRect(0,0,512,512);let n=512/10;i.lineWidth=1;for(let o=1;o<10;o++){let a=Math.round(o*n)+.5,l=o===5;i.strokeStyle=l?"rgba(170, 194, 226, 0.22)":"rgba(150, 174, 206, 0.09)",i.beginPath(),i.moveTo(a,0),i.lineTo(a,512),i.stroke(),i.beginPath(),i.moveTo(0,a),i.lineTo(512,a),i.stroke()}i.strokeStyle="rgba(190, 214, 244, 0.34)",i.lineWidth=2,i.strokeRect(.5,.5,511,511);let s=this.track(new Bt(t));return s.wrapS=kt,s.wrapT=kt,s.colorSpace=Ze,s.anisotropy=8,s}createDanceFloorTexture(){let t=document.createElement("canvas");t.width=256,t.height=256;let i=t.getContext("2d");i.fillStyle="#1d222c",i.fillRect(0,0,256,256);let n=256/2;i.fillStyle="rgba(255, 255, 255, 0.016)",i.fillRect(0,0,n,n),i.fillRect(n,n,n,n),i.strokeStyle="rgba(140, 162, 194, 0.11)",i.lineWidth=1,i.strokeRect(.5,.5,255,255),i.beginPath(),i.moveTo(n+.5,0),i.lineTo(n+.5,256),i.moveTo(0,n+.5),i.lineTo(256,n+.5),i.stroke();let s=this.track(new Bt(t));return s.wrapS=kt,s.wrapT=kt,s.colorSpace=Ze,s.anisotropy=8,s}createWallTexture(){let i=document.createElement("canvas");i.width=256,i.height=256;let n=i.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,"#2a303d"),s.addColorStop(.68,"#323947"),s.addColorStop(.72,"#272d39"),s.addColorStop(1,"#202530"),n.fillStyle=s,n.fillRect(0,0,256,256);let o=4,a=256/o;n.strokeStyle="rgba(18, 22, 30, 0.28)",n.lineWidth=1.5;for(let u=0;u<o;u++){let h=Math.round(u*a)+.5;n.beginPath(),n.moveTo(h,0),n.lineTo(h,256),n.stroke(),n.strokeStyle="rgba(255, 255, 255, 0.035)",n.beginPath(),n.moveTo(h+2,0),n.lineTo(h+2,256),n.stroke(),n.strokeStyle="rgba(18, 22, 30, 0.28)"}let l=Math.round(256*.7);n.fillStyle="rgba(20, 24, 32, 0.35)",n.fillRect(0,l-3,256,6),n.fillStyle="rgba(210, 224, 245, 0.08)",n.fillRect(0,l-4,256,1.5);let c=this.track(new Bt(i));return c.wrapS=kt,c.wrapT=Ft,c.colorSpace=Ze,c.anisotropy=4,c}createCeilingTexture(){let t=document.createElement("canvas");t.width=256,t.height=256;let i=t.getContext("2d");i.fillStyle="#2d3546",i.fillRect(0,0,256,256);let n=8,s=256/n;for(let a=0;a<n;a++)i.fillStyle=a%2===0?"rgba(255, 255, 255, 0.03)":"rgba(0, 0, 0, 0.06)",i.fillRect(a*s,0,s,256);i.strokeStyle="rgba(14, 18, 26, 0.68)",i.lineWidth=8,i.strokeRect(4,4,248,248),i.strokeStyle="rgba(168, 194, 232, 0.16)",i.lineWidth=1.5,i.strokeRect(10,10,236,236);let o=this.track(new Bt(t));return o.wrapS=kt,o.wrapT=kt,o.colorSpace=Ze,o.anisotropy=4,o}buildFeetScaleRulers(e){let t=Math.round(e.width/ic),i=Math.round(e.length/ic),n=Math.max(t,i)>90?20:10,s=(l,c,u)=>{let p=document.createElement("canvas");p.width=1024,p.height=96;let f=p.getContext("2d");f.clearRect(0,0,1024,96),f.strokeStyle="rgba(176, 200, 232, 0.32)",f.lineWidth=2,f.beginPath(),f.moveTo(8,22),f.lineTo(1016,22),f.stroke();let v=c*.5,m=Math.ceil(-v/n)*n;f.font='600 22px system-ui, -apple-system, "Segoe UI", sans-serif',f.textAlign="center",f.textBaseline="top";for(let E=m;E<=v;E+=n){let b=(E+v)/Math.max(1,c)*1024;if(b<36||b>988)continue;let C=E===0;f.strokeStyle=C?"rgba(163, 230, 53, 0.72)":"rgba(186, 210, 240, 0.48)",f.lineWidth=C?3:2,f.beginPath(),f.moveTo(b,10),f.lineTo(b,34),f.stroke(),f.fillStyle=C?"rgba(190, 242, 100, 0.85)":"rgba(196, 214, 238, 0.65)";let A=C?`0 ft (${c} ft ${u})`:`${E} ft`;f.fillText(A,b,42)}let g=this.track(new Bt(p));g.colorSpace=Ze,g.anisotropy=4;let y=Math.min(.85,Math.max(.42,l*.036)),S=this.track(new ct(l,y)),_=this.track(new mt({map:g,transparent:!0,opacity:.68,depthWrite:!1})),T=new U(S,_);return T.rotation.x=-Math.PI*.5,T.renderOrder=3,T},o=s(e.width,t,"wide");o.position.set(0,.009,-e.length*.5+.55),o.name="FloorScaleX",this.contentGroup.add(o);let a=s(e.length,i,"long");a.rotation.z=-Math.PI*.5,a.position.set(-e.width*.5+.55,.009,0),a.name="FloorScaleZ",this.contentGroup.add(a)}buildRoom(e){let{width:t,length:i,height:n,danceFloorWidth:s,danceFloorLength:o}=e,a=e.danceFloorOffsetX??0,l=e.danceFloorOffsetZ??0,c=10*ic,u=this.createFeetGridFloorTexture(),h=t/c,d=i/c;u.repeat.set(h,d),u.offset.set(.5-h*.5%1,.5-d*.5%1);let p=this.createStageMaterial({color:7107973,map:u,roughness:.96,metalness:.02,envMapIntensity:.22});this.bindPbrMaterial(p,"hall_carpet_dark",{repeatX:Math.max(2,t/2.6),repeatY:Math.max(2,i/2.6),normalScale:.42});let f=this.track(new ct(t,i)),v=new U(f,p);v.rotation.x=-Math.PI*.5,v.name="BanquetFloor",this.contentGroup.add(v);let m=this.createFeetGridLinesOnlyTexture();m.repeat.set(h,d),m.offset.set(.5-h*.5%1,.5-d*.5%1);let g=this.track(new mt({map:m,transparent:!0,opacity:.55,depthWrite:!1})),y=new U(f,g);if(y.rotation.x=-Math.PI*.5,y.position.y=.002,y.renderOrder=1,y.name="FloorGridOverlay",this.contentGroup.add(y),this.buildFeetScaleRulers(e),s>.2&&o>.2){let fe=4*ic,oe=this.createDanceFloorTexture();oe.repeat.set(Math.max(1,s/fe),Math.max(1,o/fe));let se=this.createStageMaterial({color:8818848,map:oe,roughness:.56,metalness:.02,envMapIntensity:.05});this.bindPbrMaterial(se,"dancefloor_black_marble",{repeatX:Math.max(1,s/2.4),repeatY:Math.max(1,o/2.4),normalScale:.22,skipArm:!0});let st=this.track(new ct(s,o)),Ae=new U(st,se);Ae.rotation.x=-Math.PI*.5,Ae.position.set(a,.005,l),Ae.name="DanceFloor",this.contentGroup.add(Ae);let Xe=this.createStageMaterial({color:6445646,roughness:.44,metalness:.58,envMapIntensity:.28}),Ge=.09,qe=.014,Vt=this.track(new le(s+Ge*2,qe,Ge)),Qe=this.track(new le(Ge,qe,o)),at=new U(Vt,Xe);at.position.set(a,qe*.5,l+o*.5+Ge*.5);let lt=new U(Vt,Xe);lt.position.set(a,qe*.5,l-(o*.5+Ge*.5));let ei=new U(Qe,Xe);ei.position.set(a-(s*.5+Ge*.5),qe*.5,l);let Mt=new U(Qe,Xe);Mt.position.set(a+s*.5+Ge*.5,qe*.5,l),this.contentGroup.add(at,lt,ei,Mt)}if(e.stageWidth&&e.stageLength&&e.stageWidth>.3&&e.stageLength>.3){let fe=e.stageHeight&&e.stageHeight>.05?e.stageHeight:.45,oe=e.stageOffsetZ??i*.5-e.stageLength*.5-.15,se=this.buildStageDeck(e.stageWidth,fe,e.stageLength);se.position.set(0,0,oe),se.name="RoomStage",this.contentGroup.add(se),this.shadowCasters.push(se)}let S=this.createWallTexture();S.repeat.set(Math.max(2,Math.round(t/3.2)),1);let _=this.createStageMaterial({color:8292504,map:S,roughness:.96,metalness:.02,envMapIntensity:.22});this.bindPbrMaterial(_,"wall_acoustic_fabric",{repeatX:Math.max(2,t/2.8),repeatY:Math.max(1,n/2.2),normalScale:.45});let T=this.createWallTexture();T.repeat.set(Math.max(2,Math.round(i/3.2)),1);let E=this.createStageMaterial({color:8292504,map:T,roughness:.96,metalness:.02,envMapIntensity:.22});this.bindPbrMaterial(E,"wall_acoustic_fabric",{repeatX:Math.max(2,i/2.8),repeatY:Math.max(1,n/2.2),normalScale:.45});let x=this.track(new ct(t,n)),b=new U(x,_);b.position.set(0,n*.5,i*.5),b.rotation.y=Math.PI,b.name="FrontWall";let C=new U(x,_);C.position.set(0,n*.5,-i*.5),C.name="BackWall";let A=this.track(new ct(i,n)),L=new U(A,E);L.position.set(-t*.5,n*.5,0),L.rotation.y=Math.PI*.5,L.name="LeftWall";let F=new U(A,E);F.position.set(t*.5,n*.5,0),F.rotation.y=-Math.PI*.5,F.name="RightWall",this.contentGroup.add(b,C,L,F);let O=this.createStageMaterial({color:1909292,roughness:.52,metalness:.22}),I=.14,N=.045,B=this.track(new le(t,I,N)),G=this.track(new le(N,I,i)),Z=fe=>{let oe=new U(B,O);oe.position.set(0,fe,i*.5-N*.5);let se=new U(B,O);se.position.set(0,fe,-i*.5+N*.5);let st=new U(G,O);st.position.set(-t*.5+N*.5,fe,0);let Ae=new U(G,O);Ae.position.set(t*.5-N*.5,fe,0),this.contentGroup.add(oe,se,st,Ae)};Z(I*.5),Z(n-I*.5);let k=this.createStageMaterial({color:4739168,roughness:.66,metalness:.06}),W=this.track(new le(.18,n,.34)),K=this.track(new le(.24,.26,.42)),ne=Math.max(2,Math.min(8,Math.round(i/4.8)));for(let fe=0;fe<ne;fe++){let oe=ne===1?.5:fe/(ne-1),se=-i*.4+oe*(i*.8),st=new U(W,k);st.position.set(-t*.5+.09,n*.5,se);let Ae=new U(K,O);Ae.position.set(-t*.5+.12,.13,se);let Xe=new U(W,k);Xe.position.set(t*.5-.09,n*.5,se);let Ge=new U(K,O);Ge.position.set(t*.5-.12,.13,se),this.contentGroup.add(st,Ae,Xe,Ge),this.shadowCasters.push(st,Xe)}let xe=this.createCeilingTexture();xe.repeat.set(Math.max(2,Math.round(t/3)),Math.max(2,Math.round(i/3)));let X=this.createStageMaterial({color:1580584,map:xe,roughness:.92,metalness:.08,envMapIntensity:.08});this.bindPbrMaterial(X,"ceiling_corrugated",{repeatX:Math.max(3,t/2.4),repeatY:Math.max(3,i/2.4),normalScale:.42,skipArm:!0});let re=this.track(new ct(t,i)),_e=new U(re,X);_e.position.y=n,_e.rotation.x=Math.PI*.5,_e.name="Ceiling",this.contentGroup.add(_e),this.buildCeilingRigging(e)}buildCeilingRigging(e){let{width:t,length:i,height:n}=e;if(n<2.2)return;let s=this.createStageMaterial({color:3423567,roughness:.44,metalness:.58}),o=this.createStageMaterial({color:5003373,roughness:.34,metalness:.74}),a=new ft,l=Math.max(3,Math.min(10,Math.round(i/4.2))),c=.16,u=.11,h=this.track(new le(t-.12,c,u)),d=new ni(h,s,l);for(let g=0;g<l;g++){let y=(g+.5)/l,S=-i*.5+y*i;a.position.set(0,n-c*.5-.01,S),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),d.setMatrixAt(g,a.matrix)}d.instanceMatrix.needsUpdate=!0,d.name="CeilingGirders",this.ceilingRiggingGroup.add(d);let p=Math.max(4,Math.min(12,Math.round(t/3))),f=.026,v=this.track(new ye(f,f,i-.16,8,1));v.rotateX(Math.PI*.5);let m=new ni(v,o,p);for(let g=0;g<p;g++){let y=(g+.5)/p,S=-t*.5+y*t;a.position.set(S,n-c-f-.01,0),a.rotation.set(0,0,0),a.scale.set(1,1,1),a.updateMatrix(),m.setMatrixAt(g,a.matrix)}m.instanceMatrix.needsUpdate=!0,m.name="CeilingRiggingGrid",this.ceilingRiggingGroup.add(m)}buildTrusses(e,t){let i=this.createStageMaterial({color:13950184,roughness:.34,metalness:.86});this.bindPbrMaterial(i,"metal_truss_aluminum",{repeatX:4,repeatY:1,normalScale:.35,isMetal:!0});let n=this.createStageMaterial({color:10135224,roughness:.32,metalness:.86}),s=this.createStageMaterial({color:2501686,roughness:.48,metalness:.65});for(let o of e){let a=o.kind==="pipe"?this.createRiggingPipeMesh(o,i,s,t):this.createBoxTrussMesh(o,i,n,s,t);a.name=o.name,this.contentGroup.add(a),this.shadowCasters.push(a)}}createRiggingPipeMesh(e,t,i,n){let s=new Pe;s.position.set(e.position[0],e.position[1],e.position[2]);let o=new Pe;e.rotation&&o.quaternion.set(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]);let a=Math.max(.5,e.length),l=.025,c=this.track(new ye(l,l,a,10,1));e.orientation==="x"?c.rotateZ(Math.PI*.5):e.orientation==="z"&&c.rotateX(Math.PI*.5);let u=new U(c,t);o.add(u);let h=this.track(new ye(l*1.15,l*1.15,.03,10,1));e.orientation==="x"?h.rotateZ(Math.PI*.5):e.orientation==="z"&&h.rotateX(Math.PI*.5);for(let d of[-1,1]){let p=new U(h,i);e.orientation==="x"?p.position.x=d*a*.5:e.orientation==="z"?p.position.z=d*a*.5:p.position.y=d*a*.5,o.add(p)}return s.add(o),e.orientation!=="vertical"&&this.addWorldHoistDrops(s,e,.03,i,n,!1),s}createBoxTrussMesh(e,t,i,n,s){let o=new Pe;o.position.set(e.position[0],e.position[1],e.position[2]);let a=new Pe;e.rotation&&a.quaternion.set(e.rotation[0],e.rotation[1],e.rotation[2],e.rotation[3]);let l=Math.max(.18,e.size),c=l*.5,u=Math.max(.018,Math.min(.028,l*.082)),h=u*.48,d=Math.max(.5,e.length),p=new Pe,f=this.track(new ye(u,u,d,8,1));f.rotateZ(Math.PI*.5);let v=[[-c,-c],[-c,c],[c,-c],[c,c]];for(let[k,W]of v){let K=new U(f,t);K.position.set(0,k,W),p.add(K)}let m=Math.max(4,Math.round(d/(l*1.12))),g=d/m,y=Math.hypot(g,l),S=this.track(new ye(h,h,y,6,1)),_=new ni(S,t,m*4),T=Math.max(1,Math.round(d/2)),E=[];for(let k=0;k<=T;k++)E.push(-d*.5+k/T*d);let x=this.track(new ye(h*1.12,h*1.12,l,6,1)),b=new ni(x,t,E.length*4),C=new ft,A=new P,L=new P,F=new P,O=new P,I=new P(0,1,0),N=new Je,B=0;for(let k=0;k<m;k++){let W=-d*.5+k*g,K=W+g,ne=k%2===0,xe=[[A.set(W,c,ne?-c:c).clone(),L.set(K,c,ne?c:-c).clone()],[A.set(W,-c,ne?c:-c).clone(),L.set(K,-c,ne?-c:c).clone()],[A.set(W,ne?-c:c,c).clone(),L.set(K,ne?c:-c,c).clone()],[A.set(W,ne?c:-c,-c).clone(),L.set(K,ne?-c:c,-c).clone()]];for(let[X,re]of xe)F.addVectors(X,re).multiplyScalar(.5),O.subVectors(re,X).normalize(),N.setFromUnitVectors(I,O),C.position.copy(F),C.quaternion.copy(N),C.scale.set(1,1,1),C.updateMatrix(),_.setMatrixAt(B++,C.matrix)}_.instanceMatrix.needsUpdate=!0,p.add(_);let G=0,Z=[[new P(0,c,-c),new P(0,c,c)],[new P(0,-c,-c),new P(0,-c,c)],[new P(0,-c,c),new P(0,c,c)],[new P(0,-c,-c),new P(0,c,-c)]];for(let k of E)for(let[W,K]of Z)F.addVectors(W,K).multiplyScalar(.5),F.x=k,O.subVectors(K,W).normalize(),N.setFromUnitVectors(I,O),C.position.copy(F),C.quaternion.copy(N),C.scale.set(1,1,1),C.updateMatrix(),b.setMatrixAt(G++,C.matrix);if(b.instanceMatrix.needsUpdate=!0,p.add(b),E.length>0){let k=this.track(new ye(u*1.28,u*1.28,.075,8,1));k.rotateZ(Math.PI*.5);let W=new ni(k,i,E.length*4),K=0;for(let ne of E)for(let[xe,X]of v)C.position.set(ne,xe,X),C.quaternion.identity(),C.scale.set(1,1,1),C.updateMatrix(),W.setMatrixAt(K++,C.matrix);W.instanceMatrix.needsUpdate=!0,p.add(W)}if(e.orientation==="z")p.rotation.y=Math.PI*.5;else if(e.orientation==="vertical"){p.rotation.z=Math.PI*.5;let k=this.track(new le(.74,.028,.74)),W=new U(k,n);W.position.set(0,-d*.5+.014,0);let K=this.track(new le(.76,.01,.76)),ne=new U(K,i);ne.position.set(0,-d*.5+.005,0);let xe=this.track(new le(.38,.022,.38)),X=new U(xe,n);X.position.set(0,d*.5+.011,0),a.add(W,ne,X)}return a.add(p),o.add(a),e.orientation!=="vertical"&&this.addWorldHoistDrops(o,e,c,n,s,!0),o}addWorldHoistDrops(e,t,i,n,s,o){let a=Math.max(.08,s-(t.position[1]+i));if(a<=.09)return;let l=Math.max(.5,t.length),c=t.orientation==="z"?new P(0,0,1):new P(1,0,0);if(t.rotation){let p=new Je(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);c.applyQuaternion(p)}let u=this.track(new ye(.008,.008,a,6,1)),h=o?this.track(new ye(.065,.065,.22,8,1)):null,d=l>=7?[-.42,0,.42]:[-.36,.36];for(let p of d){let f=c.clone().multiplyScalar(p*l),v=new U(u,n);if(v.position.set(f.x,i+a*.5+f.y,f.z),e.add(v),h&&a>.35){let m=new U(h,n);m.position.set(f.x,i+.14+f.y,f.z),e.add(m)}}}buildStageDeck(e,t,i){let n=new Pe,s=this.createStageMaterial({color:2369586,roughness:.58,metalness:.08}),o=this.createStageMaterial({color:2501430,roughness:.92,metalness:.02});this.bindPbrMaterial(o,"fabric_stage_velvet",{repeatX:Math.max(2,e/1.4),repeatY:1,normalScale:.55});let a=this.createStageMaterial({color:10135226,roughness:.28,metalness:.82}),l=Math.min(.11,t*.35),c=Math.max(.02,t-l),u=this.track(new le(e-.06,c,i-.06)),h=new U(u,o);h.position.y=c*.5,n.add(h);let d=this.track(new le(e,l,i)),p=new U(d,s);p.position.y=t-l*.5,n.add(p);let f=Math.min(.055,l*.65),v=.024,m=this.track(new le(e+v*2,f,v)),g=this.track(new le(v,f,i)),y=new U(m,a);y.position.set(0,t-f*.5,-i*.5-v*.5);let S=new U(m,a);S.position.set(0,t-f*.5,i*.5+v*.5);let _=new U(g,a);_.position.set(-e*.5-v*.5,t-f*.5,0);let T=new U(g,a);if(T.position.set(e*.5+v*.5,t-f*.5,0),n.add(y,S,_,T),t>=.32&&e>=2.2){let E=t>=.65?3:2,x=Math.min(1.6,e*.28),b=.3;for(let C=0;C<E;C++){let A=t*((E-C)/(E+1)),L=this.track(new le(x,A,b)),F=new U(L,s);F.position.set(0,A*.5,-i*.5-b*(C+.5));let O=this.track(new le(x+.01,.022,.022)),I=new U(O,a);I.position.set(0,A-.011,-i*.5-b*(C+1)),n.add(F,I)}}return n}buildDjBooth(e,t,i,n){let s=new Pe,o=this.createStageMaterial({color:1975086,roughness:.46,metalness:.18}),a=this.createStageMaterial({color:2896706,roughness:.32,metalness:.32}),l=this.createStageMaterial({color:9082797,roughness:.26,metalness:.78}),c=this.track(new mt({color:6058900})),u=Math.max(.4,t-.06),h=this.track(new le(e,u,i)),d=new U(h,o);d.position.y=u*.5,s.add(d);let p=Math.max(4,Math.min(10,Math.round(e*2.5))),f=this.track(new le(.04,u*.76,.025));for(let x=0;x<p;x++){let b=p===1?.5:x/(p-1),C=-(e*.42)+b*(e*.84),A=new U(f,a);A.position.set(C,u*.48,-i*.5-.01),s.add(A)}let v=this.track(new le(e+.12,.06,i+.1)),m=new U(v,a);m.position.y=u+.03,s.add(m);let g=this.track(new le(e*.92,.036,.03)),y=new U(g,l);y.position.set(0,u-.08,-i*.5-.015),s.add(y);let S=this.track(new le(e*.88,.014,.015)),_=new U(S,c);_.position.set(0,u-.01,-i*.5-.01),s.add(_);let T=this.track(new le(Math.min(1.1,e*.42),.055,Math.min(.45,i*.5))),E=new U(T,o);if(E.position.set(0,u+.085,.02),s.add(E),n){let x=e*.5+.72,b=this.track(new le(.52,.62,.56)),C=this.track(new ye(.018,.018,.75,8,1)),A=this.track(new le(.38,.62,.36)),L=this.track(new le(.34,.54,.02)),F=this.createStageMaterial({color:3291463,roughness:.42,metalness:.62});for(let O of[-1,1]){let I=O*x,N=new U(b,o);N.position.set(I,.31,.04);let B=new U(C,l);B.position.set(I,.62+.375,.04);let G=new U(A,o);G.position.set(I,.62+.75+.31,.04);let Z=new U(L,F);Z.position.set(I,.62+.75+.31,.04-.185),s.add(N,B,G,Z)}}return s}buildTable(e,t,i,n,s,o){let a=new Pe;if(e){let l=t*.5,c=this.track(new ye(l*.94,l*1,i-.04,22,1)),u=new U(c,s);u.position.y=(i-.04)*.5;let h=this.track(new ye(l,l*.98,.05,22,1)),d=new U(h,o);d.position.y=i-.025,a.add(u,d)}else{let l=this.track(new le(t-.04,i-.04,n-.04)),c=new U(l,s);c.position.y=(i-.04)*.5;let u=this.track(new le(t,.05,n)),h=new U(u,o);h.position.y=i-.025,a.add(c,h)}return a}buildCustomProps(e){let t=this.createStageMaterial({color:2238258,roughness:.48,metalness:.18}),i=this.createStageMaterial({color:5002340,roughness:.84,metalness:.02}),n=this.createStageMaterial({color:6055288,roughness:.72,metalness:.04});for(let s of e){let o;if(s.kind==="stage")o=this.buildStageDeck(s.width,s.height,s.depth),o.position.set(s.position[0],s.position[1],s.position[2]);else if(s.kind==="dj_booth")o=this.buildDjBooth(s.width,s.height,s.depth,!1),o.position.set(s.position[0],s.position[1],s.position[2]);else if(s.kind==="table_round"||s.kind==="table_rect")o=this.buildTable(s.kind==="table_round",s.width,s.height,s.depth,i,n),o.position.set(s.position[0],s.position[1],s.position[2]);else if(s.kind==="person"){let a=this.createStageMaterial({color:3554895,roughness:.72,metalness:.08}),l=this.track(zn("standing",s.height>.6?s.height:1.75)),c=new U(l,a);c.position.set(s.position[0],s.position[1],s.position[2]),o=c}else{let a=this.track(new le(s.width,s.height,s.depth)),l=new U(a,t);l.position.set(s.position[0],s.position[1]+s.height*.5,s.position[2]),o=l}s.rotationY&&(o.rotation.y=s.rotationY),o.name=s.name,s.kind==="person"?this.peopleGroup.add(o):this.contentGroup.add(o),this.shadowCasters.push(o)}}buildDefaultPeople(e){if((e.props??[]).some(y=>y.kind==="person"))return;let i=e.room;if(i.width<5||i.length<6)return;let n=this.createStageMaterial({color:3489102,roughness:.68,metalness:.08}),s=this.track(zn("dj",1.78)),o=this.track(zn("performer",1.74)),a=this.track(zn("standing",1.72)),l=(e.props??[]).find(y=>y.kind==="dj_booth"),c=i.stageHeight??.36,u=i.stageLength??Math.min(3.4,Math.max(2,i.length*.14)),h=i.stageOffsetZ??i.length*.5-u*.5-.18,d=l?l.position[0]:0,p=l?l.position[1]:i.length>=10&&i.width>=6?c:0,f=l?l.position[2]+Math.max(.55,l.depth*.55):h+.52;if(f<i.length*.5-.35){let y=new U(s,n);y.name="PersonDJ",y.position.set(d,p,f),y.rotation.y=Math.PI,this.peopleGroup.add(y),this.shadowCasters.push(y)}let v=i.danceFloorOffsetX??0,m=i.danceFloorOffsetZ??0,g=[{name:"PersonPerformer",geo:o,x:v-1.35,y:0,z:m+1.45,rotY:-.35},{name:"PersonGuestL",geo:a,x:v+1.55,y:0,z:m+.75,rotY:.45},{name:"PersonGuestC",geo:a,x:v-.25,y:0,z:m-1.15,rotY:.15}];for(let y of g){if(Math.abs(y.x)>i.width*.5-.8||Math.abs(y.z)>i.length*.5-.8)continue;let S=new U(y.geo,n);S.name=y.name,S.position.set(y.x,y.y,y.z),S.rotation.y=y.rotY,this.peopleGroup.add(S),this.shadowCasters.push(S)}}buildDefaultBanquetProps(e){let t=e.length*.5,i=!!(e.stageWidth&&e.stageLength),n=.36,s=Math.min(3.4,Math.max(2,e.length*.14)),o=Math.min(9.6,Math.max(4.4,e.width*.48)),a=t-s*.5-.18,l=0;if(!i&&e.length>=10&&e.width>=6){let f=this.buildStageDeck(o,n,s);f.position.set(0,0,a),f.name="DefaultStage",this.contentGroup.add(f),this.shadowCasters.push(f),l=n}let c=this.buildDjBooth(2.9,1.12,.92,!0);c.name="DjBooth",c.position.set(0,l,a-.12),this.contentGroup.add(c),this.shadowCasters.push(c);let u=this.createStageMaterial({color:2501688,roughness:.84,metalness:.02}),h=this.createStageMaterial({color:3357514,roughness:.72,metalness:.04}),d=Math.max(e.danceFloorWidth*.5+1.8,e.width*.36),p=[[-d,-4.5],[-d,1.5],[d,-4.5],[d,1.5]];for(let[f,v]of p){if(Math.abs(f)>e.width*.5-1.2||Math.abs(v)>e.length*.5-2.2)continue;let m=this.buildTable(!0,1.68,.76,1.68,u,h);m.position.set(f,0,v),this.contentGroup.add(m),this.shadowCasters.push(m)}if(e.length>=16){let f=this.buildTable(!1,2,.78,.82,u,h);f.position.set(0,0,-Math.min(7.8,e.length*.35)),this.contentGroup.add(f),this.shadowCasters.push(f)}}buildSetupGuides(e,t,i){let n=Math.ceil(Math.max(e.width,e.length)),s=new oo(n,n,8702998,3162202);s.position.y=.016,this.setupGuidesGroup.add(s);let o=this.track(new mt({color:10741301,side:Et})),a=this.track(new ct(.14,1.6)),l=new U(a,o);l.rotation.x=-Math.PI*.5,l.position.set(0,.022,.8);let c=this.track(new Pn(.28,.55,3));c.rotateX(Math.PI*.5);let u=new U(c,o);u.position.set(0,.026,1.85),this.setupGuidesGroup.add(l,u);let h=this.track(new zt({color:3718648,transparent:!0,opacity:.8}));for(let d of t){if(d.orientation==="vertical")continue;let p=d.length*.5,f=d.orientation==="x"?new P(p,0,0):new P(0,0,p);d.rotation&&f.applyQuaternion(new Je(d.rotation[0],d.rotation[1],d.rotation[2],d.rotation[3]));let v=new P(d.position[0],d.position[1]-d.size*.5,d.position[2]),m=[v.clone().sub(f),v.clone().add(f)],g=this.track(new $e().setFromPoints(m));this.setupGuidesGroup.add(new Yt(g,h))}if(i.length>0){let d=this.track(new _s(.18,.24,18)),p=this.track(new mt({color:16096779,side:Et}));for(let f of i){let v=new U(d,p);v.rotation.x=-Math.PI*.5,v.position.set(f.position[0],f.position[1]+.022,f.position[2]),this.setupGuidesGroup.add(v)}}}};var BM=1e4,sc=class{constructor(e){M(this,"callbacks");M(this,"socket",null);M(this,"heartbeatTimer",null);M(this,"active",!0);M(this,"wantsStream",!1);M(this,"closedManually",!1);M(this,"activeGeneration",null);M(this,"activePatchRevision",null);M(this,"latestSnapshot",null);M(this,"lastFrameReceivedMs",0);M(this,"currentSource","player");M(this,"lastClockMs",0);this.callbacks=e}getLastFrameAgeMs(){return this.lastFrameReceivedMs===0?-1:Math.max(0,Math.round(performance.now()-this.lastFrameReceivedMs))}getSourceName(){return this.currentSource}getActiveGeneration(){return this.activeGeneration}getLastClockMs(){return this.lastClockMs}isConnected(){return this.socket!==null&&this.socket.readyState===WebSocket.OPEN}open(e){if(this.closeSocketOnly(!0),this.wantsStream=!0,this.closedManually=!1,!this.active)return;let t;try{let n=new URL(e,window.location.origin);if(window.location.origin&&window.location.origin!=="null"&&n.origin!==window.location.origin){this.callbacks.onError("Rejected cross-origin visualiser stream path");return}n.protocol=n.protocol==="https:"?"wss:":"ws:",t=n.toString()}catch{this.callbacks.onError("Invalid visualiser stream path");return}this.callbacks.onStatus("connecting",this.currentSource);let i=new WebSocket(t);i.binaryType="arraybuffer",this.socket=i,i.onopen=()=>{this.socket===i&&(this.callbacks.onStatus("connected",this.currentSource),this.startHeartbeat())},i.onmessage=n=>{this.socket===i&&(n.data instanceof ArrayBuffer?this.handleBinarySnapshot(n.data):typeof n.data=="string"&&this.handleTextMessage(n.data))},i.onerror=()=>{this.socket===i&&this.callbacks.onError("Visualiser stream connection error")},i.onclose=()=>{this.socket===i&&(this.stopHeartbeat(),this.socket=null,this.callbacks.onStatus("disconnected",this.currentSource),!this.closedManually&&this.active&&this.wantsStream&&this.callbacks.onTicketNeeded())}}close(){this.wantsStream=!1,this.closeSocketOnly(!0),this.callbacks.onStatus("disconnected",this.currentSource)}setActive(e){this.active!==e&&(this.active=e,e?this.wantsStream&&!this.socket&&this.callbacks.onTicketNeeded():this.closeSocketOnly(!0))}takeLatestSnapshot(){let e=this.latestSnapshot;return e?(this.latestSnapshot=null,e):null}closeSocketOnly(e){if(this.closedManually=e,this.stopHeartbeat(),this.latestSnapshot=null,this.socket){let t=this.socket;this.socket=null;try{t.close()}catch{}}}startHeartbeat(){this.stopHeartbeat(),this.heartbeatTimer=window.setInterval(()=>{this.active&&this.socket&&this.socket.readyState===WebSocket.OPEN&&this.sendJson({type:"ping"})},BM)}stopHeartbeat(){this.heartbeatTimer!==null&&(window.clearInterval(this.heartbeatTimer),this.heartbeatTimer=null)}handleTextMessage(e){let t;try{t=JSON.parse(e)}catch{this.callbacks.onError("Malformed JSON control frame on stream");return}let i=t.type;if(i==="hello"){typeof t.source=="string"&&(this.currentSource=t.source),this.callbacks.onStatus("connected",this.currentSource);return}if(i==="scene"&&t.version===1&&t.scene){let n=t;this.activeGeneration=n.generation,this.activePatchRevision=n.patchRevision,this.latestSnapshot=null,this.callbacks.onScene(n),this.sendJson({type:"scene.ack",generation:n.generation,patchRevision:n.patchRevision});return}if(i==="status"){let n=t.state,s=typeof t.message=="string"?t.message:void 0;if(typeof t.source=="string"&&t.source.length>0)this.currentSource=t.source;else if(s){let o=s.toLowerCase();o.startsWith("sacn")||o.includes("waiting for sacn")?this.currentSource="sacn":o.startsWith("art-net")||o.startsWith("artnet")||o.includes("waiting for art-net")?this.currentSource="artnet":o.startsWith("sx player")&&(this.currentSource="player")}(n==="idle"||n==="live"||n==="patchMismatch"||n==="outputLost")&&this.callbacks.onStatus(n,this.currentSource,s);return}i==="error"&&typeof t.message=="string"&&this.callbacks.onError(t.message)}handleBinarySnapshot(e){if(!this.active)return;let t=ff(e);if(!t){this.callbacks.onError("Malformed binary visualiser snapshot");return}this.activeGeneration===null||t.header.generation!==this.activeGeneration||this.activePatchRevision!==null&&t.header.patchRevision!==this.activePatchRevision||(this.latestSnapshot=t,this.lastClockMs=t.header.clockMs,this.lastFrameReceivedMs=performance.now(),this.sendJson({type:"frame.ack",generation:t.header.generation,sequence:t.header.sequence}))}sendJson(e){if(!(!this.socket||this.socket.readyState!==WebSocket.OPEN))try{this.socket.send(JSON.stringify(e))}catch{}}};var Fu=3.2808399;function Gf(r,e,t,i=540,n=270){let s=t[0]-r[0],o=t[1]-r[1],a=t[2]-r[2];if(Math.hypot(s,o,a)<1e-5)return{panRad:0,tiltRad:0,panDeg:0,tiltDeg:0,inRange:!0};let c=new Je(-e[0],-e[1],-e[2],e[3]).normalize(),u=new P(s,o,a).applyQuaternion(c),h=Math.hypot(u.x,u.z),d=h<1e-6?0:Math.atan2(u.x,u.z)*180/Math.PI,p=Math.atan2(h,-u.y)*180/Math.PI,f=d>0?d-180:d+180,v=-p,m=Math.max(1,i*.5),g=Math.max(1,n*.5),y=(E,x)=>Math.abs(E)<=m+.001&&Math.abs(x)<=g+.001,S=d,_=p,T=y(d,p);return y(f,v)&&(!T||Math.abs(f)<Math.abs(d))&&(S=f,_=v,T=!0),T||(S=Math.max(-m,Math.min(m,S)),_=Math.max(-g,Math.min(g,_))),{panRad:S*Math.PI/180,tiltRad:_*Math.PI/180,panDeg:S,tiltDeg:_,inRange:T}}function HM(r,e){let t=r.toLowerCase();return t.includes("floor")?"floor":t.includes("stage")?"stage":t.includes("wall")||t.includes("pilaster")?"wall":t.includes("ceiling")?"ceiling":t.includes("truss")||t.includes("totem")||t.includes("pipe")?"structure":t.includes("booth")||t.includes("table")||t.includes("speaker")?"prop":e[1]>.72?"floor":e[1]<-.72?"ceiling":"wall"}var rc=class{constructor(e,t,i,n){M(this,"group",new Pe);M(this,"canvas");M(this,"camera");M(this,"callbacks");M(this,"readoutEl");M(this,"raycaster",new On);M(this,"ndc",new Re);M(this,"reticleGroup",new Pe);M(this,"outerRing");M(this,"dropLine");M(this,"dropPositions",new Float32Array(6));M(this,"guideLines");M(this,"guidePositions",new Float32Array(384));M(this,"tmpNormMat",new We);M(this,"tmpNormal",new P);M(this,"tmpUp",new P(0,0,1));M(this,"tmpQuat",new Je);M(this,"enabled",!1);M(this,"activeTarget",null);M(this,"activeSurface","floor");M(this,"activePointerIds",new Set);M(this,"downPointerId",null);M(this,"downX",0);M(this,"downY",0);M(this,"hadMultiTouch",!1);M(this,"pulseTime",0);M(this,"onDownBound");M(this,"onUpBound");M(this,"onCancelBound");this.canvas=e,this.camera=t,this.readoutEl=i,this.callbacks=n,this.group.name="AimToolGroup";let s=new mt({color:10741301,transparent:!0,opacity:.92,side:Et,depthTest:!1}),o=new mt({color:16252647,transparent:!0,opacity:.95,side:Et,depthTest:!1});this.outerRing=new U(new _s(.16,.21,32),s);let a=new U(new Kr(.036,16),o),l=new Float32Array([-.32,0,0,-.1,0,0,.1,0,0,.32,0,0,0,-.32,0,0,-.1,0,0,.1,0,0,.32,0]),c=new $e;c.setAttribute("position",new vt(l,3));let u=new zt({color:10741301,transparent:!0,opacity:.92,depthTest:!1}),h=new yi(c,u);this.reticleGroup.add(this.outerRing,a,h),this.reticleGroup.renderOrder=998,this.reticleGroup.visible=!1,this.group.add(this.reticleGroup);let d=new $e;d.setAttribute("position",new vt(this.dropPositions,3));let p=new zt({color:10741301,transparent:!0,opacity:.45,depthTest:!0});this.dropLine=new Yt(d,p),this.dropLine.visible=!1,this.group.add(this.dropLine);let f=new $e;f.setAttribute("position",new vt(this.guidePositions,3));let v=new zt({color:12513892,transparent:!0,opacity:.38,depthTest:!0});this.guideLines=new yi(f,v),this.guideLines.frustumCulled=!1,this.guideLines.visible=!1,this.group.add(this.guideLines),this.onDownBound=m=>this.handlePointerDown(m),this.onUpBound=m=>this.handlePointerUp(m),this.onCancelBound=m=>this.handlePointerCancel(m),this.canvas.addEventListener("pointerdown",this.onDownBound),this.canvas.addEventListener("pointerup",this.onUpBound),this.canvas.addEventListener("pointercancel",this.onCancelBound)}setEnabled(e){this.enabled=e,this.canvas.style.cursor=e?"crosshair":"",e?this.updateReadout():this.clearTarget()}isEnabled(){return this.enabled}getTarget(){return this.activeTarget?[...this.activeTarget]:null}setTarget(e,t=[0,1,0],i="floor"){if(!e){this.clearTarget();return}this.activeTarget=[e[0],e[1],e[2]],this.activeSurface=i,this.tmpNormal.set(t[0],t[1],t[2]).normalize(),this.tmpNormal.lengthSq()<1e-4&&this.tmpNormal.set(0,1,0),this.reticleGroup.position.set(e[0],e[1],e[2]).addScaledVector(this.tmpNormal,.02),this.tmpQuat.setFromUnitVectors(this.tmpUp,this.tmpNormal),this.reticleGroup.quaternion.copy(this.tmpQuat),this.reticleGroup.visible=!0,e[1]>.08?(this.dropPositions[0]=e[0],this.dropPositions[1]=e[1],this.dropPositions[2]=e[2],this.dropPositions[3]=e[0],this.dropPositions[4]=.015,this.dropPositions[5]=e[2],this.dropLine.geometry.attributes.position.needsUpdate=!0,this.dropLine.visible=!0):this.dropLine.visible=!1,this.refreshGuideLines(),this.updateReadout()}clearTarget(){this.activeTarget=null,this.reticleGroup.visible=!1,this.dropLine.visible=!1,this.guideLines.visible=!1,this.updateReadout()}update(e){if(!this.activeTarget)return;this.pulseTime+=e;let t=1+.09*Math.sin(this.pulseTime*4.5);this.outerRing.scale.set(t,t,1),this.refreshGuideLines()}raycastAtClientPoint(e,t){let i=this.canvas.getBoundingClientRect();if(i.width<=0||i.height<=0)return null;this.ndc.x=(e-i.left)/i.width*2-1,this.ndc.y=-((t-i.top)/i.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let n=this.callbacks.getAimableObjects(),s=this.raycaster.intersectObjects(n,!0);for(let o of s){if(!(o.object instanceof U)||!o.object.visible)continue;let a=this.resolveNamedObject(o.object),l=a.toLowerCase();if(l.includes("floorscale")||l.includes("reflection")||l.includes("setupguides"))continue;let c=new P(0,1,0);o.face&&(this.tmpNormMat.getNormalMatrix(o.object.matrixWorld),c.copy(o.face.normal).applyMatrix3(this.tmpNormMat).normalize());let u=[Number(o.point.x.toFixed(3)),Number(Math.max(0,o.point.y).toFixed(3)),Number(o.point.z.toFixed(3))],h=[Number(c.x.toFixed(4)),Number(c.y.toFixed(4)),Number(c.z.toFixed(4))],d=HM(a,h);return{target:u,normal:h,surface:d,objectName:a}}return null}dispose(){this.canvas.removeEventListener("pointerdown",this.onDownBound),this.canvas.removeEventListener("pointerup",this.onUpBound),this.canvas.removeEventListener("pointercancel",this.onCancelBound),this.canvas.style.cursor="",this.group.traverse(e=>{(e instanceof U||e instanceof Yt||e instanceof yi)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())})}resolveNamedObject(e){let t=e;for(;t;){if(t.name&&t.name!=="VenueContent"&&t.name!=="VenueScene")return t.name;t=t.parent}return""}refreshGuideLines(){if(!this.activeTarget){this.guideLines.visible=!1;return}let e=this.callbacks.getSelectedFixtures(),t=Math.min(64,e.length);if(t===0){this.guideLines.visible=!1;return}let[i,n,s]=this.activeTarget;for(let o=0;o<t;o++){let a=e[o],l=o*6;this.guidePositions[l+0]=a.worldPos.x,this.guidePositions[l+1]=a.worldPos.y,this.guidePositions[l+2]=a.worldPos.z,this.guidePositions[l+3]=i,this.guidePositions[l+4]=n,this.guidePositions[l+5]=s}this.guideLines.geometry.setDrawRange(0,t*2),this.guideLines.geometry.attributes.position.needsUpdate=!0,this.guideLines.visible=!0}updateReadout(){if(!this.readoutEl)return;if(!this.enabled&&!this.activeTarget){this.readoutEl.style.display="none";return}let e=this.callbacks.getSelectedFixtures().length;if(this.readoutEl.style.display="block",!this.activeTarget){this.readoutEl.textContent=e>0?`Aim mode (${e} selected): click or tap floor, wall, or stage`:"Aim mode: select fixtures, then click or tap a surface to aim";return}let[t,i,n]=this.activeTarget,s=(t*Fu).toFixed(1),o=(i*Fu).toFixed(1),a=(n*Fu).toFixed(1),l=this.activeSurface[0].toUpperCase()+this.activeSurface.slice(1),c=e>0?`${e} head${e===1?"":"s"}`:"no heads selected";this.readoutEl.textContent=`Aim ${l}: ${s} ft, ${o} ft, ${a} ft (${c})`}handlePointerDown(e){if(!(e.button!==0&&e.pointerType==="mouse")){if(this.activePointerIds.add(e.pointerId),this.activePointerIds.size>1){this.hadMultiTouch=!0,this.downPointerId=null;return}this.hadMultiTouch=!1,this.downPointerId=e.pointerId,this.downX=e.clientX,this.downY=e.clientY}}handlePointerCancel(e){this.activePointerIds.delete(e.pointerId),this.downPointerId===e.pointerId&&(this.downPointerId=null)}handlePointerUp(e){this.activePointerIds.delete(e.pointerId);let t=this.downPointerId===e.pointerId;if(this.downPointerId=null,!t||this.hadMultiTouch||e.button!==0&&e.pointerType==="mouse")return;let i=Math.hypot(e.clientX-this.downX,e.clientY-this.downY),n=e.pointerType==="touch"?12:7;if(i>n||!(this.enabled||e.altKey&&e.pointerType==="mouse"))return;let o=this.canvas.getBoundingClientRect();if(o.width>0&&o.height>0&&!e.altKey&&(this.ndc.x=(e.clientX-o.left)/o.width*2-1,this.ndc.y=-((e.clientY-o.top)/o.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera),this.raycaster.intersectObjects(this.callbacks.getFixtureObjects(),!0).filter(c=>c.object instanceof U&&c.object.visible).length>0))return;let a=this.raycastAtClientPoint(e.clientX,e.clientY);a&&(this.setTarget(a.target,a.normal,a.surface),this.callbacks.onAim(a,!0))}};function Vf(r,e,t,i,n){let s={version:1,target:[r[0],r[1],r[2]],commit:t,venueId:i??null,rigId:n??null};return e.length>0&&(s.fixtures=e.map(o=>({fixtureId:o.fixtureId,member:o.member}))),s}var Wf={type:"change"},Bu={type:"start"},qf={type:"end"},oc=new dn,Xf=new Ci,UM=Math.cos(70*He.DEG2RAD),li=new P,Hi=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nu=1e-6,ac=class extends ws{constructor(e,t=null){super(e,t),this.state=bt.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:ns.ROTATE,TWO:ns.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Je,this._lastTargetPosition=new P,this._quat=new Je().setFromUnitVectors(e.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pr,this._sphericalDelta=new pr,this._scale=1,this._panOffset=new P,this._rotateStart=new Re,this._rotateEnd=new Re,this._rotateDelta=new Re,this._panStart=new Re,this._panEnd=new Re,this._panDelta=new Re,this._dollyStart=new Re,this._dollyEnd=new Re,this._dollyDelta=new Re,this._dollyDirection=new P,this._mouse=new Re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kM.bind(this),this._onPointerDown=OM.bind(this),this._onPointerUp=zM.bind(this),this._onContextMenu=jM.bind(this),this._onMouseWheel=WM.bind(this),this._onKeyDown=XM.bind(this),this._onTouchStart=qM.bind(this),this._onTouchMove=YM.bind(this),this._onMouseDown=GM.bind(this),this._onMouseMove=VM.bind(this),this._interceptControlDown=ZM.bind(this),this._interceptControlUp=KM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=bt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wf),this.update(),this.state=bt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;li.copy(t).sub(this.target),li.applyQuaternion(this._quat),this._spherical.setFromVector3(li),this.autoRotate&&this.state===bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=Hi:i>Math.PI&&(i-=Hi),n<-Math.PI?n+=Hi:n>Math.PI&&(n-=Hi),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(li.setFromSpherical(this._spherical),li.applyQuaternion(this._quatInverse),t.copy(this.target).add(li),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=li.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=li.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(oc.origin.copy(this.object.position),oc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(oc.direction))<UM?this.object.lookAt(this.target):(Xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),oc.intersectPlane(Xf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Nu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nu||this._lastTargetPosition.distanceToSquared(this.target)>Nu?(this.dispatchEvent(Wf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Hi/60*this.autoRotateSpeed*e:Hi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){li.setFromMatrixColumn(t,0),li.multiplyScalar(-e),this._panOffset.add(li)}_panUp(e,t){this.screenSpacePanning===!0?li.setFromMatrixColumn(t,1):(li.setFromMatrixColumn(t,0),li.crossVectors(this.object.up,li)),li.multiplyScalar(e),this._panOffset.add(li)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let n=this.object.position;li.copy(n).sub(this.target);let s=li.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),n=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=n/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Hi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Hi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panStart.set(i,n)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),n=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(n,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Hi*this._rotateDelta.x/t.clientHeight),this._rotateUp(Hi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),n=.5*(e.pageY+t.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,n=e.pageY-t.y,s=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Re,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function OM(r){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(r.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(r)&&(this._addPointer(r),r.pointerType==="touch"?this._onTouchStart(r):this._onMouseDown(r),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function kM(r){this.enabled!==!1&&(r.pointerType==="touch"?this._onTouchMove(r):this._onMouseMove(r))}function zM(r){switch(this._removePointer(r),this._pointers.length){case 0:this.domElement.releasePointerCapture(r.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qf),this.state=bt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function GM(r){let e;switch(r.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(r),this.state=bt.DOLLY;break;case is.ROTATE:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=bt.ROTATE}break;case is.PAN:if(r.ctrlKey||r.metaKey||r.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(r),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(r),this.state=bt.PAN}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Bu)}function VM(r){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(r);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(r);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(r);break}}function WM(r){this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE||(r.preventDefault(),this.dispatchEvent(Bu),this._handleMouseWheel(this._customWheelEvent(r)),this.dispatchEvent(qf))}function XM(r){this.enabled!==!1&&this._handleKeyDown(r)}function qM(r){switch(this._trackPointer(r),this._pointers.length){case 1:switch(this.touches.ONE){case ns.ROTATE:if(this.enableRotate===!1){this.state=bt.NONE;break}this._handleTouchStartRotate(r),this.state=bt.TOUCH_ROTATE;break;case ns.PAN:if(this.enablePan===!1){this.state=bt.NONE;break}this._handleTouchStartPan(r),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case ns.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(r),this.state=bt.TOUCH_DOLLY_PAN;break;case ns.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(r),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Bu)}function YM(r){switch(this._trackPointer(r),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(r),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(r),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(r),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(r),this.update();break;default:this.state=bt.NONE}}function jM(r){this.enabled!==!1&&r.preventDefault()}function ZM(r){r.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KM(r){r.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var lc=class{constructor(e,t){M(this,"camera");M(this,"controls");M(this,"bounds",{minX:-9,maxX:9,minY:0,maxY:4.5,minZ:-12,maxZ:12});M(this,"transition",null);M(this,"namedCameras",[]);M(this,"userInteractListeners",new Set);M(this,"tmpBox",new vi);M(this,"tmpCenter",new P);M(this,"tmpSize",new P);M(this,"tmpDir",new P);this.camera=new Ot(50,Math.max(.1,t),.12,85),this.camera.position.set(0,3.2,-10.5),this.controls=new ac(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=.1,this.controls.enablePan=!0,this.controls.screenSpacePanning=!0,this.controls.rotateSpeed=.72,this.controls.panSpeed=.75,this.controls.zoomSpeed=.9,this.controls.minDistance=1.2,this.controls.maxDistance=30,this.controls.maxPolarAngle=Math.PI*.495,this.controls.minPolarAngle=.04,this.controls.target.set(0,1.55,2.2),this.controls.addEventListener("start",()=>{this.transition=null;for(let i of this.userInteractListeners)i()}),this.controls.update()}setRoomBounds(e){this.bounds={...e};let t=Math.hypot(e.maxX-e.minX,e.maxZ-e.minZ);this.controls.maxDistance=Math.max(16,t*1.15),this.applyPreset("home",!1)}resize(e,t){this.camera.aspect=Math.max(.1,e/Math.max(1,t)),this.camera.updateProjectionMatrix()}setNamedCameras(e){this.namedCameras=e}onUserInteract(e){this.userInteractListeners.add(e)}getPose(){return{position:[this.camera.position.x,this.camera.position.y,this.camera.position.z],target:[this.controls.target.x,this.controls.target.y,this.controls.target.z],fovDeg:this.camera.fov}}setPoseImmediate(e,t,i){this.transition=null,this.camera.position.set(e[0],e[1],e[2]),this.controls.target.set(t[0],t[1],t[2]),typeof i=="number"&&Number.isFinite(i)&&i>=15&&i<=100&&Math.abs(this.camera.fov-i)>.05&&(this.camera.fov=i,this.camera.updateProjectionMatrix()),this.clampBounds(),this.controls.update()}applyNamedCamera(e,t=!0){let i=e.toLowerCase(),n=this.namedCameras.find(a=>a.id.toLowerCase()===i||a.name.toLowerCase()===i);if(!n)return!1;let s=new P(...n.position),o=new P(...n.target);return n.fovDeg>=15&&n.fovDeg<=100&&(this.camera.fov=n.fovDeg,this.camera.updateProjectionMatrix()),t?(this.transition={startPos:this.camera.position.clone(),endPos:s,startTarget:this.controls.target.clone(),endTarget:o,elapsed:0,duration:.36},!0):(this.transition=null,this.camera.position.copy(s),this.controls.target.copy(o),this.clampBounds(),this.controls.update(),!0)}applyPreset(e,t=!0,i){let n=this.bounds,s=n.maxX-n.minX,o=n.maxZ-n.minZ,a=n.maxY-n.minY,l=new P,c=new P;switch(e){case"home":{l.set(0,Math.min(a-.85,3.35),-o*.44),c.set(0,1.45,o*.1);break}case"top":{let u=Math.max(s,o);l.set(0,Math.max(14,u*.95),-.05),c.set(0,.2,0);break}case"front":{l.set(0,a*.48,-o*.47),c.set(0,a*.44,o*.2);break}case"side":{l.set(-s*.62,a*.56,0),c.set(0,a*.42,.5);break}case"fit":{if(i&&i.length>0){this.tmpBox.makeEmpty();for(let p of i)this.tmpBox.expandByObject(p);this.tmpBox.getCenter(this.tmpCenter),this.tmpBox.getSize(this.tmpSize);let u=Math.max(2,Math.hypot(this.tmpSize.x,this.tmpSize.y,this.tmpSize.z)*.55),h=He.degToRad(this.camera.fov),d=Math.min(this.controls.maxDistance*.85,u/Math.sin(h*.5)*1.15);this.tmpDir.subVectors(this.camera.position,this.controls.target).normalize(),this.tmpDir.lengthSq()<.01&&this.tmpDir.set(0,.35,-.93).normalize(),c.copy(this.tmpCenter),l.copy(this.tmpCenter).addScaledVector(this.tmpDir,d),l.y=Math.max(.8,l.y)}else l.set(-s*.36,a*.78,-o*.42),c.set(0,1.5,1);break}}if(!t){this.transition=null,this.camera.position.copy(l),this.controls.target.copy(c),this.clampBounds(),this.controls.update();return}this.transition={startPos:this.camera.position.clone(),endPos:l,startTarget:this.controls.target.clone(),endTarget:c,elapsed:0,duration:.36}}update(e){if(this.transition){this.transition.elapsed+=e;let t=Math.min(1,this.transition.elapsed/this.transition.duration),i=1-Math.pow(1-t,3);this.camera.position.lerpVectors(this.transition.startPos,this.transition.endPos,i),this.controls.target.lerpVectors(this.transition.startTarget,this.transition.endTarget,i),t>=1&&(this.transition=null)}this.controls.update(),this.clampBounds()}dispose(){this.controls.dispose()}clampBounds(){let e=this.bounds,t=.5;this.controls.target.x=He.clamp(this.controls.target.x,e.minX+t,e.maxX-t),this.controls.target.y=He.clamp(this.controls.target.y,e.minY+.1,e.maxY-.3),this.controls.target.z=He.clamp(this.controls.target.z,e.minZ+t,e.maxZ-t);let i=(e.maxX-e.minX)*.35,n=(e.maxZ-e.minZ)*.35;this.camera.position.x=He.clamp(this.camera.position.x,e.minX-i,e.maxX+i),this.camera.position.y=He.clamp(this.camera.position.y,e.minY+.3,Math.max(24,e.maxY*5)),this.camera.position.z=He.clamp(this.camera.position.z,e.minZ-n,e.maxZ+n)}};var Uu=3.2,Sr=50;function Hu(r,e,t,i,n){let s=n*n,o=s*n;return .5*(2*e+(-r+t)*n+(2*r-5*e+4*t-i)*s+(-r+3*e-3*t+i)*o)}function Yf(r,e,t,i,n){return[Hu(r[0],e[0],t[0],i[0],n),Hu(r[1],e[1],t[1],i[1],n),Hu(r[2],e[2],t[2],i[2],n)]}function $M(r,e,t){let i=r.length;if(i===0)return null;if(i===1)return{position:[...r[0].position],target:[...r[0].target],fovDeg:r[0].fovDeg??Sr,finished:!t};let n=t?i:i-1,s=[],o=0;for(let x=0;x<n;x++){let b=r[x].durationSec,C=typeof b=="number"&&Number.isFinite(b)&&b>.15?b:Uu;s.push(C),o+=C}let a=Math.max(0,e),l=!1;if(t)a=o>0?a%o:0;else if(a>=o){let x=r[i-1];return{position:[...x.position],target:[...x.target],fovDeg:x.fovDeg??Sr,finished:!0}}let c=0,u=0;for(let x=0;x<n;x++){if(a<=u+s[x]||x===n-1){c=x;break}u+=s[x]}let h=He.clamp((a-u)/Math.max(.001,s[c]),0,1),d=t?h:h*h*(3-2*h),p=x=>t?(x%i+i)%i:Math.max(0,Math.min(i-1,x)),f=r[p(c-1)],v=r[p(c)],m=r[p(c+1)],g=r[p(c+2)],y=Yf(f.position,v.position,m.position,g.position,d),S=Yf(f.target,v.target,m.target,g.target,d),_=v.fovDeg??Sr,T=m.fovDeg??Sr,E=_+(T-_)*d;return{position:y,target:S,fovDeg:E,finished:l}}function jf(r,e){let t=Math.max(6,r.maxX-r.minX),i=Math.max(6,r.maxZ-r.minZ),n=Math.max(3,r.maxY-r.minY),s=(r.minX+r.maxX)*.5,o=(r.minZ+r.maxZ)*.5+i*.05,a=Math.min(t*.41,7.8),l=Math.min(i*.42,10.2),c=-Math.PI*.5+e*.16,u=s+Math.cos(c)*a,h=o+Math.sin(c)*l,d=Math.min(n-.9,Math.max(1.8,n*.58)),p=He.clamp(d+Math.sin(e*.34)*Math.min(.55,n*.12),1.2,n-.65);return{position:[u,p,h],target:[s,Math.min(n*.36,1.55),o+i*.06],fovDeg:50,finished:!1}}var cc=class{constructor(){M(this,"keys",[]);M(this,"playing",!1);M(this,"loop",!0);M(this,"elapsedSec",0)}getKeys(){return this.keys.map(e=>({position:[...e.position],target:[...e.target],fovDeg:e.fovDeg,durationSec:e.durationSec}))}getKeyCount(){return this.keys.length}isPlaying(){return this.playing}addKey(e,t,i=Sr,n=Uu){return this.keys.push({position:[Number(e[0].toFixed(3)),Number(e[1].toFixed(3)),Number(e[2].toFixed(3))],target:[Number(t[0].toFixed(3)),Number(t[1].toFixed(3)),Number(t[2].toFixed(3))],fovDeg:i,durationSec:n}),this.keys.length}setKeys(e){this.keys=e.map(t=>({position:[...t.position],target:[...t.target],fovDeg:t.fovDeg??Sr,durationSec:t.durationSec??Uu})),this.elapsedSec=0}clearKeys(){this.keys=[],this.playing=!1,this.elapsedSec=0}play(e=!0){return this.keys.length<2?(this.playing=!1,!1):(this.loop=e,this.elapsedSec=0,this.playing=!0,!0)}stop(){this.playing=!1}step(e){if(!this.playing||this.keys.length<2)return null;this.elapsedSec+=Math.max(0,e);let t=$M(this.keys,this.elapsedSec,this.loop);return(!t||t.finished)&&(this.playing=!1),t}};var JM=5,hc=class{constructor(e,t,i,n,s,o){M(this,"canvas");M(this,"camera");M(this,"getPickables");M(this,"onPick");M(this,"getVenueObjects");M(this,"onPickObject");M(this,"raycaster",new On);M(this,"ndc",new Re);M(this,"downX",0);M(this,"downY",0);M(this,"pointerDown",!1);M(this,"enabled",!0);M(this,"onPointerDownBound");M(this,"onPointerUpBound");this.canvas=e,this.camera=t,this.getPickables=i,this.onPick=n,this.getVenueObjects=s,this.onPickObject=o,this.onPointerDownBound=a=>{!this.enabled||a.button!==0||(this.pointerDown=!0,this.downX=a.clientX,this.downY=a.clientY)},this.onPointerUpBound=a=>{!this.enabled||!this.pointerDown||a.button!==0||(this.pointerDown=!1,a.altKey)||Math.hypot(a.clientX-this.downX,a.clientY-this.downY)>JM||this.pickAtClientCoords(a.clientX,a.clientY,a.shiftKey||a.ctrlKey||a.metaKey)},this.canvas.addEventListener("pointerdown",this.onPointerDownBound),this.canvas.addEventListener("pointerup",this.onPointerUpBound)}setEnabled(e){this.enabled=e}pickAtClientCoords(e,t,i){let n=this.canvas.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;this.ndc.x=(e-n.left)/n.width*2-1,this.ndc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.ndc,this.camera);let s=this.raycaster.intersectObjects(this.getPickables(),!0);for(let o of s){if(!(o.object instanceof U)||!o.object.visible)continue;let a=this.findFixtureKey(o.object);if(a)return this.onPick(a.fixtureId,a.member,i),a}if(this.getVenueObjects&&this.onPickObject){let o=this.raycaster.intersectObjects(this.getVenueObjects(),!0);for(let a of o){if(!(a.object instanceof U)||!a.object.visible)continue;let l=this.findVenueObjectId(a.object);if(l)return this.onPickObject(l),null}}return null}dispose(){this.canvas.removeEventListener("pointerdown",this.onPointerDownBound),this.canvas.removeEventListener("pointerup",this.onPointerUpBound)}findFixtureKey(e){let t=e;for(;t;){let i=t.userData?.fixtureKey;if(i&&typeof i.fixtureId=="string")return i;t=t.parent}return null}findVenueObjectId(e){let t=e;for(;t;){let i=t.userData?.venueObjectId;if(typeof i=="string"&&i.length>0)return i;t=t.parent}return null}};function Zf(){let r=new Date,e=t=>String(t).padStart(2,"0");return`${r.getFullYear()}${e(r.getMonth()+1)}${e(r.getDate())}-${e(r.getHours())}${e(r.getMinutes())}${e(r.getSeconds())}`}function Kf(r){return`${r}-${Date.now().toString(36)}-${Math.floor(Math.random()*1e5).toString(36)}`}function QM(){return!!window.webkit?.messageHandlers?.sx?.postMessage}function e_(){return!!window.chrome?.webview?.postMessage}function t_(){if(typeof MediaRecorder>"u")return"";let r=["video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm","video/mp4;codecs=avc1.42E01E","video/mp4"];for(let e of r)try{if(MediaRecorder.isTypeSupported(e))return e}catch{}return""}function i_(r){return r.includes("mp4")?"mp4":r.includes("png")?"png":"webm"}function $f(r,e){if(!(QM()||e_()))try{let t=URL.createObjectURL(r),i=document.createElement("a");i.href=t,i.download=e,i.style.display="none",document.body.appendChild(i),i.click(),window.setTimeout(()=>{document.body.removeChild(i),URL.revokeObjectURL(t)},1e3)}catch{}}function n_(r){return new Promise((e,t)=>{let i=new FileReader;i.onloadend=()=>{let n=typeof i.result=="string"?i.result:"",s=n.indexOf(",");e(s>=0?n.slice(s+1):n)},i.onerror=()=>t(new Error("Failed to encode recording blob")),i.readAsDataURL(r)})}function s_(r,e){let t=atob(r),i=new Uint8Array(t.length);for(let n=0;n<t.length;n++)i[n]=t.charCodeAt(n);return new Blob([i],{type:e})}function Jf(r,e,t,i,n,s,o=524288){let a=Math.max(1,Math.ceil(s.length/o)),l=[];for(let c=0;c<a;c++)l.push({type:"media.export",exportId:r,kind:e,mimeType:t,filename:i,byteLength:n,chunkIndex:c,chunkCount:a,dataBase64:s.slice(c*o,(c+1)*o)});return l}var uc=class{constructor(e){M(this,"callbacks");M(this,"recorder",null);M(this,"activeStream",null);M(this,"chunks",[]);M(this,"activeMime","video/webm");M(this,"startMs",0);M(this,"statusTimer",null);M(this,"stopResolver",null);M(this,"lastExport",null);this.callbacks=e}isRecording(){return this.recorder!==null&&this.recorder.state==="recording"}getElapsedSec(){return this.isRecording()?Math.max(0,(performance.now()-this.startMs)*.001):0}getLastExport(){return this.lastExport}captureSnapshot(e,t,i=!0){try{t();let n=e.toDataURL("image/png"),s=n.indexOf(",");if(s<0)return this.callbacks.onError("Snapshot capture returned empty PNG data"),null;let o=n.slice(s+1),a=Math.floor(o.length*3/4),l=`sx-viz-${Zf()}.png`,c=Kf("snap"),u=Jf(c,"snapshot","image/png",l,a,o);for(let d of u)this.callbacks.onExportChunk(d);i&&$f(s_(o,"image/png"),l);let h={exportId:c,kind:"snapshot",mimeType:"image/png",filename:l,byteLength:a,chunkCount:u.length,dataBase64:o};return this.lastExport=h,h}catch(n){return this.callbacks.onError(`Snapshot failed: ${n instanceof Error?n.message:String(n)}`),null}}startRecording(e,t=30){if(this.isRecording())return!0;if(typeof MediaRecorder>"u")return this.callbacks.onError("MediaRecorder is unavailable in this browser"),!1;let i=e.captureStream;if(typeof i!="function")return this.callbacks.onError("Canvas captureStream is unavailable in this browser"),!1;try{let n=Math.max(15,Math.min(30,Math.round(t))),s=i.call(e,n),o=t_(),a={videoBitsPerSecond:6e6};o&&(a.mimeType=o);let l=new MediaRecorder(s,a);return this.activeStream=s,this.recorder=l,this.chunks=[],this.activeMime=l.mimeType||o||"video/webm",this.startMs=performance.now(),l.ondataavailable=c=>{c.data&&c.data.size>0&&this.chunks.push(c.data)},l.onerror=()=>{this.callbacks.onError("Video recorder encountered an encoding error"),this.cleanupStream()},l.onstop=()=>{this.finalizeRecording()},l.start(500),this.callbacks.onStatusChanged(!0,0,this.activeMime),this.stopStatusTimer(),this.statusTimer=window.setInterval(()=>{this.isRecording()&&this.callbacks.onStatusChanged(!0,this.getElapsedSec(),this.activeMime)},250),!0}catch(n){return this.cleanupStream(),this.callbacks.onError(`Failed to start recording: ${n instanceof Error?n.message:String(n)}`),!1}}stopRecording(){return!this.recorder||this.recorder.state==="inactive"?Promise.resolve(null):new Promise(e=>{this.stopResolver=e;try{this.recorder?.stop()}catch{this.cleanupStream(),e(null)}})}dispose(){if(this.stopStatusTimer(),this.recorder&&this.recorder.state!=="inactive")try{this.recorder.stop()}catch{}this.cleanupStream()}async finalizeRecording(){this.stopStatusTimer();let e=this.activeMime||"video/webm",t=new Blob(this.chunks,{type:e});this.chunks=[],this.cleanupStream(),this.callbacks.onStatusChanged(!1,0,e);let i=this.stopResolver;if(this.stopResolver=null,t.size<=0){i?.(null);return}try{let n=await n_(t),s=i_(e),o=`sx-viz-${Zf()}.${s}`,a=Kf("vid"),l=Jf(a,"video",e,o,t.size,n);for(let u of l)this.callbacks.onExportChunk(u);$f(t,o);let c={exportId:a,kind:"video",mimeType:e,filename:o,byteLength:t.size,chunkCount:l.length,dataBase64:n};this.lastExport=c,i?.(c)}catch(n){this.callbacks.onError(`Recording export failed: ${n instanceof Error?n.message:String(n)}`),i?.(null)}}stopStatusTimer(){this.statusTimer!==null&&(window.clearInterval(this.statusTimer),this.statusTimer=null)}cleanupStream(){if(this.activeStream){for(let e of this.activeStream.getTracks())e.stop();this.activeStream=null}this.recorder=null}};var Ns=new On,qt=new P,hs=new P,Ht=new Je,Qf={X:new P(1,0,0),Y:new P(0,1,0),Z:new P(0,0,1)},Ou={type:"change"},em={type:"mouseDown",mode:null},tm={type:"mouseUp",mode:null},im={type:"objectChange"},gc=class extends ws{constructor(e,t=null){super(void 0,t);let i=new zu(this);this._root=i;let n=new Gu;this._gizmo=n,i.add(n);let s=new Vu;this._plane=s,i.add(s);let o=this;function a(S,_){let T=_;Object.defineProperty(o,S,{get:function(){return T!==void 0?T:_},set:function(E){T!==E&&(T=E,s[S]=E,n[S]=E,o.dispatchEvent({type:S+"-changed",value:E}),o.dispatchEvent(Ou))}}),o[S]=_,s[S]=_,n[S]=_}a("camera",e),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let l=new P,c=new P,u=new Je,h=new Je,d=new P,p=new Je,f=new P,v=new P,m=new P,g=0,y=new P;a("worldPosition",l),a("worldPositionStart",c),a("worldQuaternion",u),a("worldQuaternionStart",h),a("cameraPosition",d),a("cameraQuaternion",p),a("pointStart",f),a("pointEnd",v),a("rotationAxis",m),a("rotationAngle",g),a("eye",y),this._offset=new P,this._startNorm=new P,this._endNorm=new P,this._cameraScale=new P,this._parentPosition=new P,this._parentQuaternion=new Je,this._parentQuaternionInv=new Je,this._parentScale=new P,this._worldScaleStart=new P,this._worldQuaternionInv=new Je,this._worldScale=new P,this._positionStart=new P,this._quaternionStart=new Je,this._scaleStart=new P,this._getPointer=r_.bind(this),this._onPointerDown=a_.bind(this),this._onPointerHover=o_.bind(this),this._onPointerMove=l_.bind(this),this._onPointerUp=c_.bind(this),t!==null&&this.connect(t)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&Ns.setFromCamera(e,this.camera);let t=ku(this._gizmo.picker[this.mode],Ns);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&Ns.setFromCamera(e,this.camera);let t=ku(this._plane,Ns,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,em.mode=this.mode,this.dispatchEvent(em)}}pointerMove(e){let t=this.axis,i=this.mode,n=this.object,s=this.space;if(i==="scale"?s="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(s="world"),n===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&Ns.setFromCamera(e,this.camera);let o=ku(this._plane,Ns,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),s==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),n.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(s==="local"&&(n.position.applyQuaternion(Ht.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(n.position.x=Math.round(n.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(n.position.y=Math.round(n.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(n.position.z=Math.round(n.position.z/this.translationSnap)*this.translationSnap),n.position.applyQuaternion(this._quaternionStart)),s==="world"&&(n.getWorldPosition(qt),t.search("X")!==-1&&(qt.x=Math.round(qt.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(qt.y=Math.round(qt.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(qt.z=Math.round(qt.z/this.translationSnap)*this.translationSnap),n.position.copy(n.parent.worldToLocal(qt)))),n.position.x=Math.max(this.minX,Math.min(this.maxX,n.position.x)),n.position.y=Math.max(this.minY,Math.min(this.maxY,n.position.y)),n.position.z=Math.max(this.minZ,Math.min(this.maxZ,n.position.z));else if(i==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),hs.set(a,a,a)}else qt.copy(this.pointStart),hs.copy(this.pointEnd),qt.applyQuaternion(this._worldQuaternionInv),hs.applyQuaternion(this._worldQuaternionInv),hs.divide(qt),t.search("X")===-1&&(hs.x=1),t.search("Y")===-1&&(hs.y=1),t.search("Z")===-1&&(hs.z=1);n.scale.copy(this._scaleStart).multiply(hs),this.scaleSnap&&(t.search("X")!==-1&&(n.scale.x=Math.round(n.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(n.scale.y=Math.round(n.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(n.scale.z=Math.round(n.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(qt.setFromMatrixPosition(this.camera.matrixWorld)),l=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(qt.copy(this.rotationAxis).cross(this.eye))*a):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(Qf[t]),qt.copy(Qf[t]),s==="local"&&qt.applyQuaternion(this.worldQuaternion),qt.cross(this.eye),qt.length()===0?l=!0:this.rotationAngle=this._offset.dot(qt.normalize())*a),(t==="E"||l)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),s==="local"&&t!=="E"&&t!=="XYZE"?(n.quaternion.copy(this._quaternionStart),n.quaternion.multiply(Ht.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),n.quaternion.copy(Ht.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),n.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Ou),this.dispatchEvent(im)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(tm.mode=this.mode,this.dispatchEvent(tm)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Ou),this.dispatchEvent(im),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Ns}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,t,i,n){let s=this._gizmo.materialLib;s.xAxis.color.set(e),s.yAxis.color.set(t),s.zAxis.color.set(i),s.active.color.set(n),s.xAxisTransparent.color.set(e),s.yAxisTransparent.color.set(t),s.zAxisTransparent.color.set(i),s.activeTransparent.color.set(n),s.xAxis._color&&s.xAxis._color.set(e),s.yAxis._color&&s.yAxis._color.set(t),s.zAxis._color&&s.zAxis._color.set(i),s.active._color&&s.active._color.set(n),s.xAxisTransparent._color&&s.xAxisTransparent._color.set(e),s.yAxisTransparent._color&&s.yAxisTransparent._color.set(t),s.zAxisTransparent._color&&s.zAxisTransparent._color.set(i),s.activeTransparent._color&&s.activeTransparent._color.set(n)}};function r_(r){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:r.button};{let e=this.domElement.getBoundingClientRect(),t=this.viewport,i,n,s,o;return t!==null?(i=t.x,n=e.height-t.y-t.w,s=t.z,o=t.w):(i=0,n=0,s=e.width,o=e.height),{x:(r.clientX-e.left-i)/s*2-1,y:-(r.clientY-e.top-n)/o*2+1,button:r.button}}}function o_(r){if(this.enabled)switch(r.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(r));break}}function a_(r){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(r.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(r)),this.pointerDown(this._getPointer(r)))}function l_(r){this.enabled&&this.pointerMove(this._getPointer(r))}function c_(r){this.enabled&&(this.domElement.releasePointerCapture(r.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(r)))}function ku(r,e,t){let i=e.intersectObject(r,!0);for(let n=0;n<i.length;n++)if(i[n].object.visible||t)return i[n];return!1}var dc=new Di,Ct=new P(0,1,0),nm=new P(0,0,0),sm=new Fe,pc=new Je,mc=new Je,yn=new P,xc=new Fe,Po=new P(1,0,0),Bs=new P(0,1,0),Io=new P(0,0,1),fc=new P,Ao=new P,Co=new P,zu=class extends ft{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){let t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),this.parent&&(xc.copy(this.parent.matrixWorld).invert(),xc.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(e)}dispose(){this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}},Gu=class extends ft{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let e=new mt({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new zt({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=e.clone();i.opacity=.15;let n=t.clone();n.opacity=.5;let s=e.clone();s.color.setHex(16711680);let o=e.clone();o.color.setHex(65280);let a=e.clone();a.color.setHex(255);let l=e.clone();l.color.setHex(16711680),l.opacity=.5;let c=e.clone();c.color.setHex(65280),c.opacity=.5;let u=e.clone();u.color.setHex(255),u.opacity=.5;let h=e.clone();h.opacity=.25;let d=e.clone();d.color.setHex(16776960),d.opacity=.25;let p=e.clone();p.color.setHex(16776960);let f=e.clone();f.color.setHex(7895160),this.materialLib={xAxis:s,yAxis:o,zAxis:a,active:p,xAxisTransparent:l,yAxisTransparent:c,zAxisTransparent:u,activeTransparent:d};let v=new ye(0,.04,.1,12);v.translate(0,.05,0);let m=new le(.08,.08,.08);m.translate(0,.04,0);let g=new $e;g.setAttribute("position",new ke([0,0,0,1,0,0],3));let y=new ye(.0075,.0075,.5,3);y.translate(0,.25,0);function S(N,B){let G=new an(N,.0075,3,64,B*Math.PI*2);return G.rotateY(Math.PI/2),G.rotateX(Math.PI/2),G}function _(){let N=new $e;return N.setAttribute("position",new ke([0,0,0,1,1,1],3)),N}let T={X:[[new U(v,s),[.5,0,0],[0,0,-Math.PI/2]],[new U(v,s),[-.5,0,0],[0,0,Math.PI/2]],[new U(y,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new U(v,o),[0,.5,0]],[new U(v,o),[0,-.5,0],[Math.PI,0,0]],[new U(y,o)]],Z:[[new U(v,a),[0,0,.5],[Math.PI/2,0,0]],[new U(v,a),[0,0,-.5],[-Math.PI/2,0,0]],[new U(y,a),null,[Math.PI/2,0,0]]],XYZ:[[new U(new Qn(.1,0),h),[0,0,0]]],XY:[[new U(new le(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new U(new le(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new U(new le(.15,.15,.01),c),[.15,0,.15],[-Math.PI/2,0,0]]]},E={X:[[new U(new ye(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new U(new ye(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new U(new ye(.2,0,.6,4),i),[0,.3,0]],[new U(new ye(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new U(new ye(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new U(new ye(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new U(new Qn(.2,0),i)]],XY:[[new U(new le(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new U(new le(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new U(new le(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},x={START:[[new U(new Qn(.01,2),n),null,null,null,"helper"]],END:[[new U(new Qn(.01,2),n),null,null,null,"helper"]],DELTA:[[new Yt(_(),n),null,null,null,"helper"]],X:[[new Yt(g,n),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Yt(g,n),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Yt(g,n),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},b={XYZE:[[new U(S(.5,1),f),null,[0,Math.PI/2,0]]],X:[[new U(S(.5,.5),s)]],Y:[[new U(S(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new U(S(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new U(S(.75,1),d),null,[0,Math.PI/2,0]]]},C={AXIS:[[new Yt(g,n),[-1e3,0,0],null,[1e6,1,1],"helper"]]},A={XYZE:[[new U(new Gi(.25,10,8),i)]],X:[[new U(new an(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new U(new an(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new U(new an(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new U(new an(.75,.1,2,24),i)]]},L={X:[[new U(m,s),[.5,0,0],[0,0,-Math.PI/2]],[new U(y,s),[0,0,0],[0,0,-Math.PI/2]],[new U(m,s),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new U(m,o),[0,.5,0]],[new U(y,o)],[new U(m,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new U(m,a),[0,0,.5],[Math.PI/2,0,0]],[new U(y,a),[0,0,0],[Math.PI/2,0,0]],[new U(m,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new U(new le(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new U(new le(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new U(new le(.15,.15,.01),c),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new U(new le(.1,.1,.1),h)]]},F={X:[[new U(new ye(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new U(new ye(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new U(new ye(.2,0,.6,4),i),[0,.3,0]],[new U(new ye(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new U(new ye(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new U(new ye(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new U(new le(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new U(new le(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new U(new le(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new U(new le(.2,.2,.2),i),[0,0,0]]]},O={X:[[new Yt(g,n),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Yt(g,n),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Yt(g,n),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function I(N){let B=new ft;for(let G in N)for(let Z=N[G].length;Z--;){let k=N[G][Z][0].clone(),W=N[G][Z][1],K=N[G][Z][2],ne=N[G][Z][3],xe=N[G][Z][4];k.name=G,k.tag=xe,W&&k.position.set(W[0],W[1],W[2]),K&&k.rotation.set(K[0],K[1],K[2]),ne&&k.scale.set(ne[0],ne[1],ne[2]),k.updateMatrix();let X=k.geometry.clone();X.applyMatrix4(k.matrix),k.geometry=X,k.renderOrder=1/0,k.position.set(0,0,0),k.rotation.set(0,0,0),k.scale.set(1,1,1),B.add(k)}return B}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=I(T)),this.add(this.gizmo.rotate=I(b)),this.add(this.gizmo.scale=I(L)),this.add(this.picker.translate=I(E)),this.add(this.picker.rotate=I(A)),this.add(this.picker.scale=I(F)),this.add(this.helper.translate=I(x)),this.add(this.helper.rotate=I(C)),this.add(this.helper.scale=I(O)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){let i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:mc;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let n=[];n=n.concat(this.picker[this.mode].children),n=n.concat(this.gizmo[this.mode].children),n=n.concat(this.helper[this.mode].children);for(let s=0;s<n.length;s++){let o=n[s];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(Ht.setFromEuler(dc.set(0,0,0)),o.quaternion.copy(i).multiply(Ht),Math.abs(Ct.copy(Po).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(Ht.setFromEuler(dc.set(0,0,Math.PI/2)),o.quaternion.copy(i).multiply(Ht),Math.abs(Ct.copy(Bs).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(Ht.setFromEuler(dc.set(0,Math.PI/2,0)),o.quaternion.copy(i).multiply(Ht),Math.abs(Ct.copy(Io).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(Ht.setFromEuler(dc.set(0,Math.PI/2,0)),Ct.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(sm.lookAt(nm,Ct,Bs)),o.quaternion.multiply(Ht),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),qt.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),qt.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(qt),o.visible=this.dragging):(o.quaternion.copy(i),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(Ct.copy(Po).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(Ct.copy(Bs).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(Ct.copy(Io).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(Ct.copy(Io).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(Ct.copy(Po).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(Ct.copy(Bs).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(pc.copy(i),Ct.copy(this.eye).applyQuaternion(Ht.copy(i).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(sm.lookAt(this.eye,nm,Bs)),o.name==="X"&&(Ht.setFromAxisAngle(Po,Math.atan2(-Ct.y,Ct.z)),Ht.multiplyQuaternions(pc,Ht),o.quaternion.copy(Ht)),o.name==="Y"&&(Ht.setFromAxisAngle(Bs,Math.atan2(Ct.x,Ct.z)),Ht.multiplyQuaternions(pc,Ht),o.quaternion.copy(Ht)),o.name==="Z"&&(Ht.setFromAxisAngle(Io,Math.atan2(Ct.y,Ct.x)),Ht.multiplyQuaternions(pc,Ht),o.quaternion.copy(Ht))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.visible=o.visible&&(o.name.indexOf("XY")===-1||this.showXY),o.visible=o.visible&&(o.name.indexOf("YZ")===-1||this.showYZ),o.visible=o.visible&&(o.name.indexOf("XZ")===-1||this.showXZ),o.visible=o.visible&&(o.name!=="E"||this.showE),o.visible=o.visible&&(o.name!=="XYZE"||this.showXYZE),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis?(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1):this.axis.split("").some(function(l){return o.name===l})&&(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1))}super.updateMatrixWorld(e)}},Vu=class extends U{constructor(){super(new ct(1e5,1e5,2,2),new mt({visible:!1,wireframe:!0,side:Et,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),fc.copy(Po).applyQuaternion(t==="local"?this.worldQuaternion:mc),Ao.copy(Bs).applyQuaternion(t==="local"?this.worldQuaternion:mc),Co.copy(Io).applyQuaternion(t==="local"?this.worldQuaternion:mc),Ct.copy(Ao),this.mode){case"translate":case"scale":switch(this.axis){case"X":Ct.copy(this.eye).cross(fc),yn.copy(fc).cross(Ct);break;case"Y":Ct.copy(this.eye).cross(Ao),yn.copy(Ao).cross(Ct);break;case"Z":Ct.copy(this.eye).cross(Co),yn.copy(Co).cross(Ct);break;case"XY":yn.copy(Co);break;case"YZ":yn.copy(fc);break;case"XZ":Ct.copy(Co),yn.copy(Ao);break;case"XYZ":case"E":yn.set(0,0,0);break}break;default:yn.set(0,0,0)}yn.length()===0?this.quaternion.copy(this.cameraQuaternion):(xc.lookAt(qt.set(0,0,0),yn,Ct),this.quaternion.setFromRotationMatrix(xc)),super.updateMatrixWorld(e)}};function h_(r,e,t,i=.65){let n=i,s=null;for(let h of e){if(h.orientation==="vertical"){let f=h.position[1]+h.length*.5+.02,v=Math.hypot(r[0]-h.position[0],r[1]-f,r[2]-h.position[2]);v<n&&(n=v,s={position:[h.position[0],f,h.position[2]],mount:"upright",parentId:h.id,distanceAlongM:0,snapped:!0});continue}let d=h.position[1]-h.size*.5,p=h.length*.5;if(h.orientation==="x"){let f=Math.max(h.position[0]-p,Math.min(h.position[0]+p,r[0])),v=Math.hypot(r[0]-f,r[1]-d,r[2]-h.position[2]);v<n&&(n=v,s={position:[f,d,h.position[2]],mount:"hung",parentId:h.id,distanceAlongM:f-(h.position[0]-p),snapped:!0})}else{let f=Math.max(h.position[2]-p,Math.min(h.position[2]+p,r[2])),v=Math.hypot(r[0]-h.position[0],r[1]-d,r[2]-f);v<n&&(n=v,s={position:[h.position[0],d,f],mount:"hung",parentId:h.id,distanceAlongM:f-(h.position[2]-p),snapped:!0})}}if(s)return s;let o=t.width*.5-.15,a=t.length*.5-.15,l=Math.max(-o,Math.min(o,r[0])),c=Math.max(-a,Math.min(a,r[2])),u=Math.max(.01,Math.min(t.height-.1,r[1]));return u<=.35?{position:[l,.01,c],mount:"floor",parentId:null,distanceAlongM:null,snapped:!0}:{position:[l,u,c],mount:"hung",parentId:null,distanceAlongM:null,snapped:!1}}var vc=class{constructor(e,t,i){M(this,"group",new Pe);M(this,"transformControls");M(this,"transformHelper");M(this,"ghostGroup",new Pe);M(this,"ghostMat");M(this,"ghostBodyGeo");M(this,"ghostArrowGeo");M(this,"callbacks");M(this,"mode","live");M(this,"tool","select");M(this,"attachedFixture",null);M(this,"trusses",[]);M(this,"room",{width:18,length:24,height:4.5,danceFloorWidth:8.5,danceFloorLength:8.5});M(this,"lastDragEmitMs",0);this.callbacks=i,this.group.name="SetupTools",this.transformControls=new gc(e,t),this.transformControls.setSize(.75),this.transformControls.enabled=!1,this.transformHelper=this.transformControls.getHelper(),this.transformHelper.visible=!1,this.group.add(this.transformHelper),this.ghostMat=new mt({color:3718648,transparent:!0,opacity:.45,wireframe:!1,depthWrite:!1}),this.ghostBodyGeo=new ye(.11,.13,.34,10,1),this.ghostArrowGeo=new Pn(.07,.22,3),this.ghostArrowGeo.rotateX(Math.PI*.5),this.group.add(this.ghostGroup),this.transformControls.addEventListener("dragging-changed",n=>{let s=!!n.value;if(this.callbacks.onDraggingChanged(s),!s&&this.attachedFixture){let o=this.buildPayload(this.attachedFixture,!0);this.callbacks.onCommit(o)}}),this.transformControls.addEventListener("objectChange",()=>{if(!this.attachedFixture)return;let n=performance.now();if(n-this.lastDragEmitMs<66)return;this.lastDragEmitMs=n;let s=this.buildPayload(this.attachedFixture,!0);this.callbacks.onDrag(s)})}setVenueContext(e,t){this.room={...e},this.trusses=t}setMode(e){this.mode=e,this.syncGizmoState()}setTool(e){this.tool=e,e==="move"?this.transformControls.setMode("translate"):e==="rotate"&&this.transformControls.setMode("rotate"),this.syncGizmoState()}attachFixture(e){this.attachedFixture=e&&!e.spec.locked?e:null,this.syncGizmoState()}setPreviewGhosts(e){this.ghostGroup.clear();for(let t of e){let i=new Pe;i.position.set(t.position[0],t.position[1],t.position[2]),i.quaternion.set(t.rotation[0],t.rotation[1],t.rotation[2],t.rotation[3]);let n=new U(this.ghostBodyGeo,this.ghostMat);n.position.y=t.mount==="hung"?-.18:.18;let s=new U(this.ghostArrowGeo,this.ghostMat);s.position.set(0,t.mount==="hung"?-.12:.12,.28),i.add(n,s),this.ghostGroup.add(i)}}dispose(){this.transformControls.detach(),this.transformControls.dispose(),this.ghostGroup.clear(),this.ghostMat.dispose(),this.ghostBodyGeo.dispose(),this.ghostArrowGeo.dispose()}syncGizmoState(){this.mode==="setup"&&(this.tool==="move"||this.tool==="rotate")&&this.attachedFixture!==null&&this.attachedFixture?(this.transformControls.attach(this.attachedFixture.root),this.transformHelper.visible=!0,this.transformControls.enabled=!0):(this.transformControls.detach(),this.transformHelper.visible=!1,this.transformControls.enabled=!1)}buildPayload(e,t){let i=e.root.position,n=[i.x,i.y,i.z],s=e.spec.mount,o=e.spec.parentId??null,a=e.spec.distanceAlongM??null;if(t&&this.tool==="move"){let c=h_(n,this.trusses,this.room);n=c.position,s=c.mount,o=c.parentId,a=c.distanceAlongM,e.root.position.set(n[0],n[1],n[2])}let l=e.root.quaternion;return e.poseDirty=!0,{fixtureId:e.spec.fixtureId,member:e.spec.member,position:n,rotation:[l.x,l.y,l.z,l.w],mount:s,parentId:o,distanceAlongM:a}}};var u_={lite:30,balanced:30,ultra:30},rm={lite:1.25,balanced:1.5,ultra:2};function d_(r){let e=String(r.getParameter(r.RENDERER)??"WebGL2"),t=r.getExtension("WEBGL_debug_renderer_info");if(t){let l=r.getParameter(t.UNMASKED_RENDERER_WEBGL);typeof l=="string"&&l.trim().length>0&&(e=l.trim())}let i=Number(r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS)??16),n=Number(r.getParameter(r.MAX_TEXTURE_SIZE)??4096),s=!!(r.getExtension("EXT_color_buffer_float")||r.getExtension("EXT_color_buffer_half_float")),o=r.getExtension("EXT_texture_filter_anisotropic"),a=o?Number(r.getParameter(o.MAX_TEXTURE_MAX_ANISOTROPY_EXT)??1):1;return{webgl2:!0,renderer:e,maxTextureUnits:i,maxTextureSize:n,maxAnisotropy:a,halfFloatRenderTarget:s}}function om(r,e){let t=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)").matches:!1;return Af(r,{userAgent:navigator.userAgent||"",viewportWidth:window.innerWidth||0,viewportHeight:window.innerHeight||0,screenWidth:window.screen?.width,screenHeight:window.screen?.height,coarsePointer:t,host:e})}function am(r,e){if(r.length===0)return 0;let t=Math.min(r.length-1,Math.max(0,Math.floor((r.length-1)*e)));return r[t]}var Wu=class{constructor(){M(this,"bridge",new Cl);M(this,"canvas3d");M(this,"canvas2d");M(this,"labelsEl");M(this,"fallback2d");M(this,"hazeBarEl");M(this,"aimReadoutEl");M(this,"statusPillEl");M(this,"mediaBarEl");M(this,"pathPopoverEl");M(this,"recPillEl");M(this,"hudEl");M(this,"stream");M(this,"flythrough",new cc);M(this,"recorder");M(this,"renderer",null);M(this,"scene",null);M(this,"envMap",null);M(this,"venue",null);M(this,"venueObjects",null);M(this,"ledScreens",null);M(this,"rig",null);M(this,"lightSystem",null);M(this,"beams",null);M(this,"atmosphere",null);M(this,"floorReflector",null);M(this,"post",null);M(this,"cameraRig",null);M(this,"picker",null);M(this,"setupTools",null);M(this,"aimTool",null);M(this,"aimMode",!1);M(this,"aimEndpoint",null);M(this,"windowTicket",null);M(this,"windowSelectionTimer",null);M(this,"windowSelectionEdit",0);M(this,"windowSelectionWrite",Promise.resolve());M(this,"windowAimBusy",!1);M(this,"aimPreviewOverrides",new Map);M(this,"currentSceneSpec");M(this,"mockAnimator",null);M(this,"liveStates",new Map);M(this,"useMockAnimation",!1);M(this,"caps",{webgl2:!1,renderer:"none",maxTextureUnits:0,maxTextureSize:0,maxAnisotropy:1,halfFloatRenderTarget:!1});M(this,"tier","balanced");M(this,"fpsCapOverride",null);M(this,"haze",Ls.medium);M(this,"hazePreset","medium");M(this,"crowdDensityPreset","off");M(this,"ambient",.5);M(this,"exposure",1.12);M(this,"labelMode","off");M(this,"lineMode",!1);M(this,"mode","live");M(this,"tool","select");M(this,"selectedIds",[]);M(this,"active",!0);M(this,"contextLost",!1);M(this,"pendingResize",!1);M(this,"rafId",null);M(this,"lastTickMs",0);M(this,"lastRenderMs",0);M(this,"elapsedSec",0);M(this,"perfWindowStartMs",0);M(this,"perfFrameCount",0);M(this,"perfFrameTimes",[]);M(this,"lastDrawCalls",0);M(this,"lastPerf",null);M(this,"lastPickedLabel","none");M(this,"hostMode");M(this,"showStandaloneHud");M(this,"showHazeBar");M(this,"showMediaBar");M(this,"initialStreamPath");M(this,"hudMetaEl",null);M(this,"hudHazeInput",null);M(this,"sceneFog",null);M(this,"presentationMode",!1);M(this,"presentationElapsedSec",0);M(this,"pathPopoverOpen",!1);M(this,"toastTimer",null);M(this,"resizeRafId",null);M(this,"postResizeTimer",null);M(this,"lastResizeAtMs",0);M(this,"lastCssW",0);M(this,"lastCssH",0);M(this,"lastDpr",0);M(this,"resizeCount",0);M(this,"statusText","");M(this,"statusTone","neutral");let e=Ef(window.location.search);if(this.hostMode=e.host,this.showStandaloneHud=e.standaloneHud,this.showHazeBar=e.showHazeBar,this.showMediaBar=e.showMediaBar,this.fpsCapOverride=e.initialFpsCap,this.useMockAnimation=e.mock,this.initialStreamPath=e.initialStreamPath,this.hostMode==="window"&&this.initialStreamPath?(this.windowTicket=new URL(this.initialStreamPath,window.location.origin).searchParams.get("ticket"),this.windowTicket&&(this.aimEndpoint="/api/viz/aim")):e.aimRoute&&(this.aimEndpoint=e.aimRoute),this.hostMode==="dock"?document.body.classList.add("host-dock"):this.hostMode==="window"&&document.body.classList.add("host-window"),this.initialStreamPath)try{let t=_f(window.location.href);t!==window.location.href&&window.history?.replaceState&&window.history.replaceState(null,"",t)}catch{}this.canvas3d=document.getElementById("viz-canvas-3d"),this.canvas2d=document.getElementById("viz-canvas-2d"),this.labelsEl=document.getElementById("viz-labels"),this.hazeBarEl=document.getElementById("viz-haze-bar"),this.aimReadoutEl=document.getElementById("viz-aim-readout"),this.statusPillEl=document.getElementById("viz-status-pill"),this.mediaBarEl=document.getElementById("viz-media-bar"),this.pathPopoverEl=document.getElementById("viz-path-popover"),this.recPillEl=document.getElementById("viz-rec-pill"),this.hudEl=document.getElementById("viz-standalone-hud"),this.recorder=new uc({onExportChunk:t=>{this.bridge.send(t)},onStatusChanged:(t,i,n)=>{this.bridge.send({type:"media.status",recording:t,elapsedSec:Number(i.toFixed(2)),mimeType:n}),this.updateRecordingUi(t,i)},onError:t=>{this.bridge.sendError(t),this.showTransientToast(t)}}),this.fallback2d=new Gl(this.canvas2d,document.getElementById("viz-fallback-banner"),document.getElementById("viz-fallback-text")),this.fallback2d.setOnPick((t,i,n)=>{this.handleFixturePicked(t,i,n)}),this.stream=new sc({onStatus:(t,i,n)=>{this.updateStatusPill(t,i,n),t==="disconnected"&&this.windowTicket&&(this.windowSelectionTimer!==null&&window.clearInterval(this.windowSelectionTimer),this.windowSelectionTimer=null,this.active=!1,this.stopLoop(),this.picker?.setEnabled(!1)),this.bridge.send({type:"stream.status",state:t,source:i,message:n,lastFrameAgeMs:this.stream.getLastFrameAgeMs()})},onScene:t=>{this.useMockAnimation=!1;let i=$h(t);this.loadScene(i,!0),this.windowTicket&&this.windowSelectionTimer===null&&(this.readWindowSelection(),this.windowSelectionTimer=window.setInterval(()=>{this.readWindowSelection()},2e3))},onTicketNeeded:()=>{this.bridge.send({type:"stream.ticketNeeded"})},onError:t=>{this.bridge.sendError(t)}}),this.bridge.onMessage(t=>this.handleInbound(t)),this.currentSceneSpec=Rf(),this.fallback2d.setScene(this.currentSceneSpec),this.useMockAnimation&&(this.mockAnimator=new zl(this.currentSceneSpec.fixtures));try{this.initWebGL(e.requestedTier,this.currentSceneSpec)}catch(t){this.fallbackTo2DOnFailure(`3D initialization failed: ${t instanceof Error?t.message:String(t)}`)}if(window.addEventListener("resize",()=>this.onWindowResize()),typeof ResizeObserver<"u"){let t=document.getElementById("viz-root")??this.canvas3d;new ResizeObserver(()=>this.onWindowResize()).observe(t)}window.sxViz={...window.sxViz,getLastPerf:()=>this.lastPerf,getStats:()=>({host:this.hostMode,tier:this.tier,active:this.active,mode:this.mode,tool:this.tool,haze:this.haze,hazePreset:this.hazePreset,aimMode:this.aimMode,aimTarget:this.aimTool?.getTarget()??null,selectedCount:this.selectedIds.length,contextLost:this.contextLost,rafRunning:this.rafId!==null,fpsCap:this.getEffectiveFpsCap(),capabilities:this.caps,lastPerf:this.lastPerf,fixtureCount:this.currentSceneSpec.fixtures.length,shaftInstances:this.beams?.getLastShaftInstanceCount()??0,streamConnected:this.stream.isConnected(),useMockAnimation:this.useMockAnimation,hasInitialStream:this.initialStreamPath!==null,resizeCount:this.resizeCount,phase:this.mockAnimator?.getCurrentPhaseName()??"live",recording:this.recorder.isRecording(),presentationMode:this.presentationMode,flythroughPlaying:this.flythrough.isPlaying(),flythroughKeys:this.flythrough.getKeyCount(),objectCount:this.venueObjects?.getObjectCount()??0,loadedExternalCount:this.venueObjects?.getLoadedExternalCount()??0,pendingObjectLoads:this.venueObjects?.getPendingLoads()??0,crowdDensity:this.crowdDensityPreset,crowdCount:this.venueObjects?.getCrowdInstanceCount()??0,mirrorBallCount:this.venueObjects?.getMirrorBallCount()??0,mirrorBallSparkles:this.venueObjects?.getActiveSparkleCount()??0,ledScreens:this.ledScreens?.getStats()??null,atmosphere:this.atmosphere?.getStats()??null}),forceContextLoss:()=>this.triggerTestContextLoss(),setMockPhase:t=>{this.mockAnimator?.setPinnedPhase(t),this.updateHudActiveButtons()},setPreviewStates:(t,i=!0)=>{this.useMockAnimation=!1,this.liveStates.clear();for(let[n,s]of Object.entries(t))this.liveStates.set(n,{...Ds(),...s});i&&this.rig&&this.rig.update(0,this.liveStates,!0)},setCameraPose:(t,i)=>{this.cameraRig&&(this.flythrough.stop(),this.cameraRig.setPoseImmediate(t,i))},setAimMode:t=>{this.setAimMode(t)},aimAtPoint:(t,i,n)=>{let s={target:[t,i,n],normal:i>.2?[0,0,-1]:[0,1,0],surface:i>.2?"wall":"floor",objectName:"ManualTarget"};this.aimTool?.setTarget(s.target,s.normal,s.surface),this.handleAimHit(s,!0)},getCameraPose:()=>this.cameraRig?.getPose()??null,captureSnapshot:(t=!0)=>this.captureSnapshotNow(t),startRecording:t=>this.startVideoRecording(t),stopRecording:()=>this.stopVideoRecording(),getLastMediaExport:()=>this.recorder.getLastExport(),setPresentationMode:t=>this.setPresentationMode(t),setVenueObjects:t=>{this.currentSceneSpec={...this.currentSceneSpec,objects:t},this.loadVenueObjects(this.currentSceneSpec)},setCrowdDensity:t=>{this.setCrowdDensity(t)},setScreens:t=>{this.currentSceneSpec={...this.currentSceneSpec,screens:t},this.loadVenueObjects(this.currentSceneSpec)},updateScreen:t=>{this.ledScreens?.applyPatch(t)},setAtmosphere:t=>{this.atmosphere?.applyPatch(t),this.updateHazeBarButtons()}},this.buildHazeBar(),this.buildMediaBar(),this.showStandaloneHud&&this.buildStandaloneHud(),window.addEventListener("keydown",t=>{t.key==="Escape"&&this.presentationMode&&this.setPresentationMode(!1)}),this.canvas3d.addEventListener("dblclick",()=>{this.presentationMode&&this.setPresentationMode(!1)}),document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&this.presentationMode&&this.updateChromeVisibility()}),this.bridge.send({type:"ready",webgl2:this.caps.webgl2&&!this.contextLost,renderer:this.caps.renderer,maxTextureUnits:this.caps.maxTextureUnits,tier:this.tier}),this.initialStreamPath&&!this.useMockAnimation&&this.stream.open(this.initialStreamPath),this.startLoop()}initWebGL(e,t){let i=this.canvas3d.getContext("webgl2",{alpha:!1,antialias:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!i){this.fallbackTo2DOnFailure("WebGL2 is not available on this device");return}this.caps=d_(i),this.tier=e==="auto"?om(this.caps,this.hostMode):e,this.renderer=new El({canvas:this.canvas3d,context:i,antialias:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Ze,this.renderer.autoClear=!1,this.renderer.info.autoReset=!1,this.renderer.setClearColor(1053984,1),this.canvas3d.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.handleContextLost("WebGL GPU context was lost")},!1),this.canvas3d.addEventListener("webglcontextrestored",()=>{this.handleContextRestored()},!1),this.scene=new rn,this.scene.background=new ce(527121),this.sceneFog=new kr(527380,.0055),this.scene.fog=this.sceneFog,this.updateAtmosphericFog(),this.envMap=Du(this.renderer),this.scene.environment=this.envMap,this.scene.environmentIntensity=.16+this.ambient*.18,this.venue=new nc(t),this.venue.setAmbient(this.ambient),this.scene.add(this.venue.group),this.rig=new Wl(this.labelsEl),this.rig.loadFixtures(t.fixtures),this.rig.setLabelMode(this.labelMode),this.scene.add(this.rig.group),this.lightSystem=new Ul(this.caps.maxAnisotropy),this.lightSystem.patchMaterials(this.venue.stageMaterials),this.venueObjects=new Jl({onPatchMaterials:a=>this.lightSystem?.patchMaterials(a),onContentChanged:()=>{this.venue&&this.venue.sceneVersion++,this.lightSystem?.shadowAtlas.invalidateAll()}}),this.scene.add(this.venueObjects.group),this.scene.add(this.venueObjects.effectsGroup),this.ledScreens=new Rl({onPatchMaterials:a=>this.lightSystem?.patchMaterials(a),onContentChanged:()=>{this.venue&&this.venue.sceneVersion++,this.lightSystem?.shadowAtlas.invalidateAll()}}),this.scene.add(this.ledScreens.group),this.scene.add(this.ledScreens.lightsGroup),this.loadVenueObjects(t),t.crowdDensity!==void 0&&this.setCrowdDensity(t.crowdDensity),this.beams=new Ol(this.lightSystem),this.beams.setRoomBounds(this.venue.getRoomBounds()),this.beams.setHaze(this.haze),this.beams.setLineMode(this.lineMode),this.scene.add(this.beams.group),this.atmosphere=new Il({onPatchMaterials:a=>this.lightSystem?.patchMaterials(a),onHazeDriven:a=>{this.setHazeDensity(a,void 0,!1,!0)},onHazerStateChanged:()=>{this.updateHazeBarButtons()}}),this.atmosphere.setRoomBounds(this.venue.getRoomBounds()),this.atmosphere.setManualHazeBaseline(this.haze),this.scene.add(this.atmosphere.hardwareGroup),this.scene.add(this.atmosphere.effectsGroup),this.floorReflector=new Ll(this.caps.halfFloatRenderTarget),this.floorReflector.setRoom(t.room),this.scene.add(this.floorReflector.mesh),this.post=new Fl(this.caps.halfFloatRenderTarget);let n=this.canvas3d.getBoundingClientRect(),s=Math.max(1,n.width||window.innerWidth),o=Math.max(1,n.height||window.innerHeight);if(this.cameraRig=new lc(this.canvas3d,s/o),this.cameraRig.setRoomBounds(this.venue.getRoomBounds()),this.cameraRig.onUserInteract(()=>{this.flythrough.isPlaying()&&(this.flythrough.stop(),this.emitFlythroughState(),this.updatePathPopoverUi())}),this.picker=new hc(this.canvas3d,this.cameraRig.camera,()=>this.rig?.getPickableObjects()??[],(a,l,c)=>{this.handleFixturePicked(a,l,c)},()=>[...this.venueObjects?.getPickableObjects()??[],...this.ledScreens?.getAimableObjects()??[]],a=>{this.handleVenueObjectPicked(a)}),this.setupTools=new vc(this.cameraRig.camera,this.canvas3d,{onDraggingChanged:a=>{this.cameraRig&&(this.cameraRig.controls.enabled=!a),this.picker?.setEnabled(!a&&this.active&&!this.contextLost)},onDrag:a=>{this.bridge.send({type:"gizmo.drag",...a})},onCommit:a=>{this.bridge.send({type:"gizmo.commit",...a})}}),this.setupTools.setVenueContext(t.room,t.trusses),this.scene.add(this.setupTools.group),this.aimTool=new rc(this.canvas3d,this.cameraRig.camera,this.aimReadoutEl,{getAimableObjects:()=>[...this.venue?.getAimableObjects()??[],...this.venueObjects?.getAimableObjects()??[],...this.ledScreens?.getAimableObjects()??[]],getFixtureObjects:()=>this.rig?.getPickableObjects()??[],getSelectedFixtures:()=>this.getSelectedFixtureInstances(),onAim:(a,l)=>this.handleAimHit(a,l)}),this.scene.add(this.aimTool.group),this.applyTier(this.tier),this.handleResize(),this.mockAnimator){let a=this.mockAnimator.update(0);this.rig.update(0,a,!0)}}loadScene(e,t=!1){this.currentSceneSpec=e,this.liveStates.clear(),this.fallback2d.setScene(e),this.fallback2d.setSelection(this.selectedIds),this.venue&&this.lightSystem&&(this.venue.rebuild(e),this.venue.setAmbient(this.ambient),this.venue.setSetupMode(this.mode==="setup"),this.lightSystem.patchMaterials(this.venue.stageMaterials),this.lightSystem.shadowAtlas.invalidateAll()),this.rig&&(this.rig.loadFixtures(e.fixtures),this.rig.setSetupMode(this.mode==="setup"),this.rig.setSelection(this.selectedIds),this.rig.setLabelMode(this.labelMode),t&&this.rig.update(0,this.liveStates,!0)),this.beams&&this.venue&&this.beams.setRoomBounds(this.venue.getRoomBounds()),this.atmosphere&&this.venue&&this.atmosphere.setRoomBounds(this.venue.getRoomBounds()),this.loadVenueObjects(e),e.crowdDensity!==void 0&&this.setCrowdDensity(e.crowdDensity),this.floorReflector&&this.floorReflector.setRoom(e.room),this.cameraRig&&this.venue&&(this.cameraRig.setRoomBounds(this.venue.getRoomBounds()),this.cameraRig.setNamedCameras(e.cameras??[])),this.setupTools&&(this.setupTools.setVenueContext(e.room,e.trusses),this.syncSetupAttachment())}fallbackTo2DOnFailure(e){this.tier="lite",this.contextLost=!0,this.picker?.setEnabled(!1),this.canvas3d.style.display="none",this.updateChromeVisibility(),this.fallback2d.show(e),this.bridge.sendError(e)}getEffectiveDpr(e){let t=window.devicePixelRatio||1,i=this.hostMode==="dock"?Math.min(rm[e],1.25):rm[e];return Math.min(t,i)}applyTier(e){if(this.tier=e,!this.renderer||!this.lightSystem||!this.beams||!this.post)return;let t=this.getEffectiveDpr(e);this.renderer.setPixelRatio(t);let i=this.canvas3d.getBoundingClientRect(),n=Math.max(1,Math.round(i.width||window.innerWidth)),s=Math.max(1,Math.round(i.height||window.innerHeight));this.lastCssW=n,this.lastCssH=s,this.lastDpr=t,this.renderer.setSize(n,s,!1);let o=Math.max(2,Math.floor(n*t)),a=Math.max(2,Math.floor(s*t));this.lightSystem.setTier(e),this.beams.setTier(e),this.venue&&(this.venue.setTier(e),this.venueObjects?.setTier(e,this.venue.getRoomBounds()),this.renderer&&this.scene&&(e!=="lite"?this.venue.getPbrAssets().loadStudioHdri(this.renderer,e,l=>{this.scene&&this.tier!=="lite"&&(this.scene.environment=l)}):this.envMap&&(this.scene.environment=this.envMap))),this.ledScreens?.setTier(e),this.atmosphere?.setTier(e),this.floorReflector?.setTier(e),this.post.setTier(e,o,a),this.post.setExposure(this.exposure),this.updateHudActiveButtons()}getEffectiveFpsCap(){return this.fpsCapOverride!==null?this.fpsCapOverride:u_[this.tier]}onWindowResize(){if(!this.active){this.pendingResize=!0;return}this.resizeRafId===null&&(this.resizeRafId=window.requestAnimationFrame(()=>{if(this.resizeRafId=null,!this.active){this.pendingResize=!0;return}this.handleResize()}))}handleResize(){if(this.pendingResize=!1,this.fallback2d.isActive()&&this.fallback2d.resize(),!this.renderer||!this.cameraRig||!this.post)return;let e=this.canvas3d.getBoundingClientRect(),t=Math.max(1,Math.round(e.width||window.innerWidth)),i=Math.max(1,Math.round(e.height||window.innerHeight)),n=this.getEffectiveDpr(this.tier);if(t===this.lastCssW&&i===this.lastCssH&&Math.abs(n-this.lastDpr)<1e-4)return;this.lastCssW=t,this.lastCssH=i,this.lastDpr=n,this.resizeCount++,this.renderer.setPixelRatio(n),this.renderer.setSize(t,i,!1),this.cameraRig.resize(t,i);let s=Math.max(2,Math.floor(t*n)),o=Math.max(2,Math.floor(i*n)),a=performance.now(),l=a-this.lastResizeAtMs<120;this.lastResizeAtMs=a,this.hostMode==="dock"&&l&&this.tier!=="lite"?(this.postResizeTimer!==null&&window.clearTimeout(this.postResizeTimer),this.postResizeTimer=window.setTimeout(()=>{if(this.postResizeTimer=null,!this.active||!this.post)return;let c=this.getEffectiveDpr(this.tier);this.post.resize(Math.max(2,Math.floor(this.lastCssW*c)),Math.max(2,Math.floor(this.lastCssH*c)))},65)):(this.postResizeTimer!==null&&(window.clearTimeout(this.postResizeTimer),this.postResizeTimer=null),this.post.resize(s,o))}handleInbound(e){switch(e.type){case"active.set":{if(e.active===this.active)return;this.active=e.active,this.stream.setActive(this.active),this.picker?.setEnabled(this.active&&!this.contextLost),this.active?(this.pendingResize&&this.handleResize(),this.startLoop()):this.stopLoop(),this.updateHudActiveButtons();break}case"view.options":{if(e.tier!==void 0){let t=e.tier==="auto"?om(this.caps,this.hostMode):e.tier;this.applyTier(t)}e.fpsCap!==void 0&&(this.fpsCapOverride=e.fpsCap),e.hazePreset!==void 0?this.setHazeDensity(Ls[e.hazePreset],e.hazePreset,!1):e.haze!==void 0&&this.setHazeDensity(e.haze,void 0,!1),e.ambient!==void 0&&(this.ambient=e.ambient,this.venue?.setAmbient(this.ambient),this.scene&&(this.scene.environmentIntensity=.36+this.ambient*.38)),e.exposure!==void 0&&(this.exposure=e.exposure,this.post?.setExposure(this.exposure)),e.labelMode!==void 0?(this.labelMode=e.labelMode,this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(this.labelMode!=="off")):e.labels!==void 0&&(this.labelMode=e.labels?"name":"off",this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(e.labels)),e.lineMode!==void 0&&(this.lineMode=e.lineMode,this.beams?.setLineMode(this.lineMode)),e.showPeople!==void 0&&this.venue?.setShowPeople(e.showPeople),e.crowdDensity!==void 0&&this.setCrowdDensity(e.crowdDensity),this.updateHudActiveButtons();break}case"camera.preset":{this.applyCameraPreset(e.name);break}case"select.set":{this.selectedIds=e.ids,this.rig?.setSelection(e.ids),this.fallback2d.setSelection(e.ids),this.syncSetupAttachment(),this.aimMode&&this.aimTool?.setEnabled(!0);break}case"mode.set":{this.mode=e.mode;let t=this.mode==="setup";this.venue?.setSetupMode(t),this.rig?.setSetupMode(t),this.setupTools?.setMode(this.mode),this.syncSetupAttachment(),this.updateHudActiveButtons();break}case"tool.set":{this.tool=e.tool,e.tool==="aim"?(this.setAimMode(!0),this.setupTools?.setTool("select")):(this.aimMode&&this.setAimMode(!1),this.setupTools?.setTool(this.tool)),this.syncSetupAttachment(),this.updateHudActiveButtons();break}case"aim.set":{e.aimPath&&(this.aimEndpoint=e.aimPath),this.setAimMode(e.enabled),e.target===null?(this.aimTool?.clearTarget(),this.aimPreviewOverrides.clear()):e.target&&this.aimTool?.setTarget(e.target,[0,1,0],"floor");break}case"scene.load":{this.useMockAnimation=!1,e.envelope?this.loadScene($h(e.envelope),!0):e.scene&&this.loadScene(e.scene,!0);break}case"scene.patch":{e.room&&(this.currentSceneSpec={...this.currentSceneSpec,room:{...this.currentSceneSpec.room,...e.room}},this.loadScene(this.currentSceneSpec,!1)),e.fixtures&&e.fixtures.length>0&&(this.rig?.applyPosePatches(e.fixtures),this.fallback2d.setScene(this.currentSceneSpec),this.lightSystem?.shadowAtlas.invalidateAll());break}case"preview.ghost":{this.setupTools?.setPreviewGhosts(e.items);break}case"stream.open":{this.useMockAnimation=!1,this.stream.open(e.streamPath);break}case"stream.close":{this.stream.close();break}case"media.snapshot":{this.captureSnapshotNow(!0);break}case"media.record":{e.action==="start"?this.startVideoRecording(e.fps):this.stopVideoRecording();break}case"camera.path":{this.handleCameraPathCommand(e.action,e.keys,e.loop);break}case"view.presentation":{this.setPresentationMode(e.enabled);break}case"screen.set":{e.screens?(this.currentSceneSpec={...this.currentSceneSpec,screens:e.screens},this.loadVenueObjects(this.currentSceneSpec)):this.ledScreens?.applyPatch({screenId:e.screenId,mode:e.mode,pattern:e.pattern,mediaUrl:e.mediaUrl,pixels:e.pixels,brightness:e.brightness,lightRoom:e.lightRoom});break}case"atmosphere.set":{this.atmosphere?.applyPatch(e),this.updateHazeBarButtons();break}}}syncSetupAttachment(){if(!(!this.setupTools||!this.rig))if(this.mode==="setup"&&this.selectedIds.length===1){let e=this.rig.byKey.get(ai(this.selectedIds[0]))??null;this.setupTools.attachFixture(e)}else this.setupTools.attachFixture(null)}applyCameraPreset(e){if(this.cameraRig){if(e==="home"||e==="top"||e==="front"||e==="side"||e==="fit"){let t;if(e==="fit"&&this.rig)if(this.selectedIds.length>0){t=[];for(let i of this.selectedIds){let n=this.rig.byKey.get(ai(i));n&&t.push(n.root)}}else t=this.rig.getPickableObjects();this.cameraRig.applyPreset(e,!0,t);return}this.cameraRig.applyNamedCamera(e,!0)}}handleVenueObjectPicked(e){this.bridge.send({type:"object.pick",objectId:e}),this.lastPickedLabel=`obj:${e}`}loadVenueObjects(e){if(!this.venue)return;let{objects:t,screens:i}=gf(e.objects??[],e.screens??[]);this.venueObjects?.loadObjects(t,this.tier,this.venue.getRoomBounds()),this.ledScreens?.loadScreens(i,this.tier)}setCrowdDensity(e){this.crowdDensityPreset=typeof e=="number"?uf(e):e,this.venueObjects&&this.venue&&this.venueObjects.setCrowdDensity(e,this.tier,this.venue.getRoomBounds()),this.updateHazeBarButtons()}handleFixturePicked(e,t,i){if(this.bridge.send({type:"pick.fixture",fixtureId:e,member:t,additive:i}),this.lastPickedLabel=`${e}#${t}`,this.hostMode==="standalone"||this.hostMode==="window"){let n=`${e}:${t}`;if(i){let s=this.selectedIds.some(o=>ai(o)===n);this.selectedIds=s?this.selectedIds.filter(o=>ai(o)!==n):[...this.selectedIds,{fixtureId:e,member:t}]}else this.selectedIds=[{fixtureId:e,member:t}];this.showSelection(),this.publishWindowSelection(),this.aimMode&&this.aimTool?.setEnabled(!0)}}showSelection(){this.rig?.setSelection(this.selectedIds),this.fallback2d.setSelection(this.selectedIds),this.syncSetupAttachment()}async windowRequest(e,t){if(!this.windowTicket)throw new Error("The 3D window is disconnected.");return fetch(e,{method:t===void 0?"GET":"POST",headers:{"Content-Type":"application/json","X-Sx-Viz-Window":this.windowTicket},body:t===void 0?void 0:JSON.stringify(t),redirect:"error"})}publishWindowSelection(){if(!this.windowTicket||!this.stream.isConnected())return;let e=++this.windowSelectionEdit,t=this.selectedIds;this.windowSelectionWrite=this.windowSelectionWrite.then(async()=>{e!==this.windowSelectionEdit||!this.stream.isConnected()||await this.windowRequest("/api/viz/selection/set",{fixtures:t})}).catch(()=>{})}async readWindowSelection(){let e=this.windowSelectionEdit;try{await this.windowSelectionWrite;let t=await this.windowRequest("/api/viz/selection");if(!t.ok)return;let i=await t.json();if(e!==this.windowSelectionEdit||!this.stream.isConnected())return;this.selectedIds=i.fixtures,this.showSelection()}catch{}}async windowAim(e,t,i){if(!this.windowAimBusy){this.windowAimBusy=!0;try{let n=await this.windowRequest(e,t),s=await n.json();this.showTransientToast(n.ok&&s.ok?i:s.error||"The aim command failed.")}catch{this.showTransientToast("The aim command could not reach SX Studio.")}finally{this.windowAimBusy=!1}}}getSelectedFixtureInstances(){if(!this.rig)return[];let e=[];for(let t of this.selectedIds){let i=this.rig.byKey.get(ai(t));i&&i.root.visible&&e.push(i)}return e}setAimMode(e){this.aimMode=e,this.aimTool?.setEnabled(e),e||this.aimPreviewOverrides.clear(),this.updateHazeBarButtons(),this.updateHudActiveButtons()}handleAimHit(e,t){let i=this.getSelectedFixtureInstances(),n=i.map(s=>({fixtureId:s.spec.fixtureId,member:s.spec.member}));if(this.bridge.send({type:"aim.target",target:e.target,normal:e.normal,surface:e.surface,fixtures:n,commit:t}),this.aimEndpoint&&n.length>0&&(!this.windowTicket||t)){let s=Vf(e.target,n,t,this.currentSceneSpec.venueId,this.currentSceneSpec.rigId);this.windowTicket?this.windowAim("/api/viz/aim",s,"Aim applied."):fetch(this.aimEndpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}).catch(()=>{})}if(i.length>0&&!this.stream.isConnected())for(let s of i){if(s.spec.category!=="moving_head"&&s.spec.category!=="wash")continue;let o=Gf(s.spec.position,s.spec.rotation,e.target,s.spec.panRangeDeg,s.spec.tiltRangeDeg);this.aimPreviewOverrides.set(s.key,{panRad:o.panRad,tiltRad:o.tiltRad})}}handleContextLost(e){this.contextLost||(this.contextLost=!0,this.picker?.setEnabled(!1),this.canvas3d.style.display="none",this.updateChromeVisibility(),this.fallback2d.show(e),this.bridge.send({type:"contextLost"}))}handleContextRestored(){if(this.contextLost){if(this.contextLost=!1,this.picker?.setEnabled(this.active),this.fallback2d.hide(),this.canvas3d.style.display="block",this.updateChromeVisibility(),this.lightSystem?.shadowAtlas.invalidateAll(),this.renderer&&this.scene&&(this.envMap?.dispose(),this.envMap=Du(this.renderer),this.scene.environment=this.envMap,this.scene.environmentIntensity=.36+this.ambient*.38),this.floorReflector?.forceRebuild(),this.renderer&&this.post){let e=this.getEffectiveDpr(this.tier),t=this.canvas3d.getBoundingClientRect(),i=Math.max(1,Math.round(t.width||window.innerWidth)),n=Math.max(1,Math.round(t.height||window.innerHeight));this.post.forceRebuild(Math.floor(i*e),Math.floor(n*e))}this.applyTier(this.tier)}}triggerTestContextLoss(){if(!this.renderer){this.handleContextLost("Simulated GPU context loss");return}let t=this.renderer.getContext().getExtension("WEBGL_lose_context");t?t.loseContext():this.handleContextLost("Simulated GPU context loss")}startLoop(){if(!this.active||this.rafId!==null)return;let e=performance.now();this.lastTickMs=e,this.lastRenderMs=0,this.perfWindowStartMs=e,this.perfFrameCount=0,this.perfFrameTimes.length=0;let t=i=>{if(!this.active){this.rafId=null;return}this.rafId=window.requestAnimationFrame(t);let n=this.getEffectiveFpsCap();if(n>0&&this.lastRenderMs>0){let c=1e3/n;if(i-this.lastRenderMs<c-1.5)return}let s=Math.min(.1,Math.max(.001,(i-this.lastTickMs)*.001));this.lastTickMs=i,this.lastRenderMs=i,this.elapsedSec+=s;let o=performance.now();try{this.renderFrame(s)}catch(c){this.fallbackTo2DOnFailure(`3D render error: ${c instanceof Error?c.message:String(c)}`)}let a=performance.now()-o;this.perfFrameCount++,this.perfFrameTimes.push(a);let l=i-this.perfWindowStartMs;l>=1e3&&this.emitPerf(l,i)};this.rafId=window.requestAnimationFrame(t)}stopLoop(){this.rafId!==null&&(window.cancelAnimationFrame(this.rafId),this.rafId=null)}pullDynamicStates(){let e=this.stream.takeLatestSnapshot();if(e){let t=this.currentSceneSpec.fixtures,i=this.currentSceneSpec.modelsById;for(let n of e.records){let s=t[n.slotIndex];if(!s)continue;let o=s.modelId?i?.get(s.modelId):void 0,a=mf(n,o,e.header.clockMs);this.liveStates.set(ai(s),a)}return this.liveStates}if(this.useMockAnimation&&this.mockAnimator){let t=this.mockAnimator.update(this.elapsedSec);if(this.aimPreviewOverrides.size>0)for(let[i,n]of this.aimPreviewOverrides){let s=t.get(i);s&&(s.panRad=n.panRad,s.tiltRad=n.tiltRad)}return t}if(this.aimPreviewOverrides.size>0)for(let[t,i]of this.aimPreviewOverrides){let n=this.liveStates.get(t)??Ds();n.panRad=i.panRad,n.tiltRad=i.tiltRad,this.liveStates.set(t,n)}return this.liveStates}renderFrame(e){let t=this.pullDynamicStates();if(this.contextLost||!this.renderer||!this.scene){this.fallback2d.render(t),this.lastDrawCalls=0;return}if(this.rig&&this.rig.update(e,t,!1),this.cameraRig){if(this.flythrough.isPlaying()){let n=this.flythrough.step(e);n&&this.cameraRig.setPoseImmediate(n.position,n.target,n.fovDeg),this.flythrough.isPlaying()||(this.emitFlythroughState(),this.updatePathPopoverUi())}else if(this.presentationMode&&this.venue){this.presentationElapsedSec+=Math.max(0,e);let i=jf(this.venue.getRoomBounds(),this.presentationElapsedSec);this.cameraRig.setPoseImmediate(i.position,i.target,i.fovDeg)}else this.cameraRig.update(e);if(this.venue){let i=this.venue.getRoomBounds();this.venue.setCeilingRiggingVisible(this.cameraRig.camera.position.y<i.maxY-.05)}}if(this.aimTool?.update(e),this.renderer.info.reset(),this.lightSystem&&this.rig&&this.venue&&this.beams){let i=[this.beams.group,this.rig.group,this.venue.getSetupGuidesGroup()];this.floorReflector&&i.push(this.floorReflector.mesh),this.setupTools&&i.push(this.setupTools.group),this.aimTool&&i.push(this.aimTool.group),this.venueObjects&&i.push(this.venueObjects.effectsGroup),this.atmosphere&&i.push(this.atmosphere.effectsGroup),this.lightSystem.update(this.renderer,this.scene,this.rig.getVisibleFixtures(),this.venue.sceneVersion,i,this.lineMode),this.beams.update(this.lightSystem.activeSlots,this.elapsedSec);let n=Tf(this.lightSystem.activeSlots);this.venue.applyFloorBounce(n.color[0],n.color[1],n.color[2],n.energy,e),this.venueObjects?.update(e,this.lightSystem.activeSlots,this.venue.getRoomBounds()),this.atmosphere&&this.cameraRig&&this.atmosphere.update(e,this.elapsedSec,this.cameraRig.camera,this.currentSceneSpec.fixtures,t,this.lightSystem.activeSlots,this.haze)}if(this.ledScreens?.update(e,this.elapsedSec),this.floorReflector?.isEnabled()&&this.cameraRig&&this.venue&&this.beams){let i=[this.venue.getSetupGuidesGroup()];this.setupTools&&i.push(this.setupTools.group),this.aimTool&&i.push(this.aimTool.group),this.rig?.setOverlaysVisibleForReflection(!1),this.beams.setReflectionPass(!0),this.floorReflector.render(this.renderer,this.scene,this.cameraRig.camera,i),this.beams.setReflectionPass(!1),this.rig?.setOverlaysVisibleForReflection(!this.presentationMode)}if(this.post&&this.cameraRig&&this.beams&&this.post.render(this.renderer,this.scene,this.cameraRig.camera,this.beams),this.lastDrawCalls=this.renderer.info.render.calls,this.rig&&this.cameraRig){let i=this.canvas3d.getBoundingClientRect();this.rig.updateLabels(this.cameraRig.camera,i.width,i.height)}}emitPerf(e,t){let i=Number((this.perfFrameCount*1e3/e).toFixed(1)),n=this.perfFrameTimes.slice().sort((l,c)=>l-c),s=Number(am(n,.5).toFixed(2)),o=Number(am(n,.95).toFixed(2)),a={type:"perf",fps:i,frameMsP50:s,frameMsP95:o,tier:this.tier,drawCalls:this.lastDrawCalls};if(this.lastPerf=a,this.bridge.send(a),this.hudMetaEl){let l=this.useMockAnimation?this.mockAnimator?.getCurrentPhaseName()??"Mock":this.stream.getSourceName(),c=this.getEffectiveFpsCap();this.hudMetaEl.textContent=`FPS: ${a.fps} (cap ${c===0?"off":c}) | p50: ${a.frameMsP50} ms | p95: ${a.frameMsP95} ms
Tier: ${a.tier} | Draws: ${a.drawCalls} | Mode: ${this.mode}
Look: ${l} | Pick: ${this.lastPickedLabel}`}this.perfWindowStartMs=t,this.perfFrameCount=0,this.perfFrameTimes.length=0}buildStandaloneHud(){let e=this.hudEl;if(!e)return;e.style.display="flex",e.innerHTML="";let t=document.createElement("div");t.className="hud-title",t.textContent="SX 3D Visualiser (Standalone Test)",e.appendChild(t),this.hudMetaEl=document.createElement("div"),this.hudMetaEl.className="hud-meta",this.hudMetaEl.style.whiteSpace="pre-line",this.hudMetaEl.textContent="Starting...",e.appendChild(this.hudMetaEl);let i=document.createElement("div");i.className="hud-row";for(let y of["lite","balanced","ultra"]){let S=document.createElement("button");S.className="hud-btn",S.dataset.tier=y,S.textContent=y.toUpperCase(),S.onclick=()=>this.applyTier(y),i.appendChild(S)}e.appendChild(i);let n=document.createElement("div");n.className="hud-row";for(let y of["home","top","front","side","fit"]){let S=document.createElement("button");S.className="hud-btn",S.textContent=y[0].toUpperCase()+y.slice(1),S.onclick=()=>this.applyCameraPreset(y),n.appendChild(S)}e.appendChild(n);let s=document.createElement("div");s.className="hud-row";let o=document.createElement("button");o.className="hud-btn",o.dataset.toggle="setup",o.textContent="Setup Mode",o.onclick=()=>{let y=this.mode==="live"?"setup":"live";this.handleInbound({type:"mode.set",mode:y}),y==="setup"&&this.tool==="select"&&this.handleInbound({type:"tool.set",tool:"move"})},s.appendChild(o);for(let y of["select","move","rotate"]){let S=document.createElement("button");S.className="hud-btn",S.dataset.tool=y,S.textContent=y[0].toUpperCase()+y.slice(1),S.onclick=()=>this.handleInbound({type:"tool.set",tool:y}),s.appendChild(S)}e.appendChild(s);let a=document.createElement("div");a.className="hud-row";let l=document.createElement("button");l.className="hud-btn",l.dataset.toggle="labels",l.textContent="Labels",l.onclick=()=>{this.labelMode=this.labelMode==="off"?"name":"off",this.rig?.setLabelMode(this.labelMode),this.fallback2d.setLabelsVisible(this.labelMode!=="off"),this.updateHudActiveButtons()},a.appendChild(l);let c=document.createElement("button");c.className="hud-btn",c.dataset.toggle="line",c.textContent="Lines",c.onclick=()=>{this.lineMode=!this.lineMode,this.beams?.setLineMode(this.lineMode),this.updateHudActiveButtons()},a.appendChild(c);let u=document.createElement("button");u.className="hud-btn",u.dataset.toggle="pause",u.textContent="Pause",u.onclick=()=>{this.handleInbound({type:"active.set",active:!this.active})},a.appendChild(u);let h=document.createElement("button");h.className="hud-btn",h.textContent="Test 2D",h.onclick=()=>this.triggerTestContextLoss(),a.appendChild(h),e.appendChild(a);let d=document.createElement("div");d.className="hud-row";let p=document.createElement("button");p.className="hud-btn active",p.dataset.phase="auto",p.textContent="Auto",p.onclick=()=>{this.mockAnimator?.setPinnedPhase(null),this.updateHudActiveButtons()},d.appendChild(p),kl.forEach((y,S)=>{let _=document.createElement("button");_.className="hud-btn",_.dataset.phase=String(S),_.textContent=String(S+1),_.title=y,_.onclick=()=>{this.mockAnimator?.setPinnedPhase(S),this.updateHudActiveButtons()},d.appendChild(_)}),e.appendChild(d);let f=document.createElement("label");f.className="hud-slider",f.innerHTML="<span>Haze</span>";let v=document.createElement("input");v.type="range",v.min="0",v.max="1",v.step="0.02",v.value=String(this.haze),this.hudHazeInput=v,v.oninput=()=>{this.setHazeDensity(Number(v.value),void 0,!0)},f.appendChild(v),e.appendChild(f);let m=document.createElement("label");m.className="hud-slider",m.innerHTML="<span>Ambient</span>";let g=document.createElement("input");g.type="range",g.min="0",g.max="1",g.step="0.02",g.value=String(this.ambient),g.oninput=()=>{this.ambient=Number(g.value),this.venue?.setAmbient(this.ambient),this.scene&&(this.scene.environmentIntensity=.36+this.ambient*.38)},m.appendChild(g),e.appendChild(m),this.updateHudActiveButtons()}setHazeDensity(e,t,i=!1,n=!1){this.haze=Math.max(0,Math.min(1,e)),this.hazePreset=t??df(this.haze),this.beams?.setHaze(this.haze),this.updateAtmosphericFog(),!n&&this.atmosphere&&(this.atmosphere.applyPatch({hazerAuto:!1}),this.atmosphere.setManualHazeBaseline(this.haze)),this.hudHazeInput&&(this.hudHazeInput.value=String(this.haze)),this.updateHazeBarButtons(),i&&this.bridge.send({type:"view.haze",preset:this.hazePreset,haze:this.haze})}updateAtmosphericFog(){this.sceneFog&&(this.sceneFog.density=this.haze<=.01?0:.0012+Math.pow(this.haze,1.35)*.0115)}buildHazeBar(){let e=this.hazeBarEl;if(!e)return;if(!this.showHazeBar||this.contextLost){e.style.display="none";return}e.style.display="flex",e.innerHTML="",e.addEventListener("pointerdown",a=>a.stopPropagation()),e.addEventListener("pointerup",a=>a.stopPropagation()),e.addEventListener("wheel",a=>a.stopPropagation());let t=document.createElement("span");t.className="haze-bar-label",t.textContent="Haze",e.appendChild(t);let i=this.hostMode==="dock",n=document.createElement("button");n.type="button",n.className="haze-bar-btn",n.dataset.hazeAuto="1",n.textContent="Auto",n.title="Follow live haze machine fixture",n.style.display="none",n.onclick=()=>{this.atmosphere&&(this.atmosphere.applyPatch({hazerAuto:!0}),this.updateHazeBarButtons())},e.appendChild(n);let s=[{id:"off",label:"Off"},{id:"light",label:"Light"},{id:"medium",label:i?"Med":"Medium"},{id:"heavy",label:"Heavy"}];for(let a of s){let l=document.createElement("button");l.type="button",l.className="haze-bar-btn",l.dataset.hazePreset=a.id,l.textContent=a.label,l.onclick=()=>{this.setHazeDensity(Ls[a.id],a.id,!0)},e.appendChild(l)}let o=document.createElement("span");if(o.className="haze-bar-sep",e.appendChild(o),i){let a=document.createElement("button");a.type="button",a.className="haze-bar-btn",a.dataset.action="home",a.textContent="Home",a.onclick=()=>{this.applyCameraPreset("home")},e.appendChild(a)}else{let a=document.createElement("button");a.type="button",a.className="haze-bar-btn",a.dataset.action="aim",a.textContent="Aim",a.onclick=()=>{this.setAimMode(!this.aimMode)},e.appendChild(a);let l=document.createElement("button");l.type="button",l.className="haze-bar-btn",l.dataset.action="crowd",l.textContent="Crowd: Off",l.onclick=()=>{let h=["off","light","medium","packed"],d=(h.indexOf(this.crowdDensityPreset)+1)%h.length;this.setCrowdDensity(h[d])},e.appendChild(l);let c=document.createElement("span");c.className="haze-bar-sep",e.appendChild(c);let u=[{key:"lowFog",label:"Fog"},{key:"co2",label:"CO2"},{key:"sparkulars",label:"Sparks"},{key:"lasers",label:"Laser"}];for(let h of u){let d=document.createElement("button");d.type="button",d.className="haze-bar-btn",d.dataset.fxKey=h.key,d.textContent=h.label,d.onclick=()=>{if(!this.atmosphere)return;let f=this.atmosphere.getState()[h.key];this.atmosphere.applyPatch({[h.key]:f>.05?0:1}),this.updateHazeBarButtons()},e.appendChild(d)}if(this.windowTicket){let h=document.createElement("button");h.type="button",h.className="haze-bar-btn",h.textContent="Release aim",h.onclick=()=>{this.windowAim("/api/viz/aim/release",{},"Aim released.")},e.appendChild(h)}}this.updateHazeBarButtons()}updateHazeBarButtons(){if(!this.hazeBarEl)return;let e=this.atmosphere?.getState(),t=e?.hazerAuto??!1,i=(e?.hazerFixtureCount??0)>0,n=this.hazeBarEl.querySelectorAll(".haze-bar-btn");for(let s of n)if(s.dataset.hazeAuto)s.style.display=i||t?"":"none",s.classList.toggle("active",t);else if(s.dataset.hazePreset)s.classList.toggle("active",!t&&s.dataset.hazePreset===this.hazePreset);else if(s.dataset.action==="aim")s.classList.toggle("active",this.aimMode);else if(s.dataset.action==="crowd"){let o={off:"Crowd: Off",light:"Crowd: Light",medium:"Crowd: Med",packed:"Crowd: Full"};s.textContent=o[this.crowdDensityPreset],s.classList.toggle("active",this.crowdDensityPreset!=="off")}else if(s.dataset.fxKey&&e){let o=s.dataset.fxKey;s.classList.toggle("active",e[o]>.05)}}captureSnapshotNow(e=!0){if(this.contextLost||!this.renderer)return this.bridge.sendError("Cannot capture snapshot while 3D renderer is inactive"),null;let t=this.recorder.captureSnapshot(this.canvas3d,()=>this.renderFrame(0),e);return t&&this.showTransientToast("Saved PNG"),t}startVideoRecording(e){if(this.contextLost||!this.renderer)return this.bridge.sendError("Cannot record video while 3D renderer is inactive"),!1;let t=e??this.getEffectiveFpsCap(),i=this.recorder.startRecording(this.canvas3d,t);return this.updateMediaBarUi(),i}async stopVideoRecording(){let e=await this.recorder.stopRecording();return this.updateMediaBarUi(),e&&this.showTransientToast("Saved Video"),e}handleCameraPathCommand(e,t,i=!0){if(e==="addKey"&&this.cameraRig){let n=this.cameraRig.getPose();this.flythrough.addKey(n.position,n.target,n.fovDeg)}else e==="setKeys"&&t?this.flythrough.setKeys(t):e==="clear"?this.flythrough.clearKeys():e==="play"?this.flythrough.play(i)||this.showTransientToast("Add at least 2 keys"):e==="stop"&&this.flythrough.stop();this.emitFlythroughState(),this.updatePathPopoverUi(),this.updateMediaBarUi()}emitFlythroughState(){this.bridge.send({type:"camera.pathState",playing:this.flythrough.isPlaying(),keyCount:this.flythrough.getKeyCount()})}setPresentationMode(e){if(this.presentationMode!==e){if(this.presentationMode=e,e){this.presentationElapsedSec=0,this.pathPopoverOpen=!1;let t=document.documentElement;typeof t.requestFullscreen=="function"&&!document.fullscreenElement&&t.requestFullscreen().catch(()=>{})}else document.fullscreenElement&&typeof document.exitFullscreen=="function"&&document.exitFullscreen().catch(()=>{});this.updateChromeVisibility(),this.bridge.send({type:"view.presentationChanged",enabled:this.presentationMode})}}updateChromeVisibility(){let e=this.presentationMode||this.contextLost;this.hazeBarEl&&(this.hazeBarEl.style.display=!e&&this.showHazeBar?"flex":"none"),this.mediaBarEl&&(this.mediaBarEl.style.display=!e&&this.showMediaBar?"flex":"none"),this.pathPopoverEl&&(this.pathPopoverEl.style.display=!e&&this.showMediaBar&&this.pathPopoverOpen?"flex":"none"),this.hudEl&&(this.hudEl.style.display=!e&&this.showStandaloneHud?"flex":"none"),this.labelsEl&&(this.labelsEl.style.display=e?"none":"block"),this.statusPillEl&&(this.statusPillEl.style.display=!e&&this.hostMode==="window"&&this.statusText.length>0?"flex":"none"),this.aimReadoutEl&&(e?this.aimReadoutEl.style.display="none":(this.aimMode||this.aimTool?.getTarget())&&(this.aimReadoutEl.style.display="block")),this.aimTool&&(this.aimTool.group.visible=!e),this.rig?.setOverlaysVisibleForReflection(!e),this.recPillEl&&this.presentationMode&&(this.recPillEl.style.display="none")}showTransientToast(e){!this.recPillEl||this.presentationMode||this.recorder.isRecording()||(this.recPillEl.classList.remove("recording"),this.recPillEl.textContent=e,this.recPillEl.style.display="flex",this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastTimer=null,this.recPillEl&&!this.recorder.isRecording()&&(this.recPillEl.style.display="none")},2e3))}updateRecordingUi(e,t){let i=Math.floor(t/60),n=Math.floor(t%60),s=`${i}:${String(n).padStart(2,"0")}`;this.recPillEl&&(e&&!this.presentationMode?(this.recPillEl.classList.add("recording"),this.recPillEl.textContent=`REC ${s}`,this.recPillEl.style.display="flex"):e||(this.recPillEl.classList.remove("recording"),this.toastTimer===null&&(this.recPillEl.style.display="none"))),this.updateMediaBarUi(s)}updateStatusPill(e,t,i){if(this.hostMode==="window"){if(e==="live"){let n=i&&i.trim().length>0?i:t??"SX Player";this.statusText=`Live: ${n}`,this.statusTone="live"}else e==="idle"?(this.statusText=i&&i.trim().length>0?i:"Idle",this.statusTone="neutral"):e==="connecting"?(this.statusText="Connecting to live stream...",this.statusTone="neutral"):e==="connected"?(this.statusText="Connected",this.statusTone="live"):e==="patchMismatch"||e==="outputLost"?(this.statusText=i&&i.trim().length>0?i:e,this.statusTone="warn"):(this.statusText="Stream disconnected",this.statusTone="warn");this.statusPillEl&&(this.statusPillEl.textContent=this.statusText,this.statusPillEl.classList.toggle("live",this.statusTone==="live"),this.statusPillEl.classList.toggle("warn",this.statusTone==="warn"),this.statusPillEl.style.display=!this.presentationMode&&!this.contextLost&&this.statusText.length>0?"flex":"none")}}buildMediaBar(){let e=this.mediaBarEl;if(!e)return;if(!this.showMediaBar){e.style.display="none";return}e.style.display="flex",e.innerHTML="",e.addEventListener("pointerdown",o=>o.stopPropagation()),e.addEventListener("pointerup",o=>o.stopPropagation()),e.addEventListener("wheel",o=>o.stopPropagation());let t=document.createElement("button");t.type="button",t.className="haze-bar-btn",t.dataset.mediaAction="snapshot",t.textContent="PNG",t.onclick=()=>{this.captureSnapshotNow(!0)},e.appendChild(t);let i=document.createElement("button");i.type="button",i.className="haze-bar-btn",i.dataset.mediaAction="record",i.textContent="Rec",i.onclick=()=>{this.recorder.isRecording()?this.stopVideoRecording():this.startVideoRecording()},e.appendChild(i);let n=document.createElement("button");n.type="button",n.className="haze-bar-btn",n.dataset.mediaAction="path",n.textContent="Path",n.onclick=()=>{this.pathPopoverOpen=!this.pathPopoverOpen,this.updateChromeVisibility(),this.updateMediaBarUi(),this.updatePathPopoverUi()},e.appendChild(n);let s=document.createElement("button");s.type="button",s.className="haze-bar-btn",s.dataset.mediaAction="present",s.textContent="Present",s.onclick=()=>{this.setPresentationMode(!this.presentationMode)},e.appendChild(s),this.buildPathPopover(),this.updateMediaBarUi()}buildPathPopover(){let e=this.pathPopoverEl;if(!e)return;e.innerHTML="",e.addEventListener("pointerdown",o=>o.stopPropagation()),e.addEventListener("pointerup",o=>o.stopPropagation()),e.addEventListener("wheel",o=>o.stopPropagation());let t=document.createElement("button");t.type="button",t.className="haze-bar-btn",t.dataset.pathAction="addKey",t.textContent="Add Key",t.onclick=()=>this.handleCameraPathCommand("addKey"),e.appendChild(t);let i=document.createElement("button");i.type="button",i.className="haze-bar-btn",i.dataset.pathAction="playToggle",i.textContent="Play",i.onclick=()=>{this.handleCameraPathCommand(this.flythrough.isPlaying()?"stop":"play",void 0,!0)},e.appendChild(i);let n=document.createElement("button");n.type="button",n.className="haze-bar-btn",n.dataset.pathAction="clear",n.textContent="Clear",n.onclick=()=>this.handleCameraPathCommand("clear"),e.appendChild(n);let s=document.createElement("span");s.className="path-key-count",s.dataset.pathCount="1",s.textContent="0 keys",e.appendChild(s)}updateMediaBarUi(e){if(!this.mediaBarEl)return;let t=this.mediaBarEl.querySelector('[data-media-action="record"]');if(t){let s=this.recorder.isRecording();t.classList.toggle("recording",s),t.textContent=s?`Stop ${e??"0:00"}`:"Rec"}let i=this.mediaBarEl.querySelector('[data-media-action="path"]');i&&i.classList.toggle("active",this.pathPopoverOpen||this.flythrough.isPlaying());let n=this.mediaBarEl.querySelector('[data-media-action="present"]');n&&n.classList.toggle("active",this.presentationMode)}updatePathPopoverUi(){if(!this.pathPopoverEl)return;let e=this.pathPopoverEl.querySelector('[data-path-action="playToggle"]');if(e){let i=this.flythrough.isPlaying();e.classList.toggle("active",i),e.textContent=i?"Stop":"Play"}let t=this.pathPopoverEl.querySelector('[data-path-count="1"]');if(t){let i=this.flythrough.getKeyCount();t.textContent=i===1?"1 key":`${i} keys`}}updateHudActiveButtons(){if(!this.hudEl)return;let e=this.hudEl.querySelectorAll(".hud-btn");for(let t of e)t.dataset.tier?t.classList.toggle("active",t.dataset.tier===this.tier):t.dataset.tool?t.classList.toggle("active",t.dataset.tool===this.tool):t.dataset.toggle==="setup"?t.classList.toggle("active",this.mode==="setup"):t.dataset.toggle==="labels"?t.classList.toggle("active",this.labelMode!=="off"):t.dataset.toggle==="line"?t.classList.toggle("active",this.lineMode):t.dataset.toggle==="pause"&&(t.classList.toggle("active",!this.active),t.textContent=this.active?"Pause":"Resume")}};window.addEventListener("DOMContentLoaded",()=>{new Wu});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
