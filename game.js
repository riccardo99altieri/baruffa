var Ym=Object.defineProperty;var $m=(n,t)=>{for(var e in t)Ym(n,e,{get:t[e],enumerable:!0})};var me={"borgo.bin":"401c6e2f","borgo.json":"eef66d10","chars.bin":"ad3a7ad0","chars.json":"65a9c366","porto.bin":"9662a53a","porto.json":"5a0cea25","weapons.bin":"6e0bdd87","weapons.json":"30d0d8aa"};var xf=0,Bh=1,vf=2;var Ta=1,yf=2,Sr=3,ds=0,je=1,Ti=2,Ps=0,fs=1,Ls=2,Hh=3,Vh=4,_f=5;var Ns=100,bf=101,Mf=102,Sf=103,wf=104,Tf=200,Ef=201,Af=202,Rf=203,Gh=204,Wh=205,Cf=206,If=207,Pf=208,Lf=209,Nf=210,Df=211,Uf=212,Ff=213,Of=214,ko=0,Bo=1,Ho=2,cr=3,Vo=4,Go=5,Wo=6,qo=7,qh=0,zf=1,kf=2,Mn=0,Xh=1,Yh=2,$h=3,Ea=4,Zh=5,Jh=6,Kh=7,Ih="attached",Bf="detached",jh=300,Xn=301,ps=302,Aa=303,Ra=304,hr=1e3,xn=1001,Xo=1002,De=1003,fl=1004;var Qh=1005;var ri=1006,Hf=1007;var Ds=1008;var Ei=1009,tu=1010,eu=1011,wr=1012,pl=1013,on=1014,Ai=1015,ln=1016,ml=1017,gl=1018,Us=1020,iu=35902,nu=35899,su=1021,ru=1022,qi=1023,yn=1026,Sn=1027,xl=1028,vl=1029,ms=1030,yl=1031;var _l=1033,Ca=33776,Ia=33777,Pa=33778,La=33779,bl=35840,Ml=35841,Sl=35842,wl=35843,Tl=36196,El=37492,Al=37496,Rl=37488,Cl=37489,Na=37490,Il=37491,Pl=37808,Ll=37809,Nl=37810,Dl=37811,Ul=37812,Fl=37813,Ol=37814,zl=37815,kl=37816,Bl=37817,Hl=37818,Vl=37819,Gl=37820,Wl=37821,ql=36492,Xl=36494,Yl=36495,$l=36283,Zl=36284,Da=36285,Jl=36286;var ea=2300,Yo=2301,Fo=2302,Ph=2303,Lh=2400,Nh=2401,Dh=2402;var Vf=3200;var Kl=0,Gf=1,cn="",si="srgb",ia="srgb-linear",na="linear",_e="srgb";var Oo=7680;var Wf=519,qf=512,Xf=513,Yf=514,au=515,$f=516,Zf=517,ou=518,lu=519,Jf=35044;var cu="300 es",Wi=2e3,ur=2001;function Jm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Km={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Km.Float16Array=Float16Array);function jm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Kf(){let n=dr("canvas");return n.style.display="block",n}var Nd={},fr=null;function hu(...n){let t="THREE."+n.shift();fr?fr("log",t,...n):console.log(t,...n)}function jf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Bt(...n){n=jf(n);let t="THREE."+n.shift();if(fr)fr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=jf(n);let t="THREE."+n.shift();if(fr)fr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function vn(...n){let t=n.join(" ");t in Nd||(Nd[t]=!0,Bt(...n))}function Qf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var tp={[ko]:ko,[Ho]:Wo,[Vo]:Vo,[cr]:Go,[Bo]:Bo,[Wo]:Ho,[qo]:qo,[Go]:cr},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,Qr=Math.PI/180,pr=180/Math.PI;function Fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[n&255]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function ce(n,t,e){return Math.max(t,Math.min(e,n))}function uu(n,t){return(n%t+t)%t}function Qm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function t0(n,t,e){return n!==t?(e-n)/(t-n):0}function ta(n,t,e){return(1-e)*n+e*t}function e0(n,t,e,i){return ta(n,t,1-Math.exp(-e*i))}function i0(n,t=1){return t-Math.abs(uu(n,t*2)-t)}function n0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function s0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function r0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function a0(n,t){return n+Math.random()*(t-n)}function o0(n){return n*(.5-Math.random())}function l0(n){n!==void 0&&(Dd=n);let t=Dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function c0(n){return n*Qr}function h0(n){return n*pr}function u0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function d0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ua(n){return Math.pow(2,Math.floor(Math.log2(n)))}function f0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function du(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ep(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ip(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Os={DEG2RAD:Qr,RAD2DEG:pr,generateUUID:Fs,clamp:ce,euclideanModulo:uu,mapLinear:Qm,inverseLerp:t0,lerp:ta,damp:e0,pingpong:i0,smoothstep:n0,smootherstep:s0,randInt:r0,randFloat:a0,randFloatSpread:o0,seededRandom:l0,degToRad:c0,radToDeg:h0,isPowerOfTwo:u0,ceilPowerOfTwo:d0,floorPowerOfTwo:Ua,setQuaternionFromProperEuler:f0,normalize:ip,denormalize:ep},ie=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ud.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ah.copy(this).projectOnVector(t),this.sub(ah)}reflect(t){return this.sub(ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new H,Ud=new Je,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=s[0],m=s[3],g=s[6],_=s[1],w=s[4],M=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*v+o*_+l*A,r[3]=a*m+o*w+l*T,r[6]=a*g+o*M+l*x,r[1]=c*v+h*_+d*A,r[4]=c*m+h*w+d*T,r[7]=c*g+h*M+d*x,r[2]=u*v+f*_+p*A,r[5]=u*m+f*w+p*T,r[8]=u*g+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(t,e)),this}rotate(t){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-t)),this}translate(t,e){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oh=new Zt,Fd=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p0(){let n={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cn?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ia]:{primaries:t,whitePoint:i,transfer:na,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),n}var de=p0();function Bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function lr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ys,$o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ys===void 0&&(Ys=dr("canvas")),Ys.width=t.width,Ys.height=t.height;let s=Ys.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ys}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Bn(e[i]/255)*255):e[i]=Bn(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m0=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lh(s[a].image)):r.push(lh(s[a]))}else r=lh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function lh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$o.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var g0=0,ch=new H,bi=class n extends _n{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=xn,s=xn,r=ri,a=Ds,o=qi,l=Ei,c=n.DEFAULT_ANISOTROPY,h=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Fs(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ch).x}get height(){return this.source.getSize(ch).y}get depth(){return this.source.getSize(ch).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hr:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case Xo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hr:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case Xo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=jh;bi.DEFAULT_ANISOTROPY=1;var ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,A=(g+1)/2,T=(h+u)/4,x=(d+v)/4,E=(p+m)/4;return w>M&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=x/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=E/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends _n{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new bi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Zo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},sa=class extends bi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jo=class extends bi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $t=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),a=1/$s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(x0,t,v0)}lookAt(t,e,i){let s=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),ns.crossVectors(i,Li),ns.lengthSq()===0&&(Math.abs(i.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),ns.crossVectors(i,Li)),ns.normalize(),ao.crossVectors(Li,ns),s[0]=ns.x,s[4]=ao.x,s[8]=Li.x,s[1]=ns.y,s[5]=ao.y,s[9]=Li.y,s[2]=ns.z,s[6]=ao.z,s[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],w=i[7],M=i[11],A=i[15],T=s[0],x=s[4],E=s[8],N=s[12],R=s[1],U=s[5],B=s[9],L=s[13],k=s[2],q=s[6],J=s[10],P=s[14],F=s[3],O=s[7],$=s[11],lt=s[15];return r[0]=a*T+o*R+l*k+c*F,r[4]=a*x+o*U+l*q+c*O,r[8]=a*E+o*B+l*J+c*$,r[12]=a*N+o*L+l*P+c*lt,r[1]=h*T+d*R+u*k+f*F,r[5]=h*x+d*U+u*q+f*O,r[9]=h*E+d*B+u*J+f*$,r[13]=h*N+d*L+u*P+f*lt,r[2]=p*T+v*R+m*k+g*F,r[6]=p*x+v*U+m*q+g*O,r[10]=p*E+v*B+m*J+g*$,r[14]=p*N+v*L+m*P+g*lt,r[3]=_*T+w*R+M*k+A*F,r[7]=_*x+w*U+M*q+A*O,r[11]=_*E+w*B+M*J+A*$,r[15]=_*N+w*L+M*P+A*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*f-c*u,w=o*f-c*d,M=o*u-l*d,A=a*f-c*h,T=a*u-l*h,x=a*d-o*h;return e*(v*_-m*w+g*M)-i*(p*_-m*A+g*T)+s*(p*w-v*A+g*x)-r*(p*M-v*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-i*a,w=e*l-s*a,M=e*c-r*a,A=i*l-s*o,T=i*c-r*o,x=s*c-r*l,E=h*v-d*p,N=h*m-u*p,R=h*g-f*p,U=d*m-u*v,B=d*g-f*v,L=u*g-f*m,k=_*L-w*B+M*U+A*R-T*N+x*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/k;return t[0]=(o*L-l*B+c*U)*q,t[1]=(s*B-i*L-r*U)*q,t[2]=(v*x-m*T+g*A)*q,t[3]=(u*T-d*x-f*A)*q,t[4]=(l*R-a*L-c*N)*q,t[5]=(e*L-s*R+r*N)*q,t[6]=(m*M-p*x-g*w)*q,t[7]=(h*x-u*M+f*w)*q,t[8]=(a*B-o*R+c*E)*q,t[9]=(i*R-e*B-r*E)*q,t[10]=(p*T-v*M+g*_)*q,t[11]=(d*M-h*T-f*_)*q,t[12]=(o*N-a*U-l*E)*q,t[13]=(e*U-i*N+s*E)*q,t[14]=(v*w-p*A-m*_)*q,t[15]=(h*A-d*w+u*_)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,v=a*h,m=a*d,g=o*d,_=l*c,w=l*h,M=l*d,A=i.x,T=i.y,x=i.z;return s[0]=(1-(v+g))*A,s[1]=(f+M)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(u+g))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(p+w)*x,s[9]=(m-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),l=$s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),tn.copy(this);let c=1/a,h=1/o,d=1/l;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=h,tn.elements[5]*=h,tn.elements[6]*=h,tn.elements[8]*=d,tn.elements[9]*=d,tn.elements[10]*=d,e.setFromRotationMatrix(tn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Wi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Wi)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ur)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Wi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Wi)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===ur)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},$s=new H,tn=new $t,x0=new H(0,0,0),v0=new H(1,1,1),ns=new H,ao=new H,Li=new H,zd=new $t,kd=new Je,Di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,Bd=new H,Zs=new Je,Un=new $t,oo=new H,qr=new H,_0=new H,b0=new Je,Hd=new H(1,0,0),Vd=new H(0,1,0),Gd=new H(0,0,1),Wd={type:"added"},M0={type:"removed"},Js={type:"childadded",child:null},hh={type:"childremoved",child:null},uh=!0,dh=!0,fi=class n extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Di,i=new Je,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Zt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=uh,this.matrixWorldAutoUpdate=dh,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(t,e){return Zs.setFromAxisAngle(t,e),this.quaternion.premultiply(Zs),this}rotateX(t){return this.rotateOnAxis(Hd,t)}rotateY(t){return this.rotateOnAxis(Vd,t)}rotateZ(t){return this.rotateOnAxis(Gd,t)}translateOnAxis(t,e){return Bd.copy(t).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hd,t)}translateY(t){return this.translateOnAxis(Vd,t)}translateZ(t){return this.translateOnAxis(Gd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oo.copy(t):oo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(qr,oo,this.up):Un.lookAt(oo,qr,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Un),this.quaternion.premultiply(Zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wd),Js.child=t,this.dispatchEvent(Js),Js.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M0),hh.child=t,this.dispatchEvent(hh),hh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wd),Js.child=t,this.dispatchEvent(Js),Js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,_0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh=t}};fi.DEFAULT_UP=new H(0,1,0);var ze=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},S0={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},en={h:0,s:0,l:0},ws={h:0,s:0,l:0};function fh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=i,de.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=de.workingColorSpace){if(t=uu(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=fh(a,r,t+1/3),this.g=fh(a,r,t),this.b=fh(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=si){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let i=np[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return de.workingToColorSpace(di.copy(this),t),Math.round(ce(di.r*255,0,255))*65536+Math.round(ce(di.g*255,0,255))*256+Math.round(ce(di.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(di.copy(this),e);let i=di.r,s=di.g,r=di.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=si){de.workingToColorSpace(di.copy(this),t);let e=di.r,i=di.g,s=di.b;return t!==si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(en),this.setHSL(en.h+t,en.s+e,en.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(en),t.getHSL(ws),en.s===0&&(en.h=ws.h),ws.s===0&&(ws.h=en.h);let i=ta(en.h,ws.h,e),s=ta(en.s,ws.s,e),r=ta(en.l,ws.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Et;Et.NAMES=np;var aa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Et(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},an=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},nn=new H,Fn=new H,ph=new H,On=new H,Ks=new H,js=new H,qd=new H,mh=new H,gh=new H,xh=new H,vh=new ge,yh=new ge,_h=new ge,oa=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),nn.subVectors(t,e),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){nn.subVectors(s,e),Fn.subVectors(i,e),ph.subVectors(t,e);let a=nn.dot(nn),o=nn.dot(Fn),l=nn.dot(ph),c=Fn.dot(Fn),h=Fn.dot(ph),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return vh.setScalar(0),yh.setScalar(0),_h.setScalar(0),vh.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,i),_h.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vh,r.x),a.addScaledVector(yh,r.y),a.addScaledVector(_h,r.z),a}static isFrontFacing(t,e,i,s){return nn.subVectors(i,e),Fn.subVectors(t,e),nn.cross(Fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),nn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Ks.subVectors(s,i),js.subVectors(r,i),mh.subVectors(t,i);let l=Ks.dot(mh),c=js.dot(mh);if(l<=0&&c<=0)return e.copy(i);gh.subVectors(t,s);let h=Ks.dot(gh),d=js.dot(gh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Ks,a);xh.subVectors(t,r);let f=Ks.dot(xh),p=js.dot(xh);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(js,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return qd.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(qd,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(i).addScaledVector(Ks,a).addScaledVector(js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Xr),co.subVectors(this.max,Xr),Qs.subVectors(t.a,Xr),tr.subVectors(t.b,Xr),er.subVectors(t.c,Xr),!bh(w0,Qs,tr,er,co)))return!1;ss.subVectors(tr,Qs),rs.subVectors(er,tr),Ts.subVectors(Qs,er);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ts.z,Ts.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ts.z,0,-Ts.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ts.y,Ts.x,0];return bh(e,Qs,tr,er,co)?(ho.crossVectors(ss,rs),e=[ho.x,ho.y,ho.z],bh(e,Qs,tr,er,co)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zn=[new H,new H,new H,new H,new H,new H,new H,new H],sn=new H,lo=new Si,Qs=new H,tr=new H,er=new H,ss=new H,rs=new H,Ts=new H,Xr=new H,co=new H,ho=new H,Es=new H,w0=[1,0,0,0,1,0,0,0,1];function bh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Es.fromArray(n,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qe=new H,uo=new ie,T0=0,Te=class extends _n{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jf,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=t!==void 0?du(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ep(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ip(t,this.array)}};var la=class extends Te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ca=class extends Te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ve=class extends Te{constructor(t,e,i){super(new Float32Array(t),e,i)}},E0=new Si,Yr=new H,Mh=new H,pi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):E0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Yr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Mh)),this.expandByPoint(Yr.copy(t.center).sub(Mh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},A0=0,Gi=new $t,Sh=new fi,ir=new H,Ni=new Si,$r=new Si,mn=new H,fo=new H,po=new H,ke=class n extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jm(t)?ca:la)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,i){return Gi.makeTranslation(t,e,i),this.applyMatrix4(Gi),this}scale(t,e,i){return Gi.makeScale(t,e,i),this.applyMatrix4(Gi),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ni.setFromBufferAttribute(r),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,Ni.min),po.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(fo.addVectors(Ni.min,$r.min),po.addVectors(Ni.max,$r.max),Ni.expandByPoint(fo),Ni.expandByPoint(po)):(Ni.expandByPoint($r.min),Ni.expandByPoint($r.max))}Ni.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)mn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mn.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(t,c),mn.add(ir)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Te(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new H,l[N]=new H;let h=new H,d=new H,u=new H,f=new ie,p=new ie,v=new ie,m=new H,g=new H;function _(N,R,U){c[N]=c[R]=c[U]=1,h.fromBufferAttribute(i,N),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,U),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,U),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let B=1/(p.x*v.y-v.x*p.y);isFinite(B)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(B),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(B),o[N].add(m),o[R].add(m),o[U].add(m),l[N].add(g),l[R].add(g),l[U].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let N=0,R=w.length;N<R;++N){let U=w[N],B=U.start,L=U.count;for(let k=B,q=Math.min(t.count,B+L);k<q;k+=3)_(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let M=new H,A=new H,T=new H,x=new H;function E(N){T.fromBufferAttribute(s,N),x.copy(T);let R=o[N];M.copy(R),M.sub(T.multiplyScalar(T.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),A.crossVectors(x,R);let B=A.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,B)}for(let N=0,R=i.count;N<R;++N)c[N]&&E(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new Te(u,h,d)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wh=new H,R0=new H,C0=new Zt,rn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=wh.subVectors(i,e).cross(R0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(wh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||C0.getNormalMatrix(t),s=this.coplanarPoint(wh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},I0=0,Hn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Fs(),this.name="",this.type="Material",this.blending=fs,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gh,this.blendDst=Wh,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new rn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ie().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var kn=new H,Th=new H,mo=new H,go=new H,xr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Th.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),go.copy(this.origin).sub(Th);let r=t.distanceTo(e)*.5,a=-this.direction.dot(mo),o=go.dot(this.direction),l=-go.dot(mo),c=go.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Th).addScaledVector(mo,u),f}intersectSphere(t,e){if(t.radius<0)return null;kn.subVectors(t.center,this.origin);let i=kn.dot(this.direction),s=kn.dot(kn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,w=i.z-a.z,M=Math.abs(l),A=Math.abs(c),T=Math.abs(h),x,E,N,R,U,B,L,k,q,J,P,F;if(M>=A&&M>=T?(N=l,B=d,q=p,F=g,l>=0?(x=c,E=h,R=u,U=f,L=v,k=m,J=_,P=w):(x=h,E=c,R=f,U=u,L=m,k=v,J=w,P=_)):A>=T?(N=c,B=u,q=v,F=_,c>=0?(x=h,E=l,R=f,U=d,L=m,k=p,J=w,P=g):(x=l,E=h,R=d,U=f,L=p,k=m,J=g,P=w)):(N=h,B=f,q=m,F=w,h>=0?(x=l,E=c,R=d,U=u,L=p,k=v,J=g,P=_):(x=c,E=l,R=u,U=d,L=v,k=p,J=_,P=g)),N===0)return null;let O=x/N,$=E/N,lt=1/N,_t=R-O*B,Ft=U-$*B,Z=L-O*q,it=k-$*q,ct=J-O*F,ft=P-$*F,ot=ct*it-ft*Z,Ht=_t*ft-Ft*ct,oe=Z*Ft-it*_t;if(s){if(ot<0||Ht<0||oe<0)return null}else if((ot<0||Ht<0||oe<0)&&(ot>0||Ht>0||oe>0))return null;let Dt=ot+Ht+oe;if(Dt===0)return null;let re=lt*(ot*B+Ht*q+oe*F);return(Dt>0?re<0:re>0)?null:this.at(re/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends Hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xd=new $t,As=new xr,xo=new pi,Yd=new H,vo=new H,yo=new H,_o=new H,$d=new H,Zd=new H,Jd=new H,bo=new ie,Mo=new ie,So=new ie,Eh=new ge,wo=new ge,Kd=new H,To=new H,ae=class extends fi{constructor(t=new ke,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){wo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Eh.fromBufferAttribute(a[c],e),o?wo.addScaledVector(Eh,d):wo.addScaledVector(Eh.sub(i),d))}i.add(wo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(xo.containsPoint(As.origin)===!1&&(As.intersectSphere(xo,Yd)===null||As.origin.distanceToSquared(Yd)>(t.far-t.near)**2))&&(Xd.copy(r).invert(),As.copy(t.ray).applyMatrix4(Xd),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,A=w;M<A;M+=3){let T=o.getX(M),x=o.getX(M+1),E=o.getX(M+2);s=Eo(this,g,t,i,c,h,d,T,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);s=Eo(this,a,t,i,c,h,d,_,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,A=w;M<A;M+=3){let T=M,x=M+1,E=M+2;s=Eo(this,g,t,i,c,h,d,T,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,w=m+1,M=m+2;s=Eo(this,a,t,i,c,h,d,_,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function P0(n,t,e,i,s,r,a,o){let l;if(t.side===je?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ds,o),l===null)return null;To.copy(o),To.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(To);return c<e.near||c>e.far?null:{distance:c,point:To.clone(),object:n}}function Eo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,vo),n.getVertexAttribute("position",l,yo),n.getVertexAttribute("position",c,_o);let h=P0(n,t,e,i,vo,yo,_o,Kd);if(h){let d=new H;oa.getBarycoord(Kd,vo,yo,_o,d),s&&(n.getVertexAttribute("uv",o,bo),n.getVertexAttribute("uv",l,Mo),n.getVertexAttribute("uv",c,So),h.uv=new ie().addScaledVector(bo,d.x).addScaledVector(Mo,d.y).addScaledVector(So,d.z)),r&&(n.getVertexAttribute("uv1",o,bo),n.getVertexAttribute("uv1",l,Mo),n.getVertexAttribute("uv1",c,So),h.uv1=new ie().addScaledVector(bo,d.x).addScaledVector(Mo,d.y).addScaledVector(So,d.z)),a&&(n.getVertexAttribute("normal",o,$d),n.getVertexAttribute("normal",l,Zd),n.getVertexAttribute("normal",c,Jd),h.normal=new H().addScaledVector($d,d.x).addScaledVector(Zd,d.y).addScaledVector(Jd,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};oa.getNormal(vo,yo,_o,u.normal),h.face=u,h.barycoord=d}return h}var Zr=new ge,jd=new ge,Qd=new ge,tf=new ge,Jr=new ge,Ao=new H,Ah=new pi,ef=new $t,Rh=new xr,ha=class extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ih,this.bindMatrix=new $t,this.bindMatrixInverse=new $t,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ao),this.boundingBox.expandByPoint(Ao)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ao),this.boundingSphere.expandByPoint(Ao)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ah.copy(this.boundingSphere),Ah.applyMatrix4(s),t.ray.intersectsSphere(Ah)!==!1&&(ef.copy(s).invert(),Rh.copy(t.ray).applyMatrix4(ef),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Rh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Jr.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Jr),i.x=Jr.x,i.y=Jr.y,i.z=Jr.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ge,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;jd.fromBufferAttribute(s.attributes.skinIndex,t),Qd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Zr.copy(e),e.set(0,0,0,0)):(Zr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Qd.getComponent(r);if(a!==0){let o=jd.getComponent(r);tf.copy(Zr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(tf,a)}}return e.isVector4&&(e.w=Zr.w),e.applyMatrix4(this.bindMatrixInverse)}},vr=class extends fi{constructor(){super(),this.isBone=!0,this.type="Bone"}},yr=class extends bi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=De,h=De,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nf=new $t,L0=new $t,ua=class n{constructor(t=[],e=[]){this.uuid=Fs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $t)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new $t;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:L0;nf.multiplyMatrices(o,e[r]),nf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new yr(e,t,t,qi,Ai);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(Bt("Skeleton: No bone found with UUID:",r),a=new vr),this.bones.push(a),this.boneInverses.push(new $t().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Vn=class extends Te{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},nr=new $t,sf=new $t,Ro=[],rf=new Si,N0=new $t,Kr=new ae,jr=new pi,Cs=class extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,N0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),rf.copy(t.boundingBox).applyMatrix4(nr),this.boundingBox.union(rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,nr),jr.copy(t.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(i),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),sf.multiplyMatrices(i,nr),Kr.matrixWorld=sf,Kr.raycast(t,Ro);for(let a=0,o=Ro.length;a<o;a++){let l=Ro[a];l.instanceId=r,l.object=this,e.push(l)}Ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new yr(new Float32Array(s*this.count),s,this.count,xl,Ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Rs=new pi,D0=new ie(.5,.5),Co=new H,bn=class{constructor(t=new rn,e=new rn,i=new rn,s=new rn,r=new rn,a=new rn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],w=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,g-p,A-_).normalize(),s[1].setComponents(c+a,f+h,g+p,A+_).normalize(),s[2].setComponents(c+o,f+d,g+v,A+w).normalize(),s[3].setComponents(c-o,f-d,g-v,A-w).normalize(),i)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,f-u,g-m,A-M).normalize();else if(s[4].setComponents(c-l,f-u,g-m,A-M).normalize(),e===Wi)s[5].setComponents(c+l,f+u,g+m,A+M).normalize();else if(e===ur)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);let e=D0.distanceTo(t.center);return Rs.radius=.7071067811865476+e,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},af=new $t,Ko=class n{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new bn),i[s].setFromProjectionMatrix(af,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var jo=class extends Hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},of=new $t,Uh=new xr,Io=new pi,Po=new H,da=class extends fi{constructor(t=new ke,e=new jo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;of.copy(s).invert(),Uh.copy(t.ray).applyMatrix4(of);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,v=f;p<v;p++){let m=c.getX(p);Po.fromBufferAttribute(d,m),lf(Po,m,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,v=f;p<v;p++)Po.fromBufferAttribute(d,p),lf(Po,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lf(n,t,e,i,s,r,a){let o=Uh.distanceSqToPoint(n);if(o<e){let l=new H;Uh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fa=class extends bi{constructor(t=[],e=Xn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Gn=class extends bi{constructor(t,e,i=on,s,r,a,o=De,l=De,c,h=yn,d=1){if(h!==yn&&h!==Sn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pa=class extends Gn{constructor(t,e=on,i=Xn,s,r,a=De,o=De,l,c=yn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ma=class extends bi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2));function p(v,m,g,_,w,M,A,T,x,E,N){let R=M/x,U=A/E,B=M/2,L=A/2,k=T/2,q=x+1,J=E+1,P=0,F=0,O=new H;for(let $=0;$<J;$++){let lt=$*U-L;for(let _t=0;_t<q;_t++){let Ft=_t*R-B;O[v]=Ft*_,O[m]=lt*w,O[g]=k,c.push(O.x,O.y,O.z),O[v]=0,O[m]=0,O[g]=T>0?1:-1,h.push(O.x,O.y,O.z),d.push(_t/x),d.push(1-$/E),P+=1}}for(let $=0;$<E;$++)for(let lt=0;lt<x;lt++){let _t=u+lt+q*$,Ft=u+lt+q*($+1),Z=u+(lt+1)+q*($+1),it=u+(lt+1)+q*$;l.push(_t,Ft,it),l.push(Ft,Z,it),F+=6}o.addGroup(f,F,N),f+=F,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ls=class n extends ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,h=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ga=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],m=i/2,g=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(f,2));function _(){let M=new H,A=new H,T=0,x=(e-t)/i;for(let E=0;E<=r;E++){let N=[],R=E/r,U=R*(e-t)+t;for(let B=0;B<=s;B++){let L=B/s,k=L*l+o,q=Math.sin(k),J=Math.cos(k);A.x=U*q,A.y=-R*i+m,A.z=U*J,d.push(A.x,A.y,A.z),M.set(q,x,J).normalize(),u.push(M.x,M.y,M.z),f.push(L,1-R),N.push(p++)}v.push(N)}for(let E=0;E<s;E++)for(let N=0;N<r;N++){let R=v[N][E],U=v[N+1][E],B=v[N+1][E+1],L=v[N][E+1];(t>0||N!==0)&&(h.push(R,U,L),T+=3),(e>0||N!==r-1)&&(h.push(U,B,L),T+=3)}c.addGroup(g,T,0),g+=T}function w(M){let A=p,T=new ie,x=new H,E=0,N=M===!0?t:e,R=M===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),p++;let U=p;for(let B=0;B<=s;B++){let k=B/s*l+o,q=Math.cos(k),J=Math.sin(k);x.x=N*J,x.y=m*R,x.z=N*q,d.push(x.x,x.y,x.z),u.push(0,R,0),T.x=q*.5+.5,T.y=J*.5*R+.5,f.push(T.x,T.y),p++}for(let B=0;B<s;B++){let L=A+B,k=U+B;M===!0?h.push(k,k+1,L):h.push(k+1,k,L),E+=3}c.addGroup(g,E,M===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ui=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*u-a;for(let w=0;w<c;w++){let M=w*d-r;p.push(M,-_,0),v.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let w=_+c*g,M=_+c*(g+1),A=_+1+c*(g+1),T=_+1+c*g;f.push(w,M,T),f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Is=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new H,u=new H,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],w=g/i,M=a+w*o,A=t*Math.cos(M),T=Math.sqrt(t*t-A*A),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let N=E/e,R=s+N*r;d.x=-T*Math.cos(R),d.y=A,d.z=T*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(N+x,1-w),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let w=h[g][_+1],M=h[g][_],A=h[g+1][_],T=h[g+1][_+1];(g!==0||a>0)&&f.push(w,M,T),(g!==i-1||l<Math.PI)&&f.push(M,A,T)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(cf(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(cf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function gi(n){let t={};for(let e=0;e<n.length;e++){let i=zs(n[e]);for(let s in i)t[s]=i[s]}return t}function cf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function U0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var sp={clone:zs,merge:gi},F0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F0,this.fragmentShader=O0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=U0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(s.value);break;case"v2":this.uniforms[i].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qo=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xa=class extends Hn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var tl=class extends Hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},el=class extends Hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Lo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nh:r=t,o=2*e-i;break;case Dh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Nh:a=t,l=2*i-e;break;case Dh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,w=(-1-f)*m+(1.5+f)*v+.5*p,M=f*m-f*v;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+_*a[c+A]+w*a[l+A]+M*a[d+A];return r}},nl=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},sl=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rl=class extends cs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*u+p*2,_=d[g],w=d[g+1],M=t*u+p*2,A=h[M],T=h[M+1],x=k0(i,e,_,A,s);r[p]=rp(x,v,w,T,m)}return r}};function rp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function z0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function k0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=rp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=z0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sr(e,this.TimeBufferType),this.values=sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:sr(t.times,Array),values:sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Lo(t.settings)&&(i.settings={inTangents:sr(t.settings.inTangents,Array),outTangents:sr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case Yo:e=this.InterpolantFactoryMethodLinear;break;case Fo:e=this.InterpolantFactoryMethodSmooth;break;case Ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Fo;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Lo(this.settings)&&(hf(this.settings.inTangents,t),hf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Lo(this.settings)&&(uf(this.settings.inTangents,t),uf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&jm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function hf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function uf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=Yo;var hs=class extends Fi{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=ea;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}};al.prototype.ValueTypeName="color";var ol=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}};ol.prototype.ValueTypeName="number";var ll=class extends cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},va=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Fi{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=ea;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}};cl.prototype.ValueTypeName="vector";var zo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(df(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!df(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function df(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var hl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ap=new hl,_r=class{constructor(t){this.manager=t!==void 0?t:ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_r.DEFAULT_MATERIAL_NAME="__DEFAULT";var rr=new WeakMap,ul=class extends _r{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=zo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=rr.get(a);d===void 0&&(d=[],rr.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=dr("img");function l(){h(),e&&e(this);let d=rr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}rr.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),zo.remove(`image:${t}`);let u=rr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),zo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ya=class extends _r{constructor(t){super(t)}load(t,e,i,s){let r=new bi,a=new ul(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},br=class extends fi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Wn=class extends br{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ch=new $t,ff=new H,pf=new H,_a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bn,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(ff),pf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},No=new H,Do=new Je,gn=new H,ba=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(No,Do,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Do,gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(No,Do,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Do,gn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new H,mf=new ie,gf=new ie,Xe=class extends ba{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=pr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,mf,gf),e.subVectors(gf,mf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Fh=class extends _a{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0}},Ma=class extends br{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Fh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Sa=class extends ba{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Oh=class extends _a{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qn=class extends br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var wa=class extends ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ar=-90,or=1,Mr=class extends fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(ar,or,t,e);s.layers=this.layers,this.add(s);let r=new Xe(ar,or,t,e);r.layers=this.layers,this.add(r);let a=new Xe(ar,or,t,e);a.layers=this.layers,this.add(a);let o=new Xe(ar,or,t,e);o.layers=this.layers,this.add(o);let l=new Xe(ar,or,t,e);l.layers=this.layers,this.add(l);let c=new Xe(ar,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},dl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var pu="\\[\\]\\.:\\/",B0=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",H0="[^"+pu.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",mu),G0=/(WCOD+)?/.source.replace("WCOD",H0),W0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),X0=new RegExp("^"+V0+G0+W0+q0+"$"),Y0=["material","materials","bones","map"],Uo=["__proto__","constructor","prototype"],zh=class{constructor(t,e,i){let s=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(t){let e=X0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Y0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uo.includes(i)||Uo.includes(e.objectIndex)||Uo.includes(s)||Uo.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=zh;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tb=new Float32Array(1);var kh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function gu(n,t,e,i){let s=$0(i);switch(e){case su:return n*t;case xl:return n*t/s.components*s.byteLength;case vl:return n*t/s.components*s.byteLength;case ms:return n*t*2/s.components*s.byteLength;case yl:return n*t*2/s.components*s.byteLength;case ru:return n*t*3/s.components*s.byteLength;case qi:return n*t*4/s.components*s.byteLength;case _l:return n*t*4/s.components*s.byteLength;case Ca:case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Pa:case La:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ml:case wl:return Math.max(n,16)*Math.max(t,8)/4;case bl:case Sl:return Math.max(n,8)*Math.max(t,8)/2;case Tl:case El:case Rl:case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Al:case Na:case Il:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ql:case Xl:case Yl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $l:case Zl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Da:case Jl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $0(n){switch(n){case Ei:case tu:return{byteLength:1,components:1};case wr:case eu:case ln:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case on:case pl:case Ai:return{byteLength:4,components:1};case iu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Rp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function J0(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let v=u[f],m=u[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,u[f]=m)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let m=u[p];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,Q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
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
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,ug=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,bg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Og=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ANISOTROPY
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
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yg=`PhysicalMaterial material;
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
#endif`,$g=`uniform sampler2D dfgLUT;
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ax=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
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
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bx=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform float backgroundBlurriness;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`#include <common>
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
}`,n1=`#if DEPTH_PACKING == 3200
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
}`,s1=`#define DISTANCE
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
}`,r1=`#define DISTANCE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`uniform float scale;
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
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
}`,p1=`#define MATCAP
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
}`,m1=`#define MATCAP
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
}`,g1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,v1=`#define PHONG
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
}`,y1=`#define PHONG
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
}`,_1=`#define STANDARD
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
}`,b1=`#define STANDARD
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
}`,M1=`#define TOON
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
}`,S1=`#define TOON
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
}`,w1=`uniform float size;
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
}`,T1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,R1=`uniform float rotation;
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
}`,C1=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:K0,alphahash_pars_fragment:j0,alphamap_fragment:Q0,alphamap_pars_fragment:tg,alphatest_fragment:eg,alphatest_pars_fragment:ig,aomap_fragment:ng,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:ag,begin_vertex:og,beginnormal_vertex:lg,bsdfs:cg,iridescence_fragment:hg,bumpmap_pars_fragment:ug,clipping_planes_fragment:dg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:xg,color_pars_vertex:vg,color_vertex:yg,common:_g,defaultnormal_vertex:bg,displacementmap_pars_vertex:Mg,displacementmap_vertex:Sg,emissivemap_fragment:wg,emissivemap_pars_fragment:Tg,colorspace_fragment:Eg,colorspace_pars_fragment:Ag,envmap_fragment:Rg,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Ig,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Vg,envmap_vertex:Lg,fog_vertex:Ng,fog_pars_vertex:Dg,fog_fragment:Ug,fog_pars_fragment:Fg,gradientmap_pars_fragment:Og,lightmap_pars_fragment:zg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Bg,lights_pars_begin:Hg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Wg,lights_phong_fragment:qg,lights_phong_pars_fragment:Xg,lights_physical_fragment:Yg,lights_physical_pars_fragment:$g,lights_fragment_begin:Zg,lights_fragment_maps:Jg,lights_fragment_end:Kg,lightprobes_pars_fragment:jg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:ix,map_fragment:nx,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ax,metalnessmap_fragment:ox,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:dx,morphtarget_vertex:fx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:vx,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:bx,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:Sx,opaque_fragment:wx,packing:Tx,premultiplied_alpha_fragment:Ex,project_vertex:Ax,dithering_fragment:Rx,dithering_pars_fragment:Cx,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Ux,skinbase_vertex:Fx,skinning_pars_vertex:Ox,skinning_vertex:zx,skinnormal_vertex:kx,specularmap_fragment:Bx,specularmap_pars_fragment:Hx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Gx,transmission_fragment:Wx,transmission_pars_fragment:qx,uv_pars_fragment:Xx,uv_pars_vertex:Yx,uv_vertex:$x,worldpos_vertex:Zx,background_vert:Jx,background_frag:Kx,backgroundCube_vert:jx,backgroundCube_frag:Qx,cube_vert:t1,cube_frag:e1,depth_vert:i1,depth_frag:n1,distance_vert:s1,distance_frag:r1,equirect_vert:a1,equirect_frag:o1,linedashed_vert:l1,linedashed_frag:c1,meshbasic_vert:h1,meshbasic_frag:u1,meshlambert_vert:d1,meshlambert_frag:f1,meshmatcap_vert:p1,meshmatcap_frag:m1,meshnormal_vert:g1,meshnormal_frag:x1,meshphong_vert:v1,meshphong_frag:y1,meshphysical_vert:_1,meshphysical_frag:b1,meshtoon_vert:M1,meshtoon_frag:S1,points_vert:w1,points_frag:T1,shadow_vert:E1,shadow_frag:A1,sprite_vert:R1,sprite_frag:C1},za=class extends Mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Ps});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===Ds&&(e.minFilter=ri),new Mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},tc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new ae(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Xn||t.mapping===ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=op(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ec(n,t,e){return new za(n,{minFilter:Ds,generateMipmaps:t,type:ln,colorSpace:ia,depthBuffer:e})}function Ar(n,t,e){return new Ke({name:n,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:je,blending:Ps,depthTest:!1,depthWrite:!1})}function op(n){return Ar(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lp(n){return Ar(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var I1=256,cp=256,P1=512,yu=class{constructor(t){this._cubeMapGenerator=new tc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ua(6/r),16),I1),o=Math.min(2*a,cp),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ec(a,!1,!1),i.texture.minFilter=ri);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=L1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Xn||t.mapping===ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ua(s),cp),P1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function L1(){return Ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Tn={basic:{uniforms:gi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:gi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:gi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:gi([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:gi([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Et(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:gi([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:gi([St.points,St.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:gi([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:gi([St.common,St.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:gi([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:gi([St.sprite,St.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:gi([St.common,St.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:gi([St.lights,St.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Tn.physical={uniforms:gi([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var jl={r:0,b:0,g:0},N1=new $t,Cp=new Zt;Cp.set(-1,0,0,0,1,0,0,0,1);function D1(n,t,e,i,s,r){let a=new Et(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function v(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Xn||x===ps||x===Aa||x===Ra)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(A):T=t.get(T)}return T}function m(A){let T=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let E=A.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==E){let N=T.image;if(!(N&&(T.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new yu(n)),x.renderTarget=p.fromTexture(T,E,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(A){let T=!1,x=v(A);x===null?w(a,o):x&&x.isColor&&(w(x,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,T){let x=v(T);x&&x.isCubeTexture?(c===void 0&&(c=new ae(new os(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:zs(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cp),c.material.toneMapped=de.getTransfer(x.colorSpace)!==_e,(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ae(new Ui(2,2),new Ke({name:"BackgroundMaterial",uniforms:zs(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=de.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,T){A.getRGB(jl,fu(n)),e.buffers.color.setClear(jl.r,jl.g,jl.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:g,addToRenderList:_,dispose:M}}function U1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(U,B,L,k,q){let J=!1,P=d(U,k,L,B);r!==P&&(r=P,c(r.object)),J=f(U,k,L,q),J&&p(U,k,L,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(U,B,L,k),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function d(U,B,L,k){let q=k.wireframe===!0,J=i[B.id];J===void 0&&(J={},i[B.id]=J);let P=U.isInstancedMesh===!0?U.id:0,F=J[P];F===void 0&&(F={},J[P]=F);let O=F[L.id];O===void 0&&(O={},F[L.id]=O);let $=O[q];return $===void 0&&($=u(l()),O[q]=$),$}function u(U){let B=[],L=[],k=[];for(let q=0;q<e;q++)B[q]=0,L[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:k,object:U,attributes:{},index:null}}function f(U,B,L,k){let q=r.attributes,J=B.attributes,P=0,F=L.getAttributes();for(let O in F)if(F[O].location>=0){let lt=q[O],_t=J[O];if(_t===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor)),lt===void 0||lt.attribute!==_t||_t&&lt.data!==_t.data)return!0;P++}return r.attributesNum!==P||r.index!==k}function p(U,B,L,k){let q={},J=B.attributes,P=0,F=L.getAttributes();for(let O in F)if(F[O].location>=0){let lt=J[O];lt===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(lt=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(lt=U.instanceColor));let _t={};_t.attribute=lt,lt&&lt.data&&(_t.data=lt.data),q[O]=_t,P++}r.attributes=q,r.attributesNum=P,r.index=k}function v(){let U=r.newAttributes;for(let B=0,L=U.length;B<L;B++)U[B]=0}function m(U){g(U,0)}function g(U,B){let L=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;L[U]=1,k[U]===0&&(n.enableVertexAttribArray(U),k[U]=1),q[U]!==B&&(n.vertexAttribDivisor(U,B),q[U]=B)}function _(){let U=r.newAttributes,B=r.enabledAttributes;for(let L=0,k=B.length;L<k;L++)B[L]!==U[L]&&(n.disableVertexAttribArray(L),B[L]=0)}function w(U,B,L,k,q,J,P){P===!0?n.vertexAttribIPointer(U,B,L,q,J):n.vertexAttribPointer(U,B,L,k,q,J)}function M(U,B,L,k){v();let q=k.attributes,J=L.getAttributes(),P=B.defaultAttributeValues;for(let F in J){let O=J[F];if(O.location>=0){let $=q[F];if($===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&($=U.instanceColor)),$!==void 0){let lt=$.normalized,_t=$.itemSize,Ft=t.get($);if(Ft===void 0)continue;let Z=Ft.buffer,it=Ft.type,ct=Ft.bytesPerElement,ft=it===n.INT||it===n.UNSIGNED_INT||$.gpuType===pl;if($.isInterleavedBufferAttribute){let ot=$.data,Ht=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,oe=$.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Dt=0;Dt<O.locationSize;Dt++)g(O.location+Dt,ot.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Dt=0;Dt<O.locationSize;Dt++)m(O.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Dt=0;Dt<O.locationSize;Dt++)w(O.location+Dt,_t/O.locationSize,it,lt,Ht*ct,(oe+_t/O.locationSize*Dt)*ct,ft)}else{if($.isInstancedBufferAttribute){for(let ot=0;ot<O.locationSize;ot++)g(O.location+ot,$.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ot=0;ot<O.locationSize;ot++)m(O.location+ot);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ot=0;ot<O.locationSize;ot++)w(O.location+ot,_t/O.locationSize,it,lt,_t*ct,_t/O.locationSize*ot*ct,ft)}}else if(P!==void 0){let lt=P[F];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(O.location,lt);break;case 3:n.vertexAttrib3fv(O.location,lt);break;case 4:n.vertexAttrib4fv(O.location,lt);break;default:n.vertexAttrib1fv(O.location,lt)}}}}_()}function A(){N();for(let U in i){let B=i[U];for(let L in B){let k=B[L];for(let q in k){let J=k[q];for(let P in J)h(J[P].object),delete J[P];delete k[q]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;let B=i[U.id];for(let L in B){let k=B[L];for(let q in k){let J=k[q];for(let P in J)h(J[P].object),delete J[P];delete k[q]}}delete i[U.id]}function x(U){for(let B in i){let L=i[B];for(let k in L){let q=L[k];if(q[U.id]===void 0)continue;let J=q[U.id];for(let P in J)h(J[P].object),delete J[P];delete q[U.id]}}}function E(U){for(let B in i){let L=i[B],k=U.isInstancedMesh===!0?U.id:0,q=L[k];if(q!==void 0){for(let J in q){let P=q[J];for(let F in P)h(P[F].object),delete P[F];delete q[J]}delete L[k],Object.keys(L).length===0&&delete i[B]}}}function N(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function F1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function O1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==qi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ei&&x!==Ai&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:T}}function z1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new rn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,w=_*4,M=g.clippingState||null;l.value=M,M=h(p,u,w,f);for(let A=0;A!==w;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=f;w!==v;++w,M+=4)a.copy(d[w]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var hp=256,k1=3,B1=20,Ip=256,Pp=16,H1=3,V1=new H,G1=new Et,Er=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=V1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(G1));let m=new Mr(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hp,Ua(t))}_fromTexture(t,e){t.mapping===Xn||t.mapping===ps?this._setSize(t.image.length===0?hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ec(t,!1,!1),i=Math.log2(t)-k1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ec(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=W1(),this._integrationMaterial=q1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Pp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-H1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ip*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function W1(){return Ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ip}u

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
	`)}function q1(){return Ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pp}},`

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
	`)}function X1(){return Ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B1}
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
	`)}function Y1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Aa||f===Ra)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new za(p.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Aa||f===Ra,v=f===Xn||f===ps;if(p||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Er(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Er(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Aa?u.mapping=Xn:f===Ra&&(u.mapping=ps),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function $1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&vn("WebGLRenderer: "+i+" extension not supported."),s}}}function Z1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function d(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,w=m.count>=65535?ca:la,M=new w(Math.ceil(_/3)*6,1),A=M.array;if(v!==null){let x=v.array;g=v.version;for(let E=0,N=0;E<_;E+=3){let R=x[E+0],U=x[E+1],B=x[E+2];A[N++]=R,A[N++]=U,A[N++]=U,A[N++]=B,A[N++]=B,A[N++]=R}}else{g=m.version;for(let x=0,E=0;x<_;x+=3){let N=x+0,R=x+1,U=x+2;A[E++]=N,A[E++]=R,A[E++]=R,A[E++]=U,A[E++]=U,A[E++]=N}}M.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,M)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function J1(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function K1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function j1(n,t,e){let i=new WeakMap,s=new ge;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let N=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*A*4*d),x=new sa(T,M,A,d);x.type=Ai,x.needsUpdate=!0;let E=w*4;for(let R=0;R<d;R++){let U=m[R],B=g[R],L=_[R],k=M*A*4*R;for(let q=0;q<U.count;q++){let J=q*E;f===!0&&(s.fromBufferAttribute(U,q),T[k+J+0]=s.x,T[k+J+1]=s.y,T[k+J+2]=s.z,T[k+J+3]=0),p===!0&&(s.fromBufferAttribute(B,q),T[k+J+4]=s.x,T[k+J+5]=s.y,T[k+J+6]=s.z,T[k+J+7]=0),v===!0&&(s.fromBufferAttribute(L,q),T[k+J+8]=s.x,T[k+J+9]=s.y,T[k+J+10]=s.z,T[k+J+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new ie(M,A)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Q1(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var tv={[Xh]:"LINEAR_TONE_MAPPING",[Yh]:"REINHARD_TONE_MAPPING",[$h]:"CINEON_TONE_MAPPING",[Ea]:"ACES_FILMIC_TONE_MAPPING",[Jh]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[Zh]:"CUSTOM_TONE_MAPPING"};function ev(n,t,e,i,s,r){let a=new Mi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ke;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let d=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ae(h,d),f=new Sa(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,w=[],M=!1,A=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let E=0;E<w.length;E++){let N=w[E];N.setSize&&N.setSize(T,x)}},this.setEffects=function(T){w=T,M=w.length>0&&w[0].isRenderPass===!0;let x=a.width,E=a.height;w.length>0&&o===null&&(o=new Mi(x,E,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new Mi(x,E,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&w.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Gn(x,E),r===!0&&(c.format=Sn,c.type=Us)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<w.length;R++){let U=w[R];U.setSize&&U.setSize(x,E),N&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(T,x){if(m||T.toneMapping===Mn&&w.length===0)return!1;if(_=x,x!==null){let E=x.width,N=x.height;(a.width!==E||a.height!==N)&&this.setSize(E,N)}return M===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Mn,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=g,m=!0;let x=performance.now(),E=(x-A)/1e3;A=x;let N=a,R=o;for(let U=0;U<w.length;U++){let B=w[U];B.enabled!==!1&&(B.render(T,R,N,E),B.needsSwap!==!1&&(N=R,R=R===o?l:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,d.defines={},de.getTransfer(p)===_e&&(d.defines.SRGB_TRANSFER="");let U=tv[v];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,T.setRenderTarget(_),T.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Lp=new bi,Np=new Gn(1,1),Dp=new pa(1),Up=new sa,Fp=new Jo,Op=new fa,up=[],dp=[],fp=new Float32Array(16),pp=new Float32Array(9),mp=new Float32Array(4);function Rr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=up[s];if(r===void 0&&(r=new Float32Array(s),up[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ti(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nc(n,t){let e=dp[t];e===void 0&&(e=new Int32Array(t),dp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function iv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),ti(e,t)}}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),ti(e,t)}}function rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),ti(e,t)}}function av(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;mp.set(i),n.uniformMatrix2fv(this.addr,!1,mp),ti(e,i)}}function ov(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;pp.set(i),n.uniformMatrix3fv(this.addr,!1,pp),ti(e,i)}}function lv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;fp.set(i),n.uniformMatrix4fv(this.addr,!1,fp),ti(e,i)}}function cv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),ti(e,t)}}function uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),ti(e,t)}}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),ti(e,t)}}function fv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),ti(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),ti(e,t)}}function gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),ti(e,t)}}function sc(n){return n.version===0&&(n.compareFunction=lu,n.needsUpdate=!0),n}function xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=sc(Np):r=Lp,e.setTexture2D(t||r,s)}function vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Fp,s)}function yv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=sc(Dp):r=Op,e.setTextureCube(t||r,s)}function _v(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Up,s)}function bv(n){switch(n){case 5126:return iv;case 35664:return nv;case 35665:return sv;case 35666:return rv;case 35674:return av;case 35675:return ov;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return hv;case 35668:case 35672:return uv;case 35669:case 35673:return dv;case 5125:return fv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return _v}}function Mv(n,t){n.uniform1fv(this.addr,t)}function Sv(n,t){let e=Rr(t,this.size,2);n.uniform2fv(this.addr,e)}function wv(n,t){let e=Rr(t,this.size,3);n.uniform3fv(this.addr,e)}function Tv(n,t){let e=Rr(t,this.size,4);n.uniform4fv(this.addr,e)}function Ev(n,t){let e=Rr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Av(n,t){let e=Rr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Rv(n,t){let e=Rr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Cv(n,t){n.uniform1iv(this.addr,t)}function Iv(n,t){n.uniform2iv(this.addr,t)}function Pv(n,t){n.uniform3iv(this.addr,t)}function Lv(n,t){n.uniform4iv(this.addr,t)}function Nv(n,t){n.uniform1uiv(this.addr,t)}function Dv(n,t){n.uniform2uiv(this.addr,t)}function Uv(n,t){n.uniform3uiv(this.addr,t)}function Fv(n,t){n.uniform4uiv(this.addr,t)}function Ov(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=sc(Np):a=Lp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function zv(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fp,r[a])}function kv(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=sc(Dp):a=Op;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Bv(n,t,e){let i=this.cache,s=t.length,r=nc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Up,r[a])}function Hv(n){switch(n){case 5126:return Mv;case 35664:return Sv;case 35665:return wv;case 35666:return Tv;case 35674:return Ev;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return Iv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Nv;case 36294:return Dv;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Bv}}var _u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bv(e.type)}},bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hv(e.type)}},Mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},xu=/(\w+)(\])?(\[|\.)?/g;function gp(n,t){n.seq.push(t),n.map[t.id]=t}function Vv(n,t,e){let i=n.name,s=i.length;for(xu.lastIndex=0;;){let r=xu.exec(i),a=xu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gp(e,c===void 0?new _u(o,n,t):new bu(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Mu(o),gp(e,d)),e=d}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Vv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function xp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gv=37297,Wv=0;function qv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var vp=new Zt;function Xv(n){de._getMatrix(vp,de.workingColorSpace,n);let t=`mat3( ${vp.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(n)){case na:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function yp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+qv(n.getShaderSource(t),o)}else return r}function Yv(n,t){let e=Xv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $v={[Xh]:"Linear",[Yh]:"Reinhard",[$h]:"Cineon",[Ea]:"ACESFilmic",[Jh]:"AgX",[Kh]:"Neutral",[Zh]:"Custom"};function Zv(n,t){let e=$v[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ql=new H;function Jv(){de.getLuminanceCoefficients(Ql);let n=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function jv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Qv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Oa(n){return n!==""}function _p(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function bp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(n){return n.replace(ty,ey)}function ey(n,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Su(e)}var iy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(n){return n.replace(iy,ny)}function ny(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var sy={[Ta]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function ry(n){return sy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ay={[ps]:"ENVMAP_MODE_REFRACTION"};function oy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ay[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ly={[qh]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[kf]:"ENVMAP_BLENDING_ADD"};function cy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ly[n.combine]||"ENVMAP_BLENDING_NONE"}function hy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ry(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=oy(e),d=cy(e),u=Kv(e),f=jv(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oa).join(`
`),m.length>0&&(m+=`
`)):(v=[Sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),m=[Sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mn?"#define TONE_MAPPING":"",e.toneMapping!==Mn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Mn?Zv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Yv("linearToOutputTexel",e.outputColorSpace),Jv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oa).join(`
`)),a=Su(a),a=_p(a,e),a=bp(a,e),o=Su(o),o=_p(o,e),o=bp(o,e),a=Mp(a),o=Mp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,w=g+m+o,M=xp(s,s.VERTEX_SHADER,_),A=xp(s,s.FRAGMENT_SHADER,w);s.attachShader(p,M),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(A)||"",k=U.trim(),q=B.trim(),J=L.trim(),P=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,M,A);else{let O=yp(s,M,"vertex"),$=yp(s,A,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+O+`
`+$)}else k!==""?Bt("WebGLProgram: Program Info Log:",k):(q===""||J==="")&&(F=!1);F&&(R.diagnostics={runnable:P,programLog:k,vertexShader:{log:q,prefix:v},fragmentShader:{log:J,prefix:m}})}s.deleteShader(M),s.deleteShader(A),x=new Tr(s,p),E=Qv(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,Gv)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var uy=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Tu(t),e.set(t,i)),i}},Tu=class{constructor(t){this.id=uy++,this.code=t,this.usedTimes=0}};function dy(n){return n===ms||n===Na||n===Da}function fy(n,t,e,i,s,r){let a=new ra,o=new wu,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,N,R,U,B){let L=R.fog,k=U.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=t.get(x.envMap||q,J),F=u[x.type],O=i.precision;x.precision!==null&&(O=i.getMaxPrecision(x.precision),O!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,lt=$!==void 0?$.length:0,_t=0;k.morphAttributes.position!==void 0&&(_t=1),k.morphAttributes.normal!==void 0&&(_t=2),k.morphAttributes.color!==void 0&&(_t=3);let Ft,Z,it,ct;if(F){let Mt=Tn[F];Ft=Mt.vertexShader,Z=Mt.fragmentShader}else{Ft=x.vertexShader,Z=x.fragmentShader;let Mt=o.getVertexShaderStage(x),ee=o.getFragmentShaderStage(x);o.update(x,Mt,ee),it=Mt.id,ct=ee.id}let ft=n.getRenderTarget(),ot=n.state.buffers.depth.getReversed(),Ht=U.isInstancedMesh===!0,oe=U.isBatchedMesh===!0,Dt=!!x.map,re=!!x.matcap,Se=!!P,Qt=Se&&P.isPMREMTexture===!0,Vt=!!x.aoMap,Yt=!!x.lightMap,ye=!!x.bumpMap&&x.wireframe===!1,he=!!x.normalMap,pe=!!x.displacementMap,Ne=!!x.emissiveMap,yi=!!x.metalnessMap,li=!!x.roughnessMap,Hi=x.anisotropy>0,z=x.clearcoat>0,Vi=x.diffuseRoughness>0,Pe=x.dispersion>0,Le=x.retroreflectivity>0,mt=x.iridescence>0,$e=x.sheen>0,Gt=x.transmission>0,Kt=Hi&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,b=z&&!!x.clearcoatNormalMap,G=z&&!!x.clearcoatRoughnessMap,st=Vi&&!!x.diffuseRoughnessMap,et=mt&&!!x.iridescenceMap,dt=mt&&!!x.iridescenceThicknessMap,gt=$e&&!!x.sheenColorMap,Q=$e&&!!x.sheenRoughnessMap,tt=!!x.specularMap,pt=!!x.specularColorMap,At=!!x.specularIntensityMap,I=Gt&&!!x.transmissionMap,j=Gt&&!!x.thicknessMap,rt=!!x.gradientMap,ht=!!x.alphaMap,yt=x.alphaTest>0,bt=!!x.alphaHash,Wt=!!x.extensions,at=Mn;x.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(at=n.toneMapping);let te=Qt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Pt={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:Ft,fragmentShader:Z,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:oe,batchingColor:oe&&U._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&U.instanceColor!==null,instancingMorph:Ht&&U.morphTexture!==null,outputColorSpace:ft===null?n.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Dt,matcap:re,envMap:Se,envMapMode:Se&&P.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?te.length-1:null,envMapSize:Qt?te[0].width:null,aoMap:Vt,lightMap:Yt,bumpMap:ye,normalMap:he,displacementMap:pe,emissiveMap:Ne,normalMapObjectSpace:he&&x.normalMapType===Gf,normalMapTangentSpace:he&&x.normalMapType===Kl,packedNormalMap:he&&x.normalMapType===Kl&&dy(x.normalMap.format),metalnessMap:yi,roughnessMap:li,anisotropy:Hi,anisotropyMap:Kt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Vi,diffuseRoughnessMap:st,dispersion:Pe,retroreflection:Le,iridescence:mt,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:$e,sheenColorMap:gt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:pt,specularIntensityMap:At,transmission:Gt,transmissionMap:I,thicknessMap:j,gradientMap:rt,opaque:x.transparent===!1&&x.blending===fs&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:yt,alphaHash:bt,combine:x.combine,mapUv:Dt&&f(x.map.channel),aoMapUv:Vt&&f(x.aoMap.channel),lightMapUv:Yt&&f(x.lightMap.channel),bumpMapUv:ye&&f(x.bumpMap.channel),normalMapUv:he&&f(x.normalMap.channel),displacementMapUv:pe&&f(x.displacementMap.channel),emissiveMapUv:Ne&&f(x.emissiveMap.channel),metalnessMapUv:yi&&f(x.metalnessMap.channel),roughnessMapUv:li&&f(x.roughnessMap.channel),anisotropyMapUv:Kt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:pt&&f(x.specularColorMap.channel),specularIntensityMapUv:At&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:ht&&f(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(he||Hi),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Dt||ht),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&he===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:_t,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Dt&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:Ne&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ti,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Wt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&x.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)E.push(N),E.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let E=u[x.type],N;if(E){let R=Tn[E];N=sp.clone(R.uniforms)}else N=x.uniforms;return N}function w(x,E){let N=h.get(E);return N!==void 0?++N.usedTimes:(N=new hy(n,E,x,s),c.push(N),h.set(E,N)),N}function M(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:T}}function py(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function my(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function wp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Tp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},n[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function l(u,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let w=o(u,f,p,v,m,g);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(u,f,p,v,m,g){let _=o(u,f,p,v,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||my),i.length>1&&i.sort(f||wp),s.length>1&&s.sort(f||wp)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function gy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Tp,n.set(i,[a])):s>=r.length?(a=new Tp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function xy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Et};break;case"SpotLight":e={position:new H,direction:new H,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function vy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var yy=0;function _y(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function by(n){let t=new xy,e=vy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new $t,a=new $t;function o(c){let h=0,d=0,u=0,f=0,p=0,v=0,m=0,g=0,_=0,w=0,M=0,A=0,T=0,x=0,E=0,N=0;c.sort(_y);for(let U=0,B=c.length;U<B;U++){let L=c[U],k=L.color,q=L.intensity,J=L.distance,P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ms?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*q,d+=k.g*q,u+=k.b*q;else if(L.isSunLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,$=e.get(L);$.shadowIntensity=O.intensity,$.shadowBias=O.bias,$.shadowNormalBias=O.normalBias,$.shadowRadius=O.radius,$.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=P;let lt=O.getViewportCount();for(let _t=0;_t<lt;_t++)i.sunShadowMatrix[v+_t]=O.getMatrix(_t),i.sunShadowCascade[v+_t]=O._cascadeData[_t];v+=lt,p++}i.sun[f]=F,f++}else if(L.isDirectionalLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,$=e.get(L);$.shadowIntensity=O.intensity,$.shadowBias=O.bias,$.shadowNormalBias=O.normalBias,$.shadowRadius=O.radius,$.shadowMapSize=O.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=P,i.directionalShadowMatrix[m]=L.shadow.matrix,A++}i.directional[m]=F,m++}else if(L.isSpotLight){let F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(k).multiplyScalar(q),F.distance=J,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,i.spot[_]=F;let O=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,O.updateMatrices(L),L.castShadow&&N++),i.spotLightMatrix[_]=O.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=O.intensity,$.shadowBias=O.bias,$.shadowNormalBias=O.normalBias,$.shadowRadius=O.radius,$.shadowMapSize=O.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=P,x++}_++}else if(L.isRectAreaLight){let F=t.get(L);F.color.copy(k).multiplyScalar(q),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=F,w++}else if(L.isPointLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let O=L.shadow,$=e.get(L);$.shadowIntensity=O.intensity,$.shadowBias=O.bias,$.shadowNormalBias=O.normalBias,$.shadowRadius=O.radius,$.shadowMapSize=O.mapSize,$.shadowCameraNear=O.camera.near,$.shadowCameraFar=O.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=P,i.pointShadowMatrix[g]=L.shadow.matrix,T++}i.point[g]=F,g++}else if(L.isHemisphereLight){let F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(q),F.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[M]=F,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==w||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==E)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=w,i.point.length=g,i.hemi.length=M,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-N,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=N,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=_,R.rectAreaLength=w,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=E,i.version=yy++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let M=c[_];if(M.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(M.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Ep(n){let t=new by(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function My(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ep(n),t.set(s,[o])):r>=a.length?(o=new Ep(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wy=`uniform sampler2D shadow_pass;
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
}`,Ty=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Ey=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ap=new $t,Fa=new H,vu=new H;function Ay(n,t,e){let i=new bn,s=new ie,r=new ie,a=new ge,o=new tl,l=new el,c={},h=e.maxTextureSize,d={[ds]:je,[je]:ds,[Ti]:Ti},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Sy,fragmentShader:wy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ke;p.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ae(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let g=this.type;this.render=function(T,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===yf&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ta);let N=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Ps),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(q=>q.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,q=T.length;k<q;k++){let J=T[k],P=J.shadow;if(P===void 0){Bt("WebGLShadowMap:",J,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let F=P.getFrameExtents();s.multiply(F),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,P.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=O,P.map===null||L===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Sr){if(J.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Mi(s.x,s.y,{format:ms,type:ln,minFilter:ri,magFilter:ri,generateMipmaps:!1}),P.map.texture.name=J.name+".shadowMap",P.map.depthTexture=new Gn(s.x,s.y,Ai),P.map.depthTexture.name=J.name+".shadowMapDepth",P.map.depthTexture.format=yn,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=De,P.map.depthTexture.magFilter=De}else J.isPointLight?(P.map=new za(s.x),P.map.depthTexture=new pa(s.x,on)):(P.map=new Mi(s.x,s.y),P.map.depthTexture=new Gn(s.x,s.y,on)),P.map.depthTexture.name=J.name+".shadowMap",P.map.depthTexture.format=yn,this.type===Ta?(P.map.depthTexture.compareFunction=O?ou:au,P.map.depthTexture.minFilter=ri,P.map.depthTexture.magFilter=ri):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=De,P.map.depthTexture.magFilter=De);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let $=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();J.isPointLight!==!0&&P.updateMatrices(J,E);let lt=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:E.layers;for(let _t=0;_t<$;_t++){let Ft=P.getCamera(_t);if(J.isPointLight){let Z=P.camera,it=P.matrix,ct=J.distance||Z.far;ct!==Z.far&&(Z.far=ct,Z.updateProjectionMatrix()),Fa.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Fa),vu.copy(Z.position),vu.add(Ty[_t]),Z.up.copy(Ey[_t]),Z.lookAt(vu),Z.updateMatrixWorld(),it.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Ap.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Ap,Z.coordinateSystem,Z.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,_t),n.clear();else{_t===0&&(n.setRenderTarget(P.map),n.clear());let Z=P.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(a)}i=P.getFrustum(_t),M(x,E,Ft,J,lt,this.type)}P.isPointLightShadow!==!0&&this.type===Sr&&_(P,E),P.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(N,R,U)};function _(T,x){let E=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Mi(s.x,s.y,{format:ms,type:ln}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,E,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,E,f,v,null)}function w(T,x,E,N){let R=null,U=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)R=U;else if(R=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=R.uuid,L=x.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let q=k[L];q===void 0&&(q=R.clone(),k[L]=q,x.addEventListener("dispose",A)),R=q}if(R.visible=x.visible,R.wireframe=x.wireframe,N===Sr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=n.properties.get(R);B.light=E}return R}function M(T,x,E,N,R,U){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Sr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let k=t.update(T),q=T.material;if(Array.isArray(q)){let J=k.groups;for(let P=0,F=J.length;P<F;P++){let O=J[P],$=q[O.materialIndex];if($&&$.visible){let lt=w(T,$,N,U);T.onBeforeShadow(n,T,x,E,k,lt,O),n.renderBufferDirect(E,null,k,lt,T,O),T.onAfterShadow(n,T,x,E,k,lt,O)}}}else if(q.visible){let J=w(T,q,N,U);T.onBeforeShadow(n,T,x,E,k,J,null),n.renderBufferDirect(E,null,k,J,T,null),T.onAfterShadow(n,T,x,E,k,J,null)}}let L=T.children;for(let k=0,q=L.length;k<q;k++)M(L[k],x,E,N,R,U)}function A(T){T.target.removeEventListener("dispose",A);for(let E in c){let N=c[E],R=T.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function Ry(n,t){function e(){let I=!1,j=new ge,rt=null,ht=new ge(0,0,0,0);return{setMask:function(yt){rt!==yt&&!I&&(n.colorMask(yt,yt,yt,yt),rt=yt)},setLocked:function(yt){I=yt},setClear:function(yt,bt,Wt,at,te){te===!0&&(yt*=at,bt*=at,Wt*=at),j.set(yt,bt,Wt,at),ht.equals(j)===!1&&(n.clearColor(yt,bt,Wt,at),ht.copy(j))},reset:function(){I=!1,rt=null,ht.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,rt=null,ht=null,yt=null;return{setReversed:function(bt){if(j!==bt){let Wt=t.get("EXT_clip_control");bt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),j=bt;let at=yt;yt=null,this.setClear(at)}},getReversed:function(){return j},setTest:function(bt){bt?ot(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(bt){rt!==bt&&!I&&(n.depthMask(bt),rt=bt)},setFunc:function(bt){if(j&&(bt=tp[bt]),ht!==bt){switch(bt){case ko:n.depthFunc(n.NEVER);break;case Bo:n.depthFunc(n.ALWAYS);break;case Ho:n.depthFunc(n.LESS);break;case cr:n.depthFunc(n.LEQUAL);break;case Vo:n.depthFunc(n.EQUAL);break;case Go:n.depthFunc(n.GEQUAL);break;case Wo:n.depthFunc(n.GREATER);break;case qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=bt}},setLocked:function(bt){I=bt},setClear:function(bt){yt!==bt&&(yt=bt,j&&(bt=1-bt),n.clearDepth(bt))},reset:function(){I=!1,rt=null,ht=null,yt=null,j=!1}}}function s(){let I=!1,j=null,rt=null,ht=null,yt=null,bt=null,Wt=null,at=null,te=null;return{setTest:function(Pt){I||(Pt?ot(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Pt){j!==Pt&&!I&&(n.stencilMask(Pt),j=Pt)},setFunc:function(Pt,Mt,ee){(rt!==Pt||ht!==Mt||yt!==ee)&&(n.stencilFunc(Pt,Mt,ee),rt=Pt,ht=Mt,yt=ee)},setOp:function(Pt,Mt,ee){(bt!==Pt||Wt!==Mt||at!==ee)&&(n.stencilOp(Pt,Mt,ee),bt=Pt,Wt=Mt,at=ee)},setLocked:function(Pt){I=Pt},setClear:function(Pt){te!==Pt&&(n.clearStencil(Pt),te=Pt)},reset:function(){I=!1,j=null,rt=null,ht=null,yt=null,bt=null,Wt=null,at=null,te=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,M=null,A=null,T=null,x=null,E=new Et(0,0,0),N=0,R=!1,U=null,B=null,L=null,k=null,q=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=F>=2);let $=null,lt={},_t=n.getParameter(n.SCISSOR_BOX),Ft=n.getParameter(n.VIEWPORT),Z=new ge().fromArray(_t),it=new ge().fromArray(Ft);function ct(I,j,rt,ht){let yt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(I,bt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<rt;Wt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(j+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return bt}let ft={};ft[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),ft[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ft[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(n.DEPTH_TEST),a.setFunc(cr),he(!1),pe(Bh),ot(n.CULL_FACE),Yt(Ps);function ot(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Ht(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function oe(I,j){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[I]===j?!1:(n.bindFramebuffer(I,j),u[I]=j,!0)}function Dt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function re(I,j){let rt=p,ht=!1;if(I){rt=f.get(j),rt===void 0&&(rt=[],f.set(j,rt));let yt=I.textures;if(rt.length!==yt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Wt=yt.length;bt<Wt;bt++)rt[bt]=n.COLOR_ATTACHMENT0+bt;rt.length=yt.length,ht=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ht=!0);ht&&n.drawBuffers(rt)}function Se(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let Qt={[Ns]:n.FUNC_ADD,[bf]:n.FUNC_SUBTRACT,[Mf]:n.FUNC_REVERSE_SUBTRACT};Qt[Sf]=n.MIN,Qt[wf]=n.MAX;let Vt={[Tf]:n.ZERO,[Ef]:n.ONE,[Af]:n.SRC_COLOR,[Gh]:n.SRC_ALPHA,[Nf]:n.SRC_ALPHA_SATURATE,[Pf]:n.DST_COLOR,[Cf]:n.DST_ALPHA,[Rf]:n.ONE_MINUS_SRC_COLOR,[Wh]:n.ONE_MINUS_SRC_ALPHA,[Lf]:n.ONE_MINUS_DST_COLOR,[If]:n.ONE_MINUS_DST_ALPHA,[Df]:n.CONSTANT_COLOR,[Uf]:n.ONE_MINUS_CONSTANT_COLOR,[Ff]:n.CONSTANT_ALPHA,[Of]:n.ONE_MINUS_CONSTANT_ALPHA};function Yt(I,j,rt,ht,yt,bt,Wt,at,te,Pt){if(I===Ps){m===!0&&(Ht(n.BLEND),m=!1);return}if(m===!1&&(ot(n.BLEND),m=!0),I!==_f){if(I!==g||Pt!==R){if((_!==Ns||A!==Ns)&&(n.blendEquation(n.FUNC_ADD),_=Ns,A=Ns),Pt)switch(I){case fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFunc(n.ONE,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",I);break}else switch(I){case fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hh:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",I);break}w=null,M=null,T=null,x=null,E.set(0,0,0),N=0,g=I,R=Pt}return}yt=yt||j,bt=bt||rt,Wt=Wt||ht,(j!==_||yt!==A)&&(n.blendEquationSeparate(Qt[j],Qt[yt]),_=j,A=yt),(rt!==w||ht!==M||bt!==T||Wt!==x)&&(n.blendFuncSeparate(Vt[rt],Vt[ht],Vt[bt],Vt[Wt]),w=rt,M=ht,T=bt,x=Wt),(at.equals(E)===!1||te!==N)&&(n.blendColor(at.r,at.g,at.b,te),E.copy(at),N=te),g=I,R=!1}function ye(I,j){I.side===Ti?Ht(n.CULL_FACE):ot(n.CULL_FACE);let rt=I.side===je;j&&(rt=!rt),he(rt),I.blending===fs&&I.transparent===!1?Yt(Ps):Yt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ht=I.stencilWrite;o.setTest(ht),ht&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),yi(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ot(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function pe(I){I!==xf?(ot(n.CULL_FACE),I!==B&&(I===Bh?n.cullFace(n.BACK):I===vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),B=I}function Ne(I){I!==L&&(P&&n.lineWidth(I),L=I)}function yi(I,j,rt){I?(ot(n.POLYGON_OFFSET_FILL),(k!==j||q!==rt)&&(k=j,q=rt,a.getReversed()&&(j=-j,rt=-rt),n.polygonOffset(j,rt))):Ht(n.POLYGON_OFFSET_FILL)}function li(I){I?ot(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function Hi(I){I===void 0&&(I=n.TEXTURE0+J-1),$!==I&&(n.activeTexture(I),$=I)}function z(I,j,rt){rt===void 0&&($===null?rt=n.TEXTURE0+J-1:rt=$);let ht=lt[rt];ht===void 0&&(ht={type:void 0,texture:void 0},lt[rt]=ht),(ht.type!==I||ht.texture!==j)&&($!==rt&&(n.activeTexture(rt),$=rt),n.bindTexture(I,j||ft[I]),ht.type=I,ht.texture=j)}function Vi(){let I=lt[$];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Pe(){try{n.compressedTexImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function Le(){try{n.compressedTexImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function mt(){try{n.texSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function $e(){try{n.texSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function C(){try{n.texStorage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function b(){try{n.texStorage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function G(){try{n.texImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function st(){try{n.texImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function et(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function dt(I,j){d[I]!==j&&(n.pixelStorei(I,j),d[I]=j)}function gt(I){Z.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function Q(I){it.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),it.copy(I))}function tt(I,j){let rt=c.get(j);rt===void 0&&(rt=new WeakMap,c.set(j,rt));let ht=rt.get(I);ht===void 0&&(ht=n.getUniformBlockIndex(j,I.name),n.uniformBlockBinding(j,ht,ht),rt.set(I,ht))}function pt(I,j,rt){let yt=c.get(j).get(I);l[yt]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,rt),l[yt]=rt)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,lt={},u={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,M=null,A=null,T=null,x=null,E=new Et(0,0,0),N=0,R=!1,U=null,B=null,L=null,k=null,q=null,Z.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Ht,bindFramebuffer:oe,getBoundFramebuffer:Dt,drawBuffers:re,useProgram:Se,setBlending:Yt,setMaterial:ye,setFlipSided:he,setCullFace:pe,setLineWidth:Ne,setPolygonOffset:yi,setScissorTest:li,activeTexture:Hi,bindTexture:z,unbindTexture:Vi,compressedTexImage2D:Pe,compressedTexImage3D:Le,texImage2D:G,texImage3D:st,pixelStorei:dt,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:pt,texStorage2D:C,texStorage3D:b,texSubImage2D:mt,texSubImage3D:$e,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Kt,scissor:gt,viewport:Q,reset:At}}function Cy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):dr("canvas")}function _(C,b,G){let st=1,et=Kt(C);if((et.width>G||et.height>G)&&(st=G/Math.max(et.width,et.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(st*et.width),gt=Math.floor(st*et.height);u===void 0&&(u=g(dt,gt));let Q=b?g(dt,gt):u;return Q.width=dt,Q.height=gt,Q.getContext("2d").drawImage(C,0,0,dt,gt),Bt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+gt+")."),Q}else return"data"in C&&Bt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function w(C){return C.type===Ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,b,G,st,et,dt=!1){if(C!==null){if(n[C]!==void 0)return n[C];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let gt;st&&(gt=t.get("EXT_texture_norm16"),gt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&gt&&(Q=gt.R16_EXT),G===n.SHORT&&gt&&(Q=gt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),b===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&gt&&(Q=gt.RG16_EXT),G===n.SHORT&&gt&&(Q=gt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_SHORT&&gt&&(Q=gt.RGB16_EXT),G===n.SHORT&&gt&&(Q=gt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),b===n.RGBA){let tt=dt?na:de.getTransfer(et);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=tt===_e?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&gt&&(Q=gt.RGBA16_EXT),G===n.SHORT&&gt&&(Q=gt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(C,b){let G;return C?b===null||b===on||b===Us?G=n.DEPTH24_STENCIL8:b===Ai?G=n.DEPTH32F_STENCIL8:b===wr&&(G=n.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===on||b===Us?G=n.DEPTH_COMPONENT24:b===Ai?G=n.DEPTH_COMPONENT32F:b===wr&&(G=n.DEPTH_COMPONENT16),G}function E(C,b){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==De&&C.minFilter!==ri?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function N(C){let b=new WeakRef(C);i.get(C).__ref=b,p.add(b),v.register(C,b,b)}function R(C){let b=i.get(C).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function U(C){L(C.target)}function B(C){k(C.target)}function L(C){C.removeEventListener("dispose",U),R(C),J(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function k(C){C.removeEventListener("dispose",B),R(C),F(C)}function q(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?k(b):L(b))}p.clear(),d.clear()}function J(C){let b=i.get(C);if(b.__webglInit===void 0)return;let G=C.source,st=f.get(G);if(st){let et=st[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&P(C),Object.keys(st).length===0&&f.delete(G)}i.remove(C)}function P(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let G=C.source,st=f.get(G);delete st[b.__cacheKey],a.memory.textures--}function F(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&L(G),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let dt=0;dt<b.__webglFramebuffer[et].length;dt++)n.deleteFramebuffer(b.__webglFramebuffer[et][dt]);else n.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)n.deleteFramebuffer(b.__webglFramebuffer[et]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=C.textures;for(let et=0,dt=st.length;et<dt;et++){let gt=i.get(st[et]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(st[et])}i.remove(C)}let O=0;function $(){O=0}function lt(){return O}function _t(C){O=C}function Ft(){let C=O;return C>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function Z(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function it(C,b){let G=i.get(C);if(C.isVideoTexture&&$e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let st=C.image;if(st===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function ct(C,b){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Yt(G,C,b);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function ft(C,b){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){Yt(G,C,b);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function ot(C,b){let G=i.get(C);if(C.version>0&&G.__version!==C.version){ye(G,C,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}let Ht={[hr]:n.REPEAT,[xn]:n.CLAMP_TO_EDGE,[Xo]:n.MIRRORED_REPEAT},oe={[De]:n.NEAREST,[fl]:n.NEAREST_MIPMAP_NEAREST,[Qh]:n.NEAREST_MIPMAP_LINEAR,[ri]:n.LINEAR,[Hf]:n.LINEAR_MIPMAP_NEAREST,[Ds]:n.LINEAR_MIPMAP_LINEAR},Dt={[qf]:n.NEVER,[lu]:n.ALWAYS,[Xf]:n.LESS,[au]:n.LEQUAL,[Yf]:n.EQUAL,[ou]:n.GEQUAL,[$f]:n.GREATER,[Zf]:n.NOTEQUAL};function re(C,b){let G=b.magFilter,st=b.minFilter;if(b.type===Ai&&b.format!==yn&&b.format!==Sn&&t.has("OES_texture_float_linear")===!1&&((G!==De||st!==De&&st!==fl)&&vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=De,st=st!==De&&st!==ri&&b.mipmaps.length>0?fl:De),n.texParameteri(C,n.TEXTURE_WRAP_S,Ht[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ht[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ht[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,oe[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,oe[st]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Dt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===De||b.minFilter!==Qh&&b.minFilter!==Ds||b.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Se(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",U),N(b));let st=b.source,et=f.get(st);et===void 0&&(et={},f.set(st,et));let dt=Z(b);if(dt!==C.__cacheKey){et[dt]===void 0&&(et[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),et[dt].usedTimes++;let gt=et[C.__cacheKey];gt!==void 0&&(et[C.__cacheKey].usedTimes--,gt.usedTimes===0&&P(b)),C.__cacheKey=dt,C.__webglTexture=et[dt].texture}return G}function Qt(C,b,G){return Math.floor(Math.floor(C/G)/b)}function Vt(C,b,G,st){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,st,b.data);else{dt.sort((At,I)=>At.start-I.start);let gt=0;for(let At=1;At<dt.length;At++){let I=dt[gt],j=dt[At],rt=I.start+I.count,ht=Qt(j.start,b.width,4),yt=Qt(I.start,b.width,4);j.start<=rt+1&&ht===yt&&Qt(j.start+j.count-1,b.width,4)===ht?I.count=Math.max(I.count,j.start+j.count-I.start):(++gt,dt[gt]=j)}dt.length=gt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let At=0,I=dt.length;At<I;At++){let j=dt[At],rt=Math.floor(j.start/4),ht=Math.ceil(j.count/4),yt=rt%b.width,bt=Math.floor(rt/b.width),Wt=ht,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,yt,bt,Wt,at,G,st,b.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function Yt(C,b,G){let st=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=n.TEXTURE_3D);let et=Se(C,b),dt=b.source;e.bindTexture(st,C.__webglTexture,n.TEXTURE0+G);let gt=i.get(dt);if(dt.version!==gt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let at=de.getPrimaries(de.workingColorSpace),te=b.colorSpace===cn?null:de.getPrimaries(b.colorSpace),Pt=b.colorSpace===cn||at===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let tt=_(b.image,!1,s.maxTextureSize);tt=Gt(b,tt);let pt=r.convert(b.format,b.colorSpace),At=r.convert(b.type),I=T(b.internalFormat,pt,At,b.normalized,b.colorSpace,b.isVideoTexture);re(st,b);let j,rt=b.mipmaps,ht=b.isVideoTexture!==!0,yt=gt.__version===void 0||et===!0,bt=dt.dataReady,Wt=E(b,tt);if(b.isDepthTexture)I=x(b.format===Sn,b.type),yt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,I,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,I,tt.width,tt.height,0,pt,At,null));else if(b.isDataTexture)if(rt.length>0){ht&&yt&&e.texStorage2D(n.TEXTURE_2D,Wt,I,rt[0].width,rt[0].height);for(let at=0,te=rt.length;at<te;at++)j=rt[at],ht?bt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,j.width,j.height,pt,At,j.data):e.texImage2D(n.TEXTURE_2D,at,I,j.width,j.height,0,pt,At,j.data);b.generateMipmaps=!1}else ht?(yt&&e.texStorage2D(n.TEXTURE_2D,Wt,I,tt.width,tt.height),bt&&Vt(b,tt,pt,At)):e.texImage2D(n.TEXTURE_2D,0,I,tt.width,tt.height,0,pt,At,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ht&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,I,rt[0].width,rt[0].height,tt.depth);for(let at=0,te=rt.length;at<te;at++)if(j=rt[at],b.format!==qi)if(pt!==null)if(ht){if(bt)if(b.layerUpdates.size>0){let Pt=gu(j.width,j.height,b.format,b.type);for(let Mt of b.layerUpdates){let ee=j.data.subarray(Mt*Pt/j.data.BYTES_PER_ELEMENT,(Mt+1)*Pt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Mt,j.width,j.height,1,pt,ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,tt.depth,pt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,I,j.width,j.height,tt.depth,0,j.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,tt.depth,pt,At,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,I,j.width,j.height,tt.depth,0,pt,At,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ht&&yt&&e.texStorage2D(n.TEXTURE_2D,Wt,I,rt[0].width,rt[0].height);for(let at=0,te=rt.length;at<te;at++)j=rt[at],b.format!==qi?pt!==null?ht?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,j.width,j.height,pt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,at,I,j.width,j.height,0,j.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?bt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,j.width,j.height,pt,At,j.data):e.texImage2D(n.TEXTURE_2D,at,I,j.width,j.height,0,pt,At,j.data)}else if(b.isDataArrayTexture)if(ht){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,I,tt.width,tt.height,tt.depth),bt)if(b.layerUpdates.size>0){let at=gu(tt.width,tt.height,b.format,b.type);for(let te of b.layerUpdates){let Pt=tt.data.subarray(te*at/tt.data.BYTES_PER_ELEMENT,(te+1)*at/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,tt.width,tt.height,1,pt,At,Pt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,pt,At,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,tt.width,tt.height,tt.depth,0,pt,At,tt.data);else if(b.isData3DTexture)ht?(yt&&e.texStorage3D(n.TEXTURE_3D,Wt,I,tt.width,tt.height,tt.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,pt,At,tt.data)):e.texImage3D(n.TEXTURE_3D,0,I,tt.width,tt.height,tt.depth,0,pt,At,tt.data);else if(b.isFramebufferTexture){if(yt)if(ht)e.texStorage2D(n.TEXTURE_2D,Wt,I,tt.width,tt.height);else{let at=tt.width,te=tt.height;for(let Pt=0;Pt<Wt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,I,at,te,0,pt,At,null),at>>=1,te>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let at=n.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==at){at.appendChild(tt),d.add(b),at.onpaint=ee=>{let We=ee.changedElements;for(let ji of d)We.includes(ji.image)&&(ji.needsUpdate=!0)},at.requestPaint();return}let te;try{te=at.getElementImageDefaultSize(tt)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;at.requestPaint();return}let Pt=Math.ceil(te.width),Mt=Math.ceil(te.height);if(Pt===0||Mt===0)return;(yt||C.__width!==Pt||C.__height!==Mt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,Mt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Pt,C.__height=Mt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:Pt,height:Mt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&yt){let at=Kt(rt[0]);e.texStorage2D(n.TEXTURE_2D,Wt,I,at.width,at.height)}for(let at=0,te=rt.length;at<te;at++)j=rt[at],ht?bt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,pt,At,j):e.texImage2D(n.TEXTURE_2D,at,I,pt,At,j);b.generateMipmaps=!1}else if(ht){if(yt){let at=Kt(tt);e.texStorage2D(n.TEXTURE_2D,Wt,I,at.width,at.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,At,tt)}else e.texImage2D(n.TEXTURE_2D,0,I,pt,At,tt);w(b)&&b.mipmapsAutoUpdate===!0&&M(st),gt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ye(C,b,G){if(b.image.length!==6)return;let st=Se(C,b),et=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let dt=i.get(et);if(et.version!==dt.__version||st===!0){e.activeTexture(n.TEXTURE0+G);let gt=de.getPrimaries(de.workingColorSpace),Q=b.colorSpace===cn?null:de.getPrimaries(b.colorSpace),tt=b.colorSpace===cn||gt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let pt=b.isCompressedTexture||b.image[0].isCompressedTexture,At=b.image[0]&&b.image[0].isDataTexture,I=[];for(let Mt=0;Mt<6;Mt++)!pt&&!At?I[Mt]=_(b.image[Mt],!0,s.maxCubemapSize):I[Mt]=At?b.image[Mt].image:b.image[Mt],I[Mt]=Gt(b,I[Mt]);let j=I[0],rt=r.convert(b.format,b.colorSpace),ht=r.convert(b.type),yt=T(b.internalFormat,rt,ht,b.normalized,b.colorSpace),bt=b.isVideoTexture!==!0,Wt=dt.__version===void 0||st===!0,at=et.dataReady,te=E(b,j);re(n.TEXTURE_CUBE_MAP,b);let Pt;if(b.isDepthTexture){if(yt=x(b.format===Sn,b.type),Wt)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,j.width,j.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,j.width,j.height,0,rt,ht,null)}else if(pt){bt&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,yt,j.width,j.height);for(let Mt=0;Mt<6;Mt++){Pt=I[Mt].mipmaps;for(let ee=0;ee<Pt.length;ee++){let We=Pt[ee];b.format!==qi?rt!==null?bt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,We.width,We.height,rt,We.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,yt,We.width,We.height,0,We.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,We.width,We.height,rt,ht,We.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,yt,We.width,We.height,0,rt,ht,We.data)}}}else{if(Pt=b.mipmaps,bt&&Wt){Pt.length>0&&te++;let Mt=Kt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,yt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(At){bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,I[Mt].width,I[Mt].height,rt,ht,I[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,I[Mt].width,I[Mt].height,0,rt,ht,I[Mt].data);for(let ee=0;ee<Pt.length;ee++){let ji=Pt[ee].image[Mt].image;bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,ji.width,ji.height,rt,ht,ji.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,yt,ji.width,ji.height,0,rt,ht,ji.data)}}else{bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,rt,ht,I[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,yt,rt,ht,I[Mt]);for(let ee=0;ee<Pt.length;ee++){let We=Pt[ee];bt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,rt,ht,We.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,yt,rt,ht,We.image[Mt])}}}w(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),dt.__version=et.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function he(C,b,G,st,et,dt){let gt=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),tt=T(G.internalFormat,gt,Q,G.normalized,G.colorSpace),pt=i.get(b),At=i.get(G);if(At.__renderTarget=b,!pt.__hasExternalTextures){let I=Math.max(1,b.width>>dt),j=Math.max(1,b.height>>dt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,tt,I,j,b.depth,0,gt,Q,null):e.texImage2D(et,dt,tt,I,j,0,gt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),mt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,et,At.__webglTexture,0,Le(b)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,et,At.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(C,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let st=b.depthTexture,et=st&&st.isDepthTexture?st.type:null,dt=x(b.stencilBuffer,et),gt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(b),dt,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(b),dt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,dt,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,C)}else{let st=b.textures;for(let et=0;et<st.length;et++){let dt=st[et],gt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),tt=T(dt.internalFormat,gt,Q,dt.normalized,dt.colorSpace);mt(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(b),tt,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(b),tt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,tt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(C,b,G){let st=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(b.depthTexture);et.__renderTarget=b;let dt=st?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||dt.width!==b.width||dt.height!==b.height)&&(dt.width=b.width,dt.height=b.height,b.depthTexture.needsUpdate=!0),st?ot(b.depthTexture,0):it(b.depthTexture,0);let gt=et.__webglTexture,Q=Le(b),tt=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,pt=b.depthTexture.format===Sn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===yn)mt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,tt,gt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,pt,tt,gt,0);else if(b.depthTexture.format===Sn)mt(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,tt,gt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,pt,tt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yi(C){let b=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",et)};st.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=st}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)Ne(b.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?Ne(b.__webglFramebuffer[0],C,0):Ne(b.__webglFramebuffer,C,0);else if(G){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=n.createRenderbuffer(),pe(b.__webglDepthbuffer[st],C,!1);else{let et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),pe(b.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function li(C,b,G){let st=i.get(C);b!==void 0&&he(st.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&yi(C)}function Hi(C){let b=C.texture,G=i.get(C),st=i.get(b);C.addEventListener("dispose",B),N(C);let et=C.textures,dt=C.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=b.version,a.memory.textures++),dt){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let tt=0;tt<b.mipmaps.length;tt++)G.__webglFramebuffer[Q][tt]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(gt)for(let Q=0,tt=et.length;Q<tt;Q++){let pt=i.get(et[Q]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&mt(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let tt=et[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let pt=r.convert(tt.format,tt.colorSpace),At=r.convert(tt.type),I=T(tt.internalFormat,pt,At,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),j=Le(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,I,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),re(n.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)he(G.__webglFramebuffer[Q][tt],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else he(G.__webglFramebuffer[Q],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let Q=0,tt=et.length;Q<tt;Q++){let pt=et[Q],At=i.get(pt),I=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,At.__webglTexture),re(I,pt),he(G.__webglFramebuffer,C,pt,n.COLOR_ATTACHMENT0+Q,I,0),w(pt)&&M(I)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,st.__webglTexture),re(Q,b),b.mipmaps.length>0)for(let tt=0;tt<b.mipmaps.length;tt++)he(G.__webglFramebuffer[tt],C,b,n.COLOR_ATTACHMENT0,Q,tt);else he(G.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,Q,0);w(b)?M(Q):b.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&yi(C)}function z(C){let b=C.textures;for(let G=0,st=b.length;G<st;G++){let et=b[G];if(w(et)&&et.mipmapsAutoUpdate===!0){let dt=A(C),gt=i.get(et).__webglTexture;e.bindTexture(dt,gt),M(dt),e.unbindTexture()}}}let Vi=[];function Pe(C){if(C.samples>0){if(mt(C)===!1){let b=C.textures,G=C.width,st=C.height,et=n.COLOR_BUFFER_BIT,dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(C),Q=b.length>1;if(Q)for(let pt=0;pt<b.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<b.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let At=i.get(b[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,G,st,0,0,G,st,et,n.NEAREST),l===!0&&(Vi.length=0,Vi.push(n.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Vi.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Vi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let pt=0;pt<b.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let At=i.get(b[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Le(C){return Math.min(s.maxSamples,C.samples)}function mt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function $e(C){let b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Gt(C,b){let G=C.colorSpace,st=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==ia&&G!==cn&&(de.getTransfer(G)===_e?(st!==qi||et!==Ei)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",G)),b}function Kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=$,this.getTextureUnits=lt,this.setTextureUnits=_t,this.setTexture2D=it,this.setTexture2DArray=ct,this.setTexture3D=ft,this.setTextureCube=ot,this.rebindTextures=li,this.setupRenderTarget=Hi,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=yi,this.setupFrameBufferTexture=he,this.useMultisampledRTT=mt,this.dispose=q}function Iy(n,t){function e(i,s=cn){let r,a=de.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===tu)return n.BYTE;if(i===eu)return n.SHORT;if(i===wr)return n.UNSIGNED_SHORT;if(i===pl)return n.INT;if(i===on)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===ln)return n.HALF_FLOAT;if(i===su)return n.ALPHA;if(i===ru)return n.RGB;if(i===qi)return n.RGBA;if(i===yn)return n.DEPTH_COMPONENT;if(i===Sn)return n.DEPTH_STENCIL;if(i===xl)return n.RED;if(i===vl)return n.RED_INTEGER;if(i===ms)return n.RG;if(i===yl)return n.RG_INTEGER;if(i===_l)return n.RGBA_INTEGER;if(i===Ca||i===Ia||i===Pa||i===La)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===La)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===Ml||i===Sl||i===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Na||i===Il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tl||i===El)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Al)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rl)return r.COMPRESSED_R11_EAC;if(i===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Na)return r.COMPRESSED_RG11_EAC;if(i===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pl||i===Ll||i===Nl||i===Dl||i===Ul||i===Fl||i===Ol||i===zl||i===kl||i===Bl||i===Hl||i===Vl||i===Gl||i===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ll)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ul)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ol)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ql||i===Xl||i===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ql)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$l||i===Zl||i===Da||i===Jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ly=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ke({vertexShader:Py,fragmentShader:Ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends _n{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Eu,g={},_=e.getContextAttributes(),w=null,M=null,A=[],T=[],x=new ie,E=null,N=null,R=new Xe;R.viewport=new ge;let U=new Xe;U.viewport=new ge;let B=[R,U],L=new dl,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=A[Z];return it===void 0&&(it=new gr,A[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=A[Z];return it===void 0&&(it=new gr,A[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=A[Z];return it===void 0&&(it=new gr,A[Z]=it),it.getHandSpace()};function J(Z){let it=T.indexOf(Z.inputSource);if(it===-1)return;let ct=A[it];ct!==void 0&&(ct.update(Z.inputSource,Z.frame,c||a),ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",F);for(let Z=0;Z<A.length;Z++){let it=T[Z];it!==null&&(T[Z]=null,A[Z].disconnect(it))}k=null,q=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,M=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),N!==null){let Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",P),s.addEventListener("inputsourceschange",F),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,ft=null,ot=null;_.depth&&(ot=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=_.stencil?Sn:yn,ft=_.stencil?Us:on);let Ht={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ht),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Mi(u.textureWidth,u.textureHeight,{format:qi,type:Ei,depthTexture:new Gn(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mi(f.framebufferWidth,f.framebufferHeight,{format:qi,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(Z){for(let it=0;it<Z.removed.length;it++){let ct=Z.removed[it],ft=T.indexOf(ct);ft>=0&&(T[ft]=null,A[ft].disconnect(ct))}for(let it=0;it<Z.added.length;it++){let ct=Z.added[it],ft=T.indexOf(ct);if(ft===-1){for(let Ht=0;Ht<A.length;Ht++)if(Ht>=T.length){T.push(ct),ft=Ht;break}else if(T[Ht]===null){T[Ht]=ct,ft=Ht;break}if(ft===-1)break}let ot=A[ft];ot&&ot.connect(ct)}}function O(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,ct=Z.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),L.near=U.near=R.near=it,L.far=U.far=R.far=ct,(k!==L.near||q!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,q=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let ft=Z.parent,ot=L.cameras;O(L,ft);for(let Ht=0;Ht<ot.length;Ht++)O(ot[Ht],ft);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,L,ft)};function $(Z,it,ct){ct===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=pr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return g[Z]};let lt=null;function _t(Z,it){if(h=it.getViewerPose(c||a),p=it,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let ft=!1;ct.length!==L.cameras.length&&(L.cameras.length=0,ft=!0);for(let Dt=0;Dt<ct.length;Dt++){let re=ct[Dt],Se=null;if(f!==null)Se=f.getViewport(re);else{let Vt=d.getViewSubImage(u,re);Se=Vt.viewport,Dt===0&&(t.setRenderTargetTextures(M,Vt.colorTexture,Vt.depthStencilTexture),t.setRenderTarget(M))}let Qt=B[Dt];Qt===void 0&&(Qt=new Xe,Qt.layers.enable(Dt),Qt.viewport=new ge,B[Dt]=Qt),Qt.matrix.fromArray(re.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(re.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Se.x,Se.y,Se.width,Se.height),Dt===0&&(L.matrix.copy(Qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ft===!0&&L.cameras.push(Qt)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Dt=d.getDepthInformation(ct[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,s.renderState)}if(ot&&ot.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let Dt=0;Dt<ct.length;Dt++){let re=ct[Dt].camera;if(re){let Se=g[re];Se||(Se=new ma,g[re]=Se);let Qt=d.getCameraImage(re);Se.sourceTexture=Qt}}}}for(let ct=0;ct<A.length;ct++){let ft=T[ct],ot=A[ct];ft!==null&&ot!==void 0&&ot.update(ft,it,c||a)}lt&&lt(Z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),p=null}let Ft=new Rp;Ft.setAnimationLoop(_t),this.setAnimationLoop=function(Z){lt=Z},this.dispose=function(){}}},Ny=new $t,zp=new Zt;zp.set(-1,0,0,0,1,0,0,0,1);function Dy(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,fu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===je&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===je&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,M=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Ny.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uy(n,t,e,i){let s={},r={};function a(_,w){let M=w.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,w){let M=s[_.id];M===void 0&&(p(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let A=w.program;i.updateUBOMapping(_,A);let T=t.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){let w=n.createBuffer(),M=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){let w=s[_.id],M=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,x=M.length;T<x;T++){let E=M[T];if(Array.isArray(E))for(let N=0,R=E.length;N<R;N++)h(E[N],T,N,A);else h(E,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,M,A){if(u(_,w,M,A)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let E=0;for(let N=0;N<x.length;N++){let R=x[N],U=v(R,!0);d(R,_.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,_.__data)}}function d(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function u(_,w,M,A){let T=_.value,x=w+"_"+M;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let E=A[x],N=!1;for(let R=0;R<T.length;R++)f(T[R],E,R)===!0&&(N=!0);return N}return f(T,A,x)}function f(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{let A=w[M];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let w=_.uniforms,M=0,A=16;for(let x=0,E=w.length;x<E;x++){let N=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,U=N.length;R<U;R++){let B=N[R],L=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(w[x])||Array.isArray(B.value),q=M;for(let P=0,F=L.length;P<F;P++){let O=L[P],$=v(O,k),lt=M%A,_t=lt%$.boundary,Ft=lt+_t;M+=_t,Ft!==0&&A-Ft<$.storage&&(M+=A-Ft),P===0&&(q=M),M+=$.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((M-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let T=M%A;return T>0&&(M+=A-T),_.__size=M,_.__cache={},this}function v(_,w){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let w=_.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Fy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wn=null;function Oy(){return wn===null&&(wn=new yr(Fy,16,16,ms,ln),wn.name="DFG_LUT",wn.minFilter=ri,wn.magFilter=ri,wn.wrapS=xn,wn.wrapT=xn,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}var ic=class{constructor(t={}){let{canvas:e=Kf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ei}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,m=new Set([_l,yl,vl]),g=new Set([Ei,on,wr,Us,ml,gl]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,x=[],E=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,B=null,L=null,k=null,q=null;this._outputColorSpace=si;let J=0,P=0,F=null,O=-1,$=null,lt=new ge,_t=new ge,Ft=null,Z=new Et(0),it=0,ct=e.width,ft=e.height,ot=1,Ht=null,oe=null,Dt=new ge(0,0,ct,ft),re=new ge(0,0,ct,ft),Se=!1,Qt=new bn,Vt=new Ko,Yt=!1,ye=!1,he=new $t,pe=new H,Ne=new ge,yi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},li=!1;function Hi(){return F===null?ot:1}let z=i;function Vi(S,D){return e.getContext(S,D)}let Pe,Le,mt,$e,Gt,Kt,C,b,G,st,et,dt,gt,Q,tt,pt,At,I,j,rt,ht,yt,bt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),z===null){let D="webgl2";if(z=Vi(D,S),z===null)throw Vi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(S){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),qt("WebGLRenderer: "+S.message),S}function Wt(){Pe=new $1(z),Pe.init(),ht=new Iy(z,Pe),Le=new O1(z,Pe,t,ht),mt=new Ry(z,Pe),Le.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),L=z.createFramebuffer(),k=z.createFramebuffer(),q=z.createFramebuffer(),$e=new K1(z),Gt=new py,Kt=new Cy(z,Pe,mt,Gt,Le,ht,$e),C=new Y1(R),b=new J0(z),yt=new U1(z,b),G=new Z1(z,b,$e,yt),st=new Q1(z,G,b,yt,$e),I=new j1(z,Le,Kt),tt=new z1(Gt),et=new fy(R,C,Pe,Le,yt,tt),dt=new Dy(R,Gt),gt=new gy,Q=new My(Pe),At=new D1(R,C,mt,st,p,l),pt=new Ay(R,st,Le),bt=new Uy(z,$e,Le,mt),j=new F1(z,Pe,$e),rt=new J1(z,Pe,$e),$e.programs=et.programs,R.capabilities=Le,R.extensions=Pe,R.properties=Gt,R.renderLists=gt,R.shadowMap=pt,R.state=mt,R.info=$e}v!==Ei&&(N=new ev(v,e.width,e.height,o,s,r));let at=new Au(R,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=Pe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Pe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(S){S===void 0||S===ot||(ot=S,this.setSize(ct,ft,!1))},this.getSize=function(S){return S.set(ct,ft)},this.setSize=function(S,D,Y=!0){if(at.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=S,ft=D,e.width=Math.floor(S*ot),e.height=Math.floor(D*ot),Y===!0&&(e.style.width=S+"px",e.style.height=D+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(ct*ot,ft*ot).floor()},this.setDrawingBufferSize=function(S,D,Y){ct=S,ft=D,ot=Y,e.width=Math.floor(S*Y),e.height=Math.floor(D*Y),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(v===Ei){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(lt)},this.getViewport=function(S){return S.copy(Dt)},this.setViewport=function(S,D,Y,W){S.isVector4?Dt.set(S.x,S.y,S.z,S.w):Dt.set(S,D,Y,W),mt.viewport(lt.copy(Dt).multiplyScalar(Hi()).round())},this.getScissor=function(S){return S.copy(re)},this.setScissor=function(S,D,Y,W){S.isVector4?re.set(S.x,S.y,S.z,S.w):re.set(S,D,Y,W),mt.scissor(_t.copy(re).multiplyScalar(Hi()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(S){mt.setScissorTest(Se=S)},this.setOpaqueSort=function(S){Ht=S},this.setTransparentSort=function(S){oe=S},this.getClearColor=function(S){return S.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,Y=!0){let W=0;if(S){let X=!1;if(F!==null){let xt=F.texture.format;X=m.has(xt)}if(X){let xt=F.texture.type,Rt=g.has(xt),vt=At.getClearColor(),Tt=At.getClearAlpha(),Ot=vt.r,Xt=vt.g,ue=vt.b;Rt?(_[0]=Ot,_[1]=Xt,_[2]=ue,_[3]=Tt,z.clearBufferuiv(z.COLOR,0,_)):(w[0]=Ot,w[1]=Xt,w[2]=ue,w[3]=Tt,z.clearBufferiv(z.COLOR,0,w))}else W|=z.COLOR_BUFFER_BIT}D&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),B=S},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),N!==null&&N.dispose(),At.dispose(),gt.dispose(),Q.dispose(),Kt.dispose(),Gt.dispose(),C.dispose(),st.dispose(),G.dispose(),yt.dispose(),bt.dispose(),et.dispose(),at.dispose(),at.removeEventListener("sessionstart",Sd),at.removeEventListener("sessionend",wd),bs.stop()};function te(S){S.preventDefault(),hu("WebGLRenderer: Context Lost."),U=!0}function Pt(){hu("WebGLRenderer: Context Restored."),U=!1;let S=$e.autoReset,D=pt.enabled,Y=pt.autoUpdate,W=pt.needsUpdate,X=pt.type;Wt(),$e.autoReset=S,pt.enabled=D,pt.autoUpdate=Y,pt.needsUpdate=W,pt.type=X}function Mt(S){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ee(S){let D=S.target;D.removeEventListener("dispose",ee),We(D)}function We(S){ji(S),Gt.remove(S)}function ji(S){let D=Gt.get(S).programs;D!==void 0&&(D.forEach(function(Y){et.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&et.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,Y,W,X,xt){D===null&&(D=yi);let Rt=X.isMesh&&X.matrixWorld.determinantAffine()<0,vt=Wm(S,D,Y,W,X);mt.setMaterial(W,Rt);let Tt=Y.index,Ot=1;if(W.wireframe===!0){if(Tt=G.getWireframeAttribute(Y),Tt===void 0)return;Ot=2}let Xt=Y.drawRange,ue=Y.attributes.position,It=Xt.start*Ot,le=(Xt.start+Xt.count)*Ot;xt!==null&&(It=Math.max(It,xt.start*Ot),le=Math.min(le,(xt.start+xt.count)*Ot)),Tt!==null?(It=Math.max(It,0),le=Math.min(le,Tt.count)):ue!=null&&(It=Math.max(It,0),le=Math.min(le,ue.count));let Oe=le-It;if(Oe<0||Oe===1/0)return;yt.setup(X,W,vt,Y,Tt);let Ae,we=j;if(Tt!==null&&(Ae=b.get(Tt),we=rt,we.setIndex(Ae)),X.isMesh)W.wireframe===!0?(mt.setLineWidth(W.wireframeLinewidth*Hi()),we.setMode(z.LINES)):we.setMode(z.TRIANGLES);else if(X.isLine){let ci=W.linewidth;ci===void 0&&(ci=1),mt.setLineWidth(ci*Hi()),X.isLineSegments?we.setMode(z.LINES):X.isLineLoop?we.setMode(z.LINE_LOOP):we.setMode(z.LINE_STRIP)}else X.isPoints?we.setMode(z.POINTS):X.isSprite&&we.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))we.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ci=X._multiDrawStarts,Ct=X._multiDrawCounts,_i=X._multiDrawCount,xe=Tt?b.get(Tt).bytesPerElement:1,Ms=Gt.get(W).currentProgram.getUniforms();for(let hi=0;hi<_i;hi++)Ms.setValue(z,"_gl_DrawID",hi),we.render(ci[hi]/xe,Ct[hi])}else if(X.isInstancedMesh)we.renderInstances(It,Oe,X.count);else if(Y.isInstancedBufferGeometry){let ci=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ct=Math.min(Y.instanceCount,ci);we.renderInstances(It,Oe,Ct)}else we.render(It,Oe)};function Md(S,D,Y,W){B!==null&&S.isNodeMaterial&&B.setObject(W,S),Yt===!0&&tt.setState(S,Y,!1),S.transparent===!0&&S.side===Ti&&S.forceSinglePass===!1?(S.side=je,S.needsUpdate=!0,Wr(S,D,W),S.side=ds,S.needsUpdate=!0,Wr(S,D,W),S.side=Ti):Wr(S,D,W)}this.compile=function(S,D,Y=null){Y===null&&(Y=S),B!==null&&B.renderStart(S,D,Y),T=Q.get(Y),T.init(D),E.push(T),Y.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),S!==Y&&S.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),ye=this.localClippingEnabled,Yt=tt.init(this.clippingPlanes,ye),Yt===!0&&tt.setGlobalState(this.clippingPlanes,D),B!==null&&pt.render(T.state.shadowsArray,Y,D);let W=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){let vt=xt[Rt];Md(vt,Y,D,X),W.add(vt)}else Md(xt,Y,D,X),W.add(xt)}),T=E.pop(),B!==null&&B.renderEnd(),W},this.compileAsync=function(S,D,Y=null){let W=this.compile(S,D,Y);return new Promise(X=>{function xt(){if(W.forEach(function(Rt){let Tt=Gt.get(Rt).currentProgram;(Tt===void 0||Tt.isReady())&&W.delete(Rt)}),W.size===0){X(S);return}setTimeout(xt,10)}Pe.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let sh=null;function Vm(S){sh&&sh(S)}function Sd(){bs.stop()}function wd(){bs.start()}let bs=new Rp;bs.setAnimationLoop(Vm),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(S){sh=S,at.setAnimationLoop(S),S===null?bs.stop():bs.start()},at.addEventListener("sessionstart",Sd),at.addEventListener("sessionend",wd),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(S,D);let Y=at.enabled===!0&&at.isPresenting===!0,W=N!==null&&(F===null||Y)&&N.begin(R,F);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(D),D=at.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,F),T=Q.get(S,E.length),T.init(D),T.state.textureUnits=Kt.getTextureUnits(),E.push(T),he.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Vt.setFromArrayCamera(D):Qt.setFromProjectionMatrix(he,Wi,D.reversedDepth),ye=this.localClippingEnabled,Yt=tt.init(this.clippingPlanes,ye),A=gt.get(S,x.length),A.init(),x.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Rt=R.xr.getDepthSensingMesh();Rt!==null&&rh(Rt,D,-1/0,R.sortObjects)}rh(S,D,0,R.sortObjects),A.finish(),B!==null&&B.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(Ht,oe),li=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,li&&At.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),Yt===!0&&tt.beginShadows();let X=T.state.shadowsArray;if(pt.render(X,S,D),Yt===!0&&tt.endShadows(),(W&&N.hasRenderPass())===!1){let Rt=A.opaque,vt=A.transmissive;if(T.setupLights(),D.isArrayCamera){let Tt=D.cameras;if(vt.length>0)for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){let ue=Tt[Ot];Ed(Rt,vt,S,ue)}li&&At.render(S);for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){let ue=Tt[Ot];Td(A,S,ue,ue.viewport)}}else vt.length>0&&Ed(Rt,vt,S,D),li&&At.render(S),Td(A,S,D)}F!==null&&P===0&&(Kt.updateMultisampleRenderTarget(F),Kt.updateRenderTargetMipmap(F)),W&&N.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),yt.resetDefaultState(),O=-1,$=null,E.pop(),E.length>0?(T=E[E.length-1],Kt.setTextureUnits(T.state.textureUnits),Yt===!0&&tt.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,B!==null&&B.renderEnd()};function rh(S,D,Y,W){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Rt=D.isArrayCamera?Vt:Qt;if(!S.frustumCulled||S.intersectsFrustum(Rt)){W&&Ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(he);let vt=st.update(S),Tt=S.material;Tt.visible&&A.push(S,vt,Tt,Y,Ne.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Rt=D.isArrayCamera?Vt:Qt;if(!S.frustumCulled||S.intersectsFrustum(Rt)){let vt=st.update(S),Tt=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ne.copy(S.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ne.copy(vt.boundingSphere.center)),Ne.applyMatrix4(S.matrixWorld).applyMatrix4(he)),Array.isArray(Tt)){let Ot=vt.groups;for(let Xt=0,ue=Ot.length;Xt<ue;Xt++){let It=Ot[Xt],le=Tt[It.materialIndex];le&&le.visible&&A.push(S,vt,le,Y,Ne.z,It,D)}}else Tt.visible&&A.push(S,vt,Tt,Y,Ne.z,null,D)}}}let xt=S.children;for(let Rt=0,vt=xt.length;Rt<vt;Rt++)rh(xt[Rt],D,Y,W)}function Td(S,D,Y,W){let{opaque:X,transmissive:xt,transparent:Rt}=S;T.setupLightsView(Y),Yt===!0&&tt.setGlobalState(R.clippingPlanes,Y),W&&mt.viewport(lt.copy(W)),X.length>0&&so(X,D,Y),xt.length>0&&so(xt,D,Y),Rt.length>0&&so(Rt,D,Y),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ed(S,D,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let It=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new Mi(1,1,{generateMipmaps:!0,type:It?ln:Ei,minFilter:Ds,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let xt=T.state.transmissionRenderTarget[W.id],Rt=W.viewport||lt;xt.setSize(Rt.z*R.transmissionResolutionScale,Rt.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Ot=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(Z),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),li&&At.render(Y);let Xt=R.toneMapping;R.toneMapping=Mn;let ue=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),Yt===!0&&tt.setGlobalState(R.clippingPlanes,W),so(S,Y,W),Kt.updateMultisampleRenderTarget(xt),Kt.updateRenderTargetMipmap(xt),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let le=0,Oe=D.length;le<Oe;le++){let Ae=D[le],{object:we,geometry:ci,material:Ct,group:_i}=Ae;if(Ct.side===Ti&&we.layers.test(W.layers)){let xe=Ct.side;Ct.side=je,Ct.needsUpdate=!0,Ad(we,Y,W,ci,Ct,_i),Ct.side=xe,Ct.needsUpdate=!0,It=!0}}It===!0&&(Kt.updateMultisampleRenderTarget(xt),Kt.updateRenderTargetMipmap(xt))}R.setRenderTarget(vt,Tt,Ot),R.setClearColor(Z,it),ue!==void 0&&(W.viewport=ue),R.toneMapping=Xt}function so(S,D,Y){let W=D.isScene===!0?D.overrideMaterial:null;for(let X=0,xt=S.length;X<xt;X++){let Rt=S[X],{object:vt,geometry:Tt,group:Ot}=Rt,Xt=Rt.material;Xt.allowOverride===!0&&W!==null&&(Xt=W),vt.layers.test(Y.layers)&&Ad(vt,D,Y,Tt,Xt,Ot)}}function Ad(S,D,Y,W,X,xt){B!==null&&X.isNodeMaterial&&B.setObject(S,X),S.onBeforeRender(R,D,Y,W,X,xt),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(R,D,Y,W,S,xt),X.transparent===!0&&X.side===Ti&&X.forceSinglePass===!1?(X.side=je,X.needsUpdate=!0,R.renderBufferDirect(Y,D,W,X,S,xt),X.side=ds,X.needsUpdate=!0,R.renderBufferDirect(Y,D,W,X,S,xt),X.side=Ti):R.renderBufferDirect(Y,D,W,X,S,xt),S.onAfterRender(R,D,Y,W,X,xt)}function Rd(S){let D=0;for(let Y of S)Y.texture!==null&&D++;return D}function Wr(S,D,Y){D.isScene!==!0&&(D=yi);let W=Gt.get(S),X=T.state.lights,xt=T.state.shadowsArray,Rt=X.state.version,vt=et.getParameters(S,X.state,xt,D,Y,T.state.lightProbeGridArray),Tt=et.getProgramCacheKey(vt),Ot=W.programs;W.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,W.fog=D.fog;let Xt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;W.envMap=C.get(S.envMap||W.environment,Xt),W.envMapRotation=W.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Ot===void 0&&(S.addEventListener("dispose",ee),Ot=new Map,W.programs=Ot,W.programVariants=new Map);let ue=Ot.get(Tt);if(ue!==void 0){if(W.currentProgram===ue&&W.lightsStateVersion===Rt)return Id(S,vt),ue}else vt.uniforms=et.getUniforms(S),B!==null&&S.isNodeMaterial&&B.build(S,Y,vt),S.onBeforeCompile(vt,R),ue=et.acquireProgram(vt,Tt),Ot.set(Tt,ue),W.uniforms=vt.uniforms;let It=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(It.clippingPlanes=tt.uniform),Id(S,vt),W.needsLights=Xm(S),W.lightsStateVersion=Rt,W.needsLights&&(It.ambientLightColor.value=X.state.ambient,It.sunLights.value=X.state.sun,It.sunLightShadows.value=X.state.sunShadow,It.directionalLights.value=X.state.directional,It.directionalLightShadows.value=X.state.directionalShadow,It.spotLights.value=X.state.spot,It.spotLightShadows.value=X.state.spotShadow,It.rectAreaLights.value=X.state.rectArea,It.ltc_1.value=X.state.rectAreaLTC1,It.ltc_2.value=X.state.rectAreaLTC2,It.pointLights.value=X.state.point,It.pointLightShadows.value=X.state.pointShadow,It.hemisphereLights.value=X.state.hemi,It.sunShadowMatrix.value=X.state.sunShadowMatrix,It.sunShadowCascade.value=X.state.sunShadowCascade,It.directionalShadowMatrix.value=X.state.directionalShadowMatrix,It.spotLightMatrix.value=X.state.spotLightMatrix,It.spotLightMap.value=X.state.spotLightMap,It.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Rd(T.state.lightProbeGridArray),W.currentProgram=ue,W.uniformsList=null,ue}function Gm(S,D,Y,W,X){let xt=Gt.get(S),Rt=xt.currentProgram.id+","+W+","+X,vt=xt.programVariants.get(Rt);return vt===void 0?(vt=Wr(S,D,Y),xt.programVariants.set(Rt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=W,xt.toneMapping=X),vt}function Cd(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Tr.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Id(S,D){let Y=Gt.get(S);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function Wm(S,D,Y,W,X){D.isScene!==!0&&(D=yi),Kt.resetTextureUnits();let xt=D.fog,Rt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?D.environment:null,vt=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:de.workingColorSpace,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ot=C.get(W.envMap||Rt,Tt),Xt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ue=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),It=!!Y.morphAttributes.position,le=!!Y.morphAttributes.normal,Oe=!!Y.morphAttributes.color,Ae=Mn;W.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ae=R.toneMapping);let we=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ci=we!==void 0?we.length:0,Ct=Gt.get(W),_i=T.state.lights;if(Yt===!0&&(ye===!0||S!==$)){let Re=S===$&&W.id===O;tt.setState(W,S,Re)}let xe=!1,Ms=!1;W.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==_i.state.version||X.isBatchedMesh&&Ct.batching===!1||!X.isBatchedMesh&&Ct.batching===!0||X.isBatchedMesh&&Ct.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ct.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ct.instancing===!1||!X.isInstancedMesh&&Ct.instancing===!0||X.isSkinnedMesh&&Ct.skinning===!1||!X.isSkinnedMesh&&Ct.skinning===!0||X.isInstancedMesh&&Ct.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ct.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ct.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ct.instancingMorph===!1&&X.morphTexture!==null||Ct.envMap!==Ot||W.fog===!0&&Ct.fog!==xt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==tt.numPlanes||Ct.numIntersection!==tt.numIntersection)||Ct.vertexAlphas!==Xt||Ct.vertexTangents!==ue||Ct.morphTargets!==It||Ct.morphNormals!==le||Ct.morphColors!==Oe||Ct.morphTargetsCount!==ci||Ct.numLightProbeGrids!==Rd(T.state.lightProbeGridArray)?xe=!0:(Ct.outputColorSpace!==vt||Ct.toneMapping!==Ae)&&(Ms=!0):(xe=!0,Ct.__version=W.version);let hi=Ct.currentProgram;(xe===!0||Ms===!0)&&(hi=Ms===!0?Gm(W,D,X,vt,Ae):Wr(W,D,X),B&&W.isNodeMaterial&&B.onUpdateProgram(W,hi,Ct));let ro=!1,is=!1,Ss=!1,fe=hi.getUniforms(),ni=Ct.uniforms;if(mt.useProgram(hi.program)&&(ro=!0,is=!0,Ss=!0),W.id!==O&&(O=W.id,is=!0),ro||$!==S){mt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),fe.setValue(z,"projectionMatrix",S.projectionMatrix),fe.setValue(z,"viewMatrix",S.matrixWorldInverse);let Ze=fe.map.cameraPosition;Ze!==void 0&&Ze.setValue(z,pe.setFromMatrixPosition(S.matrixWorld)),Le.logarithmicDepthBuffer&&fe.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&fe.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),$!==S&&($=S,is=!0,Ss=!0)}if(Ct.needsLights&&(_i.state.sunShadowMap.length>0&&fe.setValue(z,"sunShadowMap",_i.state.sunShadowMap,Kt),_i.state.directionalShadowMap.length>0&&fe.setValue(z,"directionalShadowMap",_i.state.directionalShadowMap,Kt),_i.state.spotShadowMap.length>0&&fe.setValue(z,"spotShadowMap",_i.state.spotShadowMap,Kt),_i.state.pointShadowMap.length>0&&fe.setValue(z,"pointShadowMap",_i.state.pointShadowMap,Kt)),X.isSkinnedMesh){fe.setOptional(z,X,"bindMatrix"),fe.setOptional(z,X,"bindMatrixInverse");let Re=X.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),fe.setValue(z,"boneTexture",Re.boneTexture,Kt))}X.isBatchedMesh&&(fe.setOptional(z,X,"batchingTexture"),fe.setValue(z,"batchingTexture",X._matricesTexture,Kt),fe.setOptional(z,X,"batchingIdTexture"),fe.setValue(z,"batchingIdTexture",X._indirectTexture,Kt),fe.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&fe.setValue(z,"batchingColorTexture",X._colorsTexture,Kt));let Qi=Y.morphAttributes;if((Qi.position!==void 0||Qi.normal!==void 0||Qi.color!==void 0)&&I.update(X,Y,hi),(is||Ct.receiveShadow!==X.receiveShadow)&&(Ct.receiveShadow=X.receiveShadow,fe.setValue(z,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&D.environment!==null&&(ni.envMapIntensity.value=D.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=Oy()),is){if(fe.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&qm(ni,Ss),xt&&W.fog===!0&&dt.refreshFogUniforms(ni,xt),dt.refreshMaterialUniforms(ni,W,ot,ft,T.state.transmissionRenderTarget[S.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Re=M,Ze=0;for(let pn of T.state.lightProbeGridArray)pn.texture!==null&&(Re.textures[Ze]=pn.texture,Re.min[Ze]=pn.boundingBox.min,Re.max[Ze]=pn.boundingBox.max,Re.resolution[Ze]=pn.resolution,Re.intensity[Ze]=pn.intensity,Ze++);for(let pn in Re)Re[pn].length=Ze;ni.probesSH.value=Re.textures,ni.probesMin.value=Re.min,ni.probesMax.value=Re.max,ni.probesResolution.value=Re.resolution,ni.probesIntensity.value=Re.intensity}Tr.upload(z,Cd(Ct),ni,Kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Tr.upload(z,Cd(Ct),ni,Kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&fe.setValue(z,"center",X.center),fe.setValue(z,"modelViewMatrix",X.modelViewMatrix),fe.setValue(z,"normalMatrix",X.normalMatrix),fe.setValue(z,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Re=W.uniformsGroups;for(let Ze=0,pn=Re.length;Ze<pn;Ze++){let Ld=Re[Ze];bt.update(Ld,hi),bt.bind(Ld,hi)}}return hi}function qm(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Xm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(S,D,Y){let W=Gt.get(S);W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Gt.get(S.texture).__webglTexture=D,Gt.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let Y=Gt.get(S);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,Y=0){F=S,J=D,P=Y;let W=null,X=!1,xt=!1;if(S){let vt=Gt.get(S);if(vt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,vt.__webglFramebuffer),lt.copy(S.viewport),_t.copy(S.scissor),Ft=S.scissorTest,mt.viewport(lt),mt.scissor(_t),mt.setScissorTest(Ft),O=-1;return}else if(vt.__webglFramebuffer===void 0)Kt.setupRenderTarget(S);else if(vt.__hasExternalTextures)Kt.rebindTextures(S,Gt.get(S.texture).__webglTexture,Gt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Xt=S.depthTexture;if(vt.__boundDepthTexture!==Xt){if(Xt!==null&&Gt.has(Xt)&&(S.width!==Xt.image.width||S.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(S)}}let Tt=S.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(xt=!0);let Ot=Gt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ot[D])?W=Ot[D][Y]:W=Ot[D],X=!0):S.samples>0&&Kt.useMultisampledRTT(S)===!1?W=Gt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[Y]:W=Ot,lt.copy(S.viewport),_t.copy(S.scissor),Ft=S.scissorTest}else lt.copy(Dt).multiplyScalar(ot).round(),_t.copy(re).multiplyScalar(ot).round(),Ft=Se;if(Y!==0&&(W=L),mt.bindFramebuffer(z.FRAMEBUFFER,W)&&mt.drawBuffers(S,W),mt.viewport(lt),mt.scissor(_t),mt.setScissorTest(Ft),X){let vt=Gt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+D,vt.__webglTexture,Y)}else if(xt){let vt=D;for(let Tt=0;Tt<S.textures.length;Tt++){let Ot=Gt.get(S.textures[Tt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Tt,Ot.__webglTexture,Y,vt)}}else if(S!==null&&Y!==0){let vt=Gt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,Y)}O=-1};function Pd(S){let D=Gt.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=Le.textureFormatReadable(S.format),D.__typeReadable=Le.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,Y,W,X,xt,Rt,vt=0){if(!(S&&S.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ot=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,Tt);try{let Xt=S.textures[vt],ue=Xt.format,It=Xt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+vt);let le=Pd(Xt);if(le.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(le.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-W&&Y>=0&&Y<=S.height-X&&z.readPixels(D,Y,W,X,ht.convert(ue),ht.convert(It),xt)}finally{mt.bindFramebuffer(z.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(S,D,Y,W,X,xt,Rt,vt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Gt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Rt!==void 0&&(Tt=Tt[Rt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(D>=0&&D<=S.width-W&&Y>=0&&Y<=S.height-X){let Ot=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,Tt);let Xt=S.textures[vt],ue=Xt.format,It=Xt.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+vt);let le=Pd(Xt);if(le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.bufferData(z.PIXEL_PACK_BUFFER,xt.byteLength,z.STREAM_READ),z.readPixels(D,Y,W,X,ht.convert(ue),ht.convert(It),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(z.READ_FRAMEBUFFER,Ot);let Ae=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Qf(z,Ae,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Oe),z.deleteSync(Ae),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(S.image.width*W),xt=Math.floor(S.image.height*W),Rt=D!==null?D.x:0,vt=D!==null?D.y:0;Kt.setTexture2D(S,0),mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Rt,vt,X,xt),mt.unbindTexture()},this.copyTextureToTexture=function(S,D,Y=null,W=null,X=0,xt=0){let Rt,vt,Tt,Ot,Xt,ue,It,le,Oe,Ae=S.isCompressedTexture?S.mipmaps[xt]:S.image;if(Y!==null)Rt=Y.max.x-Y.min.x,vt=Y.max.y-Y.min.y,Tt=Y.isBox3?Y.max.z-Y.min.z:1,Ot=Y.min.x,Xt=Y.min.y,ue=Y.isBox3?Y.min.z:0;else{let fe=Math.pow(2,-X);Rt=Math.floor(S.width*fe),vt=Math.floor(S.height*fe),S.isDataArrayTexture?Tt=Ae.depth:S.isData3DTexture?Tt=Math.floor(Ae.depth*fe):Tt=1,Ot=0,Xt=0,ue=0}W!==null?(It=W.x,le=W.y,Oe=W.z):(It=0,le=0,Oe=0);let we=ht.convert(D.format),ci=ht.convert(D.type),Ct;D.isData3DTexture?(Kt.setTexture3D(D,0),Ct=z.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Kt.setTexture2DArray(D,0),Ct=z.TEXTURE_2D_ARRAY):(Kt.setTexture2D(D,0),Ct=z.TEXTURE_2D),mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,D.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,D.unpackAlignment);let _i=mt.getParameter(z.UNPACK_ROW_LENGTH),xe=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ms=mt.getParameter(z.UNPACK_SKIP_PIXELS),hi=mt.getParameter(z.UNPACK_SKIP_ROWS),ro=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,Ae.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ae.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ot),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Xt),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,ue);let is=S.isDataArrayTexture||S.isData3DTexture,Ss=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let fe=Gt.get(S),ni=Gt.get(D),Qi=Gt.get(fe.__renderTarget),Re=Gt.get(ni.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,Qi.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ze=0;Ze<Tt;Ze++)is&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(S).__webglTexture,X,ue+Ze),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Gt.get(D).__webglTexture,xt,Oe+Ze)),z.blitFramebuffer(Ot,Xt,Ot+Rt,Xt+vt,It,le,It+Rt,le+vt,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Gt.has(S)){let fe=Gt.get(S),ni=Gt.get(D);mt.bindFramebuffer(z.READ_FRAMEBUFFER,k),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,q);for(let Qi=0;Qi<Tt;Qi++)is?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fe.__webglTexture,X,ue+Qi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fe.__webglTexture,X),Ss?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ni.__webglTexture,xt,Oe+Qi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ni.__webglTexture,xt),X!==0?z.blitFramebuffer(Ot,Xt,Ot+Rt,Xt+vt,It,le,It+Rt,le+vt,z.COLOR_BUFFER_BIT,z.NEAREST):Ss?z.copyTexSubImage3D(Ct,xt,It,le,Oe+Qi,Ot,Xt,Rt,vt):z.copyTexSubImage2D(Ct,xt,It,le,Ot,Xt,Rt,vt);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ss?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(Ct,xt,It,le,Oe,Rt,vt,Tt,we,ci,Ae.data):D.isCompressedArrayTexture?z.compressedTexSubImage3D(Ct,xt,It,le,Oe,Ae.width,Ae.height,Tt,we,Ae.data):z.texSubImage3D(Ct,xt,It,le,Oe,Rt,vt,Tt,we,ci,Ae):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xt,It,le,Rt,vt,we,ci,Ae.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xt,It,le,Ae.width,Ae.height,we,Ae.data):z.texSubImage2D(z.TEXTURE_2D,xt,It,le,Rt,vt,we,ci,Ae);mt.pixelStorei(z.UNPACK_ROW_LENGTH,_i),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ms),mt.pixelStorei(z.UNPACK_SKIP_ROWS,hi),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,ro),xt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&z.generateMipmap(Ct),mt.unbindTexture()},this.initRenderTarget=function(S){Gt.get(S).__webglFramebuffer===void 0&&Kt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Kt.setTextureCube(S,0):S.isData3DTexture?Kt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Kt.setTexture2DArray(S,0):Kt.setTexture2D(S,0),mt.unbindTexture()},this.resetState=function(){J=0,P=0,F=null,mt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var Ri={},Cu={},zy=typeof me>"u"?{}:me,kp=n=>`assets/${n}?v=${zy[n]||0}`;async function ky(n){let[t,e]=await Promise.all([fetch(kp(n+".json")).then(i=>i.json()),fetch(kp(n+".bin")).then(i=>i.arrayBuffer())]);return t.buf=e,Ri[n]=t}var ka=n=>Cu[n]||=ky(n).catch(t=>{throw delete Cu[n],t}),Ru={pos:[Int16Array,3],nor:[Int8Array,3],sn:[Int8Array,3],zone:[Uint8Array,1],ao:[Uint8Array,1],jo:[Uint8Array,4],we:[Uint8Array,4],reg:[Uint8Array,1]};function rc(n,t){let e=Ri[n],i=e.pieces[t];if(!i)return null;if(i.d)return i.d;let s={n:i.n,meta:i,scale:1/(e.scale||16e3)};for(let r in Ru)i[r]!==void 0&&(s[r]=new Ru[r][0](e.buf,i[r],i.n*Ru[r][1]));return s.idx=new Uint16Array(e.buf,i.idx,i.i),i.d=s}var By=new ya,Iu=(n,t=!0)=>Cu[n]||=By.loadAsync(n).then(e=>(e.colorSpace=t?si:cn,e));var Pu={neve:{t:"neve",s:5,c:[.93,.96,1]},ghiaccio:{t:"ghiaccio",s:6,c:[.62,.82,.95]},lastricato:{t:"ciottoli",s:3.2,c:[.62,.6,.62]},pietra:{t:"pietra",s:3,c:[.66,.64,.66]},intonaco:{t:"intonaco",s:4,c:[.92,.8,.6]},rosso:{t:"intonaco",s:4,c:[.72,.27,.2]},verde:{t:"intonaco",s:4,c:[.36,.55,.45]},crema:{t:"intonaco",s:4,c:[.95,.9,.78]},mattoni:{t:"mattoni",s:2.4,c:[.74,.36,.27]},legno:{t:"legno",s:2.4,c:[.62,.42,.26]},legnoscuro:{t:"legno",s:2.4,c:[.33,.2,.13]},tegole:{t:"tegole",s:2.6,c:[.7,.3,.22]},cemento:{t:"cemento",s:5,c:[.74,.71,.66]},lamiera:{t:"lamiera",s:2.4,c:[.6,.66,.68]},lamierablu:{t:"lamiera",s:2.4,c:[.2,.42,.58]},rosa:{t:"intonaco",s:4,c:[.93,.58,.48]},giallo:{t:"intonaco",s:4,c:[.96,.76,.38]},celeste:{t:"intonaco",s:4,c:[.5,.74,.8]},piastrelle:{t:"piastrelle",s:2,c:[.86,.78,.66]},asse:{t:"legno",s:2,c:[.78,.62,.44]}},Hy={abete:[.5,3,.5],alberone:[1,9,1],lampione:[.24,3.4,.24],panchina:[1.7,.5,.6],botte:[.8,1,.8],cassa:[1.2,1.2,1.2],regalo:[1,.9,1],pupazzo:[1,1.7,1],slitta:[1.8,1.2,3.6],bancarella:[2.6,1.05,1.2],roccia:[1.5,1.1,1.4],legnaia:[2.4,1.2,.9],staccionata:[2.4,1,.12],camino:[.9,1.6,.9],tavolo:[2.4,.9,1],scaffale:[2.6,2.3,.7],pozzo:[1.9,1,1.9],container:[6.1,2.6,2.44],bidone:[.62,.92,.62],pallet:[1.2,.5,1.2],palma:[.4,4,.4],bitta:[.5,.55,.5],peschereccio:[3.4,1,9],cabina:[2,2.4,2.2],ombrellone:[.1,2.2,.1],muletto:[1.3,1.9,2.5],vaso:[.7,.8,.7],faro:[4.6,14,4.6]},ac=class{constructor(t,e,i,s){Object.assign(this,{id:t,name:e,half:i,env:s,boxes:[],ramps:[],props:[],lights:[],spawns:[],medkits:[],wires:[]})}box(t,e,i,s,r,a,o,l={}){return this.boxes.push({a:[Math.min(t,s),Math.min(e,r),Math.min(i,a)],b:[Math.max(t,s),Math.max(e,r),Math.max(i,a)],mat:o,solid:l.solid!==!1,draw:l.draw!==!1&&!!o,ice:o==="ghiaccio"}),this}deco(...t){return this.box(...t,{solid:!1})}clip(...t){return this.box(...t,null)}ramp(t,e,i,s,r,a,o,l,c={}){return this.ramps.push({a:[Math.min(t,s),e,Math.min(i,a)],b:[Math.max(t,s),r,Math.max(i,a)],dir:o,mat:l,stairs:!!c.stairs,solid:c.solid!==!1}),this}prop(t,e,i,s,r=0,a=1,o=null,l=!0){this.props.push({t,p:[e,i,s],r,s:a,col:o});let c=Hy[t];if(!c||!l)return this;let h=Math.round(r/90)%2,d=(h?c[2]:c[0])*a/2,u=(h?c[0]:c[2])*a/2;if(this.clip(e-d,i,s-u,e+d,i+c[1]*a,s+u),t==="bancarella"){let f=(h?.75:1.45)*a,p=(h?1.45:.75)*a;this.clip(e-f,i+2.25*a,s-p,e+f,i+2.4*a,s+p)}return this}light(t,e,i,s=[1,.62,.28],r=60,a=.15){return this.lights.push({p:[t,e,i],c:s,w:r,r:a}),this}lamp(t,e,i,s=0){return this.prop("lampione",t,e,i,s).light(t,e+2.95,i,void 0,75,.2)}spawn(...t){return this.spawns.push(t),this}medkit(...t){return this.medkits.push(t),this}wall(t,e,i,s,r,a,o,l,c=[],h=null){let d=(f,p,v,m,g=l,_=o,w)=>{p-f>.01&&m-v>.01&&(t==="x"?this.box(f,v,e-_/2,p,m,e+_/2,g,w):this.box(e-_/2,v,f,e+_/2,m,p,g,w))},u=i;for(let[f,p,v,m]of[...c].sort((g,_)=>g[0]-_[0])){if(d(u,f-p/2,r,a),d(f-p/2,f+p/2,r,r+v),d(f-p/2,f+p/2,r+m,a),h){let g={solid:!1},_=o+.1;d(f-p/2-.12,f-p/2,r+v,r+m+.14,h,_,g),d(f+p/2,f+p/2+.12,r+v,r+m+.14,h,_,g),d(f-p/2,f+p/2,r+m,r+m+.14,h,_,g),v>0&&d(f-p/2-.18,f+p/2+.18,r+v-.1,r+v+.02,h,o+.26,g)}u=f+p/2}return d(u,s,r,a),this}house(t,e,i,s,r,a,o,l,c={}){let d={d:[1.7,0,2.45],w:[1.5,1,2.25],g:[3.2,0,3.1],b:[2.4,.95,2.4]},u=f=>(f||[]).map(([p,v,m=0])=>[v,d[p][0],d[p][1]+m,d[p][2]+m]);if(a.forEach((f,p)=>{let v=p*r,m=v+r;this.wall("x",e+.3/2,t,i,v,m,.3,o,u(f.n),l).wall("x",s-.3/2,t,i,v,m,.3,o,u(f.s),l).wall("z",t+.3/2,e+.3,s-.3,v,m,.3,o,u(f.w),l).wall("z",i-.3/2,e+.3,s-.3,v,m,.3,o,u(f.e),l)}),this.box(t+.3,0,e+.3,i-.3,.06,s-.3,c.floor||"legno"),l)for(let[f,p]of[[t,e],[i,e],[t,s],[i,s]])this.deco(f-.12,0,p-.12,f+.12,a.length*r-.01,p+.12,l);if(l)for(let f=1;f<=a.length;f++){let p=f*r;this.deco(t-.06,p-.22,e-.06,i+.06,p-.03,e+.02,l).deco(t-.06,p-.22,s-.02,i+.06,p-.03,s+.06,l).deco(t-.06,p-.22,e+.02,t+.02,p-.03,s-.02,l).deco(i-.02,p-.22,e+.02,i+.06,p-.03,s-.02,l)}return this}slab(t,e,i,s,r,a,o,l){if(!l)return this.box(t,r-a,e,i,r,s,o);let[c,h,d,u]=l;return h>e&&this.box(t,r-a,e,i,r,h,o),u<s&&this.box(t,r-a,u,i,r,s,o),c>t&&this.box(t,r-a,Math.max(h,e),c,r,Math.min(u,s),o),d<i&&this.box(d,r-a,Math.max(h,e),i,r,Math.min(u,s),o),this}gable(t,e,i,s,r,a,o,l,c=.5){if(o==="x"){let d=(e+s)/2;return this.ramp(t-c,r,e-c,i+c,r+a,d,"+z",l).ramp(t-c,r,d,i+c,r+a,s+c,"-z",l)}let h=(t+i)/2;return this.ramp(t-c,r,e-c,h,r+a,s+c,"+x",l).ramp(h,r,e-c,i+c,r+a,s+c,"-x",l)}rail(t,e,i,s,r,a="legnoscuro",o=.95){let l=Math.max(1,Math.round((s-i)/1.6)),c=(h,d,u,f,p,v)=>t==="x"?this.box(h,u,e-p,d,f,e+p,a,{solid:v}):this.box(e-p,u,h,e+p,f,d,a,{solid:v});c(i,s,r+o-.1,r+o,.07,!1),c(i,s,r+o*.45,r+o*.45+.08,.035,!1);for(let h=0;h<=l;h++){let d=i+(s-i-.12)*h/l;c(d,d+.12,r,r+o,.06,!1)}return t==="x"?this.clip(i,r,e-.08,s,r+o,e+.08):this.clip(e-.08,r,i,e+.08,r+o,s),this}bounds(t=40){let e=this.half;return this.clip(-e-3,-2,-e-3,e+3,t,-e).clip(-e-3,-2,e,e+3,t,e+3).clip(-e-3,-2,-e,-e,t,e).clip(e,-2,-e,e+3,t,e)}};function Vy(){let n=new ac("borgo","Borgo di Natale",28,{sky:"notte",fog:[2372700,.0105],sun:{dir:[-.45,.62,-.55],c:[.55,.7,1],w:1.05},amb:[.16,.23,.46],weather:"neve",apron:{t:"neve",s:5,c:4873356,rects:[[-200,-200,200,-28],[-200,28,200,200],[-200,-28,-28,28],[28,-28,200,28]]}});n.box(-28,-1,-28,28,0,28,"neve").bounds(),n.box(-11,0,-11,11,.05,11,"lastricato").box(-2.4,0,-16,2.4,.04,-11,"lastricato").box(-2.2,0,11,2.2,.04,17,"lastricato").box(11,0,-2,26,.04,2,"lastricato").box(-14.5,0,-2,-11,.04,2,"lastricato");for(let e of[-1,1]){n.box(-28,0,e*28,28,4.2,e*27.2,"pietra").box(e*28,0,-27.2,e*27.2,4.2,27.2,"pietra");for(let i=-27;i<28;i+=2.4)n.deco(i,4.2,e*28,i+1.3,4.9,e*27.3,"pietra").deco(i-.04,4.9,e*28.05,i+1.34,5.02,e*27.24,"neve").deco(e*28,4.2,i,e*27.3,4.9,i+1.3,"pietra").deco(e*28.05,4.9,i-.04,e*27.24,5.02,i+1.34,"neve")}n.house(-25,-25,-13,-15,3.2,[{s:[["d",-19],["w",-23],["w",-15.2]],e:[["d",-20]],n:[["w",-15.5]]},{e:[["d",-17.6]],s:[["w",-22.4],["w",-19],["w",-15.4]],w:[["w",-20]]}],"intonaco","legnoscuro"),n.slab(-24.7,-24.7,-13.3,-15.3,3.2,.22,"legno",[-23.6,-24.7,-18.6,-23.1]).ramp(-23.6,.06,-24.7,-18.6,3.2,-23.1,"+x","legnoscuro",{stairs:1}).rail("x",-23.05,-23.6,-18.7,3.2),n.slab(-24.7,-24.7,-13.3,-15.3,6.4,.22,"legnoscuro").gable(-25,-25,-13,-15,6.4,3.3,"x","neve").prop("camino",-22,7.6,-18.5,0,1,null,!1),n.prop("tavolo",-16,.06,-17.4,90).prop("scaffale",-24.2,.06,-18.5,90).prop("botte",-14.2,.06,-23.8).prop("cassa",-23.9,3.2,-16.3,0,.9).prop("tavolo",-15.6,3.2,-23.8,0).light(-19,2.6,-19.5,void 0,70).light(-18,5.8,-19.5,void 0,70),n.box(-13,2.95,-19.3,12,3.2,-16,"legno");for(let e of[-9,-4.2,4.2,9])n.box(e-.3,0,-19.1,e+.3,2.95,-18.5,"legnoscuro").box(e-.3,0,-16.8,e+.3,2.95,-16.2,"legnoscuro");n.rail("x",-19.2,-13,12,3.2).rail("x",-16.08,-13,-1.5,3.2).rail("x",-16.08,1.5,12,3.2).ramp(-1.5,.04,-16,1.5,3.2,-10.8,"-z","pietra",{stairs:1}),n.box(-6.5,3.2,-18.1,-5.3,4.3,-17.1,"legnoscuro").box(5.2,3.2,-18.1,6.4,4.3,-17.1,"legnoscuro"),n.house(12,-25,25,-13,3.2,[{s:[["d",15.2],["w",18.6]],w:[["d",-21.5]],e:[["w",-19]],n:[["w",18.5]]}],"rosso","legnoscuro").slab(12.3,-24.7,24.7,-13.3,3.2,.22,"legno").box(12,3.2,-25,25,4.1,-24.6,"rosso").box(24.6,3.2,-24.6,25,4.1,-13,"rosso").box(12,3.2,-24.6,12.4,4.1,-19.4,"rosso").box(12,3.2,-15.9,12.4,4.1,-13.4,"rosso").box(12,3.2,-13.4,20.8,4.1,-13,"rosso").box(23.2,3.2,-13.4,24.6,4.1,-13,"rosso");for(let e of[[11.95,-25.05,25.05,-24.55],[24.55,-24.55,25.05,-12.95],[11.95,-13.45,20.8,-12.95]])n.deco(e[0],4.1,e[1],e[2],4.2,e[3],"neve");n.ramp(20.8,0,-13,23.2,3.2,-7.6,"-z","pietra",{stairs:1}).box(16.6,3.2,-20,19.8,4.4,-18.8,"legno").deco(16.5,4.4,-20.1,19.9,4.5,-18.7,"neve").prop("camino",23.4,3.2,-23.4).prop("cassa",14,3.2,-23.4).prop("cassa",23.6,3.2,-15,0,.9),n.prop("scaffale",18,.06,-24.2).prop("tavolo",18,.06,-18).prop("regalo",22,.06,-23,0,1,["#c8303a","#f3d27a"]).prop("regalo",23.5,.06,-21.6,0,.8,["#2e7d5b","#f2f0e8"]).light(18.5,2.6,-19,void 0,80).light(18,5.5,-16,void 0,30),n.house(-25,13,-13,25,3.2,[{n:[["d",-19],["w",-22.8],["w",-15.2]],e:[["d",19],["w",15.6],["w",22.4]]},{n:[["d",-19],["w",-22.8],["w",-15.2]],e:[["w",16],["w",21.5]],s:[["w",-15.5]]}],"verde","legnoscuro"),n.slab(-24.7,13.3,-13.3,24.7,3.2,.22,"legno",[-23.6,23.1,-18.6,24.7]).ramp(-23.6,.06,23.1,-18.6,3.2,24.7,"+x","legnoscuro",{stairs:1}).rail("x",23.05,-23.6,-18.7,3.2).slab(-24.7,13.3,-13.3,24.7,6.4,.22,"legnoscuro").gable(-25,13,-13,25,6.4,3.6,"z","neve").prop("camino",-22.4,7.4,21,0,1,null,!1),n.box(-23.5,2.98,11.2,-14.5,3.2,13,"legno").rail("x",11.3,-23.5,-14.5,3.2).rail("z",-23.42,11.3,13,3.2).rail("z",-14.58,11.3,13,3.2);for(let e of[-23.2,-19-1.6,-19+1.6,-14.8])n.box(e-.12,0,11.3,e+.12,2.98,11.54,"legnoscuro");n.prop("tavolo",-21.5,.06,17).prop("tavolo",-17,.06,21.4).prop("botte",-24,.06,14.2).prop("botte",-23.1,.06,14.1).prop("cassa",-14.2,3.2,18.8,0,1).prop("scaffale",-24.2,3.2,17,90).light(-19,2.6,18.5,void 0,80).light(-18,5.8,18.5,void 0,70),n.house(12,12,25,25,5.6,[{n:[["g",16.2],["b",22.4,2.8]],w:[["g",18.5]],e:[["w",15,2.8],["w",21,2.8]]}],"mattoni","legnoscuro",{floor:"lastricato"}).box(20.4,2.55,12.3,24.7,2.8,24.7,"legno").ramp(15.2,.06,23,20.4,2.8,24.7,"+x","legnoscuro",{stairs:1}).rail("z",20.45,12.3,22.9,2.8).box(20.5,0,17.8,20.9,2.55,18.2,"legnoscuro").box(20.5,0,12.5,20.9,2.55,12.9,"legnoscuro"),n.slab(12.3,12.3,24.7,24.7,5.6,.22,"legnoscuro").gable(12,12,25,25,5.6,3.4,"z","neve").prop("tavolo",16,.06,17.4).prop("tavolo",16,.06,20.4).prop("regalo",16.4,.96,17.4,0,.5,["#d9a02b","#b3202c"]).prop("regalo",15.4,.96,20.4,0,.45,["#3a6ea5","#f3f0e6"]).prop("scaffale",24.1,.06,15,90).prop("scaffale",24.1,.06,19,90).prop("regalo",13.2,.06,24,0,1.1,["#b3202c","#f3f0e6"]).prop("regalo",13.1,.06,22.7,0,.8,["#2e7d5b","#d9a02b"]).prop("cassa",23.8,2.8,23.6).prop("regalo",23.9,2.8,14,0,.9,["#3a6ea5","#d9a02b"]).light(16.5,4.4,18.5,void 0,150,.3).light(22.6,2.1,17,void 0,45).light(22.6,5,20,void 0,60),n.box(-2.7,.05,-2.7,2.7,.45,2.7,"pietra").box(-1.9,.45,-1.9,1.9,.85,1.9,"pietra").prop("alberone",0,.85,0).light(2.6,2.2,2.6,[1,.75,.4],45,.3).light(-2.6,2.2,-2.6,[1,.75,.4],45,.3).light(0,7.5,3.4,[1,.7,.4],40,.3).light(0,7.5,-3.4,[1,.7,.4],40,.3);let t=[["#b3202c","#f3f0e6"],["#2e7d5b","#d9a02b"],["#d9a02b","#b3202c"],["#3a6ea5","#f3f0e6"]];[[2.1,1],[-2.2,.6],[.8,-2.25],[-1,2.2]].forEach(([e,i],s)=>n.prop("regalo",e,.45,i,20*s,.6,t[s])),[[-7.4,-5.6,90,"#b3202c"],[7.4,-5.6,90,"#2e7d5b"],[-7.4,5.6,90,"#d08a1e"],[7.4,5.6,90,"#2f5d8c"]].forEach(([e,i,s,r])=>n.prop("bancarella",e,.05,i,s,1,[r,"#f3ead8"]).light(e,1.95,i,void 0,28,.1)),[[-10.4,-10.4],[10.4,-10.4],[-10.4,10.4],[10.4,10.4],[13,-3],[-13.4,3],[3.4,18.4],[-3.4,18.4],[26,6],[-26.4,-10]].forEach(([e,i])=>n.lamp(e,0,i)),n.prop("panchina",-4.6,.05,9.6).prop("panchina",4.6,.05,9.6).prop("panchina",-4.6,.05,-9.2,180).prop("panchina",4.6,.05,-9.2,180).prop("botte",9.6,.05,-3).prop("botte",-9.7,.05,-3.1).prop("cassa",9.8,.05,9).prop("cassa",-9.7,.05,8.8),n.wires.push([[-10.4,3.2,-10.4],[0,8.3,0]],[[10.4,3.2,-10.4],[0,8.3,0]],[[-10.4,3.2,10.4],[0,8.3,0]],[[10.4,3.2,10.4],[0,8.3,0]],[[-10.4,3.2,10.4],[-3.4,3.2,18.4]],[[10.4,3.2,10.4],[3.4,3.2,18.4]],[[-13,5.6,-17.6],[12,4.4,-17.6]]),n.box(-7.5,0,19,7.5,1.2,27.2,"pietra").deco(-7.5,1.2,19.5,7.5,1.26,27.2,"neve").ramp(-2.2,0,16.6,2.2,1.2,19,"+z","pietra",{stairs:1}).box(-7.5,1.2,19,-2.4,2.1,19.4,"pietra").box(2.4,1.2,19,7.5,2.1,19.4,"pietra").deco(-7.5,2.1,18.95,-2.4,2.2,19.45,"neve").deco(2.4,2.1,18.95,7.5,2.2,19.45,"neve").prop("slitta",0,1.26,23.2,90).prop("regalo",-5.6,1.26,25.6,0,1.2,t[0]).prop("regalo",-4.2,1.26,26.2,0,.8,t[2]).prop("regalo",5.4,1.26,25.8,0,1.1,t[1]).prop("regalo",5.5,2.25,25.8,15,.7,t[3]).light(0,3.4,25.5,void 0,60).ramp(-10.2,0,24.6,-7.5,1.2,27.2,"+x","neve").ramp(7.5,0,24.6,10.2,1.2,27.2,"-x","neve"),n.box(-26,0,-8,-15,.03,7,"ghiaccio").prop("pupazzo",-20.5,.03,-.4,90).box(-18,0,4.4,-15.6,1.1,5.4,"neve").box(-25.6,0,-4.6,-23,1.1,-3.6,"neve").box(-17.8,0,-6.4,-16.8,1.1,-3.6,"neve").prop("abete",-26,0,8.8,20,1.1).prop("abete",-26.2,0,-12.4,70,1).prop("abete",-14.8,0,-11.6,0,.9).prop("roccia",-23.6,0,8.8,30).prop("staccionata",-16.6,0,7.7).prop("staccionata",-20,0,7.7).prop("cassa",-23.4,0,3.2,0,1).prop("abete",-15.6,0,9.6,0,.85),n.prop("abete",17,0,-4.4,0,1.2).prop("abete",25.4,0,-5,40,1.05).prop("abete",19,0,5.4,80,1.15).prop("abete",25.6,0,9.6,10,1.1).prop("abete",14,0,8,60,.9).prop("legnaia",22,0,4.4).prop("roccia",16.4,0,3.8,10,1).prop("roccia",23.4,0,-3.6,80,1.1).prop("cassa",25.8,0,-9.6).prop("cassa",25.8,1.2,-9.6,0,.85).prop("pozzo",20.4,.04,0).prop("pupazzo",14.8,0,-8.8,200,1).box(13,0,-7.2,16,1.05,-6.4,"neve"),[[-34,-40,1.2],[-14,-44,1.6],[8,-42,1.3],[30,-41,1.5],[44,-20,1.4],[43,6,1.7],[41,30,1.3],[18,43,1.5],[-8,42,1.3],[-31,41,1.6],[-44,18,1.4],[-43,-8,1.5]].forEach(([e,i,s],r)=>n.prop("monte",e*1.75,-2,i*1.75,r*77,s*1.5,null,!1)),[[-20,-33,0],[2,-34,1],[21,-33,2],[34,-14,1],[34,12,0],[33,26,2],[10,34,0],[-14,34,2],[-34,20,1],[-34,-2,0],[-33,-20,2]].forEach(([e,i,s],r)=>n.prop("casetta",e,0,i,[0,0,0,270,270,270,180,180,90,90,90][r],1.15,[["#a5423a","#cfa14a","#4d7565"][s],"#3a2618"],!1));for(let e=0;e<26;e++){let i=e/26*6.283+.1,s=41+e*37%9;n.prop("abete",Math.cos(i)*s,0,Math.sin(i)*s,e*50,1.6+e%3*.4,null,!1)}return[[-20,0,-12.5],[-23,.06,-20.5],[-16,3.2,-19],[0,3.2,-18],[18,3.2,-22],[22,.06,-16],[25.5,0,0],[15,0,-1],[22,.06,22],[22.5,2.8,16],[0,1.26,21],[-10,0,21],[-19,.06,21.6],[-17,3.2,15.5],[-25,0,6],[-14,0,8.6],[8.8,0,14.5],[0,0,-24],[-9,0,-23],[9,0,-23]].forEach(e=>n.spawn(...e)),[[-19,3.2,-17],[18,3.2,-16],[22.5,2.8,22],[-20.5,3.2,20],[0,.04,14.5],[-20.5,.03,2.4],[20.4,0,2.6],[0,0,-21.5]].forEach(e=>n.medkit(...e)),n}function Gy(){let n=new ac("porto","Porto Vecchio",30,{sky:"tramonto",fog:[15776138,.0062],sun:{dir:[.62,.42,.52],c:[1,.74,.46],w:5.2},amb:[.42,.52,.7],weather:"gabbiani",sea:-1.1,apron:{t:"cemento",s:5,c:12168087,rects:[[-46,-34,-30.8,20],[30.8,-34,46,20]]}});n.box(-30,-1.6,-30,30,0,22,"cemento").bounds().clip(-30,0,21.8,-21.2,30,22.1).clip(-18.8,0,21.8,14.8,30,22.1).clip(17.2,0,21.8,30,30,22.1),n.prop("peschereccio",-20,-.9+.75,26,0,1,["#2f6f8f","#f0e6d2","#c8452f"],!1).clip(-21.7,-1,22.1,-18.3,.55,29.6).clip(-20.9,.55,25.8,-19.1,2.7,27.6).clip(-21.9,.55,22.2,-21.6,30,30).clip(-18.4,.55,22.2,-18.1,30,30).ramp(-21,0,20.8,-19,.55,22.1,"+z","asse"),n.prop("peschereccio",16,-.9+.75,26,0,1,["#c8452f","#f0e6d2","#2f6f8f"],!1).clip(14.3,-1,22.1,17.7,.55,29.6).clip(15.1,.55,25.8,16.9,2.7,27.6).clip(14.1,.55,22.2,14.4,30,30).clip(17.6,.55,22.2,17.9,30,30).ramp(15,0,20.8,17,.55,22.1,"+z","asse");for(let l=-26;l<28;l+=6)Math.abs(l+20)>2.5&&Math.abs(l-16)>2.5&&n.prop("bitta",l,0,21.2);n.deco(-30,-.02,20.4,30,.03,20.7,"giallo").deco(-30,0,21.7,30,.12,22,"pietra");let t=[-28,-23.4,-18.8,-14.2,-9.6,-5,-.4,4.2,8.8,13.4];n.box(-30,3.2,-26,14,3.5,-20.6,"piastrelle").box(-30,0,-30,14,3.2,-26,"crema");for(let l of t)n.box(l-.35,0,-21.3,l+.35,3.2,-20.6,"crema").deco(l-.45,2.85,-21.4,l+.45,3.2,-20.52,"pietra").deco(l-.45,0,-21.4,l+.45,.3,-20.52,"pietra");n.box(-30,3.5,-20.95,-26.6,4.35,-20.6,"crema").box(-24.2,3.5,-20.95,1.8,4.35,-20.6,"crema").box(4.2,3.5,-20.95,14,4.35,-20.6,"crema").box(13.65,3.5,-26,14,4.35,-20.95,"crema").ramp(-26.6,0,-20.6,-24.2,3.5,-14.8,"-z","pietra",{stairs:1}).ramp(1.8,0,-20.6,4.2,3.5,-14.8,"-z","pietra",{stairs:1}),[["rosa",-30,-21,11],["giallo",-21,-11.5,13],["celeste",-11.5,-3,10.4],["crema",-3,5,12.4],["rosso",5,14,10.8]].forEach(([l,c,h,d])=>{n.box(c,3.5,-30,h,d,-26,l).deco(c-.1,d,-30.2,h+.1,d+.25,-25.6,"tegole");for(let u=4.6;u<d-1.8;u+=3)for(let f=c+1.5;f<h-1;f+=2.7)n.prop("finestra",f,u,-26,0,1,[["#2f6b57","#7a3b2a","#2f5d7c"][Math.floor(f+40)%3]],!1)});for(let l=0;l<9;l++){let c=-25.7+4.6*l;l%2?n.prop("finestra",c,.9,-26,0,1.1,["#2f6b57"],!1):n.prop("portone",c,0,-26,0,1,["#6b3a25"],!1)}n.prop("tavolo",-16.5,0,-24.4).prop("botte",-8,0,-25).prop("botte",-7.1,0,-25.2).prop("cassa",6.4,0,-25).prop("vaso",-11.8,3.5,-21.6).prop("vaso",-2.6,3.5,-21.6).prop("ombrellone",-18,3.5,-23.5,0,1,["#c8452f","#f3ead8"]).prop("tavolo",-18,3.5,-23.5,0,.8).prop("ombrellone",8.6,3.5,-23.5,0,1,["#2f6f8f","#f3ead8"]).prop("tavolo",8.6,3.5,-23.5,0,.8).prop("cassa",-5.6,3.5,-23.4).prop("vaso",12.8,3.5,-25),n.house(-29,-13,-15,11,6.4,[{e:[["g",-8],["g",5],["b",-1.5,3]],n:[["g",-20]],s:[["g",-20],["b",-26.4,3]]}],"mattoni",null,{floor:"cemento"}).slab(-28.7,-12.7,-15.3,10.7,6.4,.25,"lamiera").box(-28.7,2.8,-12.7,-24.2,3,10.7,"lamiera").box(-24.2,2.8,-4.2,-15.3,3,-.2,"lamiera"),n.ramp(-24.2,.06,1.6,-18.6,3,3.4,"-x","lamierablu",{stairs:1}).rail("z",-24.15,-12.7,-4.2,3,"lamierablu").rail("z",-24.15,-.2,1.5,3,"lamierablu").rail("z",-24.15,3.5,10.7,3,"lamierablu").rail("x",-4.15,-24.2,-15.3,3,"lamierablu").rail("x",-.25,-24.2,-15.3,3,"lamierablu");for(let[l,c]of[[-24.4,-8],[-24.4,7],[-17,-4],[-17,-.4]])n.box(l-.15,0,c-.15,l+.15,2.8,c+.15,"lamierablu");n.prop("scaffale",-28.2,.06,-9,90).prop("scaffale",-28.2,.06,-5,90).prop("scaffale",-28.2,.06,5,90).prop("muletto",-20.5,.06,-8.6,90,1,["#e0a020","#2b2b30"]).prop("cassa",-17.4,.06,-11.4).prop("cassa",-18.7,.06,-11.5).prop("cassa",-18,1.26,-11.4,0,.9).prop("cassa",-17,.06,9.2,0,1.1).prop("bidone",-22.6,.06,9.4,0,1,["#2f6f8f"]).prop("bidone",-23.3,.06,9,0,1,["#c8452f"]).prop("cassa",-27,3,9,0,1).prop("cassa",-27.4,3,-11,0,1).prop("pallet",-21,.06,7).light(-20,5.6,-7,[1,.85,.6],120,.3).light(-20,5.6,6,[1,.85,.6],120,.3).light(-26,2.4,-2,[1,.85,.6],40,.2);let e=(l,c,h,d,u)=>n.prop("container",l,c,h,d,1,[u]),[i,s,r,a,o]=["#b8402c","#2b6384","#3f7d62","#d99a2b","#d8d2c4"];e(-6,0,-9,0,i),e(-5,2.6,-9.05,0,s),e(4.6,0,-7,90,r),e(11.5,0,-13.5,0,a),e(9.8,0,2.6,90,s),e(9.8,2.6,3.4,90,i),e(-4,0,5.6,0,a),e(-9.6,0,14,90,o),e(1.6,0,13.6,0,i),e(1,2.6,13.6,0,r),e(18.8,0,-7,0,o),e(20,2.6,-7,0,a),e(4.6,0,-.6,90,o),n.ramp(-12.8,0,-9.9,-9.05,2.6,-8.1,"+x","asse").ramp(12.3,0,-8.1,15.75,2.6,-6.3,"+x","asse").box(-7.6,2.45,-.9-2.2,-6,2.6,4.4,"asse",{solid:!0}).ramp(-.95,0,5,3,2.6,6.6,"-x","asse").box(-8.2,2.45,-7.78,-6.6,2.6,-3.1,"asse").box(5.82,2.45,-2,8.58,2.6,-.4,"asse").ramp(8.6,0,5.7,11,2.6,9.6,"-z","asse").ramp(-8.35,0,12.8,-4.6,2.6,14.4,"-x","asse"),n.prop("gru",12.6,0,17.2,0,1,["#d9862b","#3a3f46"],!1);for(let[l,c]of[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]])n.clip(12.6+l-.22,0,17.2+c-.22,12.6+l+.22,7,17.2+c+.22);n.house(19,4,29,16,3.2,[{w:[["d",10],["w",6.4],["w",13.6]],n:[["d",24]],s:[["w",22],["w",26]]},{w:[["d",10],["w",6.4],["w",13.6]],n:[["w",22],["w",26]],s:[["d",24]]}],"celeste","crema",{floor:"piastrelle"}).slab(19.3,4.3,28.7,15.7,3.2,.22,"legno",[27.1,5.2,28.7,10.4]).ramp(27.1,.06,5.2,28.7,3.2,10.4,"+z","legno",{stairs:1}).rail("z",27.05,5.2,10.3,3.2).slab(19.3,4.3,28.7,15.7,6.4,.22,"crema").gable(19,4,29,16,6.4,2.2,"z","tegole"),n.box(17.2,2.98,7.4,19,3.2,12.6,"crema").rail("z",17.3,7.4,12.6,3.2,"crema").rail("x",7.48,17.3,19,3.2,"crema").rail("x",12.52,17.3,19,3.2,"crema").box(22,2.98,16,26,3.2,18,"crema").rail("x",17.9,22,26,3.2,"crema").rail("z",22.08,16,17.9,3.2,"crema").ramp(26,0,16.2,30,3.2,17.9,"-x","pietra",{stairs:1}),n.prop("tavolo",23,.06,12.6).prop("scaffale",20,.06,5,0).prop("tavolo",22,3.2,6.6).prop("scaffale",28.2,3.2,13.8,90).prop("cassa",20.4,3.2,14.8,0,.9).light(24,2.6,10,[1,.85,.6],60).light(24,5.8,10,[1,.85,.6],60),n.box(18,0,-28,30,1.2,-17,"pietra").prop("faro",24.5,1.2,-23,0,1,["#f0ece2","#b8402c"]).ramp(18.8,0,-17,21.4,1.2,-14.6,"-z","pietra",{stairs:1}).box(18,1.2,-28,18.4,2.1,-17,"pietra").box(22,1.2,-17.4,30,2.1,-17,"pietra").prop("cassa",28.4,1.2,-18.6).prop("roccia",19.6,1.2,-26.4,0,.9).box(14,0,-30,18,4.5,-26,"pietra").ramp(14,0,-26,18,1.2,-23.4,"-z","pietra").box(14,0,-28,18,1.2,-26,"pietra");for(let l of[[-30.8,-30.8,-30,22],[30,-30.8,30.8,22],[14,-30.8,30,-30]])n.box(l[0],-1.6,l[1],l[2],3.4,l[3],"pietra").deco(l[0]-.08,3.4,l[1]-.08,l[2]+.08,3.56,l[3]+.08,"cemento");return[[15.6,0,-18.4],[-13.2,0,-16.6],[28.2,0,1],[28,0,-11.6],[-12.4,0,19]].forEach(([l,c,h],d)=>n.prop("palma",l,c,h,d*70,1+d%2*.15)),[[-2,0,-15.8,1],[.2,0,-13,1],[15.4,0,8.6,1],[14,0,-2.6,1.1],[-12.6,0,1.6,1],[22.6,0,-1.4,1],[22.6,1.2,-1.4,.85],[6.4,0,18.6,1],[-1.6,0,-.6,1.1]].forEach(([l,c,h,d])=>n.prop("cassa",l,c,h,0,d)),[[-12.8,-5],[-12.9,-4.2],[15,1.6],[6.9,9.6],[-3.2,18.8],[24.6,-3.4],[25.3,-3.2]].forEach(([l,c],h)=>n.prop("bidone",l,0,c,0,1,[[s,i,a][h%3]])),n.prop("pallet",-12.4,0,12).prop("pallet",19,0,19.6).prop("muletto",-6.4,0,18.4,60,1,["#e0a020","#2b2b30"]).prop("vaso",17.6,0,6.4).prop("vaso",17.6,0,13.7).prop("ombrellone",27.4,0,-6.6,0,1.1,["#d99a2b","#f3ead8"]).prop("panchina",27.4,0,-8.4),[[-48,-52,1.8],[-10,-62,2.2],[30,-56,2],[62,-34,1.7],[66,2,1.6],[-64,-20,1.9],[-66,14,1.5]].forEach(([l,c,h],d)=>n.prop("collina",l*1.8,-3,c*1.8,d*60,h*1.15,null,!1)),[[-36,-12,1,"rosa"],[-37,2,0],[36,-22,1],[37,-6,0],[37,10,2]].forEach(([l,c,h],d)=>n.prop("casetta",l,0,c,l<0?90:270,1.3,[["#e8a07e","#ecc071","#8fb9c0"][h],"#b5573f","sole"],!1)),n.prop("vela",-4,-.9,62,40,1.4,["#f3ead8","#7a3b2a"],!1).prop("vela",34,-.9,78,100,1.6,["#d9862b","#2b2b30"],!1).prop("vela",-46,-.9,70,10,1.5,["#c8452f","#f0e6d2"],!1),[[-22,.06,-10],[-26.5,3,-7],[-20,.06,8],[-28,0,15],[-20,.6,24.4],[-14,0,-18.5],[-22,0,-24],[0,0,-23],[10,3.5,-22],[-20,3.5,-22],[9,0,-18.2],[25,0,-13],[28.4,1.2,-26.6],[16,.6,24.4],[23,.06,8],[24,3.2,13],[27.5,0,20],[-1,0,18],[1,0,-3.6],[14.6,0,11.6]].forEach(l=>n.spawn(...l)),[[-26.5,3,5],[-8.6,2.6,-9],[22,3.2,10],[-9,3.5,-23.4],[-9.6,2.6,14],[27,1.2,-20],[0,0,1.6],[-20,0,18]].forEach(l=>n.medkit(...l)),n}var Bp={borgo:Vy,porto:Gy};var oc=class n{constructor(t){this.map=t,this.half=t.half,this.n=Math.ceil((t.half*2+8)/3),this.o=-t.half-4,this.s=[];for(let e of t.boxes)e.solid&&this.s.push({a:e.a,b:e.b,dir:null,ice:e.ice,mat:e.mat,k:0});for(let e of t.ramps)e.solid&&this.s.push({a:e.a,b:e.b,dir:e.dir,mat:e.mat,k:0});this.g=Array.from({length:this.n*this.n},()=>[]),this.stamp=1;for(let e of this.s){let[i,s,r,a]=this.range(e.a[0],e.b[0],e.a[2],e.b[2]);for(let o=i;o<=s;o++)for(let l=r;l<=a;l++)this.g[o*this.n+l].push(e)}this.buf=[]}ix(t){return Math.max(0,Math.min(this.n-1,Math.floor((t-this.o)/3)))}range(t,e,i,s){return[this.ix(t),this.ix(e),this.ix(i),this.ix(s)]}near(t,e,i){let[s,r,a,o]=this.range(t-i,t+i,e-i,e+i),l=this.buf;l.length=0;let c=++this.stamp;for(let h=s;h<=r;h++)for(let d=a;d<=o;d++)for(let u of this.g[h*this.n+d])u.k!==c&&(u.k=c,u.a[0]<t+i&&u.b[0]>t-i&&u.a[2]<e+i&&u.b[2]>e-i&&l.push(u));return l}static top(t,e,i){if(!t.dir)return t.b[1];let s=t.dir[1]==="x"?0:2,a=Math.max(0,Math.min(1,((s?i:e)-t.a[s])/(t.b[s]-t.a[s])));return t.dir[0]==="-"&&(a=1-a),t.a[1]+a*(t.b[1]-t.a[1])}ground(t,e,i,s){let r=-20,a=null;for(let o of this.near(t,e,i)){let l=n.top(o,Math.max(o.a[0],Math.min(o.b[0],t)),Math.max(o.a[2],Math.min(o.b[2],e)));l<=s&&l>r&&(r=l,a=o)}return this.hit=a,r}blocked(t,e,i,s,r,a=.5){for(let o of this.near(t,i,s)){let l=Math.max(o.a[0],Math.min(o.b[0],t)),c=Math.max(o.a[2],Math.min(o.b[2],i));if(!((l-t)**2+(c-i)**2>=s*s)&&n.top(o,l,c)>e+a&&o.a[1]<e+r)return!0}return!1}move(t,e){let i=Math.max(1,Math.ceil(Math.hypot(t.vx,t.vy,t.vz)*e/.22));e/=i;for(let s=0;s<i;s++){let r=t.ground?.5:.28;t.x+=t.vx*e,t.z+=t.vz*e;for(let c=0;c<3;c++){let h=!1;for(let d of this.near(t.x,t.z,t.r)){if(d.a[1]>=t.y+t.h||d.b[1]<=t.y+r)continue;let u=Math.max(d.a[0],Math.min(d.b[0],t.x)),f=Math.max(d.a[2],Math.min(d.b[2],t.z));if(d.dir&&n.top(d,u,f)<=t.y+r)continue;let p=t.x-u,v=t.z-f,m=p*p+v*v;if(m>=t.r*t.r)continue;if(m>1e-9){let _=Math.sqrt(m),w=t.r-_;p/=_,v/=_,t.x+=p*w,t.z+=v*w}else{let _=[t.x-d.a[0],d.b[0]-t.x,t.z-d.a[2],d.b[2]-t.z],w=_.indexOf(Math.min(..._));p=[-1,1,0,0][w],v=[0,0,-1,1][w],t.x+=p*(_[w]+t.r),t.z+=v*(_[w]+t.r)}let g=t.vx*p+t.vz*v;g<0&&(t.vx-=g*p,t.vz-=g*v),h=!0}if(!h)break}let a=t.y;t.y+=t.vy*e;let o=this.ground(t.x,t.z,t.r*.8,a+r),l=this.hit;if(t.vy<=0&&(t.y<=o||t.ground&&t.y-o<.35)?(t.y=o,t.vy=0,t.ground=!0,t.ice=!!(l&&l.ice),t.mat=l&&l.mat):(t.ground=!1,t.ice=!1),t.vy>0)for(let c of this.near(t.x,t.z,t.r*.8))c.a[1]>=a+t.h-.05&&c.a[1]<t.y+t.h&&(t.y=c.a[1]-t.h,t.vy=0)}}ray(t,e,i,s,r,a,o){let l=o;this.nx=0,this.ny=1,this.nz=0,this.rs=null;let c=++this.stamp,h=this.n,d=Math.floor((t-this.o)/3),u=Math.floor((i-this.o)/3),f=s>0?1:-1,p=a>0?1:-1,v=Math.abs(3/(s||1e-9)),m=Math.abs(3/(a||1e-9)),g=((s>0?d+1:d)*3+this.o-t)/(s||1e-9),_=((a>0?u+1:u)*3+this.o-i)/(a||1e-9),w=0;for(;w<l&&d>=0&&u>=0&&d<h&&u<h;){for(let M of this.g[d*h+u]){if(M.k===c)continue;M.k=c;let A=0,T=l,x=-1,E=0,N=!0;for(let L=0;L<3;L++){let k=L===0?t:L===1?e:i,q=L===0?s:L===1?r:a;if(Math.abs(q)<1e-9){if(k<M.a[L]||k>M.b[L]){N=!1;break}continue}let J=(M.a[L]-k)/q,P=(M.b[L]-k)/q,F=-1;if(J>P){let O=J;J=P,P=O,F=1}if(J>A&&(A=J,x=L,E=F),P<T&&(T=P),A>T){N=!1;break}}if(!N)continue;let R=x===0?E:0,U=x===1?E:0,B=x===2?E:0;if(M.dir){let L=M.dir[1]==="x"?0:2,k=(M.b[1]-M.a[1])/(M.b[L]-M.a[L])*(M.dir[0]==="+"?1:-1),q=M.dir[0]==="+"?M.a[1]:M.b[1],J=L?i:t,P=L?a:s,F=e-q-k*(J-M.a[L]),O=r-k*P;if(Math.abs(O)<1e-9){if(F>0)continue}else{let $=-F/O;if(O<0){if($>A){A=$;let lt=Math.hypot(1,k);R=L?0:-k/lt,U=1/lt,B=L?-k/lt:0,x=3}}else $<T&&(T=$);if(A>T)continue}}x<0||A>=l||(l=A,this.nx=R,this.ny=U,this.nz=B,this.rs=M)}g<_?(w=g,g+=v,d+=f):(w=_,_+=m,u+=p)}return l}los(t,e){let i=e.x-t.x,s=e.y-t.y,r=e.z-t.z,a=Math.hypot(i,s,r)||1e-6;return this.ray(t.x,t.y,t.z,i/a,s/a,r/a,a)>=a-.02}};var lc=class{constructor(t){this.w=t;let e=t.half,i=this.n=Math.floor(e*2/.8);this.o=-e+(e*2-i*.8)/2+.8/2,this.x=[],this.y=[],this.z=[];let s=this.cells=Array.from({length:i*i},()=>[]);for(let c=0;c<i;c++)for(let h=0;h<i;h++){let d=this.o+c*.8,u=this.o+h*.8,f=new Set;for(let p of t.near(d,u,.05).slice()){let v=t.constructor.top(p,d,u);v>-.6&&v<7&&f.add(Math.round(v*100)/100)}for(let p of f)t.ground(d,u,.02,p+.45)>p+.02||(p=Math.max(p,t.ground(d,u,.28,p+.45)),!t.blocked(d,p,u,.3,1.75,.5)&&(s[c*i+h].push(this.x.length),this.x.push(d),this.y.push(p),this.z.push(u)))}let r=this.N=this.x.length;this.adj=Array.from({length:r},()=>[]);for(let c=0;c<i;c++)for(let h=0;h<i;h++)for(let d of s[c*i+h])for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){if(!u&&!f)continue;let p=c+u,v=h+f;if(!(p<0||v<0||p>=i||v>=i))for(let m of s[p*i+v]){let g=this.y[m]-this.y[d],_=Math.hypot(u,f)*.8,w=(this.x[d]+this.x[m])/2,M=(this.z[d]+this.z[m])/2;if(g>1.22||g<-7)continue;let A=t.ground(w,M,.05,Math.max(this.y[d],this.y[m])+.3),T=Math.abs(g)<=.45||Math.abs(g)<1&&Math.abs(A-(this.y[d]+this.y[m])/2)<.16,x=Math.max(this.y[d],this.y[m]);t.blocked(w,T?Math.min(this.y[d],this.y[m])+Math.abs(g)*.5:x,M,.3,1.7,T?.55:.1)||!T&&u&&f||this.adj[d].push([m,_+(T?Math.abs(g):g>0?2.2:1.2),T?0:g>0?1:2])}}this.g=new Float32Array(r),this.from=new Int32Array(r),this.kind=new Uint8Array(r),this.st=new Int32Array(r),this.cl=new Int32Array(r),this.run=0,this.comp=new Int32Array(r).fill(-1);let a=0,o=0,l=[];for(let c=0;c<r;c++)if(this.comp[c]<0){let h=0,d=[c];for(this.comp[c]=o;d.length;){let u=d.pop();h++;for(let[f]of this.adj[u])this.comp[f]<0&&(this.comp[f]=o,d.push(f))}l.push(h),h>l[a]&&(a=o),o++}this.main=a,this.size=l[a]}nearest(t,e,i){let s=Math.round((t-this.o)/.8),r=Math.round((i-this.o)/.8),a=-1,o=1e9;for(let l=0;l<5;l++){for(let c=s-l;c<=s+l;c++)for(let h=r-l;h<=r+l;h++)if(!(c<0||h<0||c>=this.n||h>=this.n||Math.max(Math.abs(c-s),Math.abs(h-r))!==l))for(let d of this.cells[c*this.n+h]){let u=this.y[d]-e,f=Math.hypot(this.x[d]-t,this.z[d]-i)+Math.abs(u)*(u>.6?4:1);f<o&&(o=f,a=d)}if(a>=0&&o<l*.8+1)break}return a}path(t,e,i=0){if(t<0||e<0)return null;let{g:s,from:r,st:a,cl:o,x:l,y:c,z:h,kind:d}=this,u=++this.run,f=[],p=_=>Math.hypot(l[_]-l[e],h[_]-h[e])+Math.abs(c[_]-c[e])*.5,v=(_,w)=>{let M=f.length;for(f.push([w,_]);M;){let A=M-1>>1;if(f[A][0]<=w)break;f[M]=f[A],M=A}f[M]=[w,_]},m=()=>{let _=f[0],w=f.pop();if(f.length){let M=0;for(;;){let A=2*M+1;if(A>=f.length||(A+1<f.length&&f[A+1][0]<f[A][0]&&A++,f[A][0]>=w[0]))break;f[M]=f[A],M=A}f[M]=w}return _[1]};s[t]=0,a[t]=u,r[t]=-1,v(t,p(t));let g=0;for(;f.length&&g++<9e3;){let _=m();if(_===e){let w=[];for(let M=e;M>=0;M=r[M])w.push({x:l[M],y:c[M],z:h[M],k:r[M]>=0?d[M]:0});return w.reverse()}if(o[_]!==u){o[_]=u;for(let[w,M,A]of this.adj[_]){let T=s[_]+M*(i?1+i*((w*7919+u*31)%17)/17:1);(a[w]!==u||T<s[w])&&(a[w]=u,s[w]=T,r[w]=_,d[w]=A,v(w,T+p(w)))}}}return null}};var Ci={value:0},wi={opaco:["Opaco",.82,0,0],lucido:["Lucido",.22,0,0],metallo:["Metallo",.3,.95,0],cromo:["Cromo",.06,1,0],velluto:["Velluto",1,0,0,200],neon:["Neon",.6,0,.85],iride:["Iridescente",.2,.35,0,100]},Yn=["Tinta unita","Mimetico","Righe","Diagonali","Scacchi","Pois","Esagoni","Tigre","Leopardo","Digitale","Galassia","Fiocchi","Sfumato","Fiamme","Tartan","Circuiti","Lava","Onde","Scaglie","Cristallo","Arcobaleno"],Lu=["Nessuno","Guerriero","Mezza faccia","Banda","Stelle","Lacrime","Clown","Tricolore","Graffi","Lentiggini"],Wy=`
varying vec3 vBind; varying vec4 vAux; varying vec3 vCol2; uniform float uTime, uPS, uFlash, uIce, uGone; uniform vec3 uTint, uFlashC;
float h31(vec3 p){ p=fract(p*.3183+vec3(.1,.27,.43)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float aa(float d){ float w=fwidth(d)+1e-4; return clamp(.5-d/w,0.,1.); }
float hexd(vec2 p){ p=abs(p); return max(dot(p,vec2(.5,.8660254)),p.x); }
float starf(vec2 p,float n,float r){ float a=atan(p.x,p.y); return length(p)-r*(.55+.45*cos(a*n)); }
vec4 pat(float id, vec3 p, vec3 c, vec3 d, inout float em){
  vec3 q=p*uPS; float m=0.; vec2 u=vec2(q.x+q.z*.8,q.y);
  if(id<1.5){ float a=n3(q*9.+3.),b=n3(q*14.-7.); vec3 k=c; k=mix(k,d,aa(.52-a)); k=mix(k,mix(c,d,.5)*.7,aa(.60-b)); k=mix(k,d*.35,aa(.70-n3(q*11.+20.))); return vec4(k,1.); }
  else if(id<2.5) m=aa(abs(fract(q.y*9.)-.5)-.25)*1.;
  else if(id<3.5) m=aa(abs(fract((q.x+q.y+q.z*.6)*8.)-.5)-.25);
  else if(id<4.5){ vec3 s=sin(q*3.14159*11.); m=aa(-s.x*s.y*(abs(s.z)+.2)*.6); }
  else if(id<5.5){ vec2 g=fract(u*11.+vec2(floor(u.y*11.)*.5,0.))-.5; m=aa(length(g)-.27); }
  else if(id<6.5){ vec2 r=vec2(1.,1.7320508),v=u*11.; vec2 a=mod(v,r)-r*.5,b=mod(v-r*.5,r)-r*.5; vec2 g=dot(a,a)<dot(b,b)?a:b; m=aa(.43-hexd(g)); }
  else if(id<7.5){ float w=q.y*15.+n3(q*7.)*5.+abs(q.x)*9.; m=aa(.38-abs(fract(w)-.5)-.13*n3(q*16.)); }
  else if(id<8.5){ vec3 v=q*15.,i=floor(v); float a=9.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 o=vec3(x,y,z),g=i+o; vec3 r=vec3(h31(g),h31(g+31.),h31(g+57.)); a=min(a,length(o+r-fract(v))); } m=aa(abs(a-.36)-.10); return vec4(mix(mix(c,d,aa(a-.30)*.45),d*.25,m),1.); }
  else if(id<9.5){ vec3 g=floor(q*36.)/36.; float a=n3(g*10.); vec3 k=mix(c,d,step(.5,a)); return vec4(mix(k,d*.4,step(.62,n3(g*13.+9.))),1.); }
  else if(id<10.5){ float a=n3(q*5.+uTime*.05),b=n3(q*11.-uTime*.03); vec3 k=mix(c*.18,c,a*b*1.8); k=mix(k,d,smoothstep(.55,.9,b)*.8); vec3 g=q*46.; float s=step(.982,h31(floor(g)))*smoothstep(.5,.1,length(fract(g)-.5)); em=max(em,s*2.+a*b*.5); return vec4(k+s*(.6+.4*sin(uTime*3.+h31(floor(g))*40.)),1.); }
  else if(id<11.5){ vec2 g=u*8.,i=floor(g); g=fract(g)-.5; g+=(vec2(h31(i.xyx),h31(i.yxy+3.))-.5)*.35; m=aa(min(starf(g,6.,.32),length(g)-.07)); }
  else if(id<12.5) m=smoothstep(.0,1.,.5+.5*sin(q.y*3.4+.6));
  else if(id<13.5){ float y=fract(p.y*1.6*uPS+.1); float f=n3(vec3(q.x*12.,q.y*6.-uTime*.8,q.z*12.)); m=smoothstep(y-.08,y+.08,f*.95); em=max(em,m*.35); }
  else if(id<14.5){ vec2 a=abs(fract(u*5.)-.5),b=abs(fract(u*5.+.5)-.5); float s=aa(a.x-.16)*.5+aa(a.y-.16)*.5; vec3 k=mix(c,d,s*.8); k=mix(k,vec3(.95),max(aa(b.x-.03),aa(b.y-.03))*.7); return vec4(k,1.); }
  else if(id<15.5){ vec2 g=u*13.,i=floor(g); g=fract(g); float r=h31(i.xyx+5.); float l=r<.4?abs(g.x-.5):r<.75?abs(g.y-.5):min(abs(g.x-.5)+step(.5,g.y)*9.,abs(g.y-.5)+step(g.x,.5)*9.); m=max(aa(l-.06),aa(length(g-.5)-.15)*step(.7,r)); em=max(em,m*(.5+.5*sin(uTime*2.+i.x+i.y))); }
  else if(id<16.5){ float a=n3(q*7.+vec3(0.,uTime*.06,0.))+.5*n3(q*15.); m=smoothstep(.10,.0,abs(a-.75)); em=max(em,m*1.6); }
  else if(id<17.5) m=aa(abs(fract(q.y*8.+sin(u.x*26.)*.18)-.5)-.24);
  else if(id<18.5){ vec2 v=vec2(q.z+q.x*.7,q.y*1.15)*17.; float r=floor(v.y),t=v.y-r,o=mod(r,2.)*.5; float x=abs(fract(v.x+o)-.5)*2.,l=length(vec2(x,t)); m=l<1.?smoothstep(.45,1.,l):.30+.5*(1.-x); return vec4(mix(c*1.1,d,m),1.); }
  else if(id>19.5){ vec3 k=.5+.5*cos(6.28318*(q.z*1.05+q.y*.95+.02-uTime*.05+vec3(0.,.33,.67))); return vec4(mix(k,k*k*(3.-2.*k),.7)*(.35+.65*max(c.r,max(c.g,c.b))),1.); }
  else { vec3 v=q*vec3(9.,9.,6.),i=floor(v),k=i; float a=9.,b=9.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=i+vec3(x,y,z); float l=length(g+vec3(h31(g),h31(g+31.),h31(g+57.))-v); if(l<a){ b=a; a=l; k=g; } else b=min(b,l); } float r=h31(k+9.); return vec4(mix(c,d,r*.85)*(.62+.75*h31(k+4.))+smoothstep(.07,.0,b-a)*.22,1.); }
  return vec4(d,m);
}
float paint(float id, vec3 p){
  float ax=abs(p.x), y=p.y-1.6805; if(p.z<.02||y<-.14) return 0.;
  if(id<1.5) return max(aa(abs(y+.032)-.005),aa(abs(y+.050)-.005))*step(.032,ax);
  if(id<2.5) return aa(p.x); if(id<3.5) return aa(abs(y)-.022);
  if(id<4.5){ vec2 a=vec2(ax-.062,y+.042); return aa(starf(a,5.,.017)); }
  if(id<5.5) return max(aa(max(abs(ax-.042)-.005,abs(y+.055)-.034)),aa(length(vec2(ax-.042,y+.09))-.009));
  if(id<6.5) return max(aa(length(vec2(ax-.0416,y*.62))-.030),aa(length(vec2(ax,(y+.077)*1.9))-.046));
  if(id<7.5) return aa(max(abs(ax-.066)-.017,abs(y+.045)-.011));
  if(id<8.5){ float s=p.x*.9+y*.5; return aa(abs(fract(s*55.)-.5)-.13)*aa(abs(s+.012)-.026)*aa(abs(y-.01)-.075); }
  vec2 g=vec2(ax,y)*95.; return aa(length(fract(g)-.5)-.16)*step(.45,h31(floor(vec3(g,2.))))*aa(abs(y+.034)-.017)*.7;
}`;function Cr(n={}){let t=new xa({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:.9,...n});return t.u={uTime:Ci,uPS:{value:1},uFlash:{value:0},uFlashC:{value:new Et(1,1,1)},uIce:{value:0},uGone:{value:0},uTint:{value:new Et(1,1,1)}},t.onBeforeCompile=e=>{Object.assign(e.uniforms,t.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aAux; attribute vec3 aCol2; varying vec3 vBind; varying vec4 vAux; varying vec3 vCol2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBind=aBind; vAux=aAux; vCol2=aCol2;`).replace("attribute vec4 aAux;","attribute vec4 aAux; attribute vec3 aBind;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Wy).replace("#include <color_fragment>",`#include <color_fragment>
        if(uGone>0.){ float g=n3(vBind*22.); if(g<uGone) discard; if(g<uGone+.09) diffuseColor.rgb=uFlashC*3.; }
        float em=vAux.z, sp=floor(vAux.w/100.+.001), id=floor(vAux.w-sp*100.+.5);
        if(id>29.5) diffuseColor.rgb=mix(diffuseColor.rgb,vCol2,paint(id-29.,vBind)); else if(id>.5){ vec4 k=pat(id,vBind,diffuseColor.rgb,vCol2,em); diffuseColor.rgb=mix(diffuseColor.rgb,k.rgb,k.a); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vAux.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vAux.y;").replace("#include <emissivemap_fragment>",`float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
        if(sp>.5&&sp<1.5){ vec3 ir=.5+.5*cos(6.2831*(fr*1.2+vBind.y*1.5+vec3(0.,.33,.67))); diffuseColor.rgb=mix(diffuseColor.rgb,ir,.25+.6*fr); } else if(sp>1.5) diffuseColor.rgb+=diffuseColor.rgb*fr*1.4;
        totalEmissiveRadiance+=diffuseColor.rgb*em+uFlashC*uFlash; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.82,1.),uIce*.75);`).replace("#include <opaque_fragment>",`outgoingLight=(outgoingLight-totalEmissiveRadiance)*uTint+totalEmissiveRadiance+diffuseColor.rgb*fr*.22*uTint;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"look",t}var cc=new Et,ei=n=>(cc.set(n),[cc.r,cc.g,cc.b]),Hp={DARK:["#16181c",.55,.1,0],METAL:["#9aa3ad",.32,.9,0],EYE:["#f4f1ea",.18,0,.03],PUPIL:["#08080a",.1,0,0],WHITE:["#f6f4ee",.8,0,0],GOLD:["#e0a63a",.28,.9,0],R0:["#f02a2a",.3,0,.06],R1:["#ff8a1a",.3,0,.06],R2:["#ffe01f",.3,0,.06],R3:["#2fc93a",.3,0,.06],R4:["#1fb4f0",.3,0,.06],R5:["#2f4ce0",.3,0,.06],R6:["#8a2ad8",.3,0,.06]};function qy(n,t,e){let i=wi[t.fin]||wi.opaco,s=(i[4]||0)+(t.pat||0);switch(n){case"A":return[ei(t.a),i[1],i[2],i[3],s,ei(t.p||t.b)];case"B":return[ei(t.b),i[1],i[2],i[3],i[4]||0];case"C":return[ei(t.c),Math.min(i[1],.5),Math.max(i[2],.2),0,0];case"D":{let r=ei(t.a),a=ei(t.b);return[r.map((o,l)=>o*.28+a[l]*.35),i[1],i[2],0,i[4]||0]}case"GEM":return[ei(t.g||"#5ff2ff").map((a,o)=>a*.85+ei(t.a)[o]*.15),.08,.15,.42,100];case"ORN":return[ei(t.c),.24,.75,.06,0];case"GLOW":return[ei(t.g||"#5ff2ff"),.4,0,1.6,0];case"SKIN":return[ei(e.skin),...Xy(e),ei(e.paintCol||"#c22")];case"SKIN2":return[ei(e.skin2||"#f0e2d0"),.75,0,0,0];case"HAIR":{let r=wi[e.hairFin]||wi.opaco;return[ei(e.hair),Math.min(r[1],.62),r[2],r[3],(r[4]||0)+(e.hairPat||0),ei(e.hair2||e.hair)]}case"IRIS":return[ei(e.iris),.12,0,.22,0];case"LIP":return[ei(e.lip),.45,0,0,0];case"BROW":return[ei(e.brow||e.hair),.8,0,0,0];default:{let r=Hp[n]||Hp.DARK;return[ei(r[0]),r[1],r[2],r[3],0]}}}function Xy(n){let t=wi[n.skinFin]||wi.opaco;return[t===wi.opaco?.62:t[1],t[2],t[3],t[4]||0]}function hc(n,t,e,i,s,r,a=0){let o={};for(let l=0;l<e.n;l++){let c=e.zone[l],h=o[c]||=qy(i[c],s,r),d=.34+.66*e.ao[l]/255,u=t+l,f=h[3]>1?1:d;n.col[u*3]=h[0][0]*f,n.col[u*3+1]=h[0][1]*f,n.col[u*3+2]=h[0][2]*f;let p=h[5]||h[0];n.col2[u*3]=p[0]*f,n.col2[u*3+1]=p[1]*f,n.col2[u*3+2]=p[2]*f,n.aux[u*4]=h[1],n.aux[u*4+1]=h[2],n.aux[u*4+2]=h[3],n.aux[u*4+3]=h[4]+(i[c]==="SKIN"?a:0)}}var Nu={},Yy={notte:["#0b1534","#24345c","#5a4a78"],tramonto:["#3f7fb8","#9cc3cf","#ffc48a"]};async function Vp(n,t){if(Nu[n])return Nu[n];let e=Bp[n](),[i,s]=await Promise.all([ka(n),Iu(`assets/${n}.webp`)]),r=[...new Set(i.arch.groups.map(P=>Pu[P[0]].t))],a={};await Promise.all(r.map(async P=>{let F=a[P]=await Iu(`assets/tex/${P}.jpg`);F.wrapS=F.wrapT=hr,F.anisotropy=4})),s.channel=1,s.flipY=!0,s.generateMipmaps=!1,s.minFilter=ri,s.needsUpdate=!0;let o=new ze,l=i.buf,c=i.arch,h=new ke,d=e.env,u=d.sky==="notte",f=u?1.55:1;h.setAttribute("position",new Te(new Float32Array(l,c.pos,c.n*3),3)),h.setAttribute("uv",new Te(new Float32Array(l,c.uv,c.n*2),2)),h.setAttribute("uv1",new Te(new Uint16Array(l,c.uv2,c.n*2),2,!0)),h.setIndex(new Te(new Uint32Array(l,c.idx,c.i),1));let p=c.groups.map(([P,F,O],$)=>{h.addGroup(F,O,$);let lt=Pu[P],_t=new mi({map:a[lt.t],lightMap:s,lightMapIntensity:i.range*Math.PI*f*1.12,color:new Et().setRGB(...lt.c,si)});return _t.onBeforeCompile=Ft=>{Ft.fragmentShader=Ft.fragmentShader.replace("lightMapTexel.rgb * lightMapIntensity",`(lightMapTexel.rgb + ${u?"vec3(.022,.026,.040)":"vec3(.050,.046,.046)"}) * lightMapIntensity`)},_t});h.computeBoundingSphere(),o.add(new ae(h,p));let v=i.props,m=new Te(new Int16Array(l,v.pos,v.n*3),3),g=new Te(new Uint8Array(l,v.col,v.n*4),4,!0),_=new Te(new Uint32Array(l,v.idx,v.i),1),w=new mi({vertexColors:!0});w.onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <color_fragment>",`vec3 pc=vColor.rgb*vColor.rgb; diffuseColor.rgb*=pc*(1.+${u?"1.5":".9"}*exp(-dot(pc,vec3(9.))))*${(i.prange*f).toFixed(3)};`)};for(let[P,F,O,$,lt,_t]of v.chunks){let Ft=new ke;Ft.setAttribute("position",m),Ft.setAttribute("color",g),Ft.setIndex(_),Ft.setDrawRange(P,F),Ft.boundingSphere=new pi(new H(O*v.ps,$*v.ps,lt*v.ps),_t*v.ps);let Z=new ae(Ft,w);Z.scale.setScalar(1/v.ps),Z.matrixAutoUpdate=!1,Z.updateMatrix(),o.add(Z)}let[M,A,T]=Yy[d.sky],x=new H(...d.sun.dir).normalize(),E=new ae(new Is(400,32,16),new Ke({side:je,depthWrite:!1,uniforms:{uTime:Ci,a:{value:new Et(M)},b:{value:new Et(A)},c:{value:new Et(T)},s:{value:x},n:{value:u?1:0}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`varying vec3 d; uniform vec3 a,b,c,s; uniform float n,uTime; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ return ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+7.)*.15+ns(p*8.9)*.08; }
      void main(){ vec3 r=normalize(d); float y=max(r.y,0.); vec3 k=mix(c,b,smoothstep(0.,.16,y)); k=mix(k,a,smoothstep(.12,.65,y)); float sd=max(dot(r,s),0.); vec2 q=r.xz/(y+.12);
      if(n>.5){ vec3 g=floor(r*170.); float st=step(.9965,h(g.xy+g.z*7.)); k+=st*smoothstep(.02,.25,y)*(.5+.5*sin(uTime*2.+g.x)); k+=vec3(.95,.97,1.)*smoothstep(.9988,.9991,sd)*(.8+.2*ns(r.xy*40.)); k+=vec3(.25,.32,.5)*pow(sd,40.)*.6; float au=fb(vec2(q.x*1.1+uTime*.02,q.y*.25)); float w=smoothstep(.45,.8,au)*smoothstep(.06,.25,y)*smoothstep(.75,.3,y)*smoothstep(.2,-.5,r.z); k+=mix(vec3(.1,.8,.5),vec3(.4,.25,.9),smoothstep(.15,.5,y))*w*.6; }
      else { k+=vec3(1.,.75,.4)*(pow(sd,900.)*4.+pow(sd,12.)*.35); float cl=smoothstep(.45,.85,fb(q*.55+vec2(uTime*.006,0.)))*smoothstep(.03,.25,y); k=mix(k,mix(vec3(1.,.82,.70),vec3(1.,.95,.88),y),cl*.75); }
      gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));E.renderOrder=-1,E.frustumCulled=!1,o.add(E);let N;if(d.sea!==void 0&&(N=new ae(new Ui(700,700).rotateX(-Math.PI/2),new Ke({fog:!1,uniforms:{uTime:Ci,s:{value:x},f:{value:new Et(d.fog[0])}},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform float uTime; uniform vec3 s,f; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),q=fract(p); q=q*q*(3.-2.*q); return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y); } float H(vec2 p){ return n(p*.55+uTime*.35)+.5*n(p*1.3-uTime*.5)+.22*n(p*3.1+uTime); }
      void main(){ vec3 v=normalize(cameraPosition-w); float D=length(cameraPosition-w),e=.12+D*.004; vec2 p=w.xz; float a=H(p); vec3 N=normalize(vec3((a-H(p+vec2(e,0.)))*.55,e*2.2,(a-H(p+vec2(0.,e)))*.55)); float fr=.03+.97*pow(1.-max(dot(N,v),0.),4.); vec3 k=mix(vec3(.03,.20,.25),vec3(.07,.40,.42),a*.55); k=mix(k,vec3(.95,.66,.46),fr*.8); k+=vec3(1.,.75,.45)*pow(max(dot(reflect(-v,N),s),0.),90.)*1.6; k+=vec3(.9)*smoothstep(1.32,1.5,a)*.35; k=mix(k,f,1.-exp(-pow(D*.0062,2.))); gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),N.position.y=d.sea,o.add(N)),d.apron){let P=d.apron,F=a[P.t].clone();F.repeat.set(1,1);let O=new mi({map:F,color:P.c}),$=d.sea??0;for(let[lt,_t,Ft,Z]of P.rects){let it=-.02-$,ct=it>.1?new os(Ft-lt,it,Z-_t):new Ui(Ft-lt,Z-_t).rotateX(-Math.PI/2),ft=ct.attributes.position,ot=ct.attributes.uv,Ht=(lt+Ft)/2,oe=(_t+Z)/2;for(let re=0;re<ft.count;re++)ot.setXY(re,(ft.getX(re)+Ht)/P.s,(ft.getZ(re)+oe+ft.getY(re))/P.s);let Dt=new ae(ct,O);Dt.position.set(Ht,it>.1?$+it/2:-.02,oe),o.add(Dt)}}let R;if(d.weather==="neve"){let F=new Float32Array(2700);for(let $=0;$<900*3;$++)F[$]=Math.random();let O=new ke;O.setAttribute("position",new Te(F,3)),R=new da(O,new Ke({transparent:!0,depthWrite:!1,uniforms:{uTime:Ci,uH:{value:800}},vertexShader:"uniform float uTime,uH; varying float o; void main(){ vec3 S=vec3(34.,18.,34.); vec3 p=position*S; p.y-=uTime*(1.1+position.x*.9); p.x+=sin(uTime*.7+position.z*20.)*.7+uTime*.4; p=mod(p-cameraPosition+S*.5,S)-S*.5+cameraPosition; vec4 e=viewMatrix*vec4(p,1.); o=smoothstep(.6,2.,-e.z); gl_PointSize=min(12.,uH*.034*(.5+position.z)/max(.3,-e.z)); gl_Position=projectionMatrix*e; }",fragmentShader:"varying float o; void main(){ float r=length(gl_PointCoord-.5); gl_FragColor=vec4(.92,.96,1.,smoothstep(.5,.1,r)*.75*o); }"}))}else{R=new ze;let P=new ke;P.setAttribute("position",new Te(new Float32Array([0,0,.25,0,0,-.25,1.1,.1,-.1,0,0,.25,-1.1,.1,-.1,0,0,-.25]),3));let F=new Ke({side:Ti,uniforms:{uTime:Ci},vertexShader:"uniform float uTime; varying float k; void main(){ vec3 p=position; p.y+=abs(p.x)*(.15+.5*sin(uTime*5.+modelMatrix[3].x)); k=1.-abs(p.x)*.4; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying float k; void main(){ gl_FragColor=vec4(vec3(.95,.93,.9)*k,1.); }"});for(let O=0;O<9;O++){let $=new ae(P,F);$.userData={r:14+O*4,s:(.1+O*.013)*(O%2?1:-1),y:15+O*5%9,o:O*2},R.add($)}R.update=()=>R.children.forEach(O=>{let $=O.userData,lt=Ci.value*$.s+$.o;O.position.set(Math.cos(lt)*$.r,$.y+Math.sin(lt*3)*1.5,Math.sin(lt)*$.r+10),O.rotation.y=-lt+($.s>0?Math.PI:0)})}R.frustumCulled=!1,o.add(R);let U=new an;U.add(new ae(E.geometry,E.material));let B=new ae(new ls(300,24).rotateX(-Math.PI/2),new mi({color:u?"#3a4a78":"#a88f72"}));if(B.position.y=-20,U.add(B),u)for(let P=0;P<8;P++){let F=new ae(new Is(9,8,6),new mi({color:new Et(5,2.8,1.2)}));F.position.set(Math.cos(P*.785)*90,10+P%3*14,Math.sin(P*.785)*90),U.add(F)}else{let P=new ae(new Is(28,12,8),new mi({color:new Et(9,6,3)}));P.position.copy(x).multiplyScalar(260),U.add(P)}let L=new Er(t),k=L.fromScene(U,.03,1,900).texture;L.dispose();let q=new oc(e),J=new lc(q);return Nu[n]={id:n,map:e,group:o,env:k,world:q,nav:J,night:u,sun:x,sky:E,wx:R,fog:new aa(d.fog[0],u?26:40,u?120:190),lights:e.lights}}function Ir(n,t,e,i,s){let r=n.night,a=n.world,o=n.sun,l=r?.52:.6,c=r?.6:.63,h=r?.86:.7;a.ray(t,e,i,o.x,o.y,o.z,60)>=59&&(r?(l+=.22,c+=.28,h+=.4):(l+=.85,c+=.66,h+=.44));for(let d of n.lights){let u=d.p[0]-t,f=d.p[1]-e,p=d.p[2]-i,v=u*u+f*f+p*p;if(v>80)continue;let m=d.w*.055/(v+2.5);if(m<.05)continue;let g=Math.sqrt(v);a.ray(t,e,i,u/g,f/g,p/g,g)<g-.5||(l+=d.c[0]*m,c+=d.c[1]*m,h+=d.c[2]*m)}return s.setRGB(Math.min(1.9,l),Math.min(1.8,c),Math.min(1.7,h))}var uc=900,Gp=60,Pr=new Et,Lr=new $t,Ba=new H,Ha=new Je,Du=new H,Wp=new H(0,0,1),qp=new H,Xp=(n,t,e={},i=fs)=>new Ke({transparent:!0,depthWrite:!1,blending:i,uniforms:{uTime:Ci,...e},vertexShader:t,fragmentShader:n,side:Ti}),dc=class{constructor(t){this.p=[];let e=new wa,i=new Ui(1,1);e.index=i.index,e.setAttribute("position",i.attributes.position),this.A=new Vn(new Float32Array(uc*4),4),this.B=new Vn(new Float32Array(uc*4),4),this.K=new Vn(new Float32Array(uc*2),2),e.setAttribute("iA",this.A),e.setAttribute("iB",this.B),e.setAttribute("iK",this.K),e.instanceCount=0,this.g=e,this.mesh=new ae(e,Xp("varying vec2 vU; varying vec4 vC; varying float vT; void main(){ float r=length(vU), k; if(vT<.5) k=smoothstep(.5,.0,r); else if(vT<1.5) k=smoothstep(.5,.15,r)*.75; else if(vT<2.5) k=1.; else if(vT<3.5){ float an=atan(vU.x,vU.y); k=step(r,.5*(.4+.6*abs(cos(an*3.)))); } else if(vT<4.5) k=smoothstep(.5,.44,r)*smoothstep(.30,.40,r); else { vec2 p=vU*2.7+vec2(0.,.12); float a=dot(p,p)-1.; k=step(a*a*a,p.x*p.x*p.y*p.y*p.y); } if(k*vC.a<.01) discard; gl_FragColor=vec4(vC.rgb,vC.a*k); }","attribute vec4 iA; attribute vec4 iB; attribute vec2 iK; varying vec2 vU; varying vec4 vC; varying float vT; void main(){ vU=position.xy; vC=iB; vT=iK.x; float co=cos(iK.y), si=sin(iK.y); vec2 o=mat2(co,si,-si,co)*position.xy*iA.w; if(iK.x>1.5&&iK.x<2.5) o.x*=.3+.7*abs(cos(iK.y*1.7)); vec4 e=viewMatrix*vec4(iA.xyz,1.); e.xy+=o; gl_Position=projectionMatrix*e; }")),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh);let s=new Ui(1,1).translate(0,0,0);this.tr=[],this.tm=new Cs(new ga(1,1,1,5,1,!0).rotateX(Math.PI/2).translate(0,0,.5),new mi({transparent:!0,blending:Ls,depthWrite:!1,toneMapped:!1}),Gp),s.dispose(),this.tm.frustumCulled=!1,this.tm.count=0,this.tm.setColorAt(0,Pr),t.add(this.tm),this.dm=new Cs(new ls(.055,7),new mi({color:"#15120f",transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),90),this.dm.frustumCulled=!1,this.dm.count=0,this.di=0,t.add(this.dm),this.sh=new Cs(new ls(1,18).rotateX(-Math.PI/2),Xp("varying vec2 vU; uniform float uTime; void main(){ float k=smoothstep(1.,.15,length(vU)); gl_FragColor=vec4(0.,0.,.02,k*.5); }","varying vec2 vU; void main(){ vU=position.xz; gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }"),16),this.sh.frustumCulled=!1,this.sh.count=0,this.sh.renderOrder=1,t.add(this.sh),this.lights=[0,1].map(()=>{let r=new Ma(16755285,0,9,1.8);return t.add(r),r}),this.li=0}add(t,e,i,s,r,a,o,l,c,h={}){this.p.length>=uc&&this.p.shift(),Pr.set(c);let d=h.glow??1;this.p.push({x:t,y:e,z:i,vx:s,vy:r,vz:a,size:o,life:l,t:0,r:Pr.r*d,g:Pr.g*d,b:Pr.b*d,a:h.a??1,k:h.t??0,gr:h.grav??0,dr:h.drag??0,grow:h.grow??0,rot:h.t===5?Math.random()*.7-.35:Math.random()*6,vr:h.spin??0,floor:h.floor??-99})}burst(t,e,i,s,r={}){for(let a=0;a<e;a++){let o=Math.random()*6.283,l=Math.random()*2-1,c=Math.sqrt(1-l*l),h=s*(.35+Math.random()*.65);this.add(t.x,t.y,t.z,Math.cos(o)*c*h+(r.vx||0),l*h+(r.up||0),Math.sin(o)*c*h+(r.vz||0),(r.size||.1)*(.6+Math.random()*.8),(r.life||.5)*(.6+Math.random()*.7),Array.isArray(i)?i[Math.floor(Math.random()*i.length)]:i,r)}}tracer(t,e,i,s,r,a,o="#ffd9a0",l=.014,c=.07){this.tr.length>=Gp&&this.tr.shift(),this.tr.push({x:t,y:e,z:i,ex:s,ey:r,ez:a,c:new Et(o),w:l,life:c,t:0})}impact(t,e,i){let s=i==="neve"?"#ffffff":/legno|asse/.test(i)?"#b98a5a":/lamiera/.test(i)||!i?"#ffd59a":"#b9b0a4";this.burst(t,5,s,2.2,{vx:e.x*1.8,up:e.y*1.8+.8,vz:e.z*1.8,size:.05,life:.35,grav:9}),this.add(t.x+e.x*.05,t.y+e.y*.05,t.z+e.z*.05,e.x*.5,e.y*.5+.3,e.z*.5,.22,.4,s,{t:1,a:.45,grow:.7}),Ha.setFromUnitVectors(Wp,qp.set(e.x,e.y,e.z)),Lr.compose(Ba.set(t.x+e.x*.012,t.y+e.y*.012,t.z+e.z*.012),Ha,Du.set(1,1,1)),this.dm.setMatrixAt(this.di,Lr),this.di=(this.di+1)%90,this.dm.count=Math.min(90,this.dm.count+1),this.dm.instanceMatrix.needsUpdate=!0}flash(t,e,i=30,s=9,r=.12){let a=this.lights[this.li=1-this.li];a.position.set(t.x,t.y,t.z),a.color.set(e),a.distance=s,a.p0=i,a.t=a.t0=r}boom(t,e,i=["#ffcf70","#ff8a2b","#ff5a1f"]){this.flash(t,i[1],160,e*4,.35),this.burst(t,22,i,e*2.4,{size:e*.26,life:.38,drag:4,glow:2.2}),this.burst(t,14,"#4a4440",e*1.1,{t:1,size:e*.35,life:1.1,a:.5,drag:2.5,grow:e*.5,up:1}),this.burst(t,18,"#ffd59a",e*3.4,{size:.07,life:.7,grav:12,glow:2}),this.add(t.x,t.y+.1,t.z,0,0,0,e*.5,.32,i[0],{t:4,grow:e*6,glow:1.6})}kill(t,e,i){let s={x:e.x,y:e.y+1,z:e.z};if(t==="fiocchi")this.burst(s,46,["#ffffff","#bfe6ff","#8fd0ff"],4,{t:3,size:.17,life:1.4,grav:2.5,drag:1.6,spin:3,up:1.6}),this.add(s.x,s.y,s.z,0,0,0,.4,.45,"#cfeeff",{t:4,grow:9});else if(t==="fiamme")this.burst(s,40,["#ffcf4a","#ff8a2b","#ff4a1f"],3,{size:.34,life:.8,grav:-6,drag:2,glow:2}),this.flash(s,"#ff7a2b",90,9,.5);else if(t==="fulmine"){let r=s.x,a=s.z,o=s.y+9;for(let l=0;l<9;l++){let c=s.x+(Math.random()-.5)*1.4*(l<8),h=s.z+(Math.random()-.5)*1.4*(l<8),d=o-1.1;this.tracer(r,o,a,c,d,h,"#bfe0ff",.05,.28),r=c,o=d,a=h}this.burst(s,26,["#ffffff","#9fd0ff"],7,{size:.08,life:.5,grav:8,glow:2}),this.flash(s,"#9fd0ff",220,16,.4)}else if(t==="regali")this.burst(s,40,["#c8303a","#2e8f5b","#ffb627","#f6f1e7","#2f77c4"],5.5,{t:2,size:.22,life:1.6,grav:9,drag:.6,spin:6,up:4,floor:e.y+.05});else if(t==="buconero"){for(let r=0;r<46;r++){let a=r/46*6.28*3,o=1.8+Math.random();this.add(s.x+Math.cos(a)*o,s.y+(Math.random()-.5)*.5,s.z+Math.sin(a)*o,-Math.cos(a)*o*1.7+Math.sin(a)*3,0,-Math.sin(a)*o*1.7-Math.cos(a)*3,.14,.6,r%2?"#b48bff":"#5a2ea6",{glow:2})}this.add(s.x,s.y,s.z,0,0,0,1.3,.7,"#05020a",{t:1,a:1,grow:-1.7}),this.flash(s,"#8a5cff",90,9,.6)}else this.burst(s,60,["#c8303a","#ffb627","#3fd6a8","#5fc9e8","#ff7ad1","#f6f1e7",i],5,{t:2,size:.1,life:1.7,grav:5,drag:1.4,spin:9,up:3,floor:e.y+.03})}update(t){let e=0,i=this.A.array,s=this.B.array,r=this.K.array,a=this.p;for(let l=0;l<a.length;l++){let c=a[l];if(c.t+=t,c.t>=c.life)continue;let h=Math.exp(-c.dr*t);c.vx*=h,c.vz*=h,c.vy=c.vy*h-c.gr*t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.y<c.floor&&(c.y=c.floor,c.vx=c.vz=c.vy=0,c.vr=0),c.size=Math.max(.001,c.size+c.grow*t),c.rot+=c.vr*t;let d=1-c.t/c.life,u=e*4;i[u]=c.x,i[u+1]=c.y,i[u+2]=c.z,i[u+3]=c.size,s[u]=c.r,s[u+1]=c.g,s[u+2]=c.b,s[u+3]=c.a*Math.min(1,d*2.2),r[e*2]=c.k,r[e*2+1]=c.rot,a[e++]=c}a.length=e,this.g.instanceCount=e,this.A.needsUpdate=this.B.needsUpdate=this.K.needsUpdate=!0;let o=0;for(let l of this.tr){if(l.t+=t,l.t>=l.life)continue;let c=1-l.t/l.life;Ba.set(l.ex-l.x,l.ey-l.y,l.ez-l.z);let h=Ba.length()||.01;Ha.setFromUnitVectors(Wp,Ba.multiplyScalar(1/h)),Lr.compose(qp.set(l.x,l.y,l.z),Ha,Du.set(l.w*c,l.w*c,h)),this.tm.setMatrixAt(o,Lr),this.tm.setColorAt(o,Pr.copy(l.c).multiplyScalar(c*1.6)),this.tr[o++]=l}this.tr.length=o,this.tm.count=o,this.tm.instanceMatrix.needsUpdate=!0,this.tm.instanceColor&&(this.tm.instanceColor.needsUpdate=!0);for(let l of this.lights)l.t>0?(l.t-=t,l.intensity=l.p0*Math.max(0,l.t/l.t0)):l.intensity=0}shadows(t,e){let i=0;for(let s of t){if(i>=16)break;let r=e.ground(s.x,s.z,.1,s.y+.3),a=s.y-r;if(a>5)continue;let o=.46*(1+a*.15);Lr.compose(Ba.set(s.x,r+.025,s.z),Ha.identity(),Du.set(o,1,o)),this.sh.setMatrixAt(i++,Lr)}this.sh.count=i,this.sh.instanceMatrix.needsUpdate=!0}clear(){this.p.length=0,this.tr.length=0,this.dm.count=0,this.di=0,this.sh.count=0}};var zt=n=>({auto:!0,pellets:1,head:1.6,zoom:1.25,mob:1,ads:.16,fall:[22,55,.6],recoil:.5,snd:"rifle",...n}),Lt={falco:zt({r:0,name:"Falco",kind:"Fucile d'assalto",slot:0,price:900,dmg:21,rpm:620,mag:30,reload:1.9,spread:[2,.35],recoil:.42,boxMag:[0,-.108,.155],d:"Equilibrato e affidabile a ogni distanza."}),vespa:zt({r:0,short:1,name:"Vespa",kind:"Mitraglietta",slot:0,price:800,dmg:14,rpm:960,mag:34,reload:1.55,spread:[2.4,.9],recoil:.3,mob:1.08,fall:[11,32,.5],snd:"smg",boxMag:[0,-.2,-.03],d:"Raffica velocissima, letale da vicino."}),tuono:zt({r:0,mov:"pump",name:"Tuono",kind:"Fucile a pompa",slot:0,price:1100,dmg:12.5,pellets:9,rpm:78,mag:6,reload:2.5,spread:[4.2,3.2],recoil:3.2,auto:!1,head:1.25,fall:[6,20,.22],snd:"shotgun",d:"Nove pallettoni: un colpo a bruciapelo e via."}),tridente:zt({r:1,name:"Tridente",kind:"Fucile a raffica",slot:0,price:1500,dmg:24,rpm:780,burst:3,burstGap:.3,mag:27,reload:2,spread:[1.8,.18],recoil:.4,zoom:1.45,d:"Tre colpi precisi per ogni pressione."}),dardo:zt({r:1,loaded:1,name:"Dardo",kind:"Balestra esplosiva",slot:0,price:1900,dmg:62,rpm:70,mag:1,reload:1.05,spread:[.9,.1],recoil:1.2,auto:!1,zoom:1.5,proj:{speed:58,grav:7,r:2.2,splash:48,model:"dardo_mag",off:[0,-.103,-.3]},snd:"bow",d:"Dardi che esplodono poco dopo l\u2019impatto."}),lince:zt({r:1,mov:"bolt",name:"Lince",kind:"Fucile di precisione",slot:0,price:2200,dmg:98,rpm:46,mag:5,reload:2.7,spread:[5.5,0],recoil:3.4,auto:!1,head:2.1,zoom:4,mob:.94,ads:.26,fall:[200,300,1],snd:"sniper",d:"Colpo alla testa: eliminazione immediata."}),colosso:zt({r:1,name:"Colosso",kind:"Mitragliatrice",slot:0,price:2100,dmg:20,rpm:760,mag:90,reload:3.8,spread:[3,.8],recoil:.46,mob:.87,ads:.26,snd:"heavy",d:"Novanta colpi senza respirare. Pesa."}),nova:zt({r:2,name:"Nova",kind:"Raggio al plasma",slot:0,price:2900,dmg:9.5,rpm:1200,mag:70,reload:2.2,spread:[.5,.1],recoil:.05,head:1.3,beam:!0,fall:[18,34,.4],snd:"beam",d:"Raggio continuo: tienilo sul bersaglio."}),meteora:zt({r:2,loaded:1,shoulder:1,name:"Meteora",kind:"Lanciarazzi",slot:0,price:3600,dmg:40,rpm:60,mag:2,reload:2.9,spread:[.6,.2],recoil:2.6,auto:!1,mob:.9,proj:{speed:34,grav:0,r:4.2,splash:95,model:"razzo",smoke:1},snd:"rocket",d:"Razzi ad area. S\xEC, puoi usarli per saltare."}),spillo:zt({r:0,mov:"slide",name:"Spillo",kind:"Pistola",slot:1,price:350,dmg:25,rpm:380,mag:14,reload:1.25,spread:[1.4,.3],recoil:.8,auto:!1,mob:1.08,fall:[16,40,.55],snd:"pistol",boxMag:[0,-.088,-.03],d:"Leggera e precisa, non tradisce mai."}),raffica:zt({r:0,name:"Raffica",kind:"Pistola mitragliatrice",slot:1,price:700,dmg:12,rpm:1080,mag:22,reload:1.4,spread:[2.9,1.3],recoil:.42,mob:1.08,fall:[9,26,.45],snd:"smg",boxMag:[0,-.175,-.045],d:"Svuota il caricatore in un attimo."}),sceriffo:zt({r:1,name:"Sceriffo",kind:"Revolver",slot:1,price:1e3,dmg:56,rpm:135,mag:6,reload:2.1,spread:[1.7,.12],recoil:2.2,auto:!1,head:1.9,zoom:1.4,mob:1.05,fall:[24,55,.65],snd:"revolver",d:"Sei colpi, tutti memorabili."}),bengala:zt({r:1,loaded:1,name:"Bengala",kind:"Pistola lanciarazzi",slot:1,price:1200,dmg:30,rpm:60,mag:1,reload:1.35,spread:[.8,.2],recoil:1.4,auto:!1,mob:1.05,proj:{speed:42,grav:9,r:1.8,splash:20,burn:5,flare:1},snd:"flare",d:"Chi viene colpito prende fuoco."}),scintilla:zt({r:2,name:"Scintilla",kind:"Pistola elettrica",slot:1,price:1700,dmg:34,rpm:190,mag:9,reload:1.6,spread:[.9,.1],recoil:.7,auto:!1,mob:1.06,chain:1,slow:.7,snd:"zap",d:"La scarica rallenta e salta sui vicini."}),pugnale:zt({r:0,stab:1,name:"Pugnale",kind:"Lama corta",slot:2,price:250,dmg:52,rpm:125,mob:1.16,reach:2.3,back:2.4,snd:"swish",d:"Alle spalle \xE8 micidiale. Corri pi\xF9 veloce."}),padella:zt({r:0,name:"Padella",kind:"Utensile contundente",slot:2,price:600,dmg:60,rpm:92,mob:1.12,reach:2.5,knock:9,snd:"swish",hit:"pan",d:"DONG. Spinge via chiunque."}),caramella:zt({r:0,name:"Bastoncino",kind:"Zucchero filante",slot:2,price:850,dmg:48,rpm:108,mob:1.14,reach:2.8,heal:22,snd:"swish",d:"Ogni colpo a segno ti rid\xE0 salute."}),katana:zt({r:1,name:"Katana",kind:"Lama lunga",slot:2,price:1500,dmg:62,rpm:105,mob:1.14,reach:3.1,lunge:9,snd:"swish",d:"Ogni fendente ti lancia in avanti."}),martello:zt({r:2,big:1,name:"Martellone",kind:"Arma pesante",slot:2,price:1900,dmg:105,rpm:56,mob:1,reach:3,knock:13,aoe:2.4,snd:"swishh",d:"Lento, ma fa volare tutti."}),granata:zt({r:0,name:"Granata",kind:"Esplosiva",slot:3,price:300,dmg:0,cd:11,thr:{fuse:1.7,r:5,splash:105,bounce:.42},d:"Un classico. Rimbalza, poi botto."}),palladineve:zt({r:0,name:"Palla di neve",kind:"Congelante",slot:3,price:550,dmg:0,cd:12,thr:{impact:1,r:4.2,splash:22,ice:2.6},d:"Congela e rallenta chi sta nell\u2019area."}),molotov:zt({r:1,name:"Molotov",kind:"Incendiaria",slot:3,price:700,dmg:0,cd:15,thr:{impact:1,r:3.2,splash:14,fire:6},d:"Lascia a terra una pozza di fuoco."}),fumogeno:zt({r:0,name:"Fumogeno",kind:"Copertura",slot:3,price:400,dmg:0,cd:16,thr:{fuse:.9,r:4.6,smoke:9,bounce:.3},d:"I nemici nel fumo non ti vedono."}),medikit:zt({r:1,name:"Medikit",kind:"Cura",slot:3,price:650,dmg:0,cd:18,self:{heal:75,time:.9},d:"Ti cura subito di 75 punti."}),grillo:zt({r:0,name:"Grillo",kind:"Carabina",slot:0,price:850,dmg:38,rpm:260,mag:12,reload:1.8,spread:[2.2,.12],recoil:1,auto:!1,head:1.8,zoom:1.5,fall:[34,75,.7],boxMag:[0,-.05,.129],d:"Un colpo per ogni tocco: premia chi mira bene."}),doppietta:zt({r:0,name:"Doppietta",kind:"Due canne",slot:0,price:950,dmg:12,pellets:11,rpm:170,mag:2,reload:1.9,spread:[5,4],recoil:3.4,auto:!1,head:1.25,fall:[5,17,.18],snd:"shotgun",d:"Due botte ravvicinate, poi corri a ricaricare."}),zanzara:zt({r:1,name:"Zanzara",kind:"Mitraglietta insetto",slot:0,short:1,price:1600,dmg:11.5,rpm:1150,mag:42,reload:1.5,spread:[2.2,.8],recoil:.24,mob:1.12,fall:[12,34,.5],snd:"smg",boxMag:[0,-.14,-.012],d:"Ronza, punge e ti fa correre come il vento."}),pannocchia:zt({r:1,name:"Pannocchia",kind:"Mitragliatrice di mais",slot:0,price:1900,dmg:17,rpm:840,mag:110,reload:3.9,spread:[3.1,1],recoil:.4,mob:.89,ads:.24,snd:"heavy",tr:"#ffe14a",d:"Centodieci chicchi roventi. Contorno non incluso."}),sega:zt({r:1,name:"Lanciasega",kind:"Dischi rimbalzanti",slot:0,loaded:1,price:2e3,dmg:58,rpm:95,mag:4,reload:2.2,spread:[.8,.2],recoil:1.3,auto:!1,head:1.5,proj:{speed:40,grav:0,r:0,splash:0,ric:4,model:"disco",spin:"y",fx:"sega"},snd:"saw",d:"I dischi rimbalzano sui muri: colpisci dietro gli angoli."}),bolle:zt({r:1,name:"Sparabolle",kind:"Bolle esplosive",slot:0,price:1700,dmg:13,rpm:330,mag:30,reload:2,spread:[4.5,2.4],recoil:.12,head:1.2,mob:1.05,fall:[9,22,.5],proj:{speed:15,grav:-.8,r:1.5,splash:20,life:1.9,model:"bolla",fx:"bolla",drag:.5},snd:"bubble",d:"Riempi un corridoio di bolle: chi le tocca, scoppia."}),brina:zt({r:2,name:"Brina",kind:"Balestra di ghiaccio",slot:0,loaded:1,price:2700,dmg:60,rpm:80,mag:1,reload:.95,spread:[.8,.08],recoil:1.1,auto:!1,head:1.7,zoom:1.5,proj:{speed:66,grav:5,r:2.4,splash:24,ice:1.7,model:"brina_mag",off:[0,-.103,-.25]},snd:"bow",d:"Il dardo si frantuma e congela chi sta vicino."}),torta:zt({r:2,name:"Torta in faccia",kind:"Catapulta da pasticceria",slot:0,loaded:1,shoulder:1,price:2600,dmg:34,rpm:105,mag:4,reload:2.5,spread:[1,.3],recoil:1.5,auto:!1,mob:.97,proj:{speed:30,grav:13,r:2.7,splash:52,slow:2.2,model:"tortina",fx:"torta"},snd:"pie",d:"La panna appiccica: chi la prende si muove piano."}),singolarita:zt({r:2,name:"Buco nero",kind:"Cannone gravitazionale",slot:0,loaded:1,price:3800,dmg:20,rpm:50,mag:1,reload:2.7,spread:[.5,.1],recoil:2.2,auto:!1,mob:.93,proj:{speed:24,grav:0,r:4.6,splash:78,hole:1.5,model:"sfera",fx:"buco"},snd:"void",d:"Risucchia tutti nello stesso punto, poi fa il botto."}),paperella:zt({r:0,name:"Paperella",kind:"Pistola da bagnetto",slot:1,price:450,dmg:21,rpm:430,mag:16,reload:1.3,spread:[1.6,.4],recoil:.6,auto:!1,mob:1.1,fall:[15,38,.55],snd:"quack",d:"Fa quack a ogni colpo. I nemici ridono, poi cadono."}),mozza:zt({r:0,name:"Canna mozza",kind:"Doppietta tascabile",slot:1,price:650,dmg:10,pellets:8,rpm:200,mag:2,reload:1.5,spread:[6.5,5.5],recoil:2.6,auto:!1,head:1.2,mob:1.06,fall:[4,13,.15],snd:"shotgun",d:"Piccola, rumorosa, devastante a un passo."}),corsaro:zt({r:0,name:"Corsaro",kind:"Pistola a pietra focaia",slot:1,loaded:1,price:700,dmg:84,rpm:60,mag:1,reload:1.45,spread:[1.6,.25],recoil:2.6,auto:!1,head:1.7,mob:1.06,fall:[18,45,.6],snd:"revolver",d:"Un solo colpo, ma da vero pirata."}),cromatica:zt({r:1,name:"Cromatica",kind:"Pistola arcobaleno",slot:1,mov:"slide",price:1300,dmg:30,rpm:400,mag:10,reload:1.2,spread:[1,.12],recoil:.7,auto:!1,head:1.8,zoom:1.35,mob:1.08,fall:[22,52,.65],snd:"pistol",tr:"arco",d:"Precisa ed elegante: ogni colpo lascia una scia di colore."}),idro:zt({r:1,name:"Idrante",kind:"Pistola ad acqua",slot:1,price:1100,dmg:6.5,rpm:1100,mag:60,reload:1.7,spread:[1,.5],recoil:.03,head:1.2,mob:1.08,beam:!0,push:1.5,slow:.25,fall:[12,24,.35],snd:"water",d:"Il getto spinge indietro e rallenta chi lo prende."}),settecolori:zt({r:2,name:"Settecolori",kind:"Revolver a lama",slot:1,price:2300,dmg:60,rpm:170,mag:7,reload:1.9,spread:[1.4,.1],recoil:2,auto:!1,head:1.9,zoom:1.45,mob:1.07,fall:[28,60,.7],snd:"revolver",tr:"arco",d:"Sette colpi, sette colori, nessuna piet\xE0."}),colibri:zt({r:2,name:"Colibr\xEC",kind:"Piume a ricerca",slot:1,price:2e3,dmg:22,rpm:300,mag:12,reload:1.6,spread:[1.6,.6],recoil:.5,auto:!1,head:1.3,mob:1.1,fall:[20,45,.6],proj:{speed:32,grav:0,r:0,splash:0,home:3.4,life:1.8,model:"piuma",fx:"piuma"},snd:"chirp",d:"Le piume curvano da sole verso il nemico pi\xF9 vicino."}),chiodata:zt({r:0,name:"Mazza chiodata",kind:"Legno e chiodi",slot:2,price:500,dmg:66,rpm:88,mob:1.12,reach:2.7,knock:5,snd:"swish",d:"Semplice, brutta e molto convincente."}),marea:zt({r:1,name:"Marea",kind:"Coltello delle onde",slot:2,stab:1,price:1250,dmg:46,rpm:165,mob:1.2,reach:2.4,back:2.6,slow:.6,snd:"swish",d:"Colpi rapidissimi che rallentano. Alle spalle fa malissimo."}),sakura:zt({r:1,name:"Sakura",kind:"Katana dei ciliegi",slot:2,price:1450,dmg:58,rpm:122,mob:1.16,reach:3.1,lunge:7,heal:10,puff:["#ffb7dc","#ff7ac0","#ffffff"],snd:"swish",d:"Petali, affondi e un po\u2019 di salute a ogni colpo."}),tentacolo:zt({r:1,name:"Tentacolo",kind:"Creatura degli abissi",slot:2,price:1400,dmg:55,rpm:96,mob:1.12,reach:3.9,knock:-9,puff:["#a05cff","#5a1fd0"],snd:"swishh",d:"Arriva lontano e trascina il nemico verso di te."}),nuvola:zt({r:2,name:"Arcobaleno",kind:"Scimitarra tra le nuvole",slot:2,price:2e3,dmg:66,rpm:112,mob:1.2,reach:3,lunge:6,jump:1.32,glide:3.2,puff:["#ff4a4a","#ffb02e","#ffe94a","#4ade5c","#3fb8ff","#a05cff"],snd:"swish",d:"Con lei salti altissimo e scendi leggero come una nuvola."}),bipenne:zt({r:2,big:2,name:"Bipenne del gelo",kind:"Ascia di ghiaccio",slot:2,price:2300,dmg:88,rpm:66,mob:1.04,reach:3,aoe:1,ice:1.1,puff:["#ffffff","#bfe6ff","#6fc8ff"],snd:"swishh",d:"Colpisce tutti quelli davanti e li congela sul posto."}),demone:zt({r:2,big:2,name:"Ascia del drago",kind:"Doppia lama ardente",slot:2,price:2400,dmg:92,rpm:64,mob:1.04,reach:3,aoe:1,burn:3,puff:["#ffcf4a","#ff6a2b","#c8181f"],snd:"swishh",d:"I suoi occhi ti seguono. Chi viene colpito prende fuoco."}),ombrello:zt({r:2,name:"Ombrello vampiro",kind:"Ali di pipistrello",slot:2,price:2200,dmg:60,rpm:104,mob:1.14,reach:3,heal:34,glide:2.2,puff:["#c8181f","#5a0a10","#1a0a0e"],snd:"swish",d:"Ruba salute a ogni colpo e ti fa planare dai tetti."}),coniglio:zt({r:2,big:1,name:"Coniglione",kind:"Martello pasticcino",slot:2,price:2500,dmg:84,rpm:70,mob:1.08,reach:2.9,knock:5,up:13,aoe:1,jump:1.15,hearts:1,puff:["#ff7ad1","#ffe27a","#8fe0ff","#ffffff"],snd:"swishh",hit:"squeak",d:"Boing! Spedisce i nemici in cielo tra i cuoricini."}),petardi:zt({r:0,name:"Petardi",kind:"Botti a grappolo",slot:3,price:350,dmg:0,cd:11,thr:{fuse:1,r:2.2,splash:40,bounce:.4,split:6},d:"Un botto, poi altri sei che schizzano ovunque."}),molla:zt({r:0,name:"Molla",kind:"Super salto",slot:3,price:450,dmg:0,cd:8,self:{boost:14,time:.3},d:"Ti lancia in aria: arrivi sui tetti in un attimo."}),regalo:zt({r:1,name:"Pacco a sorpresa",kind:"Regalo esplosivo",slot:3,price:700,dmg:0,cd:13,thr:{fuse:1.5,r:5,splash:62,bounce:.4,up:15,fx:"regalo"},d:"Dentro c\u2019\xE8 una molla: chi \xE8 vicino vola in cielo."}),perla:zt({r:2,name:"Perla astrale",kind:"Teletrasporto",slot:3,price:1300,dmg:0,cd:12,thr:{impact:1,r:0,tele:1,fx:"perla"},d:"Lanciala e compari dove cade."})},fc=["Primaria","Secondaria","Corpo a corpo","Utilit\xE0"],Yi=[{n:"Comune",pl:"Comuni",c:"#9fb0b8"},{n:"Rara",pl:"Rare",c:"#3a9fe8"},{n:"Epica",pl:"Epiche",c:"#b45cf0"}],$n=n=>Yi[Lt[n].r],Va=[{m:1,b:0},{m:1.55,b:.02},{m:2.4,b:.04},{m:4,b:.06},{m:7,b:.08}],pc=n=>"\u2605".repeat(n||0),mc=(n,t=Math.random)=>{let e=[5,3,1.6],i=n.map(r=>e[Lt[r].r]/n.filter(a=>Lt[a].r===Lt[r].r).length),s=t()*i.reduce((r,a)=>r+a,0);return n.find((r,a)=>(s-=i[a])<0)||n[0]},xs={sight:{n:"Mirino",o:{puntorosso:["Punto rosso",150,{zoom:1.35}],olografico:["Olografico",220,{zoom:1.5}],ottica2:["Ottica 2,5\xD7",380,{zoom:2.5,ads:1.15}],ottica6:["Ottica 5\xD7",600,{zoom:5,ads:1.35}]}},barrel:{n:"Canna",o:{silenziatore:["Silenziatore",350,{silent:1,range:.9}],compensatore:["Compensatore",300,{recoil:.7}],cannalunga:["Canna lunga",420,{range:1.35,spread:.85}]}},under:{n:"Sotto canna",o:{impugnatura:["Impugnatura",280,{recoil:.85,ads:.85}],laser:["Laser",320,{hip:.62}]}},mag:{n:"Caricatore",o:{esteso:["Esteso",450,{mag:1.4,reload:1.12}],rapido:["Rapido",380,{reload:.72}]}}},$y={sight:["meteora","bengala","torta","singolarita","paperella","corsaro","idro"],barrel:["dardo","meteora","nova","bengala","scintilla","doppietta","sega","bolle","brina","torta","singolarita","mozza","corsaro","idro","settecolori","colibri"],mag:["dardo","bengala","doppietta","brina","singolarita","mozza","corsaro"]},Zy=["falco","vespa","lince","tridente","colosso","dardo","nova","spillo","raffica","grillo","zanzara"],Nr=(n,t)=>Lt[n].slot<2&&(t==="under"?Zy.includes(n):!$y[t].includes(n));function vs(n){let t=Lt[n.w],e=Va[n.q||0].b,i={...t,id:n.w,dmg:t.dmg*(1+e+(n.roll||0)),reload:(t.reload||0)*(1-e),spread:[...t.spread||[0,0]],fall:[...t.fall],hip:1};n.w==="lince"&&(i.zoom=5);for(let s in n.att||{}){let r=n.att[s]&&xs[s].o[n.att[s]];if(!r)continue;let a=r[2];a.zoom&&(i.zoom=a.zoom),a.ads&&(i.ads*=a.ads),a.silent&&(i.silent=1),a.range&&(i.fall[0]*=a.range,i.fall[1]*=a.range),a.recoil&&(i.recoil*=a.recoil),a.spread&&(i.spread[0]*=a.spread,i.spread[1]*=a.spread),a.hip&&(i.spread[0]*=a.hip),a.mag&&(i.mag=Math.round(i.mag*a.mag)),a.reload&&(i.reload*=a.reload)}return i.scoped=i.zoom>=2.4,i}var Dr=[{n:"Officina",a:"#4a5560",b:"#23272c",c:"#e0a63a",g:"#6fe3ff",p:"#2d343b",pat:0,fin:"opaco"},{n:"Bosco",a:"#5c6b43",b:"#33291f",c:"#c98f3c",g:"#d7ff7a",p:"#2f3a22",pat:1,fin:"opaco"},{n:"Vernice rossa",a:"#c8303a",b:"#22252a",c:"#f3ead8",g:"#ffd166",p:"#7a1620",pat:0,fin:"lucido"},{n:"Deserto",a:"#c9a36a",b:"#5a4632",c:"#7a2e22",g:"#ff9d5c",p:"#8a6a3e",pat:9,fin:"opaco"},{n:"Artico",a:"#e8eef2",b:"#5b7486",c:"#2f8fc4",g:"#9be8ff",p:"#8fb4c9",pat:11,fin:"lucido"},{n:"Tigrata",a:"#ef8b2c",b:"#1c1a18",c:"#f7f0df",g:"#ffe08a",p:"#17120d",pat:7,fin:"lucido"},{n:"Oceano",a:"#1c6f8c",b:"#0e2c3a",c:"#f2c14e",g:"#5ff2ff",p:"#5fc9c0",pat:17,fin:"metallo"},{n:"Circuito",a:"#1a1f2b",b:"#0d0f14",c:"#43e08c",g:"#43e08c",p:"#43e08c",pat:15,fin:"opaco"},{n:"Leopardo",a:"#e2b45c",b:"#3a2415",c:"#2a1a10",g:"#ffcf70",p:"#8a5524",pat:8,fin:"velluto"},{n:"Oro zecchino",a:"#f0b63e",b:"#3a2a12",c:"#fff1c4",g:"#fff1a8",p:"#c98a1e",pat:0,fin:"metallo"},{n:"Magma",a:"#1b1412",b:"#0f0b0a",c:"#ff6a2b",g:"#ff8a3c",p:"#ff5a1f",pat:16,fin:"opaco"},{n:"Nebulosa",a:"#5a2ea6",b:"#150f2a",c:"#ff7ad1",g:"#b48bff",p:"#38d6ff",pat:10,fin:"lucido"},{n:"Aurora",a:"#3fd6a8",b:"#122a33",c:"#b48bff",g:"#8dffde",p:"#7a5cff",pat:12,fin:"iride"},{n:"Drago",a:"#8e1420",b:"#140a0a",c:"#f0b63e",g:"#ff5a1f",p:"#ffb32e",pat:13,fin:"cromo"}],Jy=[[0,1,2,3],[2,3,4,5,6],[5,6,7,8],[9,10,11],[11,12,13]],kt=(n,t,e,i,s=t,r=0,a="lucido")=>({a:n,b:t,c:e,g:i,p:s,pat:r,fin:a}),Ky={falco:kt("#3f4d63","#1c2028","#e9eef4","#43e4ff"),vespa:kt("#ffc31a","#1b191e","#fff2a8","#2fe0ff"),spillo:kt("#dfe5ec","#22262e","#43e4ff","#43e4ff"),pugnale:kt("#2f9be0","#23272f","#e9eef4","#8fe6ff"),padella:kt("#3b4048","#8a4a28","#c98f3c","#ffd166"),granata:kt("#55813c","#1f2620","#ffc53a","#ff5a3c"),fumogeno:kt("#8d99a6","#262b33","#ff8a2b","#ffd166"),tuono:kt("#2348c4","#15182b","#ffcb2e","#fff27a"),raffica:kt("#f0356f","#1d1826","#ffd9e4","#5ff0ff"),bengala:kt("#e8481f","#2a1512","#ffc44d","#ffa52e","#7a1410",18),molotov:kt("#2f7d4a","#f1e2c0","#ffbe2e","#ff8a2b"),palladineve:kt("#dff2ff","#5fa8d8","#ffffff","#86dcff"),medikit:kt("#e22a3a","#f3f4f6","#c9d2da","#ff3d4d"),caramella:kt("#e0182a","#fff8f2","#18a048","#ffd76a"),tridente:kt("#6420d0","#1b1033","#ffa6ec","#ff86f2","#1c0850",10),dardo:kt("#a4e012","#15170f","#d6ff3a","#e4ff5a","#25420a",18),lince:kt("#4a6bff","#242a78","#ffc4f8","#7fe0ff","#d58cff",19,"iride"),colosso:kt("#6d18cf","#1a0d2c","#ffb92a","#ffe27a"),sceriffo:kt("#8f1cff","#260a4c","#ff8af6","#ff52f0","#ff6bff",10),scintilla:kt("#1f9dbd","#0f2a3c","#d2f5ff","#4ff8ff"),nova:kt("#8126f0","#1b1028","#ff62e4","#66e2ff","#ff5cf0",10),meteora:kt("#a80f1a","#15111c","#e6a336","#ff2f48","#2a0408",16),katana:kt("#5a35b4","#17102a","#d0a4ff","#ff62f6","#9f7bff",19),martello:kt("#8a18ee","#1b1028","#ff8af0","#ff4cf2","#ff6bff",10),grillo:kt("#9a5a2c","#2b3036","#d9a441","#9cff6a","#6b3a1a",2,"opaco"),doppietta:kt("#b8763a","#3a3f47","#e6c27a","#ffd166","#8a4f22",2),zanzara:kt("#8ec23a","#23301a","#f2ffb0","#ff4a5e","#5c8a1e",7),pannocchia:kt("#ffc928","#4f9a32","#fff0a0","#9cff6a","#2f6b22"),sega:kt("#f07a1a","#24272e","#ffe14a","#ffd23a","#24272e"),bolle:kt("#ff6fb8","#3fc4e8","#ffe45c","#8fe8ff","#ff9ad2"),brina:kt("#cfeeff","#4b3f86","#8fd0ff","#5fc6ff","#8f7bd6",19),torta:kt("#ff8fb8","#8a4f2c","#ffd166","#fff1c4","#ffc0d8",5),singolarita:kt("#2a1a5e","#0f0a22","#c9a0ff","#a05cff","#5a2ea6",10),paperella:kt("#ffd21f","#d9a800","#ff7a1a","#ff7a1a"),mozza:kt("#8a4a24","#4a5058","#c98f3c","#ffd166","#5f2f14",2,"opaco"),corsaro:kt("#6e3a1c","#2a1a10","#e6b84a","#ffd166","#4a2410",2),idro:kt("#28c840","#ff7a1a","#ffe14a","#3fc8ff","#1a9a30"),cromatica:kt("#ffffff","#2a2440","#ffffff","#ff7ad1","#ffffff",20,"lucido"),settecolori:kt("#f1f4f8","#cdd5de","#b8803a","#8fe8ff","#dfe6ee"),colibri:kt("#38c8c0","#1c7f8c","#f2c14e","#8fffe0","#2fa8d8",18),chiodata:kt("#d9a045","#8a5a2a","#f0b63e","#ffd166","#b87f30",2),marea:kt("#1f9ac8","#d8c2a8","#c8f2ff","#8fe6ff","#1f9ac8"),sakura:kt("#e87ac0","#6a5a9a","#ff9ad6","#ffc0e8","#ff9ad6"),tentacolo:kt("#7a2ee0","#1c1230","#c9a0ff","#ffd23a","#4a14a0",12),nuvola:kt("#ff4a4a","#ffffff","#c98a3a","#ffffff"),bipenne:kt("#9fd8f8","#2c2150","#8a94c8","#6fd8ff","#5fb0f0",19),demone:kt("#a81c22","#2a1a1c","#c9a58a","#ff8a2b","#4a0a10",16),ombrello:kt("#b0141c","#17090c","#c9ced8","#ff3a3a","#5a0a10",12),coniglio:kt("#ffe27a","#ffffff","#ff6fc0","#7fdcff","#ffd0ec"),petardi:kt("#ff8a2b","#8a1a1a","#ffe14a","#ffd23a"),molla:kt("#ff4a6a","#3a4047","#ffffff","#ffe14a"),regalo:kt("#d8182c","#ffe08a","#f0b63e","#ffe08a","#f3f4f6",5),perla:kt("#7fd0ff","#2a1a5e","#d8c0ff","#8f7bff","#c9a0ff",10)},En=n=>({...Ky[n],n:"Originale"}),Yp=(n,t,e=Math.random)=>{let i=Jy[t],s=e();if(s<.6)return En(n);let{n:r,...a}=Dr[i[Math.floor((s-.6)/.4*i.length)]];return{...a,n:r}},$p=n=>{let t=n&&Dr.find(e=>e.n===n.n);return!!t&&Object.keys(t).every(e=>t[e]===n[e])},gs={head:{n:"Testa",o:[["umano","Umano",0],["robot","Robot",0],["teschio","Teschio",0],["volpe","Volpe",0],["rettile","Rettile",0],["pupazzo","Pupazzo di neve",0]]},ears:{n:"Orecchie",o:[["no","Nessuna",0],["umane","Tonde",0],["elfo","Elfiche",0],["gatto","Gatto",0],["coniglio","Coniglio",0],["alce","Palchi di renna",0]]},eyes:{n:"Occhi",o:[["normali","Normali",0],["decisi","Decisi",0],["assonnati","Assonnati",0],["spalancati","Spalancati",0],["felini","Felini",0],["laser","Laser",0],["demone","Demone",0]]},brows:{n:"Sopracciglia",o:[["no","Nessuna",0],["naturali","Naturali",0],["folte","Folte",0],["arrabbiate","Arrabbiate",0],["sottili","Sottili",0],["triste","Tristi",0]]},mouth:{n:"Bocca",o:[["neutra","Neutra",0],["sorriso","Sorriso",0],["ghigno","Ghigno",0],["denti","A tutti denti",0],["zanne","Vampiro",0]]},beard:{n:"Barba",o:[["no","Nessuna",0],["corta","Corta",0],["lunga","Lunga",0],["baffi","Baffi",0],["manubrio","Manubrio",0],["pizzetto","Pizzetto",0],["natale","Babbo Natale",0]]},hair:{n:"Capelli",o:[["no","Calvo",0],["rasati","Rasati",0],["corti","Corti",0],["ciuffo","Ciuffo",0],["sfumatura","Sfumatura",0],["mohawk","Cresta",0],["spettinati","Punte",0],["caschetto","Caschetto",0],["lunghi","Lunghi",0],["onde","Onde",0],["frangia","Lunghi con frangia",0],["coda","Coda alta",0],["chignon","Chignon",0],["ricci","Ricci",0],["trecce","Trecce",0],["dread","Dread",0],["fiamma","Fiamma",0]]},hat:{n:"Copricapo",o:[["no","Nessuno",0],["natale","Babbo Natale",0],["berretto","Berretto",0],["lana","Pompon",0],["elfo","Elfo",0],["cuffie","Cuffie",0],["cowboy","Cowboy",0],["elmetto","Elmetto",0],["cilindro","Cilindro",0],["strega","Strega",0],["ninja","Ninja",0],["corna","Corna",0],["futuro","Casco spaziale",0],["corona","Corona",0],["aureola","Aureola",0]]},face:{n:"Viso",o:[["no","Niente",0],["occhiali","Occhiali scuri",0],["tondi","Occhiali tondi",0],["naso","Naso luminoso",0],["benda","Benda",0],["ninja","Bandana",0],["visore","Visore",0],["hockey","Hockey",0],["gas","Antigas",0],["oni","Oni",0]]},torso:{n:"Busto",o:[["maglietta","Maglietta",0],["canotta","Canotta",0],["felpa","Felpa",0],["maglione","Maglione",0],["tattica","Tattica",0],["kimono","Kimono",0],["completo","Completo",0],["cappotto","Cappotto",0],["tuta","Tuta spaziale",0],["armatura","Armatura",0]]},legs:{n:"Gambe",o:[["jeans","Jeans",0],["corti","Pantaloncini",0],["jogger","Jogger",0],["cargo","Cargo",0],["leggings","Leggings",0],["eleganti","Eleganti",0],["kilt","Kilt",0],["armatura","Armatura",0]]},shoes:{n:"Scarpe",o:[["no","Scalzo",0],["sneakers","Sneakers",0],["stivali","Stivali",0],["elfo","Elfo",0],["corazzati","Corazzati",0],["hover","Hover",0]]},gloves:{n:"Mani",o:[["no","Nude",0],["mezzedita","Mezze dita",0],["pelle","Pelle",0],["corazza","Corazza",0],["artigli","Artigli",0]]},shoulders:{n:"Spalle",o:[["no","Niente",0],["spalline","Spalline",0],["pelliccia","Pelliccia",0],["placche","Placche",0],["spuntoni","Spuntoni",0],["sfere","Reattori",0]]},back:{n:"Schiena",o:[["no","Niente",0],["zaino","Zaino",0],["mantello","Mantello",0],["sacco","Sacco dei doni",0],["scudo","Scudo",0],["katane","Katane",0],["jetpack","Jetpack",0],["ali_drago","Ali di drago",0],["ali_meccaniche","Ali meccaniche",0],["ali_angelo","Ali d\u2019angelo",0]]},tail:{n:"Coda",o:[["no","Nessuna",0],["gatto","Gatto",0],["volpe","Volpe",0],["robot","Robot",0],["drago","Drago",0]]}},gc=[["height","Altezza",.84,1.16],["build","Corporatura",.78,1.45],["head","Testa",.85,1.7],["neck","Collo",.6,1.7],["shoulders","Spalle",.75,1.45],["chest","Petto",.8,1.5],["waist","Vita",.72,1.4],["belly","Pancia",1,2.1],["hips","Fianchi",.8,1.4],["torso","Busto",.85,1.2],["arms","Muscoli braccia",.7,1.8],["armLen","Lunghezza braccia",.88,1.18],["hands","Mani",.8,1.7],["legs","Lunghezza gambe",.78,1.22],["thighs","Muscoli gambe",.75,1.6],["feet","Piedi",.85,1.7],["hairVol","Volume capelli",.9,1.5],["hatSize","Misura cappello",.85,1.8],["faceSize","Misura maschera",.9,1.4],["wings","Ali",.6,1.6],["tail","Coda",.6,1.8]],Uu=[["eye","Occhi"],["eyeGap","Distanza occhi"],["eyeY","Altezza occhi"],["brow","Altezza sopracciglia"],["mouth","Bocca"],["ears","Orecchie"]],Ga=[["coriandoli","Coriandoli",0],["fiocchi","Fiocchi di neve",0],["fiamme","Fiammata",0],["fulmine","Fulmine",0],["regali","Pioggia di regali",0],["buconero","Buco nero",0]],xc=[["no","Nessuna",0],["neve","Nevicata",0],["scintille","Scintille",0],["fuoco","Fuoco",0],["stelle","Stelle",0],["veleno","Tossica",0]],Wa=[["braccia","Braccia conserte",0],["saluto","Saluto",0],["vittoria","Esultanza",0],["ballo","Balletto",0],["muscoli","Muscoli",0],["inchino","Inchino",0],["robot","Robot",0],["twist","Twist",0],["touch","KATSEYE \xB7 Touch",0],["gnarly","KATSEYE \xB7 Gnarly",0],["gabriela","KATSEYE \xB7 Gabriela",0],["pinkyup","KATSEYE \xB7 Pinky Up",0]],Zp=[[1,"Novellino"],[3,"Attaccabrighe"],[5,"Testa calda"],[8,"Terrore del borgo"],[12,"Mercante d\u2019armi"],[16,"Campione di quartiere"],[22,"Leggenda del porto"],[30,"Re dei Titani"]],Ii=(n,t,e,i="#5ff2ff",s=t,r=0,a="opaco")=>({a:n,b:t,c:e,g:i,p:s,pat:r,fin:a}),Fu=["#fbe0cc","#f2c6a0","#e0a57a","#c4845a","#9c603c","#6e4028","#46281a","#8fd0a0","#7fb2e8","#c79be0","#e87a7a","#f2d35c","#b9c4cc","#3a4250"],An=["#f6f1e7","#c9ced1","#7d868c","#3a4047","#15171a","#5c3b26","#a8713f","#e2c08d","#c8303a","#7a1620","#ef6a4c","#ef8b2c","#ffb627","#f7e06a","#9ccf4e","#2e8f5b","#1c4d3a","#3fd6a8","#5fc9e8","#2f77c4","#1f3264","#5a2ea6","#b06be0","#ff7ad1","#d8486a"];function Zn(){return{skin:"#e0a57a",skin2:"#f3e2cf",skinFin:"opaco",hair2:"#d8486a",hairPat:0,hairFin:"opaco",iris:"#3d8f6a",lip:"#4a2320",brow:"#2c1a10",paint:0,paintCol:"#c8303a",tattoo:0,head:"umano",ears:"no",eyes:"normali",brows:"naturali",mouth:"sorriso",beard:"no",hair:"ciuffo",hairCol:null,hat:"no",face:"no",torso:"felpa",legs:"cargo",shoes:"sneakers",gloves:"mezzedita",shoulders:"no",back:"no",tail:"no",body:{head:1.14},face3:{},killfx:"coriandoli",aura:"no",auraCol:"#ffd166",emote:"braccia",style:{torso:Ii("#c8303a","#f3ead8","#ffb627"),legs:Ii("#37414d","#232a33","#ffb627"),shoes:Ii("#f3ead8","#22252a","#c8303a"),gloves:Ii("#2a2d33","#c8303a","#ffb627"),hat:Ii("#c8303a","#f3ead8","#ffb627"),face:Ii("#22252a","#8a8f96","#c8303a"),shoulders:Ii("#5a6570","#33393f","#ffb627"),back:Ii("#3d4a38","#7a6a48","#c98f3c"),tail:Ii("#d9742c","#f6f1e7","#22252a"),hair:Ii("#3b2417","#d8486a","#ffb627","#ff8a2b"),ears:Ii("#6b4a30","#f2d9c4","#ffb627"),head:Ii("#c4c9cc","#7d868c","#ef8b2c"),eyes:Ii("#fff","#fff","#fff","#ff4a3d")}}}var hn=n=>({...n,hairPiece:n.hair,hair:n.hairCol||"#3b2417"}),xi=(n,t)=>n[Math.floor(t()*n.length)];function Ur(n=Math.random,t=null){let e=Zn(),i=[["#c8303a","#f3ead8","#ffb627"],["#1f3264","#ffb627","#ef6a4c"],["#1c4d3a","#e2c08d","#c8303a"],["#15171a","#ef8b2c","#f6f1e7"],["#5a2ea6","#ff7ad1","#5fc9e8"],["#f6f1e7","#2f77c4","#c8303a"],["#ef8b2c","#1f3264","#f7e06a"],["#3a4047","#3fd6a8","#f6f1e7"],["#7a1620","#15171a","#ffb627"],["#9ccf4e","#1c4d3a","#f7e06a"],["#5fc9e8","#f6f1e7","#d8486a"]],s=xi(i,n);for(let a in gs){let o=gs[a].o.filter(l=>!t||!l[2]||t.includes(a+":"+l[0]));e[a]=xi(o,n)[0],["hat","face","shoulders","back","tail","beard"].includes(a)&&n()<.52&&(e[a]="no")}n()<.62&&(e.head="umano"),n()<.7&&(e.ears="no"),e.skin=e.head==="umano"?xi(Fu.slice(0,n()<.85?7:14),n):{robot:xi(["#c9ced1","#ffb627","#5fc9e8","#3a4047"],n),teschio:"#ece4d0",volpe:"#d9742c",rettile:xi(["#5fae5a","#3fa6a0","#b0504a"],n),pupazzo:"#f6f4ee"}[e.head],e.hairCol=xi(["#1b120c","#3b2417","#6b3f22","#a8713f","#e2c08d","#c04a22","#c9ced1","#d8486a","#5fc9e8","#5a2ea6","#9ccf4e"],n),e.brow=e.hairCol,e.iris=xi(["#3d8f6a","#3d7fc4","#6b4426","#8a97a0","#c98f2e","#7a4ac0"],n),e.hairPat=n()<.15?12:0,e.hair2=xi(An,n);for(let a in e.style){let o=n()<.75?s:xi(i,n),l=n();e.style[a]={...Ii(...l<.6?o:[o[1],o[0],o[2]]),g:xi(["#5ff2ff","#ff8a2b","#8dff7a","#ff4a6a","#ffe08a"],n),p:xi([o[1],o[2],"#15171a"],n),pat:n()<.3?1+Math.floor(n()*(jy-1)):0,fin:xi(["opaco","opaco","opaco","lucido","metallo","velluto"],n)}}let r=(a,o)=>a+(o-a)*(n()+n())/2;return e.body={head:r(1.05,1.3),height:r(.92,1.08),build:r(.85,1.3),shoulders:r(.9,1.2),belly:n()<.2?r(1.2,2):1,arms:r(.85,1.4),legs:r(.92,1.08),hands:r(.95,1.25),feet:r(1,1.25)},e.face3={eye:r(-.5,.7),eyeGap:r(-.5,.6),eyeY:r(-.4,.4),mouth:r(-.4,.7)},e.paint=n()<.22?1+Math.floor(n()*9):0,e.paintCol=xi(s,n),e.tattoo=n()<.08?xi([2,15,7],n):0,e.killfx=xi(Ga,n)[0],e.aura="no",e.emote=xi(Wa,n)[0],e}var jy=18,un=["Gigi_Tuono","NonnaLaser","xXPandoroXx","Torrone99","IlMaresciallo","Zampogna","MimmoMira","LaBefana","CapitanRag\xF9","Struffolo","BrunoBotta","GattoVolante","Pistacchia","DonCamper","ErPi\xF9Forte","Sbirulino77","MissPanettone","TizioACaso","Cotechino","LadyGrimilde","Furia_Rosa","Bombolone","ZioPeppe","Scamorza","Ghiacciolo","KekkoKO","Trottola","Mandarina","SorCesare","Pinolo"],vc=[["tutti","Tutti"],[1,"1v1"],[2,"2v2"],[3,"3v3"],[4,"4v4"],[5,"5v5"]],Oi={facile:{n:"Facile",react:.75,err:5.2,turn:3.6,burst:.45,m:.7,dmg:.6},normale:{n:"Normale",react:.46,err:3.1,turn:5.5,burst:.7,m:1,dmg:.8},difficile:{n:"Difficile",react:.28,err:1.9,turn:8,burst:.9,m:1.4,dmg:1},incubo:{n:"Incubo",react:.15,err:1,turn:12,burst:1,m:2,dmg:1.1}};var yc=[{v:6,date:"26 dicembre",title:"Arrivano le casse",items:["Al Mercato, nella pagina Casse, trovi la cassa comune, quella rara e quella epica. Ognuna ti d\xE0 3 armi diverse.","Ogni giorno 3 casse comuni sono gratis: ne ricevi una alla fine di ogni partita.","Le casse rare ed epiche costano di pi\xF9, ma \xE8 pi\xF9 facile trovarci armi rare. Nella cassa epica un\u2019arma epica c\u2019\xE8 sempre!","Le casse si comprano solo con le monete del gioco. Prima di aprirle puoi leggere le probabilit\xE0."]},{v:5,date:"26 dicembre",title:"29 armi nuove",items:["Al Mercato trovi 29 armi nuove: ora in tutto sono 53.","Ogni arma \xE8 Comune, Rara o Epica. Pi\xF9 \xE8 rara, pi\xF9 \xE8 speciale (e pi\xF9 costa).","Prova la pistola arcobaleno, il martello coniglio che fa volare i nemici, la katana dei ciliegi e l\u2019ombrello vampiro.","Alcune sparano cose strane: bolle, torte in faccia, piume che inseguono i nemici e perfino un buco nero!","Le armi che avevi gi\xE0 sono tutte al loro posto. Il loro vecchio livello adesso si vede con le stelline \u2605."]},{v:4,date:"26 dicembre",title:"Mappe sistemate",items:["Nel Borgo di Natale le montagne non spuntano pi\xF9 dentro la mappa.","A Porto Vecchio c\u2019\xE8 un muro nuovo ai lati e dietro il faro: passando dietro le case non si vede pi\xF9 fuori."]},{v:3,date:"26 dicembre",title:"La bacheca delle novit\xE0",items:["Quando il gioco cambia, ora compare questo foglio che ti spiega cosa c\u2019\xE8 di nuovo.","Lo vuoi rileggere? Vai in Impostazioni e premi \u201CLeggi le novit\xE0\u201D."]},{v:2,date:"25 dicembre",title:"Gioca con i tuoi amici",items:["Con il pulsante Online crei il tuo account, aggiungi gli amici e giocate insieme nella stessa partita.","I personaggi hanno un aspetto nuovo: sembrano giocattoli fatti a blocchi.","Ci sono 4 balli nuovi ispirati alle KATSEYE.","Il gioco ha un nome nuovo: TITAN CLASH."]},{v:1,date:"24 dicembre",title:"Squadre e armi nuove",items:["Puoi giocare a squadre: da 1 contro 1 fino a 5 contro 5. I tuoi compagni non possono farti male.","Le 24 armi sono state ridisegnate e hanno nuovi colori.","Vestiti, capelli e accessori per il personaggio ora sono tutti gratis."]}],_c=yc[0].v;var ku="baruffa-v1",Rn=()=>Date.now(),Qy=0,dn=(n,t=0,e=Math.random)=>({u:Rn().toString(36)+(Qy++).toString(36)+Math.floor(Math.random()*1e6).toString(36),w:n,q:t,roll:Math.round((e()*.06-.02)*1e3)/1e3,skin:Yp(n,t,e),att:{},k:0});function Jp(){let n=["falco","spillo","pugnale","granata"].map(t=>dn(t));return n.forEach(t=>{t.roll=0,t.skin=En(t.w)}),{v:1,art:3,name:"Giocatore",coins:1500,xp:0,inv:n,load:n.map(t=>t.u),look:{...Zn(),hairCol:"#3b2417"},presets:[null,null,null,null,null,null],owned:[],att:[],sales:[],impact:{},bought:[],stats:{k:0,d:0,win:0,games:0,best:0,earn:0},set:{sens:1,adsSens:.7,assist:!0,autofire:!1,vol:.8,music:.5,quality:"auto",btn:1,left:!1,fps:!1,invert:!1,fov:100,vib:!0},opt:{mode:"tutti",map:"borgo",diff:"normale",bots:7,time:5,goal:20},day:"",box:{day:"",n:0,own:{}},news:_c}}var V;try{V=JSON.parse(localStorage.getItem(ku))}catch{}if(!V||V.v!==1)V=Jp();else{let n=Jp();if(!V.art)for(let t of V.inv)$p(t.skin)&&(t.skin=En(t.w));V.news??=0;for(let t in n)V[t]===void 0&&(V[t]=n[t]);if(V.set={...n.set,...V.set},V.opt={...n.opt,...V.opt},V.look={...n.look,...V.look,style:{...n.look.style,...V.look.style}},V.art<3){for(let t of[V.look,...V.presets])t&&(t.ears==="umane"&&(t.ears="no"),t.lip==="#b8685a"&&(t.lip=n.look.lip));V.art=3}}var zu,Jt=n=>{clearTimeout(zu);let t=()=>{try{localStorage.setItem(ku,JSON.stringify(V))}catch{}};n?t():zu=setTimeout(t,250)},Kp=()=>{clearTimeout(zu),localStorage.removeItem(ku),location.reload()},Bu=n=>V.inv.find(t=>t.u===n),Fr=()=>V.load.map((n,t)=>Bu(n)||V.inv.find(e=>Lt[e.w].slot===t)),Mc=(n,t,e)=>!e||V.owned.includes(n+":"+t),ks=n=>V.coins<n?!1:(V.coins-=Math.round(n),Jt(),!0),qa=(n=V.xp)=>{let t=1,e=300;for(;n>=e;)n-=e,t++,e=Math.round(e*1.13+40);return{l:t,cur:n,need:e}},bc=(n,t=0)=>{let e=2166136261^t;for(let i of String(n))e=Math.imul(e^i.charCodeAt(0),16777619);return e^=e>>>13,e=Math.imul(e,1274126177),((e^e>>>16)>>>0)/4294967296},Ou=(n,t)=>{let e=Math.floor(t),i=t-e,s=i*i*(3-2*i);return(bc(n,e)*(1-s)+bc(n,e+1)*s)*2-1};function Hu(n,t=Rn()){let e=t/6e4,i=V.impact[n],s=i&&t>=i[1]?i[0]*Math.exp(-(t-i[1])/18e5):0;return Math.max(.55,1+.2*Ou(n+"a",e/95)+.11*Ou(n+"b",e/23)+.05*Ou(n+"c",e/5)+s)}var jp=(n,t=40,e=4)=>Array.from({length:t},(i,s)=>Hu(n,Rn()-(t-1-s)*e*6e4)),Sc=(n,t)=>{let e=V.impact[n],i=e?e[0]*Math.exp(-(Rn()-e[1])/18e5):0;V.impact[n]=[Math.max(-.3,Math.min(.3,i+t)),Rn()]},t_=n=>Object.entries(n.att||{}).reduce((t,[e,i])=>t+(i?xs[e].o[i][1]*.4:0),0),Cn=(n,t)=>Math.round((Lt[n.w].price*Va[n.q].m*(1+(n.roll||0)*4)+t_(n)+Math.min(300,(n.k||0)*2))*Hu(n.w,t)/5)*5,Vu=n=>Math.round(Lt[n].price*Hu(n)/5)*5;function Qp(n){let t=Vu(n);if(!ks(t))return null;let e=dn(n,0);return e.skin=En(n),V.inv.push(e),Sc(n,.03),Jt(),e}var wc=n=>V.inv.filter(t=>Lt[t.w].slot===Lt[n.w].slot).length>1;function tm(n){V.inv=V.inv.filter(e=>e.u!==n.u);let t=Lt[n.w].slot;V.load[t]===n.u&&(V.load[t]=V.inv.find(e=>Lt[e.w].slot===t)?.u)}var Gu=n=>Math.round(Cn(n)*.7/5)*5;function em(n){if(!wc(n))return 0;let t=Gu(n);return tm(n),V.coins+=t,V.stats.earn+=t,Sc(n.w,-.04),Jt(),t}function Wu(){let n=Math.floor(Rn()/48e4),t=[],e=Object.keys(Lt);for(let i=0;i<14;i++){let s=0,r=()=>bc("m"+i+"_"+s++,n),a=r(),o=a<.34?0:a<.66?1:a<.86?2:a<.965?3:4,l=mc(e,r),c=dn(l,o,r);if(c.u=`L${n}_${i}`,c.k=Math.floor(r()*60),V.bought.includes(c.u))continue;let h=r()<.22?.68+r()*.16:.92+r()*.42;t.push({item:c,seller:un[Math.floor(r()*un.length)],price:Math.round(Cn(c,n*48e4)*h/5)*5,val:Cn(c)})}return{list:t,next:(n+1)*48e4-Rn()}}function im(n){if(V.bought.includes(n.item.u)||!ks(n.price))return null;V.bought=[...V.bought.slice(-60),n.item.u];let t={...n.item,u:dn("falco").u};return V.inv.push(t),Sc(t.w,.02),Jt(),t}function nm(n,t){if(n.tries>=3)return{t:"no"};n.tries=(n.tries||0)+1;let e=Math.max(n.price*(.82+bc(n.item.u,7)*.13),n.val*.6);if(t>=e)return n.price=t,{t:"ok"};let i=Math.round((n.price*.55+e*.45)/5)*5;return t<e*.7||n.tries>=3?(n.tries=3,{t:"no"}):(n.price=Math.max(i,t),{t:"contro",p:n.price})}function sm(n,t){return!wc(n)||V.sales.length>=4?!1:(tm(n),V.sales.push({item:n,price:t,t:Rn(),last:Rn(),offers:[],sold:0}),Jt(),!0)}function rm(){let n=[],t=Rn();for(let e of V.sales){if(e.sold)continue;let i=Math.min(6*3600,(t-e.last)/1e3);if(e.last=t,i<=0)continue;let s=e.price/Cn(e.item),r=70*Math.exp(4.2*(s-.95));if(Math.random()<1-Math.exp(-i/r))e.sold=e.price,e.buyer=un[Math.floor(Math.random()*un.length)],n.push(e);else if(s<2.2&&e.offers.length<2&&Math.random()<1-Math.exp(-i/100)){let a=Math.round(Math.min(e.price*.95,Cn(e.item)*(.78+Math.random()*.24))/5)*5;e.offers.push({n:un[Math.floor(Math.random()*un.length)],p:a}),n.push({offer:a,item:e.item})}}return V.sales.length&&Jt(),n}function Tc(n){V.sales=V.sales.filter(t=>t!==n),n.sold?(V.coins+=n.sold,V.stats.earn+=n.sold,Sc(n.item.w,-.02)):V.inv.push(n.item),Jt()}function am(n,t){n.sold=t.p,n.buyer=t.n,Tc(n)}var om=(n,t)=>{n.offers=n.offers.filter(e=>e!==t),Jt()};var ut=(n=0,t=0,e=0)=>new H(n,t,e),Kn=()=>new Je,Bs=(n,t,e)=>Math.min(e,Math.max(t,n)),Zi=(n,t,e)=>n+(t-n)*e,i_=new Set(["head","ears","eyes","brows","mouth","beard"]),n_=["head","ears","eyes","brows","mouth","beard","hair","hat","face","torso","legs","shoes","gloves","shoulders","back","tail"],Ji=.70710678,s_={legs:.82,torso:.92,head:1.06,neck:.42},r_=1.09;function a_(n){let t=Ri.chars.bones,e=t.length,i=[],s=[],r=d=>(n[d]??1)*(s_[d]||1),a=r("build"),o=(d,u,f)=>[d,u,f];t.forEach(([d,u,f],p)=>{let v=d.replace(/[LR]$/,""),m;if(v==="hips"?m=o(a,1,a):v==="spine"?m=o(a,r("torso"),a):v==="chest"?m=o(a*.5+.5,r("torso"),a):v==="clav"?m=o(1,1,1):v==="neck"?m=o(.6+.4*a,r("neck"),.6+.4*a):v==="head"||v==="hairb"?m=o(r("head"),r("head"),r("head")):v==="uarm"||v==="farm"?m={t:a*r("arms"),l:r("armLen")}:v==="hand"?m=o(r("hands"),r("hands"),r("hands")):v==="uleg"||v==="lleg"?m=o(a*r("thighs"),r("legs"),a*r("thighs")):v==="foot"?m=o(r("feet"),r("feet"),r("feet")):v.startsWith("tail")?m=o(r("tail"),r("tail"),r("tail")):v==="wing"?m=o(r("wings"),r("wings"),r("wings")):m=o(1,r("legs"),1),i.push(m),u<0){s.push([f[0],0,f[2]]);return}let g=[f[0]-t[u][2][0],f[1]-t[u][2][1],f[2]-t[u][2][2]],_=cm(i[u],g,d);v==="clav"&&(_[0]*=r("shoulders")),v==="uarm"&&(_[0]+=(r("shoulders")-1)*.13*Math.sign(_[0])+(a-1)*.05*Math.sign(_[0])),v==="uleg"&&(_[0]*=.6+.4*r("hips")),s.push([s[u][0]+_[0],s[u][1]+_[1],s[u][2]+_[2]])});let l=Math.abs(s[14][1]-s[13][1])+Math.abs(s[15][1]-s[14][1]),c=.085*r("feet"),h=c-s[15][1];return s.forEach(d=>d[1]+=h),{S:i,P:s,leg:l,foot:c}}function cm(n,t,e){if(n.l===void 0)return[t[0]*n[0],t[1]*n[1],t[2]*n[2]];let i=/R$/.test(e)?-1:1,s=(t[0]*i-t[1])*Ji,r=t[0]-s*Ji*i,a=t[1]+s*Ji;return[r*n.t+s*Ji*i*n.l,a*n.t-s*Ji*n.l,t[2]*n.t]}var $i={eye:[.0467,1.69],mouth:[0,1.6264],ear:[.1186,1.689,-.005],z:-.0046};function o_(n){let t=[["body","body"]],e=Ri.chars.pieces,i=(o,l)=>l&&l!=="no"&&e[o+"_"+l],s=e["head_"+n.head]||{},r=i("hat",n.hat)||{},a=i("face",n.face)||{};for(let o of n_){let l=o==="hair"?n.hairPiece:n[o];i(o,l)&&((o==="eyes"||o==="brows")&&s.noeyes||(o==="mouth"||o==="beard")&&n.head!=="umano"||o==="brows"&&n.head!=="umano"||o==="ears"&&/umane|elfo/.test(l)&&(s.noears||s.noeyes||r.hideears)||r.hideface&&(o==="beard"||o==="mouth"||o==="face")||a.hidebeard&&(o==="beard"||o==="mouth")||o==="hair"&&s.noears&&n.head==="pupazzo"||t.push([o,o+"_"+l]))}return t}function l_(n,t=!1){let e=Ri.chars,i=e.bones,{S:s,P:r,leg:a,foot:o}=a_(n.body||{}),l=o_(n).filter(([F])=>!t||/body|torso|gloves|shoulders/.test(F)).map(([F,O])=>[F,rc("chars",O)]),c=new Set,h=0,d=0;for(let[,F]of l){h+=F.n,d+=F.idx.length;for(let O of F.meta.covers||[])c.add(O)}let u=new Float32Array(h*3),f=new Float32Array(h*3),p=new Int8Array(h*3),v=new Uint8Array(h*4),m=new Uint8Array(h*4),g=new(h>65535?Uint32Array:Uint16Array)(d),_={col:new Float32Array(h*3),col2:new Float32Array(h*3),aux:new Float32Array(h*4)},w=n.body||{},M=F=>w[F]??1,A=M("waist"),T=M("hips"),x=M("chest"),E=M("belly")-1,N=n.hat&&n.hat!=="no"&&e.pieces["hat_"+n.hat],R=N&&N.squash?(N.squash-1.55)*1.14+1.55:9,U=i.findIndex(F=>F[0]==="head"),B=n.face3||{},L=new Set(i.map((F,O)=>/arm|hand/.test(F[0])?O:-1)),k=0,q=0;for(let[F,O]of l){let $=O.scale,lt=i_.has(F),_t=F==="hair",Ft=/body|torso|legs/.test(F)||F==="back";for(let it=0;it<O.n;it++){let ct=O.pos[it*3]*$,ft=O.pos[it*3+1]*$,ot=O.pos[it*3+2]*$,Ht=k+it,oe=Ht*3;if(f[oe]=ct,f[oe+1]=ft,f[oe+2]=ot,F==="legs"&&ft>.935){let Vt=1-.07*Math.min(1,(ft-.935)/.012);ct*=Vt,ot*=Vt}if(Ft&&ft>.7&&ft<1.5){let Vt=0;for(let Yt=0;Yt<4;Yt++)L.has(O.jo[it*4+Yt])&&(Vt+=O.we[it*4+Yt]);if(Vt=1-Vt/255,Vt>0){let Yt=(he,pe)=>Math.exp(-(((ft-he)/pe)**2)),ye=1+((A-1)*Yt(1.1,.1)+(T-1)*Yt(.93,.11)+(x-1)*.5*Yt(1.3,.1))*Vt;ct*=ye,ot*=ye,ot>0&&(ot+=(E*.16*Yt(1.07,.11)+(x-1)*.07*Yt(1.32,.07)*Math.exp(-(((Math.abs(ct)-.075)/.07)**2)))*Vt*Math.min(1,ot/.08))}}if(lt){let Vt=ct<0?-1:1,Yt=F==="eyes"||F==="brows"||F==="mouth",ye=Math.hypot(ct,ot-$i.z),he=(pe,Ne)=>{ct=pe[0]*Vt+(ct-pe[0]*Vt)*Ne,ft=pe[1]+(ft-pe[1])*Ne};if(F==="eyes"&&(B.eye&&he($i.eye,1+B.eye*.35),ft+=(B.eyeY||0)*.012,ct+=Vt*(B.eyeGap||0)*.012),F==="brows"&&(ft+=(B.brow||0)*.012+(B.eyeY||0)*.012,ct+=Vt*(B.eyeGap||0)*.012),F==="mouth"&&B.mouth&&he($i.mouth,1+B.mouth*.4),Yt){let pe=ye/Math.hypot(ct,ot-$i.z);ct*=pe,ot=$i.z+(ot-$i.z)*pe}if(B.ears&&F==="ears"){let pe=1+B.ears*.6;ct=$i.ear[0]*Vt+(ct-$i.ear[0]*Vt)*pe,ft=$i.ear[1]+(ft-$i.ear[1])*pe,ot=$i.ear[2]+(ot-$i.ear[2])*pe}}if(_t){let Vt=w.hairVol??1;if(Vt!==1&&(ct*=Vt,ot=(ot+.02)*Vt-.02,ft=1.7+(ft-1.7)*Vt),ft>R-.03){let Yt=ct,ye=ft-1.712,he=ot+.018,pe=Math.hypot(Yt/1,ye/1.1,he/1.14),Ne=.115,yi=Bs((ft-R+.03)/.03,0,1);if(pe>Ne){let li=Zi(1,Ne/pe,yi);ct=Yt*li,ft=1.712+ye*li,ot=he*li-.018}}}if(F==="hat"||F==="face"){let Vt=w[F==="hat"?"hatSize":"faceSize"]??1;if(Vt!==1){let Yt=F==="hat"?1.76:1.67,ye=F==="hat"?-.01:.05;ct*=Vt,ft=Yt+(ft-Yt)*Vt,ot=ye+(ot-ye)*Vt}}let Dt=0,re=0,Se=0,Qt=0;for(let Vt=0;Vt<4;Vt++){let Yt=O.we[it*4+Vt];if(!Yt)continue;let ye=O.jo[it*4+Vt],he=i[ye][2],pe=cm(s[ye],[ct-he[0],ft-he[1],ot-he[2]],i[ye][0]);Dt+=Yt*(r[ye][0]+pe[0]),re+=Yt*(r[ye][1]+pe[1]),Se+=Yt*(r[ye][2]+pe[2]),Qt+=Yt}u[oe]=Dt/Qt,u[oe+1]=re/Qt,u[oe+2]=Se/Qt,p[oe]=O.nor[it*3],p[oe+1]=O.nor[it*3+1],p[oe+2]=O.nor[it*3+2]}v.set(O.jo,k*4),m.set(O.we,k*4);let Z=n.style[F]||{a:"#888",b:"#444",c:"#c93"};if(hc(_,k,O,e.zones,Z,n,F==="head"&&n.paint?29+n.paint:F==="body"&&n.tattoo||0),F==="body"&&n.tattoo)for(let it=0;it<O.n;it++)O.reg[it]===0&&(_.aux[(k+it)*4+3]=0);for(let it=0;it<O.idx.length;it+=3){let ct=O.idx[it],ft=O.idx[it+1],ot=O.idx[it+2];if(!(F==="body"&&c.has(O.reg[ct])&&c.has(O.reg[ft])&&c.has(O.reg[ot]))){if(t){let Ht=0;for(let oe=0;oe<4;oe++)L.has(O.jo[ct*4+oe])&&(Ht+=O.we[ct*4+oe]);if(Ht<150)continue}g[q++]=k+ct,g[q++]=k+ft,g[q++]=k+ot}}k+=O.n}let J=new ke,P=(F,O,$,lt=!1)=>J.setAttribute(F,new Te(O,$,lt));return P("position",u,3),P("aBind",f,3),P("normal",p,3,!0),P("color",_.col,3),P("aCol2",_.col2,3),P("aAux",_.aux,4),P("skinIndex",v,4),P("skinWeight",m,4,!0),J.setIndex(new Te(g.subarray(0,q),1)),J.boundingSphere=new pi(ut(0,1,0),2),{g:J,P:r,leg:a,foot:o}}var c_=ut(1,0,0),h_=ut(0,1,0),Pc=ut(0,0,1),lm=new $t,zi=ut(),Ec=ut(),Ac=ut(),Xu=ut(),qu=ut(),ai=Kn(),Jn=Kn(),Rc=Kn();function Ic(n,t,e){return qu.crossVectors(n,t).normalize(),Xu.crossVectors(qu,n).normalize(),lm.makeBasis(n,Xu,qu),e.setFromRotationMatrix(lm)}var Xa=(n,t)=>Ic(n.normalize(),t,Kn()).invert(),Yu=ut(Ji,-Ji,0),$u=ut(-Ji,-Ji,0),Cc={L:Xa(Yu.clone(),zi.crossVectors(Yu,Pc).clone()),R:Xa($u.clone(),zi.crossVectors($u,Pc).clone())},u_=Xa(ut(0,-1,0),c_),d_={L:Xa(Yu.clone(),Pc),R:Xa($u.clone(),Pc)},Ue=new Di(0,0,0,"YXZ"),jn=class{constructor(t,e=!1){this.root=new ze,this.arms=e,this.mat=Cr(),this.ph=Math.random()*6,this.sp={cape:0,capeV:0,tail:0,tailV:0,side:0},this.t=Math.random()*9,this.sw=0,this.air=0,this.sl=0,this.mv=ut(),this.set(t)}set(t){if(this.arms){let c=t.body||{},h=(d,u)=>(c[d]??1)*u;t={...t,body:{...c,build:1,shoulders:.55,arms:h("arms",.62),armLen:1.3,hands:h("hands",.74)}}}this.cfg=t;let e=l_(t,this.arms),i=Ri.chars.bones;this.P=e.P.map(c=>ut(...c)),this.leg=e.leg,this.foot=e.foot,this.scale=this.arms?1:(t.body?.height??1)*r_,this.root.scale.setScalar(this.scale),this.mesh&&(this.root.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.skeleton.dispose());let s=this.bones=i.map(()=>new vr);i.forEach(([,c],h)=>{s[h].position.copy(this.P[h]),c>=0&&(s[c].add(s[h]),s[h].position.sub(this.P[c]))}),this.off=s.map(c=>c.position.clone()),this.par=i.map(c=>c[1]),this.id={},i.forEach((c,h)=>this.id[c[0]]=h),this.wq=s.map(Kn),this.wp=s.map(()=>ut());let r=this.P.map(c=>new $t().makeTranslation(-c.x,-c.y,-c.z)),a=this.mesh=new ha(e.g,this.mat);a.frustumCulled=!this.arms,a.add(s[0]),a.bind(new ua(s,r),new $t),a.boundingSphere=new pi(ut(0,1,0),2.2),this.root.add(a);let o=this.id,l=(c,h)=>this.P[o[c]].distanceTo(this.P[o[h]]);this.L={ua:l("uarmL","farmL"),fa:l("farmL","handL"),ul:l("ulegL","llegL"),ll:l("llegL","footL")},this.hand=t.body?.hands??1,this.hipY=this.P[o.hips].y,this.up=this.P[o.uarmL].y/1.415,this.wide=Math.max(1,this.P[o.uarmL].x/.235)}w(t,e){let i=this.id[t];this.wq[i].copy(e),this.place(i)}place(t){let e=this.par[t];e>=0&&this.wp[t].copy(this.off[t]).applyQuaternion(this.wq[e]).add(this.wp[e])}rel(t,e){let i=this.id[t],s=this.par[i];this.wq[i].copy(this.wq[s]).multiply(e),this.place(i)}limb(t,e,i,s,r,a,o,l){let c=this.wp[this.id[t]];zi.subVectors(s,c);let h=zi.length(),d=(a+o)*.999;h=Bs(h,Math.abs(a-o)+.02,d),zi.normalize(),Ec.copy(r).addScaledVector(zi,-r.dot(zi)).normalize();let u=(a*a+h*h-o*o)/(2*a*h),f=Math.sqrt(Math.max(0,1-u*u));Ac.crossVectors(Ec,zi).normalize();let p=ut().copy(zi).multiplyScalar(u).addScaledVector(Ec,f),v=ut().copy(c).addScaledVector(p,a),m=ut().copy(c).addScaledVector(zi,h),g=m.clone().sub(v).normalize(),_=Ac.clone();this.w(t,Ic(p,_,ai).multiply(l)),this.w(e,Ic(g,_,ai).multiply(l)),this.place(this.id[i])}grip(t,e,i,s){let r=t==="L",a=zi.copy(i).normalize(),o=Ec.copy(s);Ic(a,o,Jn).multiply(d_[t]);let l=Jn.clone(),c=ut(r?-Ji:Ji,-Ji,0).applyQuaternion(l),h=ut().copy(e).addScaledVector(a.clone(),-.088*this.hand).addScaledVector(c,-.036*this.hand),d=ut(r?.55:-.55,-.8,-.35);this.pole&&d.applyQuaternion(this.pole),this.limb("uarm"+t,"farm"+t,"hand"+t,h,d,this.L.ua,this.L.fa,Cc[t]),this.w("hand"+t,l)}holdWeapon(t,e,i,s=1){let r=ut(0,0,1).applyQuaternion(e),a=ut(0,1,0).applyQuaternion(e),o=ut(1,0,0).applyQuaternion(e);if(i.melee||i.util?this.grip("R",t,o.clone().multiplyScalar(.75).addScaledVector(r,.65),a):this.grip("R",t,r.clone().addScaledVector(o,.12),a.clone().addScaledVector(r,-.18)),i.fore&&s>.5){let l=ut(...i.fore).applyQuaternion(e).add(t);return i.pistol?this.grip("L",l.addScaledVector(o,.012),r.clone().addScaledVector(o,-.55),a):this.grip("L",l,o.clone().multiplyScalar(-1).addScaledVector(r,.45).addScaledVector(a,i.vert?0:.1),i.vert?a:r.clone().addScaledVector(a,.1)),!0}return!1}hang(t,e=.22,i=.1,s=.35){let r=t==="L"?1:-1,a=this.wq[this.id.chest],o=this.wp[this.id["uarm"+t]],l=this.L.ua+this.L.fa,c=ut(r*Math.sin(e)*l,-Math.cos(e)*l*(1-s*.12),i*l+s*.1).applyQuaternion(a).add(o);this.limb("uarm"+t,"farm"+t,"hand"+t,c,Ac.set(r*.5,0,-1).applyQuaternion(a).clone(),this.L.ua,this.L.fa,Cc[t]),this.wq[this.id["hand"+t]].copy(this.wq[this.id["farm"+t]])}flush(){for(let t=0;t<this.bones.length;t++){let e=this.par[t],i=this.bones[t];e<0?(i.position.copy(this.wp[t]),i.quaternion.copy(this.wq[t])):i.quaternion.copy(ai.copy(this.wq[e]).invert().multiply(this.wq[t]))}}update(t,e){this.t+=e;let i=this.id,s=this.t,r=Math.hypot(t.vx||0,t.vz||0)/this.scale,a=1-Math.exp(-e*12);this.sw=Zi(this.sw,Math.min(1,r/5),a),this.air=Zi(this.air,t.ground===!1?1:0,1-Math.exp(-e*14)),this.sl=Zi(this.sl,t.slide?1:0,1-Math.exp(-e*14)),r>.3&&this.mv.lerp(zi.set((t.vx||0)/r/this.scale,0,(t.vz||0)/r/this.scale),a);let o=this.sw,l=Math.min(.46,.1+r*.055)*(this.leg/.845),c=t.dead||0;this.ph+=Math.min(r*Math.PI/(2*l+.02),19)*e*(r>.3?1:0);let h=t.emote?f_[t.emote](s,this):null,d=Math.sin(s*1.9)*.006,u=this.hipY,f=this.mv.z<-.3?-1:1,p=u-.055*o-.012+Math.abs(Math.sin(this.ph))*.05*o+d*(1-o)-this.sl*(u-.36)+this.air*.02,v=Math.sin(s*.8)*.008*(1-o),m=Math.atan2(this.mv.x*f,Math.max(.25,Math.abs(this.mv.z)))*.55*o,g=Kn().setFromEuler(Ue.set(.1*o*this.mv.z-.55*this.sl,m+Math.sin(this.ph)*.1*o,-this.mv.x*.05*o));this.wp[0].set(v,p,this.P[0].z-.05*this.sl),h?.hip&&(this.wp[0].add(h.hip),h.hr&&g.multiply(Jn.setFromEuler(Ue.set(...h.hr))));let _=c?0:h?.spin||0;if(c){let P=1-(1-c)**2;this.wp[0].y=Zi(p,.14,P),this.wp[0].z-=.35*P,g.multiply(Jn.setFromEuler(Ue.set(-1.45*P,.3*P,.15*P)))}this.wq[0].copy(g);let w=(t.pitch||0)*(1-c),M=h?0:1,A=-m*.95+(t.weapon&&!t.W?.melee&&M?-.18:0),T=h?.sp||[0,0,0];this.rel("spine",ai.setFromEuler(Ue.set(-w*.28+.05*o+.3*this.sl+T[0]*.5,A*.5-Math.sin(this.ph)*.1*o+T[1]*.5,T[2]*.5))),this.rel("chest",ai.setFromEuler(Ue.set(-w*.34+.28*this.sl+Math.sin(s*1.9)*.012+T[0]*.5,A*.5-Math.sin(this.ph)*.06*o+T[1]*.5,T[2]*.5)));let x=h?.hd||[0,0,0],E=t.look||[0,0];Rc.setFromEuler(Ue.set(-w*.85+x[0]-E[1]-(c?1.3*c:0),x[1]+E[0],x[2])),c&&Rc.premultiply(g),this.rel("neck",Kn()),this.wq[i.neck].slerp(Rc,.5),this.place(i.head),this.w("head",Rc),this.rel("clavL",ai.identity()),this.rel("clavR",ai.identity()),this.place(i.uarmL),this.place(i.uarmR);for(let P of["L","R"]){let F=P==="L"?1:-1;this.place(i["uleg"+P]);let O=this.wp[i["uleg"+P]],$=this.ph+(F>0?0:Math.PI),lt=Math.cos($)*l*o,_t=Math.max(0,Math.sin($)*-1),Ft=.5+.5*o,Z=0,it=ut(this.P[i["foot"+P]].x*(1.12-.12*o)+this.mv.x*lt,this.foot+_t*.2*o*Math.min(1,r/4),.02+this.mv.z*lt+(1-o)*F*.022);if(Z=(_t*.7*(f>0?1:.3)-Math.max(0,-Math.cos($))*.3)*o,this.air>.01){let ct=this.air,ft=t.vy>0?1:.6;it.lerp(ut(O.x+F*.03,O.y-this.leg*(F>0?.62:.82)*(1.1-.15*ft),F>0?.24:-.14),ct),Z=Zi(Z,F>0?.2:.7,ct)}this.sl>.01&&(it.lerp(F>0?ut(.14,this.foot+.05,.74):ut(-.2,this.foot,.22),this.sl),Z=Zi(Z,F>0?-.5:0,this.sl)),h?.feet&&it.add(h.feet[F>0?0:1]),c&&(it.lerp(ut(F*.2,.1,.55+F*.08),c),Z=Zi(Z,-.9,c)),this.limb("uleg"+P,"lleg"+P,"foot"+P,it,Ac.set(F*.12,0,1).applyQuaternion(this.wq[0]).clone(),this.L.ul,this.L.ll,u_),this.w("foot"+P,ai.setFromEuler(Ue.set(Z,(h?.toe??.12)*F+m*.4,0)))}this.pole=null;let N=t.W;if(h||!t.weapon||c>.15){t.weapon&&(t.weapon.visible=!1);for(let P of["L","R"]){let F=h?.[P];F&&!c?(this.limb("uarm"+P,"farm"+P,"hand"+P,F.p.clone().multiply(Xu.set(this.wide,this.up,1)),F.pole||ut(P==="L"?.6:-.6,-.6,-.6),this.L.ua,this.L.fa,Cc[P]),F.q?this.w("hand"+P,F.q):this.wq[i["hand"+P]].copy(this.wq[i["farm"+P]])):this.hang(P,c?.9:.2+.04*Math.sin(s*1.3),(P==="L"?-1:1)*Math.cos(this.ph)*.5*o,c?0:.5+o)}}else{let P=this.weaponPose(t);if(t.weapon.visible=!0,t.weapon.position.copy(P.p),t.weapon.quaternion.copy(P.q),!this.holdWeapon(P.p,P.q,N,t.reload?this.magHand(t):1)){if(t.reload&&N.mag)this.reloadHand(t,P);else if(N.melee||N.util){let F=ut(.2,.02,.3).applyQuaternion(P.a).add(this.wp[i.chest]);this.limb("uarmL","farmL","handL",F,ut(.7,-.6,-.3),this.L.ua,this.L.fa,Cc.L),this.wq[i.handL].copy(this.wq[i.farmL])}}}let R=this.sp,U=Bs((t.vz||0)*.13+Math.abs(t.vx||0)*.04-(t.vy||0)*.07+this.sl*.3,-.35,1.35);R.capeV+=((U-R.cape)*60-R.capeV*9)*e,R.cape+=R.capeV*e,R.side=Zi(R.side,Bs(-(t.vx||0)*.05-(t.turn||0)*.06,-.6,.6),1-Math.exp(-e*6));let B=Math.sin(s*5+1)*.05*(.4+o),L=(P,F=0)=>ai.setFromEuler(Ue.set(P,0,F)),k=Math.max(-.04,R.cape);this.rel("cape0",L(k*.55+B*.4,R.side*.4)),this.rel("cape1",L(k*.3+Math.sin(s*4)*.05*(.4+o),R.side*.3)),this.rel("cape2",L(k*.2+Math.sin(s*4-1)*.08*(.4+o),R.side*.3)),this.rel("hairb",L(Bs(k*.5,-.1,.7)+B*.5,R.side*.5));let q=Math.sin(s*2.1)*.22;this.rel("tail0",ai.setFromEuler(Ue.set(-R.cape*.3+.05,q*.6+R.side,0))),this.rel("tail1",ai.setFromEuler(Ue.set(-R.cape*.15,q+R.side,0))),this.rel("tail2",ai.setFromEuler(Ue.set(.05,q*1.2*Math.cos(s*2.1-.8)+R.side,0)));let J=this.air>.5?Math.sin(s*17)*.55:Math.sin(s*1.7)*.07-.05-.18*o;if(this.rel("wingL",ai.setFromEuler(Ue.set(0,.1+J*.45,J*.8))),this.rel("wingR",ai.setFromEuler(Ue.set(0,-.1-J*.45,-J*.8))),_){ai.setFromAxisAngle(h_,_);for(let P=0;P<this.wq.length;P++)this.wq[P].premultiply(ai),this.wp[P].applyQuaternion(ai)}this.flush()}magHand(t){return t.reload<.12||t.reload>.88?1:0}reloadHand(t,e){let i=t.reload,s=t.W,r=ut(...s.mag).applyQuaternion(e.q).add(e.p),a=ut(.18,-.22,.1).applyQuaternion(e.a||e.q).add(this.arms?e.p:this.wp[this.id.chest]),o=i<.3?(i-.12)/.18:i<.5?1-(i-.3)/.2:i<.75?(i-.5)/.25:1,l=i<.3?1:0,c=a.lerp(r,l?1-Bs((i-.22)/.1,0,1):Bs((i-.5)/.22,0,1));this.grip("L",c,ut(-1,.3,.2).applyQuaternion(e.q),ut(0,0,1).applyQuaternion(e.q))}weaponPose(t){let e=t.W,i=Kn().setFromEuler(Ue.set(-(t.pitch||0),0,0)),s=this.wp[this.id.chest],r=this.wp[this.id.uarmR],a=t.kick||0,o=this.sw,l,c=Kn(),h=1-(t.raise??1),d=(this.L.ua+this.L.fa)/.53;if(e.melee){l=ut(-.25,.02,.3);let f=t.swing||0;c.setFromEuler(Ue.set(.45,.1,.15)),f>0&&Zu(e,f,l,c)}else if(e.util){l=ut(-.22,.06,.3);let f=t.swing||0;f>0&&(l.y+=Math.sin(f*3.1)*.28,l.z+=f<.5?-.35*f*2:(f-.5)*1.1-.35)}else e.pistol?l=ut(-.055,.13,.47):e.shoulder?l=ut(-.185,.11,.2):l=ut(-.125,.085,.335+(e.short?.05:0));if(t.menu&&(e.melee?c.setFromEuler(Ue.set(.25,0,.2)):e.util||(l=ut(-.16,-.12,.25),c.setFromEuler(Ue.set(e.pistol?.7:.42,.85,-.25)),e.pistol&&l.set(-.15,-.12,.24),e.shoulder&&(l.set(-.17,.1,.2),c.setFromEuler(Ue.set(-.35,.1,0))))),l.multiplyScalar(d),l.y+=Math.sin(this.ph*2)*.01*o,l.z-=a*.06,h>0&&(l.y-=h*.25,c.multiply(Jn.setFromEuler(Ue.set(h*.9,0,0)))),t.reload){let f=Math.sin(Math.min(1,t.reload*1.02)*Math.PI);c.multiply(Jn.setFromEuler(Ue.set(-.35*f,.15*f,.45*f)))}return c.multiply(Jn.setFromEuler(Ue.set(-a*.1,0,0))),{p:l.clone().applyQuaternion(i).add(zi.set(0,r.y-.1,s.z)),q:i.clone().multiply(c),a:i}}dispose(){this.mesh.geometry.dispose(),this.mesh.skeleton.dispose(),this.mat.dispose()}};function Zu(n,t,e,i,s=0){let r=h=>h*h*(3-2*h),a=t<.25?r(t/.25):1,o=t<.25?0:t<.55?r((t-.25)/.3):1,l=t<.55?0:r((t-.55)/.45),c=(h,d,u)=>Zi(Zi(Zi(0,h,a),d,o),0,l)+u*0;n.stab?(e.z+=c(-.12,.38,0),e.x+=c(-.04,.14,0),i.multiply(Jn.setFromEuler(Ue.set(c(.2,1.25,0),0,c(0,.15,0))))):(e.x+=c(-.12,.3,0),e.y+=c(.24,-.18,0),e.z+=c(-.08,.16,0),i.multiply(Jn.setFromEuler(Ue.set(c(-.8,1.35,0),c(-.3,.9,0),c(-.5,.8,0)))))}var Me=(n,t,e,i)=>({p:ut(n,t,e),pole:i}),f_={saluto:n=>({R:Me(-.42+Math.sin(n*9)*.09,1.78,.16,ut(-1,-.4,-.1)),sp:[0,0,.06],hd:[0,0,-.1]}),ballo:n=>{let t=Math.sin(n*6.4),e=Math.sin(n*12.8);return{hip:ut(t*.08,-.05+Math.abs(e)*-.035,0),hr:[0,t*.25,t*.08],sp:[0,-t*.5,-t*.12],hd:[e*.06,t*.15,0],L:Me(.3-t*.22,1.18+t*.3,.3),R:Me(-.3-t*.22,1.18-t*.3,.3),feet:[ut(0,Math.max(0,t)*.09,0),ut(0,Math.max(0,-t)*.09,0)]}},muscoli:n=>{let t=.5+.5*Math.sin(n*3);return{L:Me(.4,1.66+t*.03,.02+t*.05,ut(1,.1,-.1)),R:Me(-.4,1.66+t*.03,.02+t*.05,ut(-1,.1,-.1)),sp:[-.1,Math.sin(n*1.5)*.25,0],hd:[-.05,Math.sin(n*1.5)*.3,0],hip:ut(0,-.03*t,0)}},inchino:n=>{let t=Math.max(0,Math.sin(n*1.6));return{sp:[t*1.1,0,0],hd:[t*.9,0,0],hip:ut(0,-.03*t,-.1*t),R:Me(-.02-.3*(1-t),1.12-.06*t,.24+.22*t),L:Me(.5,1.05+.12*t,-.2*t)}},robot:n=>{let t=Math.floor(n*3.2),e=[[.35,1.35,.3],[.4,1,.25],[.3,1.62,.15],[.48,1.28,.1]],i=e[t%4],s=e[(t+2)%4],r=[-.3,.3,0,.2][t%4];return{L:Me(...i),R:Me(-s[0],s[1],s[2]),sp:[0,r,0],hd:[0,-r*1.8,[.15,0,-.15,0][t%4]],hip:ut(0,-.03,0)}},vittoria:n=>{let t=Math.abs(Math.sin(n*5));return{hip:ut(0,t*.16-.06,0),feet:[ut(0,t*.13,0),ut(0,t*.13,0)],L:Me(.34,1.98+t*.1,.05,ut(1,0,-.3)),R:Me(-.34,1.98+t*.1,.05,ut(-1,0,-.3)),hd:[-.2,0,0]}},braccia:n=>({L:Me(-.12,1.26,.27,ut(.8,-.7,.1)),R:Me(.12,1.22,.24,ut(-.8,-.7,.1)),sp:[-.06,0,0],hd:[0,Math.sin(n*.7)*.15,0],hip:ut(.03,0,0)}),twist:n=>{let t=Math.sin(n*7);return{hip:ut(0,-.12+Math.sin(n*3.5)*.05,0),hr:[0,t*.55,0],sp:[.12,-t*.9,0],L:Me(.28+t*.1,1.15,.28-t*.16),R:Me(-.28+t*.1,1.15,.28+t*.16),toe:.1+t*.5,hd:[0,t*.2,0]}},touch:n=>{let t=n*4.4,e=Math.sin(t),i=Math.floor(t/Math.PI)%8,s=Math.abs(Math.sin(t)),r=Math.sin(t/2),a=i<4,o=a&&i%2===0,l=a&&i%2===1;return{hip:ut(r*.07,-.03-s*.025,0),hr:[0,r*.18,r*.1],sp:[0,-r*.22,-r*.14],hd:[.05,r*.25,-r*.16],L:a?o?Me(-.2,1.33+s*.05,.27,ut(.8,-.5,.3)):Me(.4,1.1,.22):Me(.2+e*.1,1.5-(i-4)*.12,.36,ut(.9,-.3,0)),R:a?l?Me(.2,1.33+s*.05,.27,ut(-.8,-.5,.3)):Me(-.4,1.1,.22):Me(-.2+e*.1,1.5-(i-4)*.12,.36,ut(-.9,-.3,0)),feet:[ut(0,Math.max(0,r)*.05,0),ut(0,Math.max(0,-r)*.05,0)]}},gnarly:n=>{let t=n*3.6,e=Math.floor(t),i=Math.min(1,(t-e)*4.5),s=i*i*(3-2*i),r=[[.44,1.62,.1,.2,-.22],[.18,1.02,.42,-.45,.1],[.48,1.18,.05,.5,.24],[.22,1.72,.22,-.15,-.12]],a=r[(e+3)%4],o=r[e%4],l=f=>a[f]+(o[f]-a[f])*s,c=r[(e+1)%4],h=r[(e+2)%4],d=f=>c[f]+(h[f]-c[f])*s,u=Math.max(0,Math.sin((t-e)*Math.PI));return{hip:ut(l(4)*.35,-.13+u*.05,0),hr:[.06,l(3)*.5,l(4)*.5],sp:[.2-u*.22,-l(3)*.7,-l(4)],hd:[-.12+u*.25,l(3)*.6,l(4)*.8],L:Me(l(0),l(1),l(2)),R:Me(-d(0),d(1),d(2)),feet:[ut(.07,e%2?0:u*.16,.02),ut(-.07,e%2?u*.16:0,.02)],toe:.35}},gabriela:n=>{let t=n*5.2,e=Math.sin(t),i=Math.cos(t),s=n%6/6,r=Math.min(1,Math.max(0,Math.sin(s*6.283)*2.2+.5)),a=Math.sin(n*3.1);return{hip:ut(e*.1,-.05-Math.abs(i)*.02,i*.02),hr:[0,i*.28,e*.17],sp:[-.08,-i*.3,-e*.24],hd:[-.1,.3*(r*2-1),.1*e],L:Me(.42-r*.3,1.02+r*.92,.2-r*.12+a*.04,ut(1,.1,-.2)),R:Me(-.12-r*.3,1.94-r*.92,.08+r*.12-a*.04,ut(-1,.1,-.2)),feet:[ut(0,Math.max(0,e)*.05,-.03*i),ut(0,Math.max(0,-e)*.05,.03*i)],toe:.22+.1*i}},pinkyup:n=>{let t=n%4.2,e=n*7.5,i=Math.abs(Math.sin(e/2)),s=t>2.8?(t-2.8)/1.4:0,r=s*s*(3-2*s)*Math.PI*2,a=Math.sin(e/2);return{spin:r,hip:ut(a*.04,-.07+i*.07,0),hr:[0,0,a*.06],sp:[.02,s?0:.22*a,-.08*a],hd:[-.1,s?0:-.25,.12],R:Me(-.3,1.8+i*.06,.16,ut(-1,-.1,0)),L:s?Me(.3,1.8,.1,ut(1,0,-.2)):Me(.3,1.08+i*.05,.1,ut(1,0,-.6)),feet:[ut(0,Math.max(0,a)*.12,0),ut(0,Math.max(0,-a)*.12,0)]}}};function Qn(n,t=0){let e=n.map(p=>[rc("weapons",p.name),p]).filter(p=>p[0]),i=0,s=0;for(let[p]of e)i+=p.n,s+=p.idx.length;if(!i)return null;let r=new Float32Array(i*3),a=new Int8Array(i*3),o=new Uint16Array(s),l={col:new Float32Array(i*3),col2:new Float32Array(i*3),aux:new Float32Array(i*4)},c=t&&new Int8Array(i*3),h=0,d=0;for(let[p,v]of e){let[m,g,_]=v.p||[0,0,0];for(let w=0;w<p.n;w++)r[(h+w)*3]=p.pos[w*3]*p.scale+m,r[(h+w)*3+1]=p.pos[w*3+1]*p.scale+g,r[(h+w)*3+2]=p.pos[w*3+2]*p.scale+_;a.set(p.nor,h*3),c&&p.sn&&c.set(p.sn,h*3),hc(l,h,p,Ri.weapons.zones,v.st,{});for(let w of p.idx)o[d++]=h+w;h+=p.n}let u=new ke,f=(p,v,m,g=!1)=>u.setAttribute(p,new Te(v,m,g));return f("position",r,3),f("aBind",r,3),f("normal",a,3,!0),f("color",l.col,3),f("aCol2",l.col2,3),f("aAux",l.aux,4),c&&f("aSn",c,3,!0),u.setIndex(new Te(o,1)),u.computeBoundingSphere(),u}var Ju={},p_=n=>{if(Ju[n])return Ju[n];let t=Ju[n]=new mi({color:"#07060c",side:je});return t.onBeforeCompile=e=>{e.uniforms.uInk={value:n},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aSn; uniform float uInk;`).replace("#include <begin_vertex>","vec3 transformed=position+aSn*min(.004,-(modelViewMatrix*vec4(position,1.)).z*uInk/projectionMatrix[1][1]);")},t.customProgramCacheKey=()=>"ink",t};function ys(n,t=0){let e=Lt[n.w],i=Ri.weapons.pieces[n.w],s=n.skin,r=n.att||{},a=new ze,o=Cr(),l=t&&p_(t);o.u.uPS.value=2.6;let c=[{name:n.w,st:s}],h=[...i.muzzle||[0,0,.1]],d=i.sight?i.sight[0]+.022:.1,u=i.sight?i.sight[1]:0,f=i.scope&&!r.sight?i.scope:r.sight&&"acc_"+r.sight;f&&i.sight&&(c.push({name:f,st:s,p:[0,i.sight[0]-.006,i.sight[1]]}),d=i.sight[0]-.006+Ri.weapons.pieces[f].sy);let p=r.barrel&&"acc_"+r.barrel;p&&i.muzzle&&(c.push({name:p,st:s,p:h}),h[2]+=Ri.weapons.pieces[p].len),r.under&&i.under?.[1]&&c.push({name:"acc_"+r.under,st:s,p:[0,i.under[0],i.under[1]]});let v=w=>{let M=Qn(w,t);if(!M)return null;let A=new ae(M,o);return l&&A.add(new ae(M,l)),a.add(A),A};a.main=v(c),a.mag=v([{name:n.w+"_mag",st:s},...r.mag==="esteso"&&i.mag?.[1]!==void 0&&e.boxMag?[{name:"acc_caricatore",st:s,p:e.boxMag}]:[]]),a.mov=v([{name:n.w+"_mov",st:s}]),r.mag==="esteso"&&!Ri.weapons.pieces[n.w+"_mag"]&&a.mag&&(a.mag.visible=!1);let m=Ri.weapons.pieces[n.w+"_fx"];if(a.fold=0,m){let w=v([{name:n.w+"_fx",st:s}]);a.updateMatrixWorld=function(M){let A=Ci.value,T=Math.max(.001,1-this.fold);w.position.set(m.fx[0],m.fx[1]+Math.sin(A*2.1)*m.bob,m.fx[2]-(1-T)*.06),w.rotation[m.ax]=A*m.sp,w.scale.setScalar(T),ze.prototype.updateMatrixWorld.call(this,M)}}let g=i.fore,_=r.under==="impugnatura"&&i.under?.[1];return _&&(g=[0,i.under[0]-.045,i.under[1]]),a.W={melee:!!i.melee,util:!!i.util,stab:!!e.stab,pistol:e.slot===1,shoulder:!!e.shoulder,short:!!e.short,fore:g,vert:_,mag:i.mag,muzzle:h,sight:d,sz:u,scope:f},a.mat=o,a.dispose=()=>{a.children.forEach(w=>w.geometry.dispose()),o.dispose()},a}var Ie=Math.random,Lc=n=>{for(;n>Math.PI;)n-=6.28319;for(;n<-Math.PI;)n+=6.28319;return n},Ya=class{constructor(t,e,i){this.f=t,this.g=e,this.D=Oi[i],this.sk=.8+Ie()*.4,this.i={mx:0,mz:0,jump:!1,slide:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1},this.reset(),this.agg=Ie()}reset(){this.t=null,this.see=0,this.path=null,this.pi=0,this.th=Ie()*.2,this.mem=null,this.ex=this.ey=0,this.tx=this.ty=0,this.st=1,this.stT=0,this.stuck=0,this.lx=0,this.lz=0,this.goalT=0,this.wait=0,this.sw=0,this.burstT=0}visible(t){let e=this.f,i=this.g,s=t.x-e.x,r=t.z-e.z,a=Math.hypot(s,r);if(a>60||Math.abs(Lc(Math.atan2(s,r)-e.yaw))>1.15&&a>4&&e.lastHurt?.by!==t||i.smoked(e,t))return 0;let l={x:e.x,y:e.y+e.eye,z:e.z};return i.world.los(l,{x:t.x,y:t.y+t.eye,z:t.z})?2:i.world.los(l,{x:t.x,y:t.y+.9,z:t.z})?1:0}pick(){let t=this.f,e=null,i=1e9;for(let s of this.g.fighters){if(!this.g.foe(t,s)||!s.alive||s.protect>0||!this.visible(s))continue;let a=Math.hypot(s.x-t.x,s.z-t.z);s===this.t&&(a*=.65),t.lastHurt&&t.lastHurt.by===s&&this.g.time-t.lastHurt.t<3&&(a*=.5),s.hp<60&&(a*=.8),a<i&&(i=a,e=s)}e!==this.t&&(this.see=0,this.t&&!e&&(this.mem={x:this.t.x,y:this.t.y,z:this.t.z,t:this.g.time,v:this.t}),this.t=e,e&&(this.ex=(Ie()-.5)*2,this.ey=(Ie()-.5)*1.4))}goto(t,e,i){let s=this.g.nav,r=this.f,a=s.path(s.nearest(r.x,r.y,r.z),s.nearest(t,e,i),.7);a?(this.path=a,this.pi=Math.min(1,a.length-1)):this.path=null,this.goalT=this.g.time}goal(){let t=this.f,e=this.g;if(t.hp<65){let s=null,r=1e9;for(let a of e.medkits)if(a.on){let o=Math.hypot(a.x-t.x,a.z-t.z)+Math.abs(a.y-t.y)*3;o<r&&(r=o,s=a)}if(s&&r<40)return this.goto(s.x,s.y,s.z)}if(this.mem&&e.time-this.mem.t<6){let s=this.mem;return this.mem=null,this.goto(s.x,s.y,s.z)}if(Ie()<.62){let s=e.fighters.filter(a=>e.foe(t,a)&&a.alive),r=s[Math.floor(Ie()*s.length)];if(r)return this.goto(r.x,r.y,r.z)}let i=e.map.spawns[Math.floor(Ie()*e.map.spawns.length)];this.goto(...i)}think(){let t=this.f,e=this.i,i=this.g;this.pick();let s=this.t,r=t.items;if(s){let a=Math.hypot(s.x-t.x,s.z-t.z),o=r[0],l=r[1],c=t.cur,h=u=>r[u].ammo>0||r[u].s.slot===2,d=o.s.fall[1]<24?a<13?0:1:o.s.scoped||o.s.id==="lince"?a>9?0:1:0;if(c=h(d)?d:h(1-d)?1-d:t.cur,(a<2.9&&(!h(t.cur)||Ie()<.22*this.agg)||t.cur===2&&a<3.4&&Ie()<.8)&&(c=2),c!==t.cur&&this.sw<=0&&(e.slot=c,this.sw=.9),this.stT<=0&&(this.st=Ie()<.5?-1:1,Ie()<.18&&(this.st=0),this.stT=.35+Ie()*.8,Ie()<.16*this.D.burst+.04&&t.ground&&(e.jump=!0),Ie()<.16*this.D.burst&&a<16&&(e.slide=!0)),t.utilCd<=0&&!t.throwT){let u=r[3].s;(u.self?u.self.heal?t.hp<75:Ie()<.05:a>6&&a<20&&Ie()<.05+.05*this.D.burst)&&(e.util=!0)}}else if(t.items[3].s.self?.heal&&t.hp<90&&t.utilCd<=0)e.util=!0;else{let a=r[t.cur];a.s.slot<2&&a.ammo<a.s.mag*.5&&!t.reloadT?e.reload=!0:t.cur===1&&r[0].ammo>0&&this.sw<=0&&(e.slot=0,this.sw=1)}if(!s&&(!this.path||i.time-this.goalT>14)&&this.goal(),s&&(!this.path||i.time-this.goalT>1.6)){let a=Math.hypot(s.x-t.x,s.z-t.z),o=r[t.cur].s,l=o.slot===2?0:o.fall[1]<24?5:o.scoped?26:13;a>l*1.25||this.visible(s)<2||Math.abs(s.y-t.y)>2?this.goto(s.x,s.y,s.z):this.path=null}}update(t){let e=this.f,i=this.g,s=this.i,r=this.D;s.jump=s.slide=s.reload=s.util=!1,s.slot=-1,this.stT-=t,this.sw-=t,this.th-=t,this.th<=0&&(this.think(),this.th=.13+Ie()*.1);let a=0,o=0,l=e.yaw,c=0,h=this.t&&this.t.alive?this.t:null;if(this.path){let g=this.path[this.pi];if(g&&Math.hypot(g.x-e.x,g.z-e.z)<.55&&Math.abs(g.y-e.y)<1.3&&(this.pi++,g=this.path[this.pi]),!g)this.path=null;else{let _=g.x-e.x,w=g.z-e.z;if(g.k===2&&e.y>g.y+.8){let T=this.path[this.pi-1]||g,x=g.x-T.x,E=g.z-T.z,N=Math.hypot(x,E);N<.1&&(x=this.dx||1,E=this.dz||0,N=1),_+=x/N*.9,w+=E/N*.9,this.dx=x/N,this.dz=E/N}let M=Math.hypot(_,w)||1;a=_/M,o=w/M,g.k===1&&e.ground&&g.y>e.y+.45&&M<1.15&&(s.jump=!0);let A=this.path[Math.min(this.path.length-1,this.pi+3)];l=Math.atan2(A.x-e.x,A.z-e.z),Math.hypot(A.x-e.x,A.z-e.z)<.4&&(l=e.yaw),c=Math.max(-.4,Math.min(.4,(A.y-e.y)*.12)),!h&&e.ground&&Ie()<t*.35&&this.path.length-this.pi>8&&(s.slide=!0),!h&&e.ground&&Ie()<t*.2&&(s.jump=!0)}this.stuck=Math.hypot(e.x-this.lx,e.z-this.lz)<1.4*t?this.stuck+t:Math.max(0,this.stuck-t*2),this.stuck>.45&&(s.jump=!0,this.stuck>1.1&&(this.path=null,this.stuck=0,this.goal()))}if(this.lx=e.x,this.lz=e.z,h){this.see+=t;let g=e.items[e.cur].s,_=Math.hypot(h.x-e.x,h.z-e.z),w=r.err*this.sk,M=g.proj?_/g.proj.speed:.03;this.tx+=(this.ex-this.tx)*t*2.2,this.ty+=(this.ey-this.ty)*t*2.2,Ie()<t*1.5&&(this.ex=(Ie()+Ie()-1)*1.5,this.ey=Ie()+Ie()-1);let A=1+1.4*Math.exp(-this.see*1.6)+Math.min(1,Math.hypot(h.vx,h.vz)*.05),T=h.x+h.vx*M-e.x,x=h.z+h.vz*M-e.z,E=h.y+(g.proj?.r>3?.3:r.err<2&&this.sk<1?h.eye-.02:1.15)-e.y-e.eye+(g.proj?.grav?g.proj.grav*M*M*.5:0);l=Math.atan2(T,x)+this.tx*w*A*.0175,c=Math.atan2(E,_)+this.ty*w*A*.0175;let N=Math.abs(Lc(Math.atan2(T,x)-e.yaw)),R=Math.max(.05,Math.atan2(g.slot===2?1.2:.55,_)),U=this.see>r.react*this.sk&&N<R&&!i.smoked(e,h);if(this.burstT-=t,this.burstT<-(.5+r.burst*1.2)&&(this.burstT=.1+(1-r.burst)*.5),s.fire=g.slot===2?_<g.reach+.3&&N<.6:U&&(this.burstT<=0||_<7),s.ads=g.slot<2&&_>12,g.scoped&&e.ads<.85&&(s.fire=!1),e.items[e.cur].ammo<=0&&g.slot<2&&(s.reload=!0),g.slot===2){let B=_||1;a=(h.x-e.x)/B,o=(h.z-e.z)/B}else if(this.path)a+=Math.cos(e.yaw)*this.st*.5,o-=Math.sin(e.yaw)*this.st*.5;else{let B=Math.cos(e.yaw)*this.st,L=-Math.sin(e.yaw)*this.st,k=_<5&&g.fall[1]>24?-.7:_<9&&this.agg<.4?-.35:.12;a=B+Math.sin(e.yaw)*k,o=L+Math.cos(e.yaw)*k,i.world.ground(e.x+a*.9,e.z+o*.9,.2,e.y+.5)<e.y-1.4&&(a=-a,o=-o,this.st*=-1)}}else if(s.fire=!1,s.ads=!1,e.lastHurt&&i.time-e.lastHurt.t<.8&&e.lastHurt.by!==e&&e.lastHurt.by){let g=e.lastHurt.by;l=Math.atan2(g.x-e.x,g.z-e.z)}let d=Math.min(1,t*r.turn*(h?1.25:.9)),u=Lc(l-e.yaw),f=r.turn*1.1*t;e.yaw=Lc(e.yaw+Math.max(-f,Math.min(f,u*d*1.6))),e.pitch+=(c-e.pitch)*d;let p=Math.hypot(a,o);p>1&&(a/=p,o/=p);let v=Math.sin(e.yaw),m=Math.cos(e.yaw);return s.mz=a*v+o*m,s.mx=-a*m+o*v,s}};var Qu={};$m(Qu,{ear:()=>ju,init:()=>$a,music:()=>Za,play:()=>nt,setVol:()=>Fc,vol:()=>Hs});var ve,Dc,Uc,Ku,Or={x:0,z:0,yaw:0},Hs={sfx:.8,mus:.5};function $a(){if(ve){ve.state!=="running"&&ve.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ve=new n;let t=ve.createDynamicsCompressor();t.threshold.value=-14,t.connect(ve.destination),Dc=ve.createGain(),Dc.connect(t),Uc=ve.createGain(),Uc.connect(t),Ku=ve.createBuffer(1,ve.sampleRate*2,ve.sampleRate);let e=Ku.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;Fc()}function Fc(n=Hs.sfx,t=Hs.mus){Hs.sfx=n,Hs.mus=t,ve&&(Dc.gain.value=n,Uc.gain.value=t*.5)}var ju=(n,t,e)=>{Or.x=n,Or.z=t,Or.yaw=e};function m_(n,t=1){let e=ve.createGain(),i=e;if(n){let s=n.x-Or.x,r=n.z-Or.z,a=Math.hypot(s,r),o=t/(1+(a/9)**1.5);if(e.gain.value=o,o<.012)return null;if(ve.createStereoPanner){let l=ve.createStereoPanner(),c=Math.atan2(s,r)-Or.yaw;l.pan.value=a<1?0:-Math.sin(c)*.75*Math.min(1,a/6),e.connect(l),i=l}if(a>14){let l=ve.createBiquadFilter();l.type="lowpass",l.frequency.value=Math.max(700,9e3-a*170),i.connect(l),i=l}}else e.gain.value=t;return i.connect(Dc),e}function Ut(n,t,e,i,s,r,a="lowpass",o=.8){let l=ve.createBufferSource();l.buffer=Ku;let c=ve.createBiquadFilter(),h=ve.createGain();c.type=a,c.Q.value=o,c.frequency.setValueAtTime(i,t),c.frequency.exponentialRampToValueAtTime(Math.max(30,s),t+e),h.gain.setValueAtTime(r,t),h.gain.exponentialRampToValueAtTime(8e-4,t+e),l.connect(c).connect(h).connect(n),l.start(t,Math.random()*1.5),l.stop(t+e+.02)}function wt(n,t,e,i,s,r,a="sine"){let o=ve.createOscillator(),l=ve.createGain();o.type=a,o.frequency.setValueAtTime(i,t),o.frequency.exponentialRampToValueAtTime(Math.max(20,s),t+e),l.gain.setValueAtTime(r,t),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l).connect(n),o.start(t),o.stop(t+e+.02)}var hm={rifle:(n,t)=>{Ut(n,t,.13,5200,500,.75),wt(n,t,.09,190,55,.8,"triangle"),Ut(n,t,.03,7e3,5e3,.4,"highpass")},smg:(n,t)=>{Ut(n,t,.08,5600,900,.55),wt(n,t,.05,250,90,.5,"triangle")},heavy:(n,t)=>{Ut(n,t,.17,3600,300,.85),wt(n,t,.13,140,42,1,"triangle")},pistol:(n,t)=>{Ut(n,t,.1,6200,800,.6),wt(n,t,.07,260,80,.6,"triangle")},revolver:(n,t)=>{Ut(n,t,.26,4600,240,.95),wt(n,t,.16,170,40,1,"triangle")},shotgun:(n,t)=>{Ut(n,t,.32,3900,180,1.1),wt(n,t,.2,120,34,1.2,"triangle"),Ut(n,t+.34,.05,2600,1800,.3,"bandpass"),Ut(n,t+.46,.06,1900,1300,.3,"bandpass")},sniper:(n,t)=>{Ut(n,t,.55,5200,140,1.1),wt(n,t,.3,150,30,1.2,"triangle"),Ut(n,t+.5,.05,2400,1800,.22,"bandpass"),Ut(n,t+.66,.06,1800,1200,.22,"bandpass")},silent:(n,t)=>{Ut(n,t,.07,1700,420,.4),wt(n,t,.04,160,70,.25)},bow:(n,t)=>{wt(n,t,.22,320,90,.5,"sawtooth"),Ut(n,t,.16,2400,500,.4,"bandpass")},beam:(n,t)=>{wt(n,t,.085,940+Math.random()*60,720,.16,"sawtooth"),wt(n,t,.085,236,200,.22,"square")},rocket:(n,t)=>{Ut(n,t,.6,1500,200,.9),wt(n,t,.25,130,40,.9,"triangle")},flare:(n,t)=>{Ut(n,t,.5,3800,700,.5,"bandpass"),wt(n,t,.3,700,1500,.16)},zap:(n,t)=>{wt(n,t,.16,1900,240,.32,"sawtooth"),Ut(n,t,.12,7e3,3e3,.3,"highpass")},saw:(n,t)=>{wt(n,t,.22,880,1500,.22,"sawtooth"),Ut(n,t,.18,5200,2600,.4,"bandpass",3)},bubble:(n,t)=>{let e=420+Math.random()*260;wt(n,t,.09,e,e*2.1,.32)},pie:(n,t)=>{wt(n,t,.16,190,420,.5,"triangle"),Ut(n,t,.14,900,300,.5)},void:(n,t)=>{wt(n,t,.7,60,210,.7,"sawtooth"),wt(n,t,.7,900,120,.2),Ut(n,t,.6,300,1600,.4,"bandpass",2)},quack:(n,t)=>{wt(n,t,.11,620,380,.34,"sawtooth"),wt(n,t+.01,.1,930,560,.2,"square"),Ut(n,t,.07,4200,900,.4)},water:(n,t)=>Ut(n,t,.09,2600+Math.random()*900,1300,.22,"bandpass",.7),chirp:(n,t)=>{wt(n,t,.07,2300,3400,.2),wt(n,t+.05,.08,3300,2500,.16),Ut(n,t,.06,3e3,1200,.25,"bandpass")},ting:(n,t)=>{for(let e of[1900,2870,4100])wt(n,t,.22,e,e*.98,.12);Ut(n,t,.03,7e3,4e3,.25,"highpass")},pop:(n,t)=>{wt(n,t,.06,500,1400,.3),Ut(n,t,.03,5e3,3e3,.2,"highpass")},splat:(n,t)=>{Ut(n,t,.22,1500,180,.9),wt(n,t,.12,260,70,.5,"triangle")},crack:(n,t)=>{Ut(n,t,.12,6500,700,.9),wt(n,t,.06,300,80,.5,"triangle")},boing:(n,t)=>{wt(n,t,.16,170,520,.5,"triangle"),wt(n,t+.15,.26,460,260,.32,"triangle")},squeak:(n,t)=>{wt(n,t,.1,900,1700,.28),wt(n,t+.1,.12,1650,1e3,.24),Ut(n,t,.09,1200,250,.6)},tele:(n,t)=>{wt(n,t,.3,400,2200,.25),wt(n,t+.08,.35,2400,700,.18,"triangle")},swish:(n,t)=>Ut(n,t,.2,700,2600,.45,"bandpass",1.4),swishh:(n,t)=>Ut(n,t,.34,320,1500,.7,"bandpass",1.2),melee:(n,t)=>{Ut(n,t,.1,2200,300,.8),wt(n,t,.12,200,60,.8,"triangle")},pan:(n,t)=>{for(let e of[523,871,1310,1790])wt(n,t,.8,e,e*.99,.26);Ut(n,t,.05,5e3,2e3,.5)},boom:(n,t)=>{Ut(n,t,.9,1900,60,1.5),wt(n,t,.55,95,22,1.6,"triangle"),Ut(n,t+.05,.4,5e3,600,.3)},ice:(n,t)=>{for(let e=0;e<6;e++)wt(n,t+e*.025,.25,2100+Math.random()*2400,1500,.13);Ut(n,t,.3,6e3,2500,.5,"highpass")},fire:(n,t)=>Ut(n,t,.7,900,2600,.7,"bandpass",.5),smoke:(n,t)=>Ut(n,t,1.1,2600,500,.4,"bandpass",.4),bounce:(n,t)=>{wt(n,t,.05,620,380,.3,"triangle"),Ut(n,t,.03,3200,1800,.25)},hit:(n,t)=>{wt(n,t,.05,1150,900,.22,"square")},crit:(n,t)=>{wt(n,t,.09,1700,1500,.26,"square"),wt(n,t+.035,.13,2550,2400,.2)},kill:(n,t)=>{[660,880,1320].forEach((e,i)=>wt(n,t+i*.055,.18,e,e,.26,"triangle"))},hurt:(n,t)=>{Ut(n,t,.12,900,200,.7),wt(n,t,.12,150,70,.6,"triangle")},die:(n,t)=>{wt(n,t,.6,330,60,.5,"sawtooth"),Ut(n,t,.4,1200,150,.5)},reload1:(n,t)=>{Ut(n,t,.04,2600,1500,.35,"bandpass"),wt(n,t,.03,340,200,.2,"square")},reload2:(n,t)=>{Ut(n,t,.05,3400,1700,.45,"bandpass"),wt(n,t,.04,460,260,.22,"square")},empty:(n,t)=>wt(n,t,.03,900,700,.16,"square"),swap:(n,t)=>Ut(n,t,.09,1500,3200,.22,"bandpass"),step:(n,t)=>{Ut(n,t,.07,850,250,.3)},snow:(n,t)=>{Ut(n,t,.1,2600,900,.22,"bandpass",.7)},wood:(n,t)=>{wt(n,t,.06,170,100,.25,"triangle"),Ut(n,t,.05,900,300,.22)},jump:(n,t)=>Ut(n,t,.12,500,1300,.2,"bandpass"),land:(n,t)=>{Ut(n,t,.1,700,150,.45),wt(n,t,.08,110,50,.4)},slide:(n,t)=>Ut(n,t,.5,1700,500,.35,"bandpass",.5),heal:(n,t)=>{[523,659,784,1047].forEach((e,i)=>wt(n,t+i*.06,.25,e,e,.18,"sine"))},spawn:(n,t)=>{wt(n,t,.3,300,900,.2,"triangle")},drum:(n,t)=>{wt(n,t,.22,120,42,1.1,"triangle"),Ut(n,t,.08,900,200,.5)},rise:(n,t)=>{wt(n,t,.85,180,1250,.2,"triangle"),Ut(n,t,.85,400,5200,.3,"bandpass",2)},burst:(n,t)=>{Ut(n,t,.45,4200,300,.9),wt(n,t,.3,130,40,1,"triangle"),[784,1047,1319,1568].forEach((e,i)=>wt(n,t+.04+i*.05,.4,e,e,.14,"triangle"))},card:(n,t)=>{Ut(n,t,.08,2400,1200,.3,"bandpass"),wt(n,t+.03,.2,587,587,.2,"triangle")},rare:(n,t)=>{[659,880,1109].forEach((e,i)=>wt(n,t+i*.07,.35,e,e,.24,"triangle"))},epic:(n,t)=>{wt(n,t,.4,90,35,1,"triangle"),[523,659,784,1047,1319,1568].forEach((e,i)=>wt(n,t+i*.07,.6,e,e,.22,"triangle")),Ut(n,t+.3,.7,9e3,6e3,.12,"highpass")},ui:(n,t)=>wt(n,t,.045,720,880,.16,"triangle"),back:(n,t)=>wt(n,t,.06,620,430,.16,"triangle"),buy:(n,t)=>{[988,1319].forEach((e,i)=>wt(n,t+i*.07,.28,e,e,.2,"square"))},sell:(n,t)=>{[1319,1568,2093].forEach((e,i)=>wt(n,t+i*.05,.2,e,e,.16,"square"))},no:(n,t)=>{wt(n,t,.12,210,160,.3,"square")},tick:(n,t)=>wt(n,t,.1,660,660,.28,"square"),go:(n,t)=>{wt(n,t,.45,990,990,.32,"square"),wt(n,t,.45,1485,1485,.16,"square")},win:(n,t)=>{[523,659,784,1047,784,1047].forEach((e,i)=>wt(n,t+i*.13,.4,e,e,.25,"triangle"))},lose:(n,t)=>{[440,415,370,330].forEach((e,i)=>wt(n,t+i*.18,.4,e,e*.98,.25,"triangle"))}};function nt(n,t=null,e=1){if(!ve||ve.state!=="running"||!Hs.sfx||!hm[n])return;let i=m_(t,e);i&&hm[n](i,ve.currentTime+.002)}var Nc=null,In=0,Pn=0,g_=[[0,4,7,11,14],[9,12,16,19,21],[5,9,12,16,19],[7,11,14,17,19]],x_=[16,null,14,12,11,null,7,null,9,null,12,null,16,14,null,null,17,null,16,12,9,null,5,null,7,9,11,null,14,null,null,null];function Za(n){if(!n){clearInterval(Nc),Nc=null;return}Nc||!ve||(Pn=ve.currentTime+.1,In=0,Nc=setInterval(()=>{if(!ve||ve.state!=="running"||!Hs.mus){Pn=ve?ve.currentTime+.1:0;return}for(;Pn<ve.currentTime+.35;){let t=g_[Math.floor(In/8)%4],e=r=>261.6*2**(r/12),i=Uc;wt(i,Pn,1.1,e(t[[0,2,1,3,2,4,3,1][In%8]]+12),e(t[[0,2,1,3,2,4,3,1][In%8]]+12),.1,"sine"),In%8===0&&wt(i,Pn,1.9,e(t[0]-24),e(t[0]-24),.3,"triangle"),In%8===4&&wt(i,Pn,.9,e(t[2]-24),e(t[2]-24),.2,"triangle");let s=x_[In%32];s!==null&&Math.floor(In/32)%3!==0&&(wt(i,Pn,1.3,e(s+12),e(s+12),.17,"triangle"),wt(i,Pn,.7,e(s+24),e(s+24),.05)),In%2===0&&Ut(i,Pn,.04,9e3,7e3,.05,"highpass"),In++,Pn+=.205}},120))}var se=Math.random,Vs=(n,t,e)=>Math.min(e,Math.max(t,n)),Gs=150,v_=20.5,dm=1.62,td=new H,gw=new Et,Ja=class{constructor(t,e){Object.assign(this,{game:t,name:e.name,me:!!e.me,look:e.look,items:e.items.map(i=>({it:i,s:vs(i),ammo:vs(i).mag||0})),life:0,stepD:0,kills:0,deaths:0,heads:0,dmgDone:0,streak:0,best:0,yaw:0,pitch:0,r:.34,h:1.72,eye:dm}),this.x=this.y=this.z=this.vx=this.vy=this.vz=0,this.wm=[],this.revive(),this.alive=!1,this.tint=new Et(1,1,1),this.tt=se()}revive(){Object.assign(this,{hp:Gs,alive:!0,cur:0,prev:0,raise:0,reloadT:0,next:0,burst:0,ads:0,kick:0,swing:0,slideT:0,slideCd:0,crouch:0,jb:0,coy:0,freeze:0,slow:0,burn:0,burnBy:null,protect:1.6,throwT:0,utilCd:this.utilCd>0?this.utilCd:0,regen:0,dead:0,gone:0,flash:0,lastHurt:null,vx:0,vy:0,vz:0,ground:!1,bloom:0,stepD:0,fireLock:!1,hitters:new Map});for(let t of this.items)t.ammo=t.s.mag||0}get w(){return this.items[this.cur]}dir(t,e=0){let i=this.yaw,s=this.pitch;if(e){let a=se()*6.283,o=Math.sqrt(se())*e*.01745;i+=Math.cos(a)*o/Math.max(.3,Math.cos(s)),s+=Math.sin(a)*o}let r=Math.cos(s);return t.set(Math.sin(i)*r,Math.sin(s),Math.cos(i)*r)}rightOff(t,e,i,s){let r=Math.sin(this.yaw),a=Math.cos(this.yaw);return s.set(this.x-a*t+r*i*Math.cos(this.pitch),this.y+this.eye+e+Math.sin(this.pitch)*i,this.z+r*t+a*i*Math.cos(this.pitch))}};function ed(n){let t=n.s;return t.beam?[n.it.skin.g||"#6fe3ff",.032,.06]:t.tr==="arco"?[`hsl(${Math.floor(se()*360)},100%,60%)`,.022,.16]:[t.tr||(t.chain?n.it.skin.g||"#6fe3ff":"#ffd9a0"),t.scoped?.025:.012,t.scoped?.22:.06]}var um={molotov:"#ff9a4a",palladineve:"#dff2ff",brina:"#bfe6ff",singolarita:"#a05cff",perla:"#8fd0ff",colibri:"#ffe27a",torta:"#fff1c4",petardi:"#ffb45a"};function id(){return[0,1,2,3].map(n=>{let t=Object.keys(Lt).filter(r=>Lt[r].slot===n),e=mc(t),i=[0,0,0,1,1,2,3][Math.floor(se()*7)],s=dn(e,i);return n===0&&se()<.5&&e!=="lince"&&e!=="tuono"&&!Lt[e].proj&&Nr(e,"sight")&&(s.att.sight=se()<.5?"puntorosso":"olografico"),s})}var Oc=class{constructor(t){Object.assign(this,t),this.world=t.M.world,this.nav=t.M.nav,this.map=t.M.map,this.time=0,this.left=t.opt.time*60,this.phase="conto",this.cd=3.2,this.proj=[],this.zones=[],this.root=new ze,t.scene.add(this.root),this.feed=[],this.fighters=[],this.bots=[],this.first=!0,this.size=typeof t.opt.mode=="number"?t.opt.mode:0,this.teams=this.size>0,this.winner=-1,this.net?this.netRoster():this.soloRoster(t),this.medkits=this.map.medkits.map(([s,r,a])=>({x:s,y:r,z:a,on:!0,t:0}));let e=Qn([{name:"medikit",st:{a:"#e5383b",b:"#ffffff",c:"#fff",g:"#fff",pat:0,fin:"lucido"}}]),i=Cr();i.emissive.set("#5a1012");for(let s of this.medkits)s.o=new ae(e,i),s.o.scale.setScalar(2.6),s.o.position.set(s.x,s.y+.7,s.z),this.root.add(s.o);this.own=[e,i]}soloRoster(t){this.me=new Ja(this,{name:t.name,me:!0,look:t.look,items:t.items}),this.fighters.push(this.me);let e=[...un].sort(()=>se()-.5),i=this.teams?this.size*2-1:t.opt.bots;this.me.team=0;for(let s=0;s<i;s++){let r=new Ja(this,{name:e[s],look:hn(Ur()),items:id()});r.isBot=!0,r.team=s<this.size-1?0:1,r.bot=new Ya(r,this,t.opt.diff),this.fighters.push(r),this.bots.push(r)}}netRoster(){for(let t of this.net.roster){let e=t.owner===this.net.myName,i=e&&!t.isBot,s=new Ja(this,{name:t.name,me:i,look:i?this.look:t.look,items:i?this.items:t.items});Object.assign(s,{nid:t.nid,owner:t.owner,team:t.team,isBot:t.isBot,remote:!e}),i&&(this.me=s),t.isBot&&e&&(s.bot=new Ya(s,this,this.opt.diff),this.bots.push(s)),this.fighters.push(s)}}foe(t,e){return t!==e&&(!this.teams||t.team!==e.team)}score(t){return this.fighters.reduce((e,i)=>e+(i.team===t?i.kills:0),0)}*build(){for(let t of this.fighters)t.rig=new jn(t.look),this.root.add(t.rig.root),t.rig.root.visible=!1,t.wm=t.items.map(e=>{let i=ys(e.it);return i.visible=!1,t.rig.root.add(i),i}),t.rig.mat.u.uFlashC.value.set("#ffffff"),yield;for(let t of this.fighters)t.remote||this.spawn(t,this.net?.spawnPoint(t,this.map.spawns))}smoked(t,e){for(let i of this.zones)if(i.k==="fumo"&&i.t>.5){let s=i.x-t.x,r=i.z-t.z,a=e.x-t.x,o=e.z-t.z,l=a*a+o*o||1,c=Vs((s*a+r*o)/l,0,1),h=t.x+a*c-i.x,d=t.z+o*c-i.z;if(h*h+d*d<(i.r*.85)**2&&Math.abs(t.y-i.y)<5)return!0}return!1}spawn(t,e){let i=e,s=-1e9;if(!i)for(let r of this.map.spawns){let a=se()*6;for(let o of this.fighters)if(o!==t&&o.alive){let l=Math.hypot(o.x-r[0],o.z-r[2])+Math.abs(o.y-r[1]);if(!this.foe(t,o)){a-=Math.min(l,40)*.3+(l<2?40:0);continue}a+=Math.min(l,26)*.35-(l<9?40:0)-(l<32&&this.world.los({x:r[0],y:r[1]+1.5,z:r[2]},{x:o.x,y:o.y+1.5,z:o.z})?9:0)}a>s&&(s=a,i=r)}t.revive(),t.life++,t.x=i[0],t.z=i[2],t.y=this.world.ground(t.x,t.z,.3,i[1]+.6),t.yaw=Math.atan2(-t.x,-t.z),t.pitch=0,t.ground=!0,t.bot&&t.bot.reset(),t.rig&&(t.rig.root.visible=!t.me,t.rig.mat.u.uGone.value=0),this.first||(nt("spawn",t.me?null:t,.5),this.fx.burst({x:t.x,y:t.y+1,z:t.z},12,"#9be8ff",3,{size:.12,life:.5,glow:1.5}))}rayFighters(t,e,i,s,r,a,o=0){let l=r,c=null,h=!1;for(let d of this.fighters){if(d===a||!d.alive||a&&!this.foe(a,d))continue;let u=d.eye+.03,f=.19+o,p=d.x-t,v=d.z-i,m=d.y+u-e,g=p*s.x+m*s.y+v*s.z,_=p*p+m*m+v*v-g*g;if(_<f*f&&g>0){let M=g-Math.sqrt(f*f-_);M<l&&(l=Math.max(0,M),c=d,h=!0)}let w=s.x*s.x+s.z*s.z;if(w>1e-6){let M=p*s.x+v*s.z,A=.33+o,T=M*M-w*(p*p+v*v-A*A);if(T>0){let x=Math.max(0,(M-Math.sqrt(T))/w),E=e+s.y*x;M>0&&x<l&&E>d.y-.05&&E<d.y+u-.14&&(l=x,c=d,h=!1)}}}return this.hd=h,this.ht=l,c}shoot(t,e){let i=e.s,s=new H,r={x:t.x,y:t.y+t.eye,z:t.z},a=Math.hypot(t.vx,t.vz),o=i.spread[0]+(i.spread[1]-i.spread[0])*t.ads,l=o+t.bloom*(1-t.ads*.6)+(1-t.ads*.7)*(a*.09+(t.ground?0:1.2));t.bloom=Math.min(2.2,t.bloom+i.recoil*.22),t.kick=1,t.protect=0,e.ammo--;let c=t.rightOff(t.ads>.6&&t.me?0:.16,-.13,.75,new H);if(nt(i.silent?"silent":i.snd,t.me?null:t,t.me?.55:.75),i.beam||(this.fx.add(c.x,c.y,c.z,t.vx,0,t.vz,i.silent?.1:.3,.05,"#ffd27a",{glow:3}),i.silent||this.fx.flash(c,"#ffb45a",14,7,.06)),i.proj){t.dir(s,l),this.launch(t,i,c,s);return}let h=e.it.skin.g||"#6fe3ff",d=new Map,u=[];for(let f=0;f<i.pellets;f++){t.dir(s,l);let p=this.world.ray(r.x,r.y,r.z,s.x,s.y,s.z,140),v=this.world.nx,m=this.world.ny,g=this.world.nz,_=this.world.rs,w=this.rayFighters(r.x,r.y,r.z,s,p,t,t.me&&this.assist?.05:0),M=w?this.ht:p,A={x:r.x+s.x*M,y:r.y+s.y*M,z:r.z+s.z*M};if(i.beam&&M<2||this.fx.tracer(c.x,c.y,c.z,A.x,A.y,A.z,...ed(e)),u.push([A.x,A.y,A.z,w?1:_?2:0]),w){let T=M<=i.fall[0]?1:M>=i.fall[1]?i.fall[2]:1+(i.fall[2]-1)*(M-i.fall[0])/(i.fall[1]-i.fall[0]),x=d.get(w)||{d:0,head:!1,p:A};x.d+=i.dmg*T*(this.hd?i.head:1),x.head||=this.hd,d.set(w,x),this.fx.burst(A,i.pellets>1?2:4,this.hd?"#ffe27a":"#ff8f7a",2.4,{size:.06,life:.3,grav:6})}else _&&(i.beam?this.fx.burst(A,1,h,1.5,{size:.1,life:.2,glow:2}):this.fx.impact(A,{x:v,y:m,z:g},_.mat))}this.net?.shot(t,t.cur,u);for(let[f,p]of d)if(this.hurt(f,p.d,t,{head:p.head,w:e.it.w,p:p.p}),i.push&&this.affect(f,t,{vx:s.x*i.push,vz:s.z*i.push,vy:0,keep:1,slow:i.slow}),i.chain){this.affect(f,t,{slow:i.slow});let v=this.fighters.filter(m=>m!==f&&this.foe(t,m)&&m.alive&&Math.hypot(m.x-f.x,m.z-f.z)<5.5&&Math.abs(m.y-f.y)<3)[0];v&&(this.fx.tracer(f.x,f.y+1.1,f.z,v.x,v.y+1.1,v.z,h,.03,.18),this.hurt(v,p.d*.5,t,{w:e.it.w}),this.affect(v,t,{slow:i.slow}))}}launch(t,e,i,s){let r=e.proj,a=this.world.ray(t.x,t.y+t.eye,t.z,s.x,s.y,s.z,90),o=this.rayFighters(t.x,t.y+t.eye,t.z,s,a,t,.1),l=Math.max(3,o?this.ht:a),c=t.x+s.x*l-i.x,h=t.y+t.eye+s.y*l-i.y,d=t.z+s.z*l-i.z,u=Math.hypot(c,h,d),f={x:i.x,y:i.y,z:i.z,vx:c/u*r.speed,vy:h/u*r.speed+(r.grav?l/r.speed*r.grav*.5:0),vz:d/u*r.speed,g:r.grav,by:t,s:e,q:r,life:r.life||4,ric:r.ric,id:e.id};if(r.model){let p=t.items[t.cur],v=Qn([{name:r.model,st:p.it.skin,p:r.off||[0,0,0]}]);f.o=new ae(v,t.wm[t.cur].mat),this.root.add(f.o)}this.proj.push(f),this.net?.proj(t,t.cur,f)}toss(t){let e=t.items[3],i=e.s,s=i.thr,r=t.dir(new H),a=t.rightOff(.2,-.05,.4,new H),o=15.5;this.world.blocked(a.x,a.y-.1,a.z,.08,.2,0)&&a.set(t.x,t.y+t.eye,t.z);let l={x:a.x,y:a.y,z:a.z,vx:r.x*o+t.vx*.4,vy:r.y*o+3.6,vz:r.z*o+t.vz*.4,g:17,by:t,s:i,q:s,life:s.fuse||5,fuse:!!s.fuse,bounce:s.bounce,id:e.it.w,spin:9,lf:t.life};l.o=new ae(Qn([{name:e.it.w,st:e.it.skin}]),t.wm[3].mat),l.o.scale.setScalar(1.5),this.root.add(l.o),this.proj.push(l),this.net?.proj(t,3,l),nt("swish",t.me?null:t,.5)}shakeAt(t,e){if(this.on.shake){let i=Math.hypot(this.me.x-t.x,this.me.y-t.y,this.me.z-t.z);this.on.shake(Vs(1.3-i/(e*3.2),0,1))}}popFx(t,e,i){let s=this.fx;t==="sega"?(nt("ting",e,.8),s.burst(e,12,["#ffe27a","#ffb45a","#ffffff"],5,{size:.07,life:.4,grav:9,glow:2})):t==="bolla"?(nt("pop",e,.8),s.burst(e,12,["#8fe8ff","#ff9ad2","#ffffff"],3.4,{size:.1,life:.45,grav:4}),s.add(e.x,e.y,e.z,0,0,0,.25,.22,"#c9f4ff",{t:4,grow:6})):t==="torta"?(nt("splat",e),s.burst(e,30,["#ffffff","#fff1dc","#ffc0d8","#d99a5a"],6,{size:.22,life:.9,grav:13,floor:this.world.ground(e.x,e.z,.1,e.y+.4)+.04}),s.burst(e,5,"#f02a2a",4,{size:.12,life:.9,grav:11}),s.add(e.x,e.y,e.z,0,0,0,.5,.3,"#fff1dc",{t:1,grow:i.r*4})):t==="buco"?(nt("boom",e),s.boom(e,i.r*.9,["#d8b8ff","#a05cff","#5a1fd0"]),this.shakeAt(e,i.r)):t==="piuma"?(nt("pop",e,.4),s.burst(e,7,["#2fc93a","#ffe01f","#ff8a1a","#38c8c0"],2.4,{t:2,size:.1,life:.7,grav:3,drag:2,spin:7})):t==="regalo"?(nt("boom",e,.8),nt("boing",e),s.boom(e,i.r*.7,["#fff1a8","#ff8a2b","#d8182c"]),s.burst(e,46,["#f02a2a","#ffe01f","#2fc93a","#1fb4f0","#ff7ad1","#ffffff"],8,{t:2,size:.13,life:1.5,grav:8,drag:.9,spin:8,up:4}),this.shakeAt(e,i.r)):t==="petardo"?(nt("crack",e,.9),s.burst(e,12,["#ffe27a","#ff8a2b","#ff5aa0"],5,{size:.11,life:.4,grav:7,glow:2.4}),s.flash(e,"#ffb45a",40,6,.12)):t==="perla"&&(nt("tele",e),s.burst(e,28,["#8fd0ff","#c9a0ff","#ffffff"],4,{size:.12,life:.7,drag:2.5,glow:2}),s.add(e.x,e.y,e.z,0,0,0,.3,.45,"#a08cff",{t:4,grow:6,glow:2}))}teleport(t,e){let i=this.nav,s=i.nearest(e.x,e.y,e.z);if(!(!t.alive||t.life!==e.lf||this.phase!=="gioco")){if(s<0||i.comp[s]!==i.main||Math.hypot(i.x[s]-e.x,i.z[s]-e.z)>3){t.utilCd=Math.min(t.utilCd,2);return}this.popFx("perla",{x:t.x,y:t.y+1,z:t.z}),Object.assign(t,{x:i.x[s],y:i.y[s],z:i.z[s],vx:0,vy:0,vz:0,ground:!0,slideT:0}),t.bot&&(t.bot.path=null)}}burstAt(t,e){let{q:i,by:s,s:r}=t,a={x:t.x,y:t.y,z:t.z};if(i.smoke>1){nt("smoke",a),this.zones.push({k:"fumo",x:t.x,y:t.y,z:t.z,r:i.r,life:i.smoke,t:0,by:s,e:0,ghost:t.ghost});return}if(i.hole){nt("void",a),this.fx.flash(a,"#a05cff",80,10,.4),this.zones.push({k:"buco",x:t.x,y:t.y,z:t.z,r:i.r,life:i.hole,t:0,by:s,e:0,P:t});return}if(i.fx?this.popFx(i.fx,a,i):i.ice?(nt("ice",a,.9),this.fx.burst(a,34,["#ffffff","#bfe6ff","#8fd0ff"],7,{t:3,size:.22,life:.9,grav:6,drag:2,spin:4}),this.fx.add(t.x,t.y+.2,t.z,0,0,0,.6,.4,"#cfeeff",{t:4,grow:i.r*5}),this.fx.flash(a,"#8fd0ff",60,10,.3)):i.fire?(nt("fire",a),nt("ice",a,.3),this.zones.push({k:"fuoco",x:t.x,y:this.world.ground(t.x,t.z,.1,t.y+.5),z:t.z,r:i.r,life:i.fire,t:0,by:s,e:0,w:t.id,ghost:t.ghost}),this.fx.flash(a,"#ff8a2b",90,10,.4)):i.flare?(nt("fire",a,.7),this.fx.burst(a,20,["#ffd27a","#ff6a2b"],5,{size:.16,life:.5,grav:6,glow:2}),this.fx.flash(a,"#ff7a2b",60,8,.3)):(nt("boom",a,i.r>3?1:.6),this.fx.boom(a,i.r),this.shakeAt(a,i.r)),i.split)for(let o=0;o<i.split;o++){let l=(o+se()*.6)/i.split*6.283,c=4+se()*3.5,h={x:t.x,y:t.y+.12,z:t.z,vx:Math.cos(l)*c,vy:4.5+se()*3,vz:Math.sin(l)*c,g:17,by:s,s:r,q:{r:1.9,splash:26,fx:"petardo"},life:.45+se()*.7,fuse:!0,bounce:.45,id:t.id,spin:14,ghost:t.ghost};h.o=new ae(Qn([{name:"petardo",st:s.items[3].it.skin}]),s.wm[3].mat),this.root.add(h.o),this.proj.push(h)}if(!t.ghost&&(i.tele&&this.teleport(s,t),!!i.r))for(let o of this.fighters){if(!o.alive||o.protect>0&&o!==s||o!==s&&!this.foe(s,o))continue;let l=o.x-t.x,c=o.y+.9-t.y,h=o.z-t.z,d=Math.max(0,Math.hypot(l,c,h)-.35);if(d>i.r||o===e||!this.world.los({x:t.x,y:t.y+.1,z:t.z},{x:o.x,y:o.y+1,z:o.z})&&!this.world.los({x:t.x,y:t.y+.1,z:t.z},{x:o.x,y:o.y+1.6,z:o.z}))continue;let u=1-(d/i.r)**1.4,f=Math.hypot(l,c,h)||1,p={w:t.id};if(i.ice&&(p.freeze=i.ice*(.5+.5*u)),i.slow&&o!==s&&(p.slow=i.slow),i.up)Object.assign(p,{vx:l/f*3*u,vz:h/f*3*u,vy:i.up*(.6+.4*u),keep:0});else if(i.splash>40&&!i.slow){let v=(o===s?13:8)*u;Object.assign(p,{vx:l/f*v,vz:h/f*v,vy:(c/f*.6+.5)*v,keep:.3})}i.burn&&o!==s&&(p.burn=i.burn),(p.freeze||p.slow||p.burn||p.vy!==void 0)&&this.affect(o,s,p),this.hurt(o,i.splash*u*(o===s?.35:1),s,{w:t.id})}}melee(t,e){let i=e.s,s=t.dir(new H),r={x:t.x,y:t.y+t.eye-.2,z:t.z},a=!1,o=this.fighters.filter(l=>this.foe(t,l)&&l.alive).map(l=>({t:l,dx:l.x-t.x,dy:l.y+1-r.y,dz:l.z-t.z})).map(l=>({...l,l:Math.hypot(l.dx,l.dy,l.dz)})).filter(l=>l.l<i.reach+.35&&(l.dx*s.x+l.dy*s.y+l.dz*s.z)/l.l>.55).sort((l,c)=>l.l-c.l);for(let l of i.aoe?o:o.slice(0,1)){let c=l.t;if(!this.world.los(r,{x:c.x,y:c.y+1,z:c.z}))continue;a=!0;let h=i.back&&Math.cos(c.yaw-t.yaw)>.5?i.back:1,d={w:e.it.w,freeze:i.ice,burn:i.burn,slow:i.slow};i.knock&&Object.assign(d,{vx:l.dx/l.l*i.knock,vz:l.dz/l.l*i.knock,vy:i.up||Math.abs(i.knock)*.42}),(i.knock||i.ice||i.burn||i.slow)&&this.affect(c,t,d),i.heal&&(t.hp=Math.min(Gs,t.hp+i.heal));let u={x:c.x-l.dx/l.l*.3,y:c.y+1.2,z:c.z-l.dz/l.l*.3};this.fx.burst(u,9,h>1?"#ffe27a":"#ff8f7a",4,{size:.08,life:.35,grav:7}),i.puff&&this.fx.burst(u,14,i.puff,3.6,{t:i.hearts?5:2,size:i.hearts?.2:.11,life:.8,grav:i.burn||i.hearts?-1.5:4,drag:2,spin:i.hearts?0:7,glow:i.burn?2:1.2}),this.hurt(c,i.dmg*h,t,{w:e.it.w,head:h>1,p:u})}if(a)nt(i.hit||"melee",t.me?null:t,.9),t.me&&this.on.shake?.(.18);else{let l=this.world.ray(r.x,r.y,r.z,s.x,s.y,s.z,i.reach);l<i.reach&&(nt("bounce",t.me?null:t,.7),this.fx.impact({x:r.x+s.x*l,y:r.y+s.y*l,z:r.z+s.z*l},{x:this.world.nx,y:this.world.ny,z:this.world.nz},this.world.rs?.mat))}}affect(t,e,i){t.remote?this.net.affect(t,e,i):this.apply(t,e,i)}apply(t,e,i){if(i.vy!==void 0&&(t.vx+=i.vx,t.vz+=i.vz,t.vy=Math.max(t.vy,t.vy*(i.keep||0)+i.vy),i.vy&&(t.ground=!1)),i.tx!==void 0){let s=i.tx-t.x,r=i.ty-t.y-.9,a=i.tz-t.z,o=Math.hypot(s,r,a)||1,l=Math.min(8,o*6);t.vx+=(s/o*l-t.vx)*.6,t.vz+=(a/o*l-t.vz)*.6,t.vy=Math.max(-2,r/o*l*.7+1.2),t.ground=!1}i.freeze&&(t.freeze=Math.max(t.freeze,i.freeze)),i.slow&&(t.slow=Math.max(t.slow,i.slow)),i.burn&&(t.burn=i.burn,t.burnBy=e,t.burnW=i.w)}hurt(t,e,i,s={}){if(!(!t.alive||t.protect>0&&i!==t||this.phase!=="gioco")&&!(i&&i!==t&&!this.foe(i,t))){if(i?.isBot&&!s.scaled&&(e*=t.isBot?.72:Oi[this.opt.diff].dmg),e=Math.max(1,Math.round(e)),t.remote){this.net.hit(t,i,e,s),i?.me&&(this.on.hit?.(e,s.head,t,s.p,!1),nt(s.head?"crit":"hit",null,.7));return}t.hp-=e,t.regen=0,t.flash=1,i&&i!==t&&(t.lastHurt={by:i,t:this.time},i.dmgDone+=Math.min(e,e+t.hp),this.net?.dmg(t,i,Math.min(e,e+t.hp)),t.hitters.set(i,this.time)),i?.me&&t!==i&&(this.on.hit?.(e,s.head,t,s.p,t.hp<=0),nt(s.head?"crit":"hit",null,.7)),t.me&&(this.on.hurt?.(e,i),nt("hurt",null,.6)),t.hp<=0&&this.kill(t,i,s)}}kill(t,e,i){t.remote||this.net?.die(t,e,i),t.alive=!1,t.deaths++,t.dead=.001,t.gone=0,t.streak=0,t.respawn=t.me?3.2:2.6+se()*1.4,t.killer=e&&e!==t?e:null;let s=t.killer&&t.killer.look.killfx||"coriandoli";if(this.fx.kill(s,t,t.look.style.torso.a),nt("die",t.me?null:t,.6),t.killer){let r=t.killer;if(r.kills++,r.streak++,r.best=Math.max(r.best,r.streak),i.head&&r.heads++,r.me&&(nt("kill",null,.8),i.w)){let a=r.items.find(o=>o.it.w===i.w);a&&(a.k=(a.k||0)+1)}}else t.kills=Math.max(0,t.kills-1);this.feed.push({a:t.killer?.name,b:t.name,w:i.w,h:i.head,me:t.me||!!t.killer?.me,t:this.time}),this.on.kill?.(t,t.killer,i),t.rig&&(t.rig.root.visible=!0,t.me&&this.place(t)),t.killer&&(this.teams?this.score(t.killer.team):t.killer.kills)>=this.opt.goal&&(!this.net||this.net.isHost)&&this.end()}end(){if(this.phase!=="fine"){if(this.phase="fine",this.net?.end(),this.teams){let t=this.score(0),e=this.score(1);this.winner=t>e?0:e>t?1:-1}this.rank=this.ranking(),this.on.end?.(this.rank)}}ranking(){return[...this.fighters].sort((t,e)=>e.kills-t.kills||t.deaths-e.deaths||e.dmgDone-t.dmgDone)}control(t,e,i){let s=t.w,r=s.s,a=t.throwT>0;t.freeze=Math.max(0,t.freeze-i),t.slow=Math.max(0,t.slow-i),t.protect=Math.max(0,t.protect-i),t.utilCd=Math.max(0,t.utilCd-i),t.slideCd-=i,t.kick=Math.max(0,t.kick-i*9),t.flash=Math.max(0,t.flash-i*7),t.bloom=Math.max(0,t.bloom-i*5),t.next-=i;let o=Math.sin(t.yaw),l=Math.cos(t.yaw),c=o*e.mz-l*e.mx,h=l*e.mz+o*e.mx,d=Math.hypot(c,h);d>1&&(c/=d,h/=d,d=1);let u=Math.hypot(t.vx,t.vz),f=6.9*r.mob*(1-t.ads*.38)*(t.freeze>0?.42:t.slow>0?.62:1);this.phase!=="gioco"&&(f=0),e.jump?t.jb=.13:t.jb-=i,t.coy=t.ground?.1:t.coy-i;let p=e.slide||t.slideT>0&&e.slideHold;if(e.slide&&t.slideT<=0&&t.slideCd<=0&&t.ground&&u>3&&this.phase==="gioco"){t.slideT=.85;let w=Math.max(u,10.8*(t.freeze>0?.5:1)),M=d>.1?[c/d,h/d]:[t.vx/u,t.vz/u];t.vx=M[0]*w,t.vz=M[1]*w,nt("slide",t.me?null:t,.5)}if(t.slideT>0){if(t.slideT-=i,t.ground){let w=Math.exp(-i*(t.ice?.5:1.7));t.vx=t.vx*w+c*i*5,t.vz=t.vz*w+h*i*5}(t.slideT<=0||Math.hypot(t.vx,t.vz)<3.4)&&(t.slideT=0,t.slideCd=.3)}else if(t.ground){let w=1-Math.exp(-i*(t.ice?1.6:13));t.vx+=(c*f-t.vx)*w,t.vz+=(h*f-t.vz)*w}else if(d>.05){let w=26*i;t.vx+=c*w,t.vz+=h*w;let M=Math.hypot(t.vx,t.vz),A=Math.max(f,u);M>A&&(t.vx*=A/M,t.vz*=A/M)}if(t.jb>0&&t.coy>0&&this.phase==="gioco"){if(t.vy=7.7*(r.jump||1),t.ground=!1,t.jb=0,t.coy=0,t.slideT>0){t.slideT=0,t.slideCd=.12;let w=Math.hypot(t.vx,t.vz);w>12&&(t.vx*=12/w,t.vz*=12/w)}nt("jump",t.me?null:t,.5)}t.vy-=v_*i,r.glide&&t.vy<-r.glide&&!a&&(t.vy=-r.glide);let v=!t.ground,m=t.vy,g=t.slideT>0||e.crouch&&t.ground;if(t.crouch+=((g||t.crouch>.3&&this.world.blocked(t.x,t.y,t.z,t.r*.9,1.72,.5)?1:0)-t.crouch)*(1-Math.exp(-i*16)),t.h=1.72-.6*t.crouch,t.eye=dm-.68*t.crouch,this.world.move(t,i),t.ground&&v&&m<-4&&(nt("land",t.me?null:t,Vs(-m/16,.2,.9)),t.dip=Vs(-m/20,.1,.7)),t.y<-4){t.hp=0,this.kill(t,t.lastHurt&&this.time-t.lastHurt.t<6?t.lastHurt.by:null,{});return}if(u=Math.hypot(t.vx,t.vz),t.ground&&t.slideT<=0&&u>2&&(t.stepD+=u*i,t.stepD>2.5&&(t.stepD=0,(t.me||Math.hypot(t.x-this.me.x,t.z-this.me.z)<22)&&nt(t.mat==="neve"?"snow":/legno|asse/.test(t.mat||"")?"wood":"step",t.me?null:t,t.me?.28:.75))),t.regen+=i,t.regen>5&&t.hp<Gs&&(t.hp=Math.min(Gs,t.hp+i*22)),t.burn>0){if(t.burn-=i,t.bt=(t.bt||0)+i,t.bt>.5&&(t.bt=0,this.hurt(t,5,t.burnBy,{w:t.burnW}),!t.alive))return;se()<i*26&&this.fx.add(t.x+(se()-.5)*.5,t.y+se()*1.5,t.z+(se()-.5)*.5,0,1.6,0,.24,.4,se()<.5?"#ffb347":"#ff6a2b",{glow:2})}if(e.slot>=0&&e.slot<3&&e.slot!==t.cur&&!a){t.prev=t.cur,t.cur=e.slot,t.raise=0,t.reloadT=0,t.swing=0,t.burst=0,t.next=.12,t.ads=0,nt("swap",t.me?null:t,.5);return}if(t.raise=Math.min(1,t.raise+i*5.5),this.phase!=="gioco")return;if(e.util&&t.utilCd<=0&&!a&&(t.throwT=.001,t.thrown=!1,t.reloadT=0,t.swing=0,t.ads=0),t.throwT>0){let w=t.items[3].s,M=w.self?w.self.time:.46;t.throwT+=i/M,!t.thrown&&t.throwT>(w.self?.85:.52)&&(t.thrown=!0,t.utilCd=w.cd,t.protect=0,w.self?.boost?(t.vy=w.self.boost,t.ground=!1,t.coy=0,nt("boing",t.me?null:t,.9),this.fx.burst({x:t.x,y:t.y+.1,z:t.z},16,"#e8e2d6",3,{t:1,size:.3,life:.5,a:.6,grow:.6})):w.self?(t.hp=Math.min(Gs,t.hp+w.self.heal),nt("heal",t.me?null:t,.7),this.fx.burst({x:t.x,y:t.y+1,z:t.z},12,"#7dffa0",2,{size:.12,life:.7,grav:-3})):this.toss(t)),t.throwT>=1&&(t.throwT=0,t.raise=0);return}let _=e.ads&&r.slot<2&&!t.reloadT?1:0;if(t.ads=Vs(t.ads+(_?1:-1)*i/Math.max(.05,r.ads||.16),0,1),r.slot===2){t.swing>0?(t.swing+=i*r.rpm/60,!t.swung&&t.swing>.36&&(t.swung=!0,this.melee(t,s)),t.swing>=1&&(t.swing=0)):e.fire&&t.raise>.5&&(t.swing=.001,t.swung=!1,t.protect=0,nt(r.snd,t.me?null:t,.6),r.lunge&&d>.1&&(t.vx+=o*r.lunge*.7,t.vz+=l*r.lunge*.7));return}if(t.reloadT>0){let w=t.reloadT;t.reloadT+=i/r.reload,w<.3&&t.reloadT>=.3&&nt("reload1",t.me?null:t,.5),w<.74&&t.reloadT>=.74&&nt("reload2",t.me?null:t,.5),t.reloadT>=1&&(t.reloadT=0,s.ammo=r.mag);return}if(e.reload&&s.ammo<r.mag||s.ammo<=0&&t.next<=0){t.reloadT=.001,t.burst=0;return}t.raise<.7||(t.burst>0&&t.next<=0?(this.shoot(t,s),t.burst--,t.next=t.burst&&s.ammo>0?60/r.rpm:r.burstGap,s.ammo<=0&&(t.burst=0),t.me&&this.on.recoil?.(r)):e.fire&&t.next<=0&&(this.shoot(t,s),t.next=r.burst?60/r.rpm:60/r.rpm*(r.auto?1:1.04),r.burst&&(t.burst=r.burst-1),t.me&&this.on.recoil?.(r)))}tick(t,e){if(this.time+=t,this.phase==="conto"){if(!this.net||this.net.go){let s=Math.ceil(this.cd);this.cd-=t,Math.ceil(this.cd)!==s&&this.cd>0&&nt("tick",null,.5),this.cd<=0&&(this.phase="gioco",this.first=!1,nt("go",null,.5),this.on.go?.())}}else this.phase==="gioco"&&(this.left-=t,this.left<=0&&(this.left=0,(!this.net||this.net.isHost)&&this.end()));for(let s of this.fighters)s.remote?this.net.move(s,t):s.alive?this.control(s,s.bot?s.bot.update(t):e,t):this.phase==="gioco"&&s.respawn>0&&(s.respawn-=t,s.respawn<=0&&this.spawn(s));let i=this.fighters;for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++){let a=i[s],o=i[r];if(!a.alive||!o.alive||Math.abs(a.y-o.y)>1.6)continue;let l=o.x-a.x,c=o.z-a.z,h=Math.hypot(l,c);if(h<.62&&h>.001){let d=(.62-h)*6/h;a.vx-=l*d,a.vz-=c*d,o.vx+=l*d,o.vz+=c*d}}for(let s of this.medkits)if(s.on){s.o.rotation.y=this.time*1.6,s.o.position.y=s.y+.72+Math.sin(this.time*2.4+s.x)*.08;for(let r of i)if(!r.remote&&r.alive&&r.hp<Gs-1&&Math.hypot(r.x-s.x,r.z-s.z)<.95&&Math.abs(r.y-s.y)<1.4){s.on=!1,s.t=16,s.o.visible=!1,r.hp=Math.min(Gs,r.hp+70),r.burn=0,this.net?.med(this.medkits.indexOf(s)),nt("heal",r.me?null:r,.7),r.me&&this.on.heal?.();break}}else(s.t-=t)<=0&&(s.on=!0,s.o.visible=!0);this.projectiles(t),this.areas(t),this.net?.update(t)}projectiles(t){let e=[];for(let i of this.proj){if(i.life-=t,i.vy-=i.g*t,i.q.drag){let f=Math.exp(-i.q.drag*t);i.vx*=f,i.vy*=f,i.vz*=f}i.q.home&&this.seek(i,t);let s=Math.hypot(i.vx,i.vy,i.vz)||.001,r=td.set(i.vx/s,i.vy/s,i.vz/s),a=s*t,o=!1,l=this.world.ray(i.x,i.y,i.z,r.x,r.y,r.z,a+.05),c=this.world.nx,h=this.world.ny,d=this.world.nz,u=this.rayFighters(i.x,i.y,i.z,r,Math.min(l,a),i.by,.12);if(u&&!i.fuse){let f=this.hd;i.x+=r.x*this.ht,i.y+=r.y*this.ht,i.z+=r.z*this.ht,i.ghost||(i.s.dmg&&this.hurt(u,i.s.dmg*(f?i.s.head:1),i.by,{w:i.id,head:f}),i.q.burn&&this.affect(u,i.by,{burn:i.q.burn,w:i.id})),this.burstAt(i),o=!0}else if(l<a+.04)if(i.x+=r.x*(l-.04),i.y+=r.y*(l-.04),i.z+=r.z*(l-.04),i.ric>0){let f=2*(i.vx*c+i.vy*h+i.vz*d);i.vx-=f*c,i.vy-=f*h,i.vz-=f*d,i.ric--,nt("ting",i,.7),this.fx.burst(i,6,"#ffd59a",3,{size:.06,life:.3,grav:8,glow:2})}else if(i.bounce){let f=i.vx*c+i.vy*h+i.vz*d,p=i.bounce;i.vx=(i.vx-2*f*c)*(h>.5?.7:p+.2),i.vz=(i.vz-2*f*d)*(h>.5?.7:p+.2),i.vy=(i.vy-2*f*h)*p,i.spin*=.6,Math.abs(f)>2&&nt("bounce",i,.7)}else this.burstAt(i),o=!0;else i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;if(!o&&i.life<=0&&(this.burstAt(i),o=!0),i.y<-3&&(o=!0),i.q.smoke===1||i.q.flare)for(let f=0;f<2;f++)this.fx.add(i.x,i.y,i.z,se()-.5,se()-.5,se()-.5,i.q.flare?.22:.2,i.q.flare?.3:.55,i.q.flare?"#ff9a4a":f?"#ffb45a":"#8a8580",{t:i.q.flare||f?0:1,grow:.6,glow:i.q.flare||f?2:1,a:.7});um[i.id]&&this.fx.add(i.x,i.y,i.z,0,.4,0,.14,.3,um[i.id],{glow:1.5}),i.o&&(i.o.position.set(i.x,i.y,i.z),i.spin?(i.o.rotation.x+=i.spin*t,i.o.rotation.z+=i.spin*.6*t):(i.o.lookAt(i.x+i.vx,i.y+i.vy,i.z+i.vz),i.q.spin&&i.o.rotateY(i.sp=(i.sp||0)+t*26))),o?i.o&&(this.root.remove(i.o),i.o.geometry.dispose()):e.push(i)}this.proj=e}seek(t,e){let i=Math.hypot(t.vx,t.vy,t.vz)||1,s=t.vx/i,r=t.vy/i,a=t.vz/i;if((t.nt=(t.nt||0)-e)<=0){t.nt=.08,t.t=null;let g=.6;for(let _ of this.fighters){if(!_.alive||_.protect>0||!this.foe(t.by,_))continue;let w=_.x-t.x,M=_.y+1.1-t.y,A=_.z-t.z,T=Math.hypot(w,M,A)||1,x=(w*s+M*r+A*a)/T;T<28&&x>g&&this.world.los(t,{x:_.x,y:_.y+1.1,z:_.z})&&(g=x,t.t=_)}}let o=t.t;if(!o?.alive)return;let l=o.x-t.x,c=o.y+1.1-t.y,h=o.z-t.z,d=Math.hypot(l,c,h)||1,u=Math.min(1,t.q.home*e),f=s+(l/d-s)*u,p=r+(c/d-r)*u,v=a+(h/d-a)*u,m=Math.hypot(f,p,v)||1;t.vx=f/m*i,t.vy=p/m*i,t.vz=v/m*i}hole(t,e){if(e)for(let i=0;i<2;i++){let s=se()*6.28,r=t.r*(.35+se()*.5),a=Math.cos(s),o=Math.sin(s),l=2.6;this.fx.add(t.x+a*r,t.y+(se()-.5)*1.2,t.z+o*r,-a*r*l-o*4,0,-o*r*l+a*4,.13,.34,i?"#c9a0ff":"#7a3cf0",{glow:2})}if(t.e<=0&&(t.e=.1,e&&(this.fx.add(t.x,t.y,t.z,0,0,0,1,.16,"#05020c",{t:1,a:1}),this.fx.add(t.x,t.y,t.z,0,0,0,1.5,.16,"#a05cff",{t:4,glow:2})),!t.P.ghost))for(let i of this.fighters)i.alive&&i.protect<=0&&this.foe(t.by,i)&&Math.hypot(i.x-t.x,i.y+.9-t.y,i.z-t.z)<t.r+1&&this.world.los(t,{x:i.x,y:i.y+1,z:i.z})&&this.affect(i,t.by,{tx:t.x,ty:t.y,tz:t.z});t.t>=t.life&&this.burstAt({...t.P,q:{...t.P.q,hole:0}})}areas(t){this.zones=this.zones.filter(e=>{e.t+=t,e.e-=t;let i=Math.hypot(e.x-this.me.x,e.z-this.me.z)<45;if(e.k==="fumo"){if(e.e<=0&&i){e.e=.045;let s=se()*6.28,r=Math.sqrt(se())*e.r*Math.min(1,e.t*1.6),a=se();this.fx.add(e.x+Math.cos(s)*r,e.y+.3+a*2.6,e.z+Math.sin(s)*r,0,.15,0,2.4,1.7,a>.5?"#d3d7da":"#aeb5ba",{t:1,a:.9,grow:.5})}}else if(e.k==="buco")this.hole(e,i);else{if(e.e<=0&&(e.e=.03,i)){let s=se()*6.28,r=Math.sqrt(se())*e.r;this.fx.add(e.x+Math.cos(s)*r,e.y+.15,e.z+Math.sin(s)*r,0,1.8+se(),0,.34,.55,["#ffcf4a","#ff8a2b","#ff5a1f"][Math.floor(se()*3)],{glow:2,grow:-.3})}if(e.d=(e.d||0)+t,e.d>.4&&(e.d=0,se()<.4&&nt("fire",e,.35),!e.ghost))for(let s of this.fighters)s.alive&&Math.hypot(s.x-e.x,s.z-e.z)<e.r+.2&&Math.abs(s.y-e.y)<1.4&&this.hurt(s,s===e.by?5:13,e.by,{w:e.w})}return e.t<e.life})}place(t){t.rig.root.position.set(t.x,t.y,t.z),t.rig.root.rotation.y=t.yaw}animate(t,e,i){this.fr=(this.fr||0)+1;let s=[];this.fighters.forEach((r,a)=>{if(!r.rig)return;let o=r.rig.mat.u;if(!r.alive){r.dead>0&&r.dead<1&&(r.dead=Math.min(1,r.dead+t*2.4)),r.gone+=t,r.flash=Math.max(0,r.flash-t*7),r.freeze=0;let _=Vs((r.gone-.75)/.8,0,1);o.uGone.value=_,_>=1&&(r.rig.root.visible=!1)}if(r.me&&r.alive){r.rig.root.visible=!1;return}if(!r.rig.root.visible)return;let l=r.rig.root.position;this.place(r),r.alive&&s.push(r);let c=Math.hypot(r.x-e.x,r.z-e.z);td.set(r.x,r.y+1,r.z);let h=!i||i.intersectsSphere({center:td,radius:1.6});if(!h&&(this.fr+a)%6)return;r.adt=0;let d=Math.sin(r.yaw),u=Math.cos(r.yaw),f=r.throwT>0?3:r.cur;r.wm.forEach((_,w)=>{w!==f&&(_.visible=!1)});let p=r.wm[f],v=r.throwT>0?r.throwT:r.swing,m=(r.yaw-(r.ly??r.yaw))/Math.max(t,.001);r.ly=r.yaw,r.rig.update({vx:r.vx*u-r.vz*d,vz:r.vx*d+r.vz*u,vy:r.vy,ground:r.ground,slide:r.crouch>.5,pitch:r.pitch,W:p.W,weapon:p,kick:r.kick,swing:v,reload:r.reloadT,raise:r.raise,dead:r.dead,turn:Vs(m,-6,6),emote:this.phase==="fine"&&r.alive&&(this.teams?r.team===this.winner:r===this.rank?.[0])?"vittoria":null},h?t:t*6),p.mag&&p.W.mag&&(p.mag.visible=!(r.reloadT>.28&&r.reloadT<.72)),r.tt-=t,r.tt<=0&&(r.tt=.22+se()*.1,Ir(this.M,r.x,r.y+1.1,r.z,r.tint)),o.uTint.value.lerp(r.tint,1-Math.exp(-t*7)),p.mat.u.uTint.value.copy(o.uTint.value),o.uFlash.value=r.flash*.5+(r.protect>0&&r.alive?.18+.12*Math.sin(this.time*14):0),o.uIce.value=r.freeze>0?Math.min(1,r.freeze*2):0,p.mat.u.uGone.value=o.uGone.value;let g=r.look.aura;r.alive&&g&&g!=="no"&&c<28&&nd(this.fx,g,r,r.look.auraCol,t)}),this.fx.shadows([...s,...this.medkits.filter(r=>r.on&&Math.hypot(r.x-e.x,r.z-e.z)<25)],this.world)}dispose(){this.fighters.forEach(t=>{t.rig?.dispose(),t.wm.forEach(e=>e.dispose())}),this.proj.forEach(t=>t.o?.geometry.dispose()),this.own.forEach(t=>t.dispose()),this.scene.remove(this.root)}};function nd(n,t,e,i,s){if(se()>s*20)return;let r=se()*6.28,a=.35+se()*.25,o=e.x+Math.cos(r)*a,l=e.z+Math.sin(r)*a,c=e.y;t==="neve"?n.add(o,c+1.9,l,0,-.7,0,.08,1.6,"#ffffff",{t:3,spin:2}):t==="scintille"?n.add(o,c+.1+se()*1.7,l,0,.5,0,.07,.6,i,{glow:3}):t==="fuoco"?n.add(o,c+.1,l,0,1.9,0,.22,.6,se()<.5?"#ffb347":"#ff5a1f",{glow:2,grow:-.25}):t==="stelle"?n.add(o,c+se()*1.8,l,0,.2,0,.13,.9,i,{t:3,spin:3,glow:1.6}):n.add(o,c+.1,l,0,.8,0,.26,1,"#8dff4a",{t:1,a:.35,grow:.2})}var Be=(n,t,e)=>new H(n,t,e),ts=new Di(0,0,0,"YXZ"),Ws=new Je,y_=new Je,Ka=(n,t,e)=>n+(t-n)*e,zc=n=>n*n*(3-2*n),ja=class{constructor(t,e){this.scene=new an,this.cam=new Xe(56,1,.02,6),this.rig=new jn(t,!0);let i=new Wn("#dfe8ff","#6a5a50",1.6),s=new qn("#fff2dc",2);s.position.set(.6,1,.5),this.scene.add(i,s),this.root=new ze,this.root.rotation.y=Math.PI,this.scene.add(this.root),this.root.add(this.rig.root),this.w=e.map(r=>{let a=ys(r.it,.0045);return a.visible=!1,this.root.add(a),a}),this.sx=this.sy=0,this.ph=0,this.k=0,this.kr=0,this.dip=0,this.idx=0,this.fl=new ae(new Ui(1,1),new Ke({transparent:!0,depthWrite:!1,blending:Ls,uniforms:{a:{value:0},r:{value:0},c:{value:new Et("#ffc46a")}},vertexShader:"varying vec2 u; void main(){ u=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float a,r; uniform vec3 c; void main(){ float l=length(u)*2., t=atan(u.x,u.y); float k=smoothstep(1.,0.,l/(.45+.55*pow(abs(cos(t*2.5+r)),3.))); gl_FragColor=vec4(mix(c,vec3(1.),k*k)*k*2.,k*a); }"})),this.fl.renderOrder=9,this.root.add(this.fl),this.fl.rotation.y=Math.PI}update(t,e,i,s){let r=t.throwT>0?3:t.cur,a=this.w[r],o=a.W,l=this.rig,c=l.id;this.w.forEach((R,U)=>R.visible=U===r),this.t=(this.t||0)+e;let h=Math.hypot(t.vx,t.vz),d=t.ground&&t.slideT<=0?Math.min(1,h/6):0,u=zc(t.ads),f=t.crouch;this.ph+=h*e*1.55,this.sx=Ka(this.sx,Os.clamp(i.x*1.3,-.09,.09),1-Math.exp(-e*11)),this.sy=Ka(this.sy,Os.clamp(i.y*1.3,-.07,.07),1-Math.exp(-e*11)),this.mvs=Ka(this.mvs||0,d,1-Math.exp(-e*9)),this.air=Ka(this.air||0,t.ground?0:Os.clamp(-t.vy*.012,-.06,.06),1-Math.exp(-e*8)),t.dip&&(this.dip=t.dip,t.dip=0),this.dip*=Math.exp(-e*9),t.kick>=.99&&(this.kr=__()*.6-.3),this.k=Ka(this.k,t.kick,1-Math.exp(-e*40));let p=this.k*Math.min(1.4,.35+(t.w.s.recoil||0)*.35),v=1-u*.85,m,g=new Je;if(o.melee){let R=t.swing,U=t.items[2].s.big?1-zc(Math.min(1,Math.min(R,1-R)*8)):0;if(m=Be(-.19,-.17-.05*U,.36+.1*U),ts.set(.5,.12,.1),g.setFromEuler(ts),R>0){let B=Be(0,0,0);Zu(o,R,B,g),m.add(B.multiply(Be(1.15,.75,.7)))}U>0&&(Ws.setFromEuler(ts.set(.62,-.62,-.42)),t.items[2].s.big>1&&Ws.multiply(y_.setFromEuler(ts.set(0,1.25,0))),g.slerp(Ws,U))}else if(o.util){m=Be(-.18,-.16,.36);let R=t.throwT;t.items[3].s.self?m.lerp(Be(-.02,-.12,.3),zc(Math.min(1,R*2.5))):(m.y+=Math.sin(Math.min(1,R*1.1)*3.1)*.14,m.z+=R<.5?-.22*R:(R-.5)*.7,g.setFromEuler(ts.set(R<.5?-R:R,0,0)),t.thrown&&(a.visible=!1))}else{let R=o.pistol?Be(-.115,-.165,.48):o.shoulder?Be(-.19,-.22,.36):o.short?Be(-.13,-.185,.46):Be(-.145,-.195,.45),U=o.pistol?.34:o.scope?.17+-o.sz+.1:.3;m=R.lerp(Be(0,-o.sight,U),u),g.setFromEuler(ts.set(0,.035*(1-u),0))}let _=this.mvs*v;m.x+=Math.sin(this.ph)*.011*_+this.sx*.35*v,m.y+=-Math.abs(Math.cos(this.ph))*.011*_+Math.sin(this.t*1.6)*.0025*v-this.sy*.3*v+this.air*v-this.dip*.1*v,m.z-=p*.055*(1-u*.4),m.y+=p*.004,g.multiply(Ws.setFromEuler(ts.set(-p*.075*(1-u*.7)+this.sy*v,this.sx*v+this.kr*p*.03,Math.sin(this.ph)*.012*_+this.sx*.8*v+f*-.16*v))),f&&(m.x+=.02*f*v,m.y+=.015*f*v);let w=1-zc(t.throwT>0?Math.min(1,t.throwT*6):t.raise);if(w>0&&(m.y-=w*.24,g.multiply(Ws.setFromEuler(ts.set(w*.8,0,w*.3)))),t.reloadT>0){let R=Math.sin(Math.min(1,Math.max(0,t.reloadT))*Math.PI),U=Math.min(1,R*2);m.add(Be(.02*U,-.012*U,-.02*U)),g.multiply(Ws.setFromEuler(ts.set(-.3*U,.1*U,.42*U))),t.reloadT>.7&&t.reloadT<.82&&(m.y+=.012*Math.sin((t.reloadT-.7)/.12*3.14))}if(a.position.copy(m),a.quaternion.copy(g),a.fold=o.melee||o.util?0:u,a.mag&&(a.mag.visible=!(t.reloadT>.28&&t.reloadT<.55)&&!(a.W.mag&&t.w.s.loaded&&t.w.ammo<=0)),a.mov){let R=t.w.s.mov;a.mov.position.z=R==="slide"?-Math.max(0,t.kick)*.045:R==="pump"?-.1*Math.max(0,Math.sin(Os.clamp((.62-t.next)/.4,0,1)*3.14))*(t.next>0?1:0):R==="bolt"?-.07*Math.max(0,Math.sin(Os.clamp((1-t.next)/.6,0,1)*3.14))*(t.next>0?1:0):0}let M=Be(0,-.38-.08*u,.2-.08*u),A=l.P,T=A[c.chest];for(let R=0;R<l.bones.length;R++)l.wq[R].identity(),l.wp[R].copy(A[R]).sub(T).add(M);l.place(c.uarmL),l.place(c.uarmR);let x=t.reloadT>0&&o.mag&&!o.melee,E={W:o,reload:t.reloadT};l.holdWeapon(m,g,o,x?l.magHand(E):1)||(x?l.reloadHand(E,{p:m,q:g,a:Ws.identity().clone()}):o.melee?(l.limb("uarmL","farmL","handL",Be(.24,-.3+Math.sin(this.ph)*.02*_,.26),Be(.6,-.8,-.2),l.L.ua,l.L.fa,fm(l)),l.wq[c.handL].copy(l.wq[c.farmL])):(l.limb("uarmL","farmL","handL",Be(.25,-.55,.1),Be(.6,-.8,-.2),l.L.ua,l.L.fa,fm(l)),l.wq[c.handL].copy(l.wq[c.farmL]))),l.flush(),l.mat.u.uTint.value.lerp(s,1-Math.exp(-e*7)),a.mat.u.uTint.value.copy(l.mat.u.uTint.value),l.mat.u.uIce.value=t.freeze>0?.8:0;let N=t.kick>.72&&!o.melee&&!o.util&&!t.w.s.beam&&!t.w.s.silent;if(this.fl.visible=N,N){let R=Be(...o.muzzle).applyQuaternion(g).add(m),U=(o.pistol?.15:.2)*(t.w.s.pellets>1?1.6:1)*(1-u*.35);this.fl.position.copy(R),this.fl.scale.setScalar(U),this.fl.material.uniforms.a.value=1,this.fl.material.uniforms.r.value=this.kr*20}}dispose(){this.rig.dispose(),this.w.forEach(t=>t.dispose())}},__=Math.random,sd;function fm(){if(!sd){let n=Be(.7071,-.7071,0),t=Be(0,0,0).crossVectors(n,Be(0,0,1)),e=Be(0,0,0).crossVectors(n,t).normalize(),i=Be(0,0,0).crossVectors(e,n).normalize();sd=new Je().setFromRotationMatrix(new $t().makeBasis(n,i,e)).invert()}return sd}var kc=n=>document.querySelector(n),Bc=class{constructor(t){this.i={mx:0,mz:0,jump:!1,slide:!1,slideHold:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1,crouch:!1},this.look={x:0,y:0},this.on=!1,this.touch=matchMedia("(pointer:coarse)").matches,this.k={},this.P=new Map,this.adsT=!1,this.mf=!1,this.tf=0,this.jo=null,this.cv=t,this.onPause=()=>{},this.onTab=()=>{};let e=kc("#hud");e.addEventListener("pointerdown",i=>this.down(i)),addEventListener("pointermove",i=>this.move(i));for(let i of["pointerup","pointercancel"])addEventListener(i,s=>this.up(s));e.addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("keydown",i=>{if(!this.on||i.repeat)return;let s=i.code;this.k[s]=!0,s==="Space"&&(this.i.jump=!0,i.preventDefault()),(s==="ShiftLeft"||s==="KeyC"||s==="ControlLeft")&&(this.i.slide=!0),s==="KeyR"&&(this.i.reload=!0),(s==="KeyG"||s==="KeyQ"||s==="Digit4")&&(this.i.util=!0),/^Digit[123]$/.test(s)&&(this.i.slot=+s[5]-1),s==="KeyF"&&(this.i.slot=2),s==="Tab"&&(i.preventDefault(),this.onTab(!0)),(s==="Escape"||s==="KeyP")&&this.onPause()}),addEventListener("keyup",i=>{this.k[i.code]=!1,i.code==="Tab"&&this.onTab(!1)}),addEventListener("blur",()=>{this.k={}}),addEventListener("wheel",i=>{this.on&&document.pointerLockElement&&(this.whl=Math.sign(i.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.on&&!this.touch&&this.onPause()}),document.addEventListener("mousemove",i=>{this.on&&document.pointerLockElement&&(this.look.x+=i.movementX*.0022,this.look.y+=i.movementY*.0022)}),document.addEventListener("mousedown",i=>{!this.on||!document.pointerLockElement||(i.button===0&&(this.mf=!0),i.button===2&&(this.mads=!0))}),document.addEventListener("mouseup",i=>{i.button===0&&(this.mf=!1),i.button===2&&(this.mads=!1)})}lock(){if(!this.touch)try{document.body.requestPointerLock()?.catch?.(()=>{})}catch{}}start(){this.on=!0,this.clear(),this.lock()}stop(){this.on=!1,this.clear(),document.pointerLockElement&&document.exitPointerLock()}clear(){this.P.clear(),this.k={},this.tf=0,this.mf=this.mads=this.adsT=!1,this.slH=!1,this.joy(null),this.look.x=this.look.y=0,Object.assign(this.i,{mx:0,mz:0,jump:!1,slide:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1}),document.querySelectorAll(".tb.on").forEach(t=>t.classList.remove("on"))}joy(t){this.jo=t;let e=kc("#joy");e.classList.toggle("act",!!t),t?(e.style.left=t.ox+"px",e.style.top=t.oy+"px"):(e.style.left=e.style.top="",kc("#knob").style.transform="")}down(t){if(!this.on)return;if(t.pointerType==="mouse"){if(!document.pointerLockElement&&!this.touch&&!t.target.closest("[data-hud]")&&this.lock(),!this.touch)return}else this.touch||(this.touch=!0,document.body.classList.add("touch"));t.preventDefault();let e=t.target.closest("[data-b]"),i={x:t.clientX,y:t.clientY,k:"look"};if(e){let s=e.dataset.b;i.b=e,e.classList.add("on"),s==="fire"?(i.k="fire",this.tf++):s==="ads"?(this.adsT=!this.adsT,i.k="look"):s==="jump"?this.i.jump=!0:s==="slide"?(this.i.slide=!0,this.slH=!0,i.k="slide"):s==="reload"?this.i.reload=!0:s==="util"?this.i.util=!0:s[0]==="s"&&(this.i.slot=+s[1]),V.set.vib&&navigator.vibrate?.(8)}else if((V.set.left?t.clientX>innerWidth*.58:t.clientX<innerWidth*.42)&&!this.jo){i.k="joy";let r=62*V.set.btn;i.ox=Math.max(r,Math.min(innerWidth-r,t.clientX)),i.oy=Math.max(r,Math.min(innerHeight-r,t.clientY)),this.joy(i)}this.P.set(t.pointerId,i)}move(t){let e=this.P.get(t.pointerId);if(!e)return;let i=t.clientX-e.x,s=t.clientY-e.y;if(e.k==="joy"){let r=52*V.set.btn,a=t.clientX-e.ox,o=t.clientY-e.oy,l=Math.hypot(a,o);l>r*1.5&&(e.ox+=a*(1-r*1.5/l),e.oy+=o*(1-r*1.5/l),this.joy(e),a=t.clientX-e.ox,o=t.clientY-e.oy,l=Math.hypot(a,o));let c=l<7?0:Math.min(1,l/(r*.72))/(l||1);this.i.mx=a*c,this.i.mz=-o*c;let h=Math.min(1,r/(l||1));kc("#knob").style.transform=`translate(${a*h}px,${o*h}px)`}else{let r=1.9/Math.min(innerHeight,520),a=Math.hypot(i,s),o=1+Math.min(.7,a*.014);this.look.x+=i*r*o,this.look.y+=s*r*o*.85}e.x=t.clientX,e.y=t.clientY}up(t){let e=this.P.get(t.pointerId);e&&(this.P.delete(t.pointerId),e.b?.classList.remove("on"),e.k==="joy"&&(this.joy(null),this.i.mx=this.i.mz=0),e.k==="fire"&&(this.tf=Math.max(0,this.tf-1)),e.k==="slide"&&(this.slH=!1))}poll(t){let e=this.i,i=this.k;if(!this.touch||i.KeyW||i.KeyA||i.KeyS||i.KeyD){let s=(i.KeyD||i.ArrowRight?1:0)-(i.KeyA||i.ArrowLeft?1:0),r=(i.KeyW||i.ArrowUp?1:0)-(i.KeyS||i.ArrowDown?1:0),a=Math.hypot(s,r)||1;this.jo||(e.mx=s/a,e.mz=r/a)}return e.fire=this.mf||this.tf>0,e.ads=this.mads||this.adsT,e.slideHold=this.slH||i.ShiftLeft||i.KeyC||i.ControlLeft||!1,e.crouch=!!e.slideHold,this.whl&&(e.slot=(t.cur+this.whl+3)%3,this.whl=0),t.reloadT>0&&this.touch&&this.adsT,e}done(){let t=this.i;t.jump=t.slide=t.reload=t.util=!1,t.slot=-1}};var He=(n=0,t=0,e=0)=>new H(n,t,e),rd=(n,t,e)=>n+(t-n)*e,zr={borgo:{p:[0,0,8],yaw:0},porto:{p:[-20,3.5,-22.4],yaw:4.712}};function od(n,t){let e=r=>t.wp[t.id[r]],i=e("head"),s=t.S?.[t.id.head]?.[0]||1;switch(n){case"head":case"ears":case"eyes":case"brows":case"mouth":case"beard":case"face":case"volto":return[He(0,i.y+.135*s,i.z),.56*s,n==="ears"?.6:.3];case"hair":return[He(0,i.y+.165*s,i.z),.8*s,.55];case"hat":return[He(0,i.y+.21*s,i.z),.86*s,.4];case"torso":return[He(0,e("chest").y,0),1,.35];case"shoulders":return[He(0,e("chest").y+.1,0),.95,.4];case"legs":return[He(0,e("hips").y*.56,0),1.18,.35];case"shoes":return[He(0,.12,.04),.56,.6];case"gloves":return[e("handL").clone().add(He(0,-.05,0)),.42,.7];case"back":return[He(0,e("chest").y,-.1),1.5,2.6];case"tail":return[He(0,e("hips").y-.1,-.2),1.25,2.4];default:return[He(0,i.y*.585,0),i.y*1.62,.25]}}var Hc=class{constructor(t){this.app=t,this.root=new ze,this.spin=.25,this.ts=.25,this.cT=He(0,.9,0),this.cS=2.3,this.slot="",this.mode="char",this.off=0,this.emT=0}look(t=V.look){let e=hn(t);this.rig?this.rig.set(e):(this.rig=new jn(e),this.root.add(this.rig.root)),this.L=t}hold(t=!0){this.w&&(this.rig.root.remove(this.w),this.w.dispose(),this.w=null),t&&(this.w=ys(Fr()[0],.003),this.rig.root.add(this.w))}weapon(t){if(this.g&&(this.root.remove(this.gp),this.g.dispose(),this.g=null),!t){this.mode="char";return}this.mode="gun",this.g=ys(t,.0045);let e=new Si().setFromObject(this.g),i=e.getCenter(He()),s=e.getSize(He());this.g.position.copy(i).negate(),this.gp=new ze,this.gp.add(this.g),this.root.add(this.gp),this.tall=s.y>s.z*1.5,this.len=this.tall?s.y*.85:s.z,this.gs=Math.max(this.tall?s.y:s.z,(this.tall?s.z:s.y)*1.6,.3)*.8,this.tall&&(this.g.parent.rotation.order="YXZ")}focus(t){if(this.slot=t,this.rig){let e=od(t,this.rig);this.ts=this.spin+Math.atan2(Math.sin(e[2]-this.spin),Math.cos(e[2]-this.spin))}}emote(t){this.em=t,this.emT=4.5}update(t,e,i,s){let r=zr[i.id],a=this.rig;if(this.root.position.set(...r.p),this.root.rotation.y=r.yaw,this.spin=rd(this.spin,this.ts,1-Math.exp(-t*9)),this.emT-=t,a.root.visible=this.mode==="char",this.gp&&(this.gp.visible=this.mode==="gun"),this.tn||=new Et(1,1,1),(this.lt=(this.lt||0)-t)<0){this.lt=1,Ir(i,r.p[0],r.p[1]+1.2,r.p[2],this.tn);let m=Math.max(this.tn.r,this.tn.g,this.tn.b);this.tn.multiplyScalar((i.night?2.1:1.9)/m).lerp(new Et(1.9,1.75,1.6),.5)}let o,l;if(this.mode==="gun")this.gt=(this.gt||0)+t,this.gp.position.y=1.4+Math.sin(this.gt*1.3)*.012,this.gp.rotation.set(0,-Math.PI/2+this.spin-.25+Math.sin(this.gt*.5)*.16,0),this.tall&&(this.gp.rotation.x=1),this.g.mat.u.uTint.value.copy(this.tn),o=He(0,1.4,0),l=Math.max(this.gs*1.5,this.len/(s*Math.max(.3,1-2*Math.abs(this.off))));else{a.root.rotation.y=this.spin;let m=this.w&&this.slot==="";this.w&&(this.w.visible=m&&this.emT<=0);let g=this.emT>0?this.em:m||this.slot?null:V.look.emote;a.update({vx:0,vz:0,vy:0,ground:!0,menu:!0,pitch:0,raise:1,emote:g,look:[Math.sin(a.t*.4)*.12,0],...m&&this.emT<=0?{weapon:this.w,W:this.w.W,kick:0,swing:0,reload:0}:{}},t),a.mat.u.uTint.value.copy(this.tn),this.w&&this.w.mat.u.uTint.value.copy(this.tn);let _=od(this.slot,a);o=_[0],l=_[1]*(this.slot&&this.slot!=="full"?1.3:1),(V.look.aura!=="no"||this.L.aura!=="no")&&this.L.aura!=="no"&&nd(this.app.fx,this.L.aura,{x:r.p[0],y:r.p[1],z:r.p[2]},this.L.auraCol,t)}let c=1-Math.exp(-t*7);this.cT.lerp(o,c),this.cS=rd(this.cS,l,c),this.offC=rd(this.offC??this.off,this.off,c);let h=26,d=this.cS/2/Math.tan(h*Math.PI/360)*1.08,u=He(0,.05,1).applyAxisAngle(He(0,1,0),r.yaw).normalize(),f=this.cT.clone().applyAxisAngle(He(0,1,0),r.yaw).add(this.root.position);e.position.copy(f).addScaledVector(u,d),e.lookAt(f),e.fov=h,e.aspect=s;let p=1e3,v=1e3/s;e.setViewOffset(p,v,this.offC*p,0,p,v),e.updateProjectionMatrix()}},ad=new Uint8Array(256).map((n,t)=>{let e=t/255*1.12;return e=Math.min(1,e),Math.round(255*(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055))}),Vc=class{constructor(t){this.app=t,this.c=new Map,this.q=[],this.s=new an,this.s.add(new Wn("#ffffff","#8a7a70",2.2));let e=new qn("#fff4e0",2.6);e.position.set(.8,1.2,1),this.s.add(e),this.cam=new Xe(22,1,.05,30),this.rt=[[192,192],[288,144]].map(([i,s])=>new Mi(i,s,{samples:4}))}get(t,e){let i=document.createElement("canvas");i.className="th";let s=this.c.get(t);return[i.width,i.height]=e.w?[288,144]:[192,192],s?(i.getContext("2d").drawImage(s,0,0),i):(this.q.push({key:t,job:e,c:i}),i)}weapon(t,e=""){return this.get("w"+t.w+JSON.stringify(t.skin)+JSON.stringify(t.att||{})+e,{w:t})}piece(t,e,i){let s={...t,[e]:i};return(e==="hair"||e==="ears")&&(s.hat="no"),["eyes","brows","mouth","beard","head"].includes(e)&&(s.face="no"),(e==="eyes"||e==="mouth"||e==="brows"||e==="beard")&&(s.head="umano"),e==="torso"&&(s.shoulders="no",s.back="no"),e==="hat"&&(s.back="no"),this.get(e+i+JSON.stringify([s.style[e],s.skin,s.hairCol,s.head,s.hair,s.torso,s.legs,s.body,e==="face"||e==="hat"?s.ears:0]),{L:s,slot:e})}full(t){return this.get("f"+JSON.stringify(t),{L:t,slot:"full"})}clear(){this.q.length=0}tick(t=7){if(this.q.length>8){let i=s=>{let r=s.c.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight?0:1};this.q=this.q.map(s=>[i(s),s]).sort((s,r)=>s[0]-r[0]).map(s=>s[1])}let e=performance.now();for(;this.q.length&&performance.now()-e<t;){let i=this.q.shift();if(!i.c.isConnected&&this.q.length<80&&!i.keep){if(!i.try&&(i.try=1,this.q.push(i),this.q.every(r=>r.try)))break;continue}let s=this.c.get(i.key);if(s){i.c.getContext("2d").drawImage(s,0,0);continue}this.draw(i),this.c.size>260&&this.c.delete(this.c.keys().next().value)}}draw(t){let e=this.app.renderer,i=this.rt[t.job.w?1:0],s=this.cam;this.s.environment=this.app.M?.env||null;let r;if(t.job.w){r=ys(t.job.w,.014),this.s.add(r);let v=new Si().setFromObject(r).getSize(He());v.y>v.z*1.5&&(r.rotation.x=Math.PI/2),r.updateMatrixWorld(!0);let m=new Si().setFromObject(r),g=m.getCenter(He()),_=m.getSize(He()),w=Math.max(_.y*1.12,_.z*.56*1.02,.12),M=w/2/Math.tan(11*Math.PI/180)+_.x/2;s.position.set(g.x-M*.96,g.y+M*.16,g.z+M*.22),s.lookAt(g),s.aspect=2}else{this.rig?this.rig.set(hn(t.job.L)):this.rig=new jn(hn(t.job.L)),r=this.rig.root,this.s.add(r),this.rig.update({vx:0,vz:0,ground:!0,menu:!0,pitch:0,raise:1},.016);let v=od(t.job.slot,this.rig),m=v[1]/2/Math.tan(11*Math.PI/180);r.rotation.y=v[2];let g=v[0].applyAxisAngle(He(0,1,0),v[2]);s.position.set(g.x,g.y+m*.08,g.z+m),s.lookAt(g),s.aspect=1}s.updateProjectionMatrix();let a=e.getClearColor(new Et),o=e.getClearAlpha();e.setRenderTarget(i),e.setClearColor(0,0),e.clear(),e.render(this.s,s);let l=i.width,c=i.height,h=new Uint8Array(l*c*4);e.readRenderTargetPixels(i,0,0,l,c,h),e.setRenderTarget(null),e.setClearColor(a,o),this.s.remove(r),t.job.w&&r.dispose();let d=t.c.getContext("2d"),u=d.createImageData(l,c),f=u.data;for(let v=0;v<c;v++)for(let m=0;m<l;m++){let g=((c-1-v)*l+m)*4,_=(v*l+m)*4,w=h[g+3];if(!w)continue;let M=255/w;f[_]=ad[Math.min(255,h[g]*M|0)],f[_+1]=ad[Math.min(255,h[g+1]*M|0)],f[_+2]=ad[Math.min(255,h[g+2]*M|0)],f[_+3]=w}d.putImageData(u,0,0);let p=document.createElement("canvas");p.width=l,p.height=c,p.getContext("2d").drawImage(t.c,0,0),this.c.set(t.key,p)}};function y(n,t,...e){let[i,...s]=n.split("."),[r,a]=i.split("#"),o=document.createElement(r||"div");a&&(o.id=a),s.length&&(o.className=s.join(" ")),t!=null&&(typeof t!="object"||t instanceof Node||Array.isArray(t))&&(e.unshift(t),t=null);for(let l in t||{}){let c=t[l];if(!(c==null||c===!1))if(l.startsWith("on"))o.addEventListener(l.slice(2),c);else if(l==="style")for(let h in c)h.startsWith("--")?o.style.setProperty(h,c[h]):o.style[h]=c[h];else l==="html"?o.innerHTML=c:l==="value"||l==="checked"?o[l]=c:o.setAttribute(l,c===!0?"":c)}for(let l of e.flat(3))l!=null&&l!==!1&&o.append(l);return o}var b_={coin:'<circle cx="12" cy="12" r="9.5" fill="#ffb627" stroke="#8a5a00" stroke-width="1.6"/><path d="M8 8h8M12 8v9" fill="none" stroke="#8a5a00" stroke-width="1.8" stroke-linejoin="round"/>',back:'<path d="M14.5 5 7.5 12l7 7"/>',friends:'<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 5.300a3.300 3.300 0 0 1 0 6.400M18 14.500c2.200.8 3.300 2.700 3.600 5.500"/>',play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.6 3.6-7 8-7s7.400 2.400 8 7"/>',gun:'<path d="M2.500 7.500h18v4h-7.500l-1 3H9.500L8 20H4l1.700-8.500H2.500z"/>',shop:'<path d="M4 9.500V20h16V9.500M3 4h18l1 5.500H2zM9.500 20v-6h5v6"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',x:'<path d="M5 5l14 14M19 5 5 19"/>',check:'<path d="m4.500 12.500 5 5 10-11"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.700" cy="8.700" r="1.200" fill="currentColor"/><circle cx="15.300" cy="15.300" r="1.200" fill="currentColor"/><circle cx="12" cy="12" r="1.200" fill="currentColor"/>',lock:'<rect x="5" y="11" width="14" height="9.500" rx="1.500"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>',aim:'<circle cx="12" cy="12" r="7"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>',jump:'<path d="M12 20V5M5.500 11 12 4.500 18.500 11"/>',slide:'<path d="M12 4v13M5.500 11.500 12 18l6.500-6.500M5 21h14"/>',reload:'<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M20 3v5h-5"/>',fire:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="3.500" fill="currentColor"/>',heart:'<path d="M12 20.500S3.500 15 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6-8.500 11.500-8.500 11.500z" fill="currentColor"/>',head:'<circle cx="12" cy="11" r="7"/><path d="M12 1v5M12 16v6M2 11h5M17 11h5"/>',up:'<path d="m5 16 5-5 3 3 6-7M14 7h5v5"/>',down:'<path d="m5 7 5 5 3-3 6 7M14 16h5v-5"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.300 3 4 3s3-1 4-3M9 9.500v.1M15 9.500v.1"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',save:'<path d="M6 3.500h12V21l-6-4.500L6 21z"/>',share:'<path d="M12 15V3.500M7.500 8 12 3.500 16.500 8M5 13v7.500h14V13"/>'},ii=(n,t="")=>{let e=document.createElement("span");return e.className="ic "+t,e.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b_[n]||""}</svg>`,e},Ee=n=>Math.round(n).toLocaleString("it-IT"),Pi=n=>y("span.coins",ii("coin"),y("b",Ee(n)));var M_=n=>document.querySelector(n),Ln=new H,S_=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),Gc=class{constructor(t){this.app=t;let e=(i,s,r="")=>y("button.tb."+i+r,{"data-b":i,"data-hud":1,"aria-label":{fire:"Spara",ads:"Mira",jump:"Salta",slide:"Scivola",reload:"Ricarica",util:"Utilit\xE0"}[i]},ii(s));this.r=M_("#hud"),this.r.append(this.vig=y("div.vig"),this.scope=y("div.scope",y("i"),y("i")),this.dirs=y("div.dirs"),this.cross=y("div.cross",y("i"),y("i"),y("i"),y("i"),y("b")),this.hm=y("div.hm",y("i"),y("i"),y("i"),y("i")),this.nm=y("div.nm"),this.nums=y("div.nums"),this.tags=y("div.tags"),y("div.top",this.lead=y("div.lead"),y("div.clock",this.clk=y("b"),this.goal=y("span")),y("div.feedw",this.feed=y("div.feed"))),this.pbtn=y("button.pbtn",{"data-hud":1,"aria-label":"Pausa",onclick:()=>t.pause(!0)},ii("pause")),this.ban=y("div.ban"),this.big=y("div.big"),this.death=y("div.death"),y("div#joy",y("div#knob")),y("div.btns",this.fire=e("fire","fire"),e("ads","aim"),e("jump","jump"),e("slide","slide"),e("reload","reload"),this.util=e("util","fire")),y("button.tb.fire2",{"data-b":"fire","data-hud":1,"aria-label":"Spara"},ii("fire")),y("div.bot",y("div.hp",ii("heart"),y("div.bar",this.hg=y("u"),this.hb=y("i")),this.hn=y("b")),this.slots=y("div.slots")),this.am=y("div.ammo",this.amn=y("b"),this.amt=y("span")),this.fps=y("div.fps"),this.tab=y("div.tab")),this.dn=[],this.stop()}start(t){this.G=t,document.body.classList.add("ingame"),document.body.classList.toggle("lefty",V.set.left),this.r.style.setProperty("--k",V.set.btn),this.feed.replaceChildren(),this.nums.replaceChildren(),this.dirs.replaceChildren(),this.dn=[],this.ban.className="ban",this.death.classList.remove("on"),this.big.className="big",this.last={},this.hd=1,this.shown=0,this.slots.replaceChildren(...t.me.items.slice(0,3).map((e,i)=>y("button",{"data-b":"s"+i,"data-hud":1,"aria-label":e.s.name},this.app.thumbs.weapon(e.it),y("em",String(i+1))))),this.util.replaceChildren(this.app.thumbs.weapon(t.me.items[3].it),this.ucd=y("u"),y("em","4")),this.app.thumbs.q.forEach(e=>{e.keep=!0}),this.app.thumbs.tick(400),this.goal.textContent="a "+t.opt.goal,this.r.classList.toggle("teams",t.teams),this.marks=t.teams?t.fighters.filter(e=>e!==t.me).map(e=>({f:e,e:y("span"+(e.team?".foe":""),e.team?null:y("b",e.name),y("i"))})):[],this.tags.replaceChildren(...this.marks.map(e=>e.e))}stop(){document.body.classList.remove("ingame"),this.tab.classList.remove("on"),this.G=null}set(t,e,i){this.last[t]!==e&&(this.last[t]=e,i(e))}re(t,e){t.className=t.className.replace(/ ?\bgo\b/,""),t.offsetWidth,t.className+=" go"+(e?" "+e:"")}hit(t,e,i,s,r){this.hm.className="hm"+(r?" dead":e?" crit":""),this.re(this.hm);let a=this.G.time,o=this.dn.find(l=>l.t===i&&a-l.at<.45&&l.n<400);o||(o={t:i,n:0,e:y("span"),at:a,dx:(Math.random()-.5)*36},o.w=new H(i.x,i.y+i.eye+.35,i.z),this.nums.append(o.e),this.dn.push(o)),o.n+=t,o.at=a,o.w.set(i.x,i.y+i.eye+.35,i.z),o.e.textContent=o.n,o.e.className=e?"c":""}hurt(t,e,i){if(!e||e===i.me)return;let s=y("i");s.f=e,s.a=1,this.dirs.append(s),this.dirs.children.length>5&&this.dirs.firstChild.remove()}kill(t,e,i,s){let r=i.w&&Lt[i.w],a=l=>s.teams?l.team?".foe":".ally":"";for(this.feed.prepend(y("div"+(t.me||e?.me?".me":""),e?y("b"+a(e),e.name):null,y("span",e?r?r.name:"botto":"fuori gioco"),i.head?ii("head"):null,y("b"+a(t),t.name)));this.feed.children.length>4;)this.feed.lastChild.remove();let o=this.feed.firstChild;if(setTimeout(()=>o.remove(),5200),e?.me&&!t.me){let l=e.streak,c=l>=7?"INARRESTABILE":l===5?"CINQUE DI FILA":l===3?"TRE DI FILA":i.head?"IN TESTA!":["STESO","SISTEMATO","A NANNA","BUONANOTTE"][Math.floor(Math.random()*4)];this.ban.replaceChildren(y("b",c),y("span",t.name)),this.ban.className="ban"+(i.head?" c":""),this.re(this.ban)}t.me&&(this.death.replaceChildren(y("b",e?"STESO":"AHIA"),e?y("span","da ",y("strong",e.name),r?" con "+r.name:"",` \xB7 gli restano ${Math.max(0,Math.round(e.hp))}`):y("span",r?"Ti sei colpito con "+r.name:"Sei caduto"),this.dt=y("em")),this.death.classList.add("on"))}toast(t,e=""){this.ban.replaceChildren(y("b",t)),this.ban.className="ban small "+e,this.re(this.ban)}go(){this.big.textContent="TITAN CLASH!",this.big.className="big",this.re(this.big,"last")}end(t,e){this.big.textContent=e?{win:"VITTORIA!",lose:"SCONFITTA",draw:"PAREGGIO"}[e]:t===1?"HAI VINTO!":"FINE",this.tags.replaceChildren(),this.marks=[],this.big.className="big stay",this.death.classList.remove("on")}board(t){let e=this.G;e&&(this.tab.classList.toggle("on",t),t&&this.tab.replaceChildren(ld(e.ranking())))}update(t,e,i){let s=e.me,r=s.w,a=this.last;this.set("clk",S_(Math.ceil(e.left)),u=>{this.clk.textContent=u,this.clk.classList.toggle("low",e.left<31)});let o=Math.max(0,Math.ceil(s.hp));this.hd+=(o/150-this.hd)*Math.min(1,t*4),this.set("hp",o,u=>{this.hn.textContent=u,this.hb.style.transform=`scaleX(${u/150})`,this.hb.parentNode.parentNode.classList.toggle("low",u<50),this.vig.style.opacity=s.alive?Math.max(0,1-u/70):0}),this.hg.style.transform=`scaleX(${this.hd})`,this.set("am",r.s.slot===2?"":r.ammo+(s.reloadT>0?"r":""),()=>{this.am.style.visibility=r.s.slot===2?"hidden":"",this.amn.textContent=s.reloadT>0?"\xB7\xB7\xB7":r.ammo,this.amt.textContent="/"+r.s.mag,this.am.classList.toggle("low",r.ammo<=r.s.mag*.25)}),this.set("cur",s.cur,u=>[...this.slots.children].forEach((f,p)=>f.classList.toggle("on",p===u)));let l=Math.ceil(s.utilCd*10)/10;this.set("cd",l,u=>{this.ucd.textContent=u>0?Math.ceil(u):"",this.util.classList.toggle("cd",u>0)});let c=r.s,h=s.alive&&c.scoped&&s.ads>.82;this.set("sc",h,u=>this.scope.classList.toggle("on",u));let d=Math.max(3,(c.spread?.[0]||1)*(1-s.ads*.8)*5+s.bloom*7+Math.hypot(s.vx,s.vz)*.5*(1-s.ads)+(s.ground?0:5));if(this.cross.style.setProperty("--g",d.toFixed(1)+"px"),this.set("cr",!s.alive||h?0:s.ads>.75&&c.slot<2?3:c.slot===2?2:1,u=>{this.cross.className="cross c"+u}),this.set("tg",s.alive&&s.onT?s.onT.name:"",u=>{this.nm.textContent=u,this.cross.classList.toggle("en",!!u)}),this.cross.classList.toggle("en",!!s.onT),this.shown-=t,this.shown<=0){this.shown=.35;let u=e.ranking(),f=u.indexOf(s),p=u.slice(0,3);f>2&&p.push(s),this.lead.replaceChildren(...e.teams?["La tua squadra","Avversari"].map((v,m)=>y("div.side"+(m?".foe":".ally"),y("span",v),y("b",e.score(m)))):p.map(v=>y("div"+(v.me?".me":""),y("i",u.indexOf(v)+1+"\xB0"),y("span",v.name),y("b",v.kills)))),V.set.fps?this.fps.textContent=Math.round(this.app.fps||0)+" fps":this.fps.textContent="",this.tab.classList.contains("on")&&this.board(!0)}e.phase==="conto"&&this.set("cnt",Math.ceil(e.cd),u=>{u>0&&u<4&&(this.big.textContent=u,this.big.className="big",this.re(this.big))}),this.set("al",s.alive,u=>{u&&this.death.classList.remove("on"),this.r.classList.toggle("dead",!u)}),!s.alive&&this.dt&&this.set("rt",Math.ceil(s.respawn),u=>{this.dt.textContent=u>0?"Rientri tra "+u:""});for(let{f:u,e:f}of this.marks){let p=u.alive;p&&(Ln.set(u.x,u.y+u.eye+.42,u.z).project(i),p=Ln.z<1&&Math.abs(Ln.x)<1.05&&Math.abs(Ln.y)<1.1&&(!u.team||!e.smoked(i.position,u)&&e.world.los(i.position,{x:u.x,y:u.y+u.eye,z:u.z}))),f.style.display=p?"":"none",p&&(f.style.transform=`translate(${((Ln.x+1)/2*innerWidth).toFixed(1)}px,${((1-Ln.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-100%)`)}for(let u of[...this.dirs.children]){if(u.a-=t*.8,u.a<=0){u.remove();continue}let f=Math.atan2(u.f.x-s.x,u.f.z-s.z)-s.yaw;u.style.transform=`rotate(${-f}rad)`,u.style.opacity=Math.min(1,u.a*1.6)}this.dn=this.dn.filter(u=>{let f=e.time-u.at;return f>.8?(u.e.remove(),!1):(Ln.copy(u.w).project(i),u.e.style.display=Ln.z>1?"none":"",u.e.style.transform=`translate(${((Ln.x+1)/2*innerWidth+u.dx).toFixed(1)}px,${((1-Ln.y)/2*innerHeight-f*46).toFixed(1)}px) translate(-50%,-100%)`,u.e.style.opacity=f>.5?1-(f-.5)/.3:1,!0)})}},ld=n=>{let t=n[0]?.game.teams;return t&&(n=[...n].sort((e,i)=>e.team-i.team)),y("table.rank",y("thead",y("tr",y("th",""),y("th.l","Giocatore"),y("th","Stesi"),y("th","Morti"),y("th","Danni"))),y("tbody",n.map((e,i)=>y("tr"+(e.me?".me":"")+(t?e.team?".foe":".ally":""),y("td",(t?n.filter(s=>s.team===e.team).indexOf(e):i)+1+"\xB0"),y("td.l",e.name),y("td",y("b",e.kills)),y("td",e.deaths),y("td",Ee(e.dmgDone))))))};var kr=null,cd=()=>{},hd=matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),kr=n,hd=!1,cd()});addEventListener("appinstalled",()=>{kr=null,hd=!0,cd()});var pm=n=>{cd=n},ud=()=>!hd&&(!!kr||matchMedia("(pointer:coarse)").matches),mm=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;async function gm(){if(!kr)return!1;let n=kr;kr=null;try{await n.prompt()}catch{return!1}return!0}var Qa={comune:{n:"Cassa comune",price:1900,r:0,odds:[[90,9,1],[80,18,2],[65,30,5]]},rara:{n:"Cassa rara",price:3400,r:1,odds:[[55,40,5],[40,50,10],[0,80,20]]},epica:{n:"Cassa epica",price:5200,r:2,odds:[[25,55,20],[0,65,35],[0,0,100]]}},Br=3,vm=()=>{let n=new Date;return`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`},ym=()=>V.box.day===vm()?V.box.n:0,Hr=n=>V.box.own[n]||0,to=()=>Object.keys(Qa).reduce((n,t)=>n+Hr(t),0);function _m(){let n=ym();return n>=Br?0:(V.box.day=vm(),V.box.n=n+1,V.box.own.comune=Hr("comune")+1,Jt(!0),n+1)}function T_(n){return ks(Qa[n].price)?(V.box.own[n]=Hr(n)+1,Jt(!0),!0):!1}function E_(n,t=Math.random){let e=[];for(let i of Qa[n].odds){let s=t()*100,r=Math.max(0,i.findIndex(o=>(s-=o)<0)),a=Object.keys(Lt).filter(o=>Lt[o].r===r&&!e.includes(o));e.push(a[Math.floor(t()*a.length)])}return e}function A_(n){if(!Hr(n))return null;let t=new Set(V.inv.map(i=>i.w));V.box.own[n]--;let e=E_(n).map(i=>{let s=dn(i);return s.skin=En(i),s});return V.inv.push(...e),Jt(!0),e.map(i=>({i,fresh:!t.has(i.w)}))}var R_=[{a:"#b97a42",b:"#8f5a2c",c:"#6b401d",m:"#8d9ba1",n:"#667379"},{a:"#3a93d8",b:"#256fae",c:"#184f82",m:"#e4edf0",n:"#a9bac1"},{a:"#9a4fdc",b:"#7432b4",c:"#512080",m:"#ffc23f",n:"#c98a12"}];function qc(n){let t=R_[n],e=y("div.chest"),i=(s,r,a)=>`<rect x="${s}" y="${r}" width="20" height="${a}" fill="${t.m}"/><rect x="${s+13}" y="${r}" width="7" height="${a}" fill="${t.n}" stroke="none"/><rect x="${s}" y="${r}" width="20" height="${a}" fill="none"/>`;return e.innerHTML=`<svg viewBox="0 0 200 170" fill="none" stroke="#0f2a33" stroke-width="5" stroke-linejoin="round" aria-hidden="true">
<rect class="inner" x="22" y="50" width="156" height="50"/><ellipse class="glow" cx="100" cy="92" rx="70" ry="26" stroke="none"/>
<g><rect x="16" y="86" width="168" height="74" rx="7" fill="${t.a}"/><path d="M19 124h162v28q0 5-5 5H24q-5 0-5-5z" fill="${t.b}" stroke="none"/><path d="M18 124h164" stroke="${t.c}" stroke-width="4"/>${i(38,86,74)}${i(142,86,74)}<rect x="16" y="86" width="168" height="74" rx="7"/></g>
<g class="lid"><path d="M12 88V62Q12 18 58 18H142Q188 18 188 62V88Z" fill="${t.a}"/><path d="M15 66h170v20H15z" fill="${t.b}" stroke="none"/><path d="M30 46Q36 30 58 29H118" stroke="#fff" stroke-opacity=".45" stroke-width="6" stroke-linecap="round"/>${i(38,22,66)}${i(142,22,66)}<path d="M12 88V62Q12 18 58 18H142Q188 18 188 62V88Z"/>
<rect x="80" y="68" width="40" height="42" rx="7" fill="${t.m}"/><circle cx="100" cy="85" r="6" fill="#0f2a33" stroke="none"/><path d="M100 86v12" stroke-width="6" stroke-linecap="round"/></g></svg>`,e}function bm(n){let t=ym(),e=Br-t,i=([s,r])=>{let a=Hr(s);return y("div.cc",{style:{"--q":Yi[r.r].c}},y("div.cct",qc(r.r),y("div",y("h2",r.n),y("p","3 armi diverse"),a?y("b.have",a===1?"Ne hai 1":`Ne hai ${a}`):null)),y("div.ccb",a?n.btn("red","Apri",()=>Xc(n,s),"swap"):null,y("button.btn"+(a?"":".red"),{onclick:()=>{if(!T_(s))return nt("no"),n.toast("Monete insufficienti: vinci partite o vendi un\u2019arma","no");nt("buy"),n.market()}},"Compra ",Pi(r.price))),y("table.odds",y("thead",y("tr",y("th","Probabilit\xE0"),Yi.map(o=>y("th",{style:{"--q":o.c}},y("i"),o.n)))),y("tbody",r.odds.map((o,l)=>y("tr",y("td",`${l+1}\xAA arma`),o.map(c=>y("td"+(c?"":".zero"),c+"%")))))))};return[y("div.free",y("span.pips",{"aria-hidden":"true"},Array.from({length:Br},(s,r)=>y("i"+(r<t?".on":"")))),y("p",y("b",`Casse comuni gratis di oggi: ${t} su ${Br}. `),e?"Finisci una partita per averne una.":"Domani ne trovi altre 3.")),y("div.ccs",Object.entries(Qa).map(i))]}function C_(n){let t=null;return n.addEventListener("click",()=>t?.()),e=>new Promise((i,s)=>{let r=()=>{clearTimeout(a),t=null,n.isConnected?i():s(Mm)},a=setTimeout(r,e);t=r})}var Mm=Symbol("schermata chiusa"),Wc=n=>{V.set.vib&&navigator.vibrate?.(n)},I_=(n,t)=>{n.classList.remove(t),n.offsetWidth,n.classList.add(t)};function xm(n,t,e){let i=y("div.sparks",Array.from({length:e},(s,r)=>{let a=r/e*6.283+Math.random()*.4,o=6+Math.random()*9;return y("i",{style:{"--x":Math.cos(a)*o+"rem","--y":Math.sin(a)*o*.8+"rem","--t":.6+Math.random()*.6+"s","--c":r%3?t:"#fff3dc"}})}));n.append(i),setTimeout(()=>i.remove(),1400)}async function Xc(n,t){let e=A_(t);if(!e)return;n.market("casse");let i=Qa[t],s=Math.max(...e.map(v=>Lt[v.i.w].r)),r=qc(i.r),a=y("div.rays"),o=y("div.och",a,r),l=y("div.ofoot"),c=y("p.osay",{role:"status"}),h=v=>f.style.setProperty("--g",Yi[v].c),d=e.map(({i:v,fresh:m})=>{let g=Lt[v.w],_=$n(v.w),w=y("div.oeq"),M=()=>w.replaceChildren(V.load[g.slot]===v.u?y("span.used",ii("check"),"In uso"):n.btn("mini","Equipaggia",()=>{V.load[g.slot]=v.u,Jt(),d.forEach(x=>x.put())},"swap")),A=y("div.of1",{"aria-hidden":"true"},n.app.thumbs.weapon(v),y("b",g.name),y("span",g.kind),y("em",_.n),m?y("i.tg","Nuova!"):null);return{e:y("div.ocard",{style:{"--q":_.c}},y("div.flip",y("div.of0","?"),A),w),put:M,front:A,r:g.r,name:g.name}}),u=y("div.orow",d.map(v=>v.e)),f=y("div.open",{role:"dialog","aria-label":i.n},o,u,c,l);h(0),n.r.append(f);let p=C_(f);try{nt("land"),c.textContent=i.n,await p(750);for(let m=0;m<4;m++)f.style.setProperty("--f",m+1),f.classList.add("lit"),h(Math.min(s,Math.max(0,m-1))),I_(r,"shake"),nt("drum",null,.5+m*.2),Wc(15+m*12),await p(820-m*90);r.classList.remove("shake"),r.classList.add("hold"),nt("rise"),await p(900),r.classList.remove("hold"),r.classList.add("up"),a.classList.add("on"),c.textContent="",nt("burst"),Wc([30,30,60]),xm(o,Yi[s].c,26),await p(650),f.classList.add("deal");for(let m of d)m.e.classList.add("in"),nt("swish"),await p(170);await p(500);for(let m of d){h(0),m.e.classList.add("wait"),nt("drum",null,.6),await p(600);for(let g=1;g<=m.r;g++)h(g),m.e.style.setProperty("--w",Yi[g].c),nt("drum",null,.8+g*.2),Wc(25),await p(750);m.e.classList.remove("wait"),m.e.classList.add("show"),m.front.removeAttribute("aria-hidden"),nt(["card","rare","epic"][m.r]),m.r&&(xm(m.e,Yi[m.r].c,10+m.r*10),Wc(m.r*40)),c.textContent=m.name+", "+Yi[m.r].n.toLowerCase(),await p(650+m.r*450)}h(s),c.textContent="Sono gi\xE0 nel tuo arsenale",d.forEach(m=>m.put());let v=Hr(t);l.append(n.btn("","Chiudi",()=>{f.remove(),n.market()},"back"),v?n.btn("red",`Apri un\u2019altra (${v})`,()=>{f.remove(),Xc(n,t)},"swap"):""),f.classList.add("done")}catch(v){if(v!==Mm)throw v}}var Sm=n=>document.querySelector(n),L_=n=>Zp.filter(t=>t[0]<=n).pop()[1],N_=n=>JSON.parse(JSON.stringify(n)),Tm=/^#[0-9a-f]{6}$/i,wm={borgo:["Borgo di Natale","Neve, mercatini, tetti ghiacciati"],porto:["Porto Vecchio","Container, gru e tramonto"]};function Yc(n){let t=Zn();if(!n||typeof n!="object")return null;let e=(r,a)=>r.some(o=>o[0]===a),i=r=>typeof r=="string"&&Tm.test(r),s=(r,a,o)=>typeof r=="number"&&isFinite(r)?Math.min(o,Math.max(a,r)):null;for(let r in gs){let a=gs[r].o.find(o=>o[0]===n[r]);a&&(t[r]=a[0])}for(let r of["skin","skin2","hair2","iris","lip","brow","paintCol","hairCol","auraCol"])i(n[r])&&(t[r]=n[r]);t.hairCol||="#3b2417";for(let r of["skinFin","hairFin"])Object.hasOwn(wi,n[r])&&(t[r]=n[r]);for(let[r,a]of[["hairPat",Yn.length],["tattoo",Yn.length],["paint",Lu.length]]){let o=s(n[r],0,a-1);o!==null&&(t[r]=Math.floor(o))}e(Ga,n.killfx)&&(t.killfx=n.killfx),e(xc,n.aura)&&(t.aura=n.aura),e(Wa,n.emote)&&(t.emote=n.emote),t.body={};for(let[r,,a,o]of gc){let l=s(n.body?.[r],a,o);l!==null&&(t.body[r]=l)}t.face3={};for(let[r]of Uu){let a=s(n.face3?.[r],-1,1);a!==null&&(t.face3[r]=a)}for(let r in t.style){let a=n.style?.[r];if(!a)continue;for(let l of"abcgp")i(a[l])&&(t.style[r][l]=a[l]);let o=s(a.pat,0,Yn.length-1);o!==null&&(t.style[r].pat=Math.floor(o)),Object.hasOwn(wi,a.fin)&&(t.style[r].fin=a.fin)}return t}var dd=(n,t)=>(n==="killfx"?Ga:n==="aura"?xc:n==="emote"?Wa:gs[n].o).find(e=>e[0]===t)?.[2]||0,D_=[["corpo","Corpo"],["volto","Volto"],["hair","Capelli"],["hat","Copricapo"],["face","Maschera"],["torso","Busto"],["legs","Gambe"],["shoes","Scarpe"],["gloves","Mani"],["shoulders","Spalle"],["back","Schiena"],["tail","Coda"],["effetti","Effetti"],["salvati","Look salvati"]],$c=class{constructor(t){this.app=t,this.r=Sm("#ui"),this.scr="",this.cat="torso",this.sub="head",this.w=0,this.sel=null,this.mk="negozio",this.fs=-1,pm(()=>{this.scr==="home"&&!this.r.querySelector(".dlgw")&&this.home()})}off(){return{char:.22,arma:.28,result:.22,home:-.05}[this.scr]||0}show(t,...e){this.scr=t,this.r.className="s-"+t,this.r.replaceChildren(...e),this.r.hidden=!1}hide(){this.scr="",this.r.hidden=!0,this.r.replaceChildren(),this.app.thumbs.clear()}loading(t,e){this.scr!=="load"&&this.show("load",y("div.logo","TITAN CLASH"),y("div.lbar",this.lb=y("i")),this.lt=y("p")),t&&(this.lt.textContent=t),this.lb.style.transform=`scaleX(${Math.min(1,e)})`}fail(t){this.show("load",y("div.logo","TITAN CLASH"),y("p",t),y("button.btn.red",{onclick:()=>location.reload()},"Ricarica"))}btn(t,e,i,s="ui"){return y("button.btn"+(t?"."+t:""),{onclick:r=>{nt(s),i(r)}},e)}bar(t,e=()=>this.home()){return y("header.bar",y("button.ib",{"aria-label":"Indietro",onclick:()=>{nt("back"),e()}},ii("back")),y("h1",t),y("span.sp"),this.cn=y("div.cn",Pi(V.coins)))}money(){this.cn?.replaceChildren(Pi(V.coins))}toast(t,e=""){let i=y("div.toast"+(e?"."+e:""),t);Sm("#toasts").append(i),setTimeout(()=>i.classList.add("out"),2300),setTimeout(()=>i.remove(),2700)}dialog(...t){let e=y("div.dlgw",{onclick:i=>{i.target===e&&e.remove()}},y("div.dlg",...t));return this.r.append(e),e}ask(t,e,i,s){let r=this.dialog(y("h2",t),e?y("p",e):null,y("div.row",this.btn("","Annulla",()=>r.remove(),"back"),this.btn("red",i,()=>{r.remove(),s()})))}tick(t){for(let e of t)e.sold?(nt("sell"),this.toast(`${e.buyer} ha comprato ${Lt[e.item.w].name}: ${Ee(e.sold)} monete da ritirare`,"ok")):this.toast(`Offerta per ${Lt[e.item.w].name}: ${Ee(e.offer)} monete`);if(this.scr==="home"&&this.dot(),t.length&&this.scr==="mercato"&&this.mk==="vendite"&&this.market(),this.scr==="mercato"&&this.mk==="annunci"&&this.nx){let e=Wu(),i=Math.floor(e.next/1e3);this.nx.textContent=`Nuovi annunci tra ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,e.next>478e3&&!this.r.querySelector(".dlgw")&&this.market()}}dot(){let t=V.sales.filter(e=>e.sold||e.offers.length).length;this.dt?.classList.toggle("on",t+to()>0)}home(){let t=this.app,e=t.stage;e.weapon(null),e.focus(""),e.look(),e.hold();let i=qa(),s=(a,o,l,c)=>y("button.nav",{onclick:()=>{nt("ui"),l()}},ii(a),y("span",o),c);this.dt=y("u.dot");let r=Oi[V.opt.diff];this.show("home",y("div.hl",y("div.logo","TITAN CLASH"),s("friends","Online",()=>this.app.online.open(),this.odot=y("u.dot")),s("user","Personaggio",()=>this.char()),s("gun","Arsenale",()=>this.arms()),s("shop","Mercato",()=>this.market(to()?"casse":this.mk),this.dt),s("gear","Impostazioni",()=>this.settings())),y("div.ht",y("button.me",{onclick:()=>this.rename()},y("b",V.name),y("span",`Liv. ${i.l} \xB7 ${L_(i.l)}`),y("i.xp",y("u",{style:{transform:`scaleX(${i.cur/i.need})`}}))),y("div.cn",Pi(V.coins)),ud()?this.btn("red.inst","Installa",()=>this.install()):null),y("div.hr",y("button.mapc.m-"+V.opt.map,{onclick:()=>{nt("ui"),this.match()}},y("b",wm[V.opt.map][0]),y("span",V.opt.mode==="tutti"?`Tutti contro tutti \xB7 ${V.opt.bots} bot \xB7 ${r.n}`:`Squadre ${V.opt.mode} contro ${V.opt.mode} \xB7 ${r.n}`),y("em","Cambia")),y("button.playb",{onclick:()=>{nt("buy"),t.play()}},"GIOCA"))),this.dot(),this.onlineDot(),t.online?.sync()}onlineDot(){this.odot?.classList.toggle("on",(this.app.net?.pending||0)>0)}install(){gm().then(t=>{t||this.howInstall()})}howInstall(){let t=mm()?["Apri il gioco in Safari.","Tocca il pulsante Condividi (il quadrato con la freccia in su).","Scegli \u201CAggiungi alla schermata Home\u201D e conferma."]:["Apri il gioco in Chrome.","Tocca il menu \u22EE in alto a destra.","Scegli \u201CInstalla app\u201D o \u201CAggiungi a schermata Home\u201D."],e=this.dialog(y("h2","Come installare"),y("ol.steps",t.map(i=>y("li",i))),y("div.row",this.btn("red","Ho capito",()=>e.remove())))}whatsNew(t){let e=yc.filter(i=>i.v>V.news);V.news=_c,Jt(!0),e.length?this.news(e,t):t?.()}news(t=yc,e){let i=this.dialog(y("h2","Novit\xE0 nel gioco!"),y("div.body",t.map(s=>this.sec(s.title,y("p.hint",s.date),y("ul.steps",s.items.map(r=>y("li",r)))))),y("div.row",this.btn("red","Ho capito",()=>{i.remove(),e?.()})));i.firstChild.classList.add("news")}offerInstall(){if(V.askedInstall||!ud())return;V.askedInstall=!0,Jt();let t=this.dialog(y("h2","Installa TITAN CLASH"),y("p","Mettila sulla schermata Home: si apre a tutto schermo, come un\u2019app."),y("div.row",this.btn("","Pi\xF9 tardi",()=>t.remove(),"back"),this.btn("red","Installa",()=>{t.remove(),this.install()})))}rename(){let t,e=()=>{let i=t.value.trim().slice(0,14);i&&(V.name=i,Jt()),this.home()};this.dialog(y("h2","Come ti chiami?"),t=y("input.txt",{maxlength:14,value:V.name,onkeydown:i=>{i.key==="Enter"&&e()}}),y("div.stats",[["Stesi",V.stats.k],["Partite",V.stats.games],["Vittorie",V.stats.win],["Serie migliore",V.stats.best]].map(([i,s])=>y("div",y("b",Ee(s)),y("span",i)))),y("div.row",this.btn("red","Salva",e)))}seg(t,e,i){let s=y("div.seg",t.map(([r,a])=>y("button"+(r===e?".on":""),{onclick:o=>{nt("ui"),[...s.children].forEach(l=>l.classList.toggle("on",l===o.currentTarget)),i(r)}},a)));return s}match(){let t=V.opt,e=()=>t.mode!=="tutti",i=()=>[10,20,30,50].map(o=>[o,o+" stesi"]),s,r,a=this.dialog(y("div.dh",y("h2","Partita"),y("div.row",this.btn("","Fatto",()=>this.home()),this.btn("red","Gioca",()=>this.app.play()))),y("div.maps",Object.entries(wm).map(([o,[l,c]])=>y("button.mapc.m-"+o+(t.map===o?".on":""),{onclick:async h=>{nt("ui"),t.map=o,Jt(),a.querySelectorAll(".mapc").forEach(d=>d.classList.toggle("on",d===h.currentTarget));try{await this.app.setMap(o)}catch{this.toast("Mappa non disponibile, riprova","no")}}},y("b",l),y("span",c)))),y("div.f",y("span","Modalit\xE0"),this.seg(vc,t.mode,o=>{t.mode=o,Jt(),s.hidden=e(),r.textContent=e()?"Di squadra":"Obiettivo"})),y("div.f",y("span","Bot"),this.seg(Object.entries(Oi).map(([o,l])=>[o,l.n]),t.diff,o=>{t.diff=o,Jt()})),s=y("div.f",y("span","Avversari"),this.seg([3,5,7,9,11].map(o=>[o,o]),t.bots,o=>{t.bots=o,Jt()})),y("div.f",y("span","Durata"),this.seg([3,5,8,12].map(o=>[o,o+" min"]),t.time,o=>{t.time=o,Jt()})),y("div.f",r=y("span",e()?"Di squadra":"Obiettivo"),this.seg(i(),t.goal,o=>{t.goal=o,Jt()})),y("p.hint",`Pi\xF9 i bot sono forti, pi\xF9 monete guadagni: \xD7${Object.values(Oi).map(o=>String(o.m).replace(".",",")).join(", \xD7")}.`));s.hidden=e(),a.firstChild.classList.add("wide")}char(t=this.cat){this.cat=t;let e=this.app.stage;e.weapon(null),this.tr||={},this.tr={},this.show("char",this.bar("Personaggio",()=>{e.look(),this.home()}),y("div.rot",{onpointerdown:i=>this.drag(i)}),y("div.under",this.ib("dice","A caso",()=>{V.look={...Ur(Math.random,V.owned)},Jt(),this.tr={},this.refresh(!0)}),this.ib("smile","Mossa",()=>{this.app.stage.focus("full"),this.app.stage.emote(V.look.emote==="braccia"?"saluto":V.look.emote)})),this.buy=y("div.buy"),y("div.panel",this.tabs=y("nav.tabs",D_.map(([i,s])=>y("button"+(i===t?".on":""),{onclick:r=>{nt("ui"),this.cat=i,this.tr={},[...this.tabs.children].forEach(a=>a.classList.toggle("on",a===r.currentTarget)),this.refresh(!0)}},s))),this.body=y("div.body"))),this.refresh(!0),this.tabs.querySelector(".on")?.scrollIntoView({inline:"center",block:"nearest"})}ib(t,e,i){return y("button.sb",{onclick:()=>{nt("ui"),i()}},ii(t),e)}drag(t){let e=this.app.stage,i=t.clientX,s=a=>{e.ts+=(a.clientX-i)*.012,e.spin=e.ts,i=a.clientX},r=()=>{removeEventListener("pointermove",s),removeEventListener("pointerup",r),removeEventListener("pointercancel",r)};addEventListener("pointermove",s),addEventListener("pointerup",r),addEventListener("pointercancel",r)}cur(){return{...V.look,...this.tr}}apply(){clearTimeout(this.at),this.at=setTimeout(()=>this.app.stage.look(this.cur()),25),Jt()}refresh(t){let e=this.cat,i=t?0:this.body.scrollTop;this.app.thumbs.clear(),this.app.stage.look(this.cur());let s=e==="volto"?"volto":e==="corpo"||e==="effetti"||e==="salvati"?"full":e;t&&this.app.stage.focus(s),this.body.replaceChildren(...e==="corpo"?this.pCorpo():e==="volto"?this.pVolto():e==="effetti"?this.pFx():e==="salvati"?this.pSave():this.pSlot(e)),this.body.scrollTop=i,this.buyBar()}buyBar(){let t=Object.entries(this.tr),e=t.reduce((i,[s,r])=>i+dd(s,r),0);this.buy.classList.toggle("on",e>0),e&&this.buy.replaceChildren(this.btn("","Togli",()=>{this.tr={},this.refresh()},"back"),y("button.btn.red",{onclick:()=>{if(!ks(e))return nt("no"),this.toast("Monete insufficienti: vinci partite o vendi un\u2019arma","no");nt("buy");for(let[i,s]of t)V.owned.push(i+":"+s),V.look[i]=s;this.tr={},Jt(),this.money(),this.refresh()}},"Compra ",Pi(e)))}choose(t,e){if(Mc(t,e,dd(t,e))?(nt("ui"),V.look[t]=e,delete this.tr[t]):(nt("swap"),this.tr[t]=e),Jt(),this.refresh(),t==="emote"&&(this.app.stage.focus("full"),this.app.stage.emote(e)),t==="killfx"){let i=this.app.stage.root.position;nt("kill"),this.app.fx.kill(e,{x:i.x,y:i.y,z:i.z},V.look.style.torso.a)}}tile(t,[e,i,s],r){let a=this.cur(),o=Mc(t,e,s);return y("button.tile"+(a[t]===e?".on":"")+(r?"":".t"),{onclick:()=>this.choose(t,e)},r,y("span",i),o?null:y("i.pr",ii("coin"),Ee(s)))}grid(t){let e=this.cur();return y("div.grid",gs[t].o.map(i=>this.tile(t,i,this.app.thumbs.piece(e,t,i[0]))))}sec(t,...e){return y("section",t?y("h3",t):null,...e)}sw(t,e,i,s="Colore"){let r=o=>{i(o),a.querySelectorAll("button").forEach(l=>l.classList.toggle("on",l.dataset.c===o))},a=y("div.sw",t.map(o=>y("button"+(o.toLowerCase()===String(e).toLowerCase()?".on":""),{"data-c":o,"aria-label":s+" "+o,style:{background:o},onclick:()=>{nt("ui"),r(o)}})),y("label.cust",{"aria-label":"Colore personalizzato"},y("input",{type:"color",value:Tm.test(e)?e:"#ffffff",oninput:o=>r(o.target.value),onchange:()=>this.refresh()})));return a}chips(t,e,i){let s=y("div.chips",t.map(([r,a])=>y("button"+(r===e?".on":""),{onclick:o=>{nt("ui"),[...s.children].forEach(l=>l.classList.toggle("on",l===o.currentTarget)),i(r)}},a)));return s}sl(t,e,i,s,r,a){let o=y("output",a?a(e):"");return y("label.sl",y("span",t),y("input",{type:"range",min:i,max:s,step:(s-i)/100,value:e,oninput:l=>{let c=+l.target.value;a&&(o.textContent=a(c)),r(c)}}),a?o:null)}style(t,e,i,s){let r="a",a=y("div"),o=()=>a.replaceChildren(this.sw(An,t[r],c=>{t[r]=c,i()}));o();let l=[["a",e[0]],["b",e[1]],["c",e[2]],["p","Fantasia"],...s?[["g","Luci"]]:[]];return[this.sec("Colori",this.chips(l,"a",c=>{r=c,o()}),a),this.sec("Fantasia",this.chips(Yn.map((c,h)=>[h,c]),t.pat,c=>{t.pat=c,i()})),this.sec("Finitura",this.chips(Object.entries(wi).map(([c,h])=>[c,h[0]]),t.fin,c=>{t.fin=c,i()}))]}pSlot(t){let e=V.look;if(t==="hair")return[this.sec("",this.grid("hair")),this.sec("Colore",this.sw(["#1b120c","#3b2417","#6b3f22","#a8713f","#e2c08d","#f6f1e7","#c9ced1","#c04a22",...An.slice(8)],e.hairCol,r=>{e.hairCol=r,this.apply()})),this.sec("M\xE8ches",this.chips(Yn.map((r,a)=>[a,r]),e.hairPat,r=>{e.hairPat=r,this.apply()}),this.sw(An,e.hair2,r=>{e.hair2=r,this.apply()})),this.sec("Finitura",this.chips(Object.entries(wi).map(([r,a])=>[r,a[0]]),e.hairFin,r=>{e.hairFin=r,this.apply()})),this.sec("",this.sl("Volume",e.body.hairVol??1,.9,1.5,r=>{e.body.hairVol=r,this.apply()}))];let i={hat:"hatSize",face:"faceSize",back:"wings",tail:"tail"}[t],s=i&&gc.find(r=>r[0]===i);return[this.sec("",this.grid(t)),s?this.sec("",this.sl(s[1],e.body[i]??1,s[2],s[3],r=>{e.body[i]=r,this.apply()})):null,...this.style(e.style[t],["Principale","Secondario","Dettagli"],()=>this.apply(),!0)].filter(Boolean)}pCorpo(){let t=V.look;return[this.sec("Pelle",this.sw(Fu,t.skin,e=>{t.skin=e,this.apply()})),this.sec("Finitura della pelle",this.chips(Object.entries(wi).map(([e,i])=>[e,i[0]]),t.skinFin,e=>{t.skinFin=e,this.apply()})),this.sec("Proporzioni",y("div.sls",gc.slice(0,16).map(([e,i,s,r])=>this.sl(i,t.body[e]??1,s,r,a=>{t.body[e]=a,this.apply()}))),y("div.row",this.btn("","Azzera",()=>{t.body={},Jt(),this.refresh()}))),this.sec("Tatuaggi",this.chips(Yn.map((e,i)=>[i,i?e:"Nessuno"]),t.tattoo,e=>{t.tattoo=e,e&&(t.paint=0),this.apply()}),y("p.hint","Il colore \xE8 lo stesso della pittura sul viso."),this.sw(An,t.paintCol,e=>{t.paintCol=e,this.apply()}))]}pVolto(){let t=V.look,e=this.sub,i=[["head","Testa"],["eyes","Occhi"],["brows","Sopracciglia"],["mouth","Bocca"],["beard","Barba"],["ears","Orecchie"],["forma","Forma"],["pittura","Pittura"]],s=[y("div.stick",this.chips(i,e,a=>{this.sub=a,this.refresh()}))],r=(a,o,l=An)=>this.sec(a,this.sw(l,t[o],c=>{t[o]=c,this.apply()}));return e==="forma"?s.push(this.sec("",y("div.sls",Uu.map(([a,o])=>this.sl(o,t.face3[a]??0,-1,1,l=>{t.face3[a]=l,this.apply()}))),y("div.row",this.btn("","Azzera",()=>{t.face3={},Jt(),this.refresh()})))):e==="pittura"?s.push(this.sec("Disegno",this.chips(Lu.map((a,o)=>[o,a]),t.paint,a=>{t.paint=a,a&&(t.tattoo=0),this.apply()})),r("Colore","paintCol")):(s.push(this.sec("",this.grid(e))),e==="eyes"&&s.push(r("Iride","iris"),this.sec("Luce (laser e demone)",this.sw(An,t.style.eyes.g,a=>{t.style.eyes.g=a,this.apply()}))),e==="brows"&&s.push(r("Colore","brow")),e==="mouth"&&s.push(r("Labbra","lip")),e==="beard"&&s.push(this.sec("Colore dei capelli e della barba",this.sw(An,t.hairCol,a=>{t.hairCol=a,this.apply()}))),(e==="ears"||e==="head")&&s.push(...this.style(t.style[e],["Principale","Secondario","Dettagli"],()=>this.apply(),!0)),e==="head"&&s.push(r("Secondo colore della pelle","skin2"))),s}pFx(){let t=V.look;return[this.sec("Aura",y("div.grid.txtg",xc.map(e=>this.tile("aura",e))),this.sw(An,t.auraCol,e=>{t.auraCol=e,this.apply()})),this.sec("Quando stendi qualcuno",y("div.grid.txtg",Ga.map(e=>this.tile("killfx",e)))),this.sec("Mossa",y("div.grid.txtg",Wa.map(e=>this.tile("emote",e))))]}pSave(){let t=this.app.thumbs;return[this.sec("I tuoi look",y("div.grid",V.presets.map((e,i)=>y("div.tile.pre",e?t.full(e):y("div.empty","Vuoto"),y("div.row",e?this.btn("red","Usa",()=>{V.look=Yc(e),Jt(),this.refresh(!0)}):null,this.btn("",e?"Sovrascrivi":"Salva qui",()=>{let s=()=>{V.presets[i]=N_(V.look),Jt(),this.refresh(),this.toast("Look salvato","ok")};e?this.ask("Sovrascrivere questo look?","Quello salvato qui andr\xE0 perso.","Sovrascrivi",s):s()})))))),this.sec("Codice da condividere",y("p.hint","Mandalo a un amico: potr\xE0 copiare il tuo look."),y("div.row",this.btn("","Copia il mio codice",async()=>{let e="BAR1"+btoa(JSON.stringify(V.look));try{await navigator.clipboard.writeText(e),this.toast("Codice copiato","ok")}catch{this.dialog(y("h2","Il tuo codice"),y("textarea.txt",{readonly:!0,value:e}))}}),this.btn("","Inserisci un codice",()=>{let e,i=this.dialog(y("h2","Incolla il codice"),e=y("textarea.txt",{placeholder:"BAR1\u2026"}),y("div.row",this.btn("red","Applica",()=>{let s=null;try{s=Yc(JSON.parse(atob(e.value.trim().replace(/^BAR1/,""))))}catch{}if(!s)return nt("no"),this.toast("Codice non valido","no");let r=Zn(),a=0;for(let o of[...Object.keys(gs),"aura","killfx","emote"])Mc(o,s[o],dd(o,s[o]))||(this.tr[o]=s[o],s[o]=V.look[o]??r[o],a++);V.look=s,Jt(),i.remove(),this.refresh(!0),this.toast(a?`Look applicato. Ti mancano ${a} pezzi: puoi comprarli`:"Look applicato","ok")})))})),y("div.row",this.btn("","Torna al look iniziale",()=>this.ask("Tornare al look iniziale?","Se vuoi tenere quello attuale, salvalo prima.","Torna",()=>{V.look={...Zn(),hairCol:"#3b2417"},Jt(),this.refresh(!0)}))))]}arms(t=this.w,e){this.w=t;let i=this.app.stage,s=V.inv.filter(o=>Lt[o.w].slot===t).sort((o,l)=>Lt[l.w].r-Lt[o.w].r||l.q-o.q||Lt[l.w].price-Lt[o.w].price),r=this.sel=s.find(o=>o.u===e)||Bu(V.load[t])||s[0];i.weapon(r),i.ts=i.spin=.25,this.app.thumbs.clear();let a=this.scr==="arma"&&this.lastU===r.u&&this.body?.scrollTop||0;this.lastU=r.u,this.show("arma",this.bar("Arsenale",()=>{i.weapon(null),this.home()}),y("div.rot",{onpointerdown:o=>this.drag(o)}),y("div.panel",y("nav.tabs",fc.map((o,l)=>y("button"+(l===t?".on":""),{onclick:()=>{nt("ui"),this.arms(l)}},o))),this.body=y("div.body",...this.tiers(s,o=>o.w,o=>y("div.grid.wg",o.map(l=>this.wt(l,l===r,()=>{nt("ui"),this.arms(t,l.u)},V.load[t]===l.u?"In uso":"")))),this.detail(r)))),this.body.scrollTop=a}tiers(t,e,i,s=[2,1,0]){return s.map(r=>{let a=t.filter(o=>Lt[e(o)].r===r);return a.length?y("section.tier",{style:{"--q":Yi[r].c}},y("h3",Yi[r].pl,y("small",String(a.length))),i(a)):null}).filter(Boolean)}tag(t){return`${$n(t.w).n} \xB7 ${Lt[t.w].kind}`+(t.q?" "+pc(t.q):"")}wt(t,e,i,s,r){let a=Lt[t.w],o=$n(t.w);return y("button.wt"+(e?".on":""),{style:{"--q":o.c},onclick:i},this.app.thumbs.weapon(t),y("span",a.name,t.q?y("i.sr",{"aria-label":t.q+" stelle"},pc(t.q)):null),s?y("i.tg",s):null,r)}statRows(t){let e=vs(t),i=Lt[t.w],s=[],r=(o,l,c,h)=>s.push(y("div.st",y("span",o),y("i",y("u",{style:{transform:`scaleX(${Math.max(.03,Math.min(1,l/c))})`}})),y("b",h))),a=(o,l=0)=>o.toLocaleString("it-IT",{maximumFractionDigits:l});if(i.slot<2){let o=(e.dmg+(e.proj?.splash||0))*e.pellets;r("Danno",o,135,e.pellets>1?`${a(e.dmg)}\xD7${e.pellets}`:a(o)),r("Cadenza",e.rpm,1200,a(e.rpm)),r("Caricatore",e.mag,90,a(e.mag)),r("Ricarica",4.5-e.reload,4,a(e.reload,1)+" s"),r("Precisione",6-e.spread[0],6,a(Math.max(0,100-e.spread[0]*15))+"%"),e.proj||r("Gittata",e.fall[1],90,a(Math.min(200,e.fall[1]))+" m")}else i.slot===2?(r("Danno",e.dmg,110,a(e.dmg)),r("Velocit\xE0",e.rpm,130,a(e.rpm)),r("Portata",e.reach,4,a(e.reach,1)+" m"),r("Agilit\xE0",e.mob-.85,.35,"+"+a((e.mob-1)*100)+"%")):(e.thr?.splash&&r("Danno",e.thr.splash,110,a(e.thr.splash)),e.thr?.r&&r("Raggio",e.thr.r,5.5,a(e.thr.r,1)+" m"),e.self?.boost&&r("Salto",e.self.boost,16,a(e.self.boost**2/41,1)+" m"),e.self?.heal&&r("Cura",e.self.heal,100,a(e.self.heal)),r("Attesa",20-e.cd,18,e.cd+" s"));return y("div.sts",s)}detail(t){let e=Lt[t.w],i=$n(t.w),s=V.load[e.slot]===t.u,r=Cn(t);t.ao||=[],t.att||={};let a=()=>this.arms(this.w,t.u);return y("div.det",y("div.dh",y("div",y("h2",e.name),y("p.q",{style:{"--q":i.c}},this.tag(t)+(t.k?` \xB7 ${Ee(t.k)} stesi`:""))),y("div.row",s?y("span.used",ii("check"),"In uso"):this.btn("red","Equipaggia",()=>{V.load[e.slot]=t.u,Jt(),a()},"swap"),this.btn("","Vendi",()=>this.sell(t)))),y("p.hint",e.d+(t.q?` Le stelle le danno +${Math.round(Va[t.q].b*100)}% di danno.`:"")+` Vale ${Ee(r)} monete.`),this.statRows(t),e.slot<2?Object.entries(xs).filter(([o])=>Nr(t.w,o)).map(([o,l])=>this.sec(l.n,y("div.chips",y("button"+(t.att[o]?"":".on"),{onclick:()=>{nt("swap"),delete t.att[o],Jt(),a()}},"Nessuno"),Object.entries(l.o).map(([c,[h,d]])=>{let u=t.ao.includes(c);return y("button"+(t.att[o]===c?".on":""),{onclick:()=>{if(u)nt("swap");else{if(!ks(d))return nt("no"),this.toast(`Servono ${Ee(d)} monete`,"no");t.ao.push(c),nt("buy")}t.att[o]=c,Jt(),a()}},h,u?null:y("i.pr",ii("coin"),Ee(d)))})))):null,this.sec("Livrea",this.chips([["o","Originale"],...Dr.map((o,l)=>[l,o.n])],t.skin.n==="Originale"?"o":Dr.findIndex(o=>o.n===t.skin.n),o=>{t.skin=o==="o"?En(t.w):{...Dr[o]},Jt(),a()})),...this.style(t.skin,["Corpo","Struttura","Dettagli"],()=>{t.skin.n="Su misura",Jt(),clearTimeout(this.at),this.at=setTimeout(()=>this.app.stage.weapon(t),40)},!0))}sell(t){if(!wc(t))return nt("no"),this.toast(`\xC8 la tua unica arma per lo slot ${fc[Lt[t.w].slot].toLowerCase()}: compra un\u2019altra prima di venderla`,"no");let e=Cn(t),i=Gu(t),s=Math.round(e*1.05/5)*5,r=y("b.bp"),a=y("p.hint"),o=()=>{r.replaceChildren(Pi(s));let c=s/e;a.textContent=c<.85?"Affare: andr\xE0 via in un attimo.":c<1.05?"Prezzo giusto: un paio di minuti.":c<1.3?"Un po\u2019 alto: serve pazienza.":"Caro: potresti aspettare parecchio."};o();let l=this.dialog(y("h2","Vendi "+Lt[t.w].name),y("p",`Valore di mercato: ${Ee(e)} monete`),y("div.sellrow",y("div",y("h3","Metti in vendita"),r,y("input",{type:"range",min:.5,max:2,step:.01,value:1.05,oninput:c=>{s=Math.round(e*c.target.value/5)*5,o()}}),a,this.btn("red","Pubblica annuncio",()=>{if(V.sales.length>=4)return nt("no"),this.toast("Hai gi\xE0 4 annunci: ritirane uno","no");sm(t,s),l.remove(),this.toast("Annuncio pubblicato: gli acquirenti arrivano anche mentre giochi","ok"),this.scr==="arma"?this.arms(this.w):this.market()},"buy")),y("div",y("h3","Subito al mercante"),y("b.bp",Pi(i)),y("p.hint","Paga il 70% del valore, all\u2019istante."),this.btn("","Vendi subito",()=>{let c=em(t);nt("sell"),l.remove(),this.toast(`+${Ee(c)} monete`,"ok"),this.scr==="arma"?this.arms(this.w):this.market()}))));l.firstChild.classList.add("wide")}market(t=this.mk){this.mk=t;let e=this.app.thumbs,i=this.mkT===t&&this.scr==="mercato"?this.body.scrollTop:0;this.mkT=t,e.clear(),this.app.stage.weapon(null),this.app.stage.focus("");let s=V.sales.filter(o=>o.sold||o.offers.length).length;this.nx=null;let r,a=(o,l,c)=>y("div.mr",{style:{"--q":$n(o.w).c}},e.weapon(o),y("div.mi",y("b",Lt[o.w].name,o.q?y("i.sr",{"aria-label":o.q+" stelle"},pc(o.q)):null),...l),y("div.me2",...c));if(t==="negozio"){let o=Object.keys(Lt).filter(c=>this.fs<0||Lt[c].slot===this.fs).sort((c,h)=>Lt[c].slot-Lt[h].slot||Lt[c].price-Lt[h].price),l=c=>{let h=Vu(c),d=jp(c),u=d[39]-d[19],f=V.inv.filter(v=>v.w===c).length,p={w:c,q:0,skin:En(c),att:{}};return a(p,[y("span",Lt[c].kind+(f?` \xB7 ne hai ${f}`:"")),y("div.tr"+(u>0?".up":".dn"),U_(d),ii(u>0?"up":"down"),`${u>0?"+":"\u2212"}${Math.abs(u*100).toFixed(0)}%`)],[y("button.btn.red",{onclick:()=>this.inspect(p,h,()=>Qp(c))},Pi(h))])};r=[y("div.fslot",this.chips([[-1,"Tutte"],...fc.map((c,h)=>[h,c])],this.fs,c=>{this.fs=c,this.mkT=null,this.market()})),...this.tiers(o,c=>c,c=>y("div.ml",c.map(l)),[0,1,2])]}else if(t==="casse")r=bm(this);else if(t==="annunci"){let l=(this.ls&&Math.floor(Date.now()/48e4)===this.lsT?this.ls:(this.lsT=Math.floor(Date.now()/48e4),this.ls=Wu().list)).filter(c=>!V.bought.includes(c.item.u));r=[this.nx=y("p.hint",""),y("div.ml",l.map(c=>{let h=c.price/c.val-1;return a(c.item,[y("span",y("em",$n(c.item.w).n),` \xB7 da ${c.seller}`),y("span.dv"+(h<-.03?".g":h>.08?".b":""),Math.abs(h)<.03?"Prezzo giusto":`${Math.abs(h*100).toFixed(0)}% ${h<0?"sotto":"sopra"} il valore`)],[y("button.btn.red",{onclick:()=>this.inspect(c.item,c.price,()=>im(c),c)},Pi(c.price))])})),l.length?null:y("p","Hai svuotato la bacheca: torna tra qualche minuto.")]}else r=[V.sales.length?y("div.ml",V.sales.map(o=>a(o.item,[y("span",o.sold?`Venduta a ${o.buyer}`:`In vendita a ${Ee(o.price)} (vale ${Ee(Cn(o.item))})`),...o.offers.map(l=>o.sold?null:y("div.of",`${l.n} offre ${Ee(l.p)}`,this.btn("mini","Accetta",()=>{am(o,l),this.market()},"sell"),this.btn("mini","No",()=>{om(o,l),this.market()},"back")))],[o.sold?this.btn("red",["Ritira ",Pi(o.sold)],()=>{Tc(o),this.market()},"sell"):this.btn("","Ritira annuncio",()=>{Tc(o),this.market()},"back")]))):y("p","Nessun annuncio attivo. Scegli un\u2019arma qui sotto e decidi il prezzo."),this.sec("Le tue armi",y("div.grid.wg.six",V.inv.map(o=>this.wt(o,!1,()=>{nt("ui"),this.sell(o)},Ee(Cn(o))))))];this.show("mercato",this.bar("Mercato"),y("nav.tabs",[["negozio","Mercante"],["casse","Casse"+(to()?` (${to()})`:"")],["annunci","Annunci"],["vendite","Le mie vendite"+(s?` (${s})`:"")]].map(([o,l])=>y("button"+(o===t?".on":""),{onclick:()=>{nt("ui"),this.market(o)}},l))),this.body=y("div.body.mk",...r)),this.body.scrollTop=i}inspect(t,e,i,s){nt("ui");let r=Lt[t.w],a=$n(t.w),o=y("span"),l=()=>o.replaceChildren("Compra ",Pi(s?s.price:e));l();let c=y("p.say",s?`${s.seller}: \u201C${["\xC8 come nuova, giuro.","Mi serve spazio in cantina.","L\u2019ho usata solo la domenica.","Prezzo da amici."][t.u.length%4]}\u201D`:r.d),h=s?Math.round(s.price*.88/5)*5:0,d=y("b",Ee(h)),u=this.dialog(y("div.ins",y("div",this.app.thumbs.weapon(t),y("h2",r.name),y("p.q",{style:{"--q":a.c}},this.tag(t)),c),y("div",this.statRows(t),s?y("div.hag",y("button.ib",{"aria-label":"Offri meno",onclick:()=>{h=Math.max(5,h-Math.max(5,Math.round(s.price*.03/5)*5)),d.textContent=Ee(h),nt("ui")}},"\u2212"),d,y("button.ib",{"aria-label":"Offri di pi\xF9",onclick:()=>{h=Math.min(s.price,h+Math.max(5,Math.round(s.price*.03/5)*5)),d.textContent=Ee(h),nt("ui")}},"+"),this.btn("","Offri",()=>{let f=nm(s,h);c.textContent=f.t==="ok"?`${s.seller}: \u201CAffare fatto a ${Ee(h)}!\u201D`:f.t==="contro"?`${s.seller}: \u201CFacciamo ${Ee(f.p)} e non se ne parla pi\xF9.\u201D`:`${s.seller}: \u201CBasta trattare. ${Ee(s.price)}, prendere o lasciare.\u201D`,f.t==="no"&&nt("no"),l()})):null,y("div.row",this.btn("","Chiudi",()=>{u.remove(),s&&this.market()},"back"),y("button.btn.red",{onclick:()=>{let f=i();if(!f)return nt("no"),this.toast("Monete insufficienti","no");nt("buy"),u.remove(),this.market(),this.got(f)}},o)))));u.firstChild.classList.add("wide")}got(t){let e=Lt[t.w],i=this.dialog(y("div.gotw",this.app.thumbs.weapon(t),y("h2",e.name+" \xE8 tua"),y("div.row",this.btn("","Pi\xF9 tardi",()=>i.remove(),"back"),this.btn("red","Equipaggia ora",()=>{V.load[e.slot]=t.u,Jt(),i.remove(),this.toast("Equipaggiata","ok")},"swap"))))}setBody(){let t=V.set,e=()=>{Jt(),this.app.applyAudio(),this.app.size()},i=(r,a,o)=>y("label.tg",y("span",a,o?y("small",o):null),y("input",{type:"checkbox",checked:t[r],onchange:l=>{nt("ui"),t[r]=l.target.checked,e()}})),s=r=>Math.round(r*100)+"%";return[this.sec("Comandi",y("div.sls",this.sl("Sensibilit\xE0",t.sens,.3,2.5,r=>{t.sens=r,e()},s),this.sl("Sensibilit\xE0 in mira",t.adsSens,.3,1.5,r=>{t.adsSens=r,e()},s),this.sl("Grandezza pulsanti",t.btn,.8,1.3,r=>{t.btn=r,e()},s),this.sl("Campo visivo",t.fov,80,120,r=>{t.fov=r,e()},r=>Math.round(r)+"\xB0")),i("assist","Aiuto alla mira","Solo con il touch"),i("autofire","Fuoco automatico","Spara da solo quando inquadri un nemico"),i("left","Comandi per mancini"),i("invert","Inverti asse verticale"),i("vib","Vibrazione")),this.sec("Audio e video",y("div.sls",this.sl("Effetti",t.vol,0,1,r=>{t.vol=r,e()},s),this.sl("Musica",t.music,0,1,r=>{t.music=r,e()},s)),y("label.f",y("span","Qualit\xE0"),this.seg([["auto","Auto"],["bassa","Bassa"],["media","Media"],["alta","Alta"]],t.quality,r=>{t.quality=r,e()})),i("fps","Mostra fotogrammi al secondo")),y("p.hint","Con tastiera: WASD muovi, mouse mira, Spazio salta, Maiusc scivola, R ricarica, 1-2-3 armi, G utilit\xE0, Tab classifica.")]}secret(){let t,e=()=>{let i=t.value.trim().toLowerCase();if(i){if(i!=="agatapietro!")return nt("no"),this.toast("Codice non valido","no");V.coins+=1e4,Jt(!0),t.value="",nt("sell"),this.money(),this.toast(`+${Ee(1e4)} monete`,"ok")}};return this.sec("Codice segreto",t=y("input.txt",{type:"text","aria-label":"Codice segreto",autocapitalize:"none",autocomplete:"off",spellcheck:"false",onkeydown:i=>{i.key==="Enter"&&e()}}),y("div.row",this.btn("","Riscatta",e)))}settings(){this.show("set",this.bar("Impostazioni"),y("div.body",...this.setBody(),this.secret(),this.sec("Novit\xE0",y("div.row",this.btn("","Leggi le novit\xE0",()=>this.news()))),this.sec("Salvataggio",y("p.hint","Monete, armi e look restano solo su questo dispositivo."),this.btn("","Cancella tutto e ricomincia",()=>this.ask("Ricominciare da zero?","Perderai monete, armi, look e livello. Non si pu\xF2 annullare.","Cancella tutto",()=>Kp())))))}pause(){let t=!!this.app.G?.net;this.show("pausa",y("div.dlg.wide",y("div.dh",y("h2",t?"Menu":"Pausa"),y("div.row",this.btn("","Abbandona",()=>this.ask("Abbandonare la partita?",t?"Uscirai anche dalla stanza e non riceverai la ricompensa.":"Non riceverai la ricompensa.","Abbandona",()=>this.app.menu()),"back"),this.btn("red","Riprendi",()=>{this.app.full(),this.app.pause(!1)}))),y("div.body",t?y("p.hint","Online la partita va avanti anche mentre sei qui."):null,...this.setBody())))}result(t,e){this.show("result",y("div.panel.res",y("h1",t.outcome?`${{win:"Vittoria!",lose:"Sconfitta",draw:"Pareggio"}[t.outcome]} ${t.score[0]} \u2013 ${t.score[1]}`:t.pos===1?"Hai vinto!":`${t.pos}\xB0 posto`),y("div.gain",y("div",Pi(t.coins),y("span","monete")),y("div",y("b","+"+Ee(t.xp)),y("span","esperienza")),t.lvl?y("div.lv",y("b","Livello "+t.l1.l),y("span",`premio ${Ee(t.lvl)} monete`)):null,t.box?y("div.gbox",qc(0),y("div",y("b","Cassa comune!"),y("span",`gratis, ${t.box} di ${Br} oggi`))):null),y("div.body",ld(t.rank)),y("div.row",...t.online?[this.btn("","Esci dalla stanza",()=>{this.app.net.send({t:"lobby.leave"}),this.app.menu()},"back"),this.btn("red","Torna alla stanza",async()=>{await this.app.menu(),this.app.online.open()})]:[this.btn("","Menu",()=>this.app.menu(),"back"),t.box?this.btn("","Apri la cassa",async()=>{await this.app.menu(),this.market("casse"),Xc(this,"comune")}):null,this.btn("red","Rigioca",()=>this.app.play())])))}};function U_(n){let t=Math.min(...n),e=Math.max(...n),i=e-t||1,s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 80 22"),s.setAttribute("class","spk");let r=document.createElementNS("http://www.w3.org/2000/svg","polyline");return r.setAttribute("points",n.map((a,o)=>`${(o/(n.length-1)*78+1).toFixed(1)},${(20-(a-t)/i*18).toFixed(1)}`).join(" ")),s.append(r),s}var Em="wss://baruffa.titanclashnatale.workers.dev";var pd="baruffa-sessione",eo=()=>location.protocol==="file:"||location.hostname.endsWith(".github.io")?Em:(location.protocol==="https:"?"wss://":"ws://")+location.host+"/ws",F_=()=>{try{return localStorage.getItem(pd)}catch{return null}},fd=n=>{try{n?localStorage.setItem(pd,n):localStorage.removeItem(pd)}catch{}},Zc=class{constructor(){this.ws=null,this.opening=null,this.handlers={},this.waiting=new Map,this.rid=0,this.delay=1e3,this.retry=null,this.token=F_(),this.clear(),setInterval(()=>this.send({t:"ping"}),2e4)}clear(){this.name=null,this.friends=[],this.incoming=[],this.outgoing=[],this.lobby=null,this.invites=[]}on(t,e){return(this.handlers[t]||=new Set).add(e),()=>this.handlers[t].delete(e)}emit(t,e){for(let i of this.handlers[t]||[])i(e)}get pending(){return this.incoming.length+this.invites.length}get connecting(){return!this.name&&!!this.token&&!!eo()&&(!!this.opening||!!this.retry||this.resuming)}start(){this.token&&eo()&&this.resume()}open(){return this.ws?.readyState===1?Promise.resolve():this.opening||=new Promise((t,e)=>{let i=eo();if(!i)return e(new Error("Il server online non \xE8 configurato"));let s=new WebSocket(i),r=()=>{clearTimeout(a),this.opening=null,e(new Error("Il server non risponde"))},a=setTimeout(()=>s.close(),8e3);s.onopen=()=>{clearTimeout(a),this.ws=s,this.opening=null,this.delay=1e3,t()},s.onmessage=o=>this.receive(o.data),s.onclose=()=>{this.ws===s?this.lost():r()}})}lost(){let t=this.lobby?.state==="match",e=this.name;this.ws=null;for(let i of this.waiting.values())i.ko(new Error("Collegamento perso"));this.waiting.clear(),this.clear(),t?this.emit("abort","Collegamento perso: sei uscito dalla partita"):e&&this.emit("notice","Collegamento perso, riprovo\u2026"),this.schedule(),this.emit("change")}schedule(){!this.token||this.retry||(this.retry=setTimeout(()=>{this.retry=null,this.resume()},this.delay),this.delay=Math.min(15e3,this.delay*2))}async resume(){this.resuming=!0;try{await this.auth("resume",{token:this.token})}catch(t){/Sessione scaduta/.test(t.message)?(this.token=null,fd(null)):this.schedule()}this.resuming=!1,this.emit("change")}send(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}request(t,e={}){return new Promise((i,s)=>{if(this.ws?.readyState!==1)return s(new Error("Non sei collegato al server"));let r=++this.rid,a=setTimeout(()=>{this.waiting.delete(r),s(new Error("Il server non risponde"))},15e3);this.waiting.set(r,{ok:o=>{clearTimeout(a),i(o)},ko:o=>{clearTimeout(a),s(o)}}),this.send({...e,t,rid:r})})}async auth(t,e){clearTimeout(this.retry),this.retry=null,await this.open();let i=await this.request(t,e);this.name=i.name,this.token=i.token,fd(i.token),this.emit("login",i.name),this.emit("change")}register(t,e){return this.auth("register",{name:t,pass:e})}login(t,e){return this.auth("login",{name:t,pass:e})}async logout(){await this.request("logout").catch(()=>{}),this.token=null,fd(null),this.clear(),this.emit("change")}receive(t){let e;try{e=JSON.parse(t)}catch{return}if(e.t==="ok"||e.t==="err"){let i=this.waiting.get(e.rid);return i?(this.waiting.delete(e.rid),e.t==="ok"?i.ok(e):i.ko(new Error(e.msg))):void 0}if(e.t==="g")return this.emit("g",e);if(e.t==="friends")this.friends=e.friends,this.incoming=e.incoming,this.outgoing=e.outgoing;else if(e.t==="lobby")this.lobby=e.lobby,e.lobby&&(this.invites=this.invites.filter(i=>i.id!==e.lobby.id));else if(e.t==="invite")this.invites=[...this.invites.filter(i=>i.from!==e.from),e],this.emit("invite",e);else if(e.t==="kicked"){let i=this.ws,s=this.lobby?.state==="match";this.ws=null,i.close(),this.token=null,this.clear(),s?this.emit("abort","Sei entrato da un altro dispositivo"):this.emit("notice","Sei entrato da un altro dispositivo")}else{if(e.t==="notice")return this.emit("notice",e.msg);if(e.t==="match")return this.emit("match",e);if(e.t==="abort")return this.emit("abort",e.msg);if(e.t==="left")return this.emit("left",e.name)}this.emit("change")}};var O_=1/20,z_=["falco","spillo","pugnale","granata"],k_=/^#[0-9a-f]{6}$/i,B_=Math.random,jt=(n,t,e,i=0)=>typeof n=="number"&&isFinite(n)?Math.min(e,Math.max(t,n)):i,Ge=n=>Math.round(n*100)/100,Am=n=>Math.atan2(Math.sin(n),Math.cos(n)),H_=n=>[...String(n)].reduce((t,e)=>Math.imul(t,31)+e.charCodeAt(0)>>>0,7);function Rm(n){return z_.map((t,e)=>{let i=Array.isArray(n)?n[e]:null;if(!i||!Object.hasOwn(Lt,i.w)||Lt[i.w].slot!==e)return dn(t);let s=dn(i.w,Math.floor(jt(i.q,0,4)));s.roll=jt(i.roll,-.02,.04);for(let r of"abcgp")k_.test(i.skin?.[r])&&(s.skin[r]=i.skin[r]);s.skin.pat=Math.floor(jt(i.skin?.pat,0,Yn.length-1,s.skin.pat)),Object.hasOwn(wi,i.skin?.fin)&&(s.skin.fin=i.skin.fin);for(let r in xs)Nr(i.w,r)&&Object.hasOwn(xs[r].o,i.att?.[r])&&(s.att[r]=i.att[r]);return s})}var Cm=n=>Yc(n)||{...Zn(),hairCol:"#3b2417"},md=(n,t)=>({look:n,items:t.map(({w:e,q:i,roll:s,skin:r,att:a})=>({w:e,q:i,roll:s,skin:r,att:a}))});function Im(n,t){let e=n.mode==="tutti"?0:n.mode,i=new Set(t.map(a=>a.name.toLowerCase())),s=un.filter(a=>!i.has(a.toLowerCase())).sort(()=>B_()-.5);return(e?[0,1].flatMap(a=>Array(Math.max(0,e-t.filter(o=>o.team===a).length)).fill(a)):Array(Math.max(0,Math.min(n.bots,12-t.length))).fill(0)).map((a,o)=>({name:s[o],team:a,look:Ur(),items:md(null,id()).items}))}var Jc=class{constructor(t,e){this.net=t,this.myName=t.name,this.match=e,this.host=e.host,this.isHost=e.host===t.name,this.opt=e.settings;let i=e.players.find(l=>l.name===t.name),s=e.settings.mode!=="tutti",r=l=>s&&l!==i.team?1:0,a=e.players.map(l=>({nid:"p:"+l.name,name:l.name,owner:l.name,abs:l.team,team:r(l.team),isBot:!1,look:hn(Cm(l.profile?.look)),items:Rm(l.profile?.items)})),o=e.bots.map((l,c)=>({nid:"b:"+c,name:String(l.name).slice(0,16),owner:e.host,abs:l.team===1?1:0,team:r(l.team===1?1:0),isBot:!0,look:hn(Cm(l.look)),items:Rm(l.items)}));this.order=[...a,...o],this.roster=[this.order.find(l=>l.owner===t.name&&!l.isBot),...this.order.filter(l=>l.isBot||l.owner!==t.name)],this.events=[],this.acc=0,this.ready=new Set,this.go=!1,this.wait=0,this.game=null,this.aborted=null,this.byId=new Map,this.off=[t.on("g",l=>this.receive(l.from,l.d)),t.on("left",l=>this.leftGame(l))]}dispose(){this.off.forEach(t=>t()),this.off=[]}attach(t){this.game=t;for(let e of t.fighters)this.byId.set(e.nid,e);for(let e of this.gone||[])this.leftGame(e);this.isHost||this.net.send({t:"g",d:{ready:1}})}spawnPoint(t,e){let i=H_(this.match.id),s=this.order.findIndex(a=>a.nid===t.nid);if(this.opt.mode!=="tutti"){let a=[...e].sort((c,h)=>c[0]+c[2]*.37-h[0]-h[2]*.37),o=this.order[s].abs,l=this.order.slice(0,s).filter(c=>c.abs===o).length;return a[o^i&1?a.length-1-l:l]}let r=[e[i%e.length]];for(;r.length<=s;)r.push(e.reduce((a,o)=>{let l=Math.min(...r.map(c=>Math.hypot(o[0]-c[0],o[2]-c[2])));return l>a[0]?[l,o]:a},[-1,e[0]])[1]);return r[s]}push(...t){this.events.push(t)}hit(t,e,i,s){e&&this.push("hit",t.nid,e.nid,i,s.head?1:0,s.w||null)}dmg(t,e,i){this.push("dmg",t.nid,e.nid,i)}affect(t,e,i){this.push("fx",e.nid,t.nid,i)}die(t,e,i){this.push("die",t.nid,e?.nid||null,i.w||null,i.head?1:0)}shot(t,e,i){this.push("shot",t.nid,e,i.map(s=>[Ge(s[0]),Ge(s[1]),Ge(s[2]),s[3]]))}proj(t,e,i){this.push("proj",t.nid,e,[i.x,i.y,i.z,i.vx,i.vy,i.vz].map(Ge))}med(t){this.push("med",t)}end(){this.isHost&&(this.push("end",this.game.fighters.map(t=>[t.nid,t.kills,t.deaths,t.heads,t.dmgDone,t.best])),this.flush())}state(t){return[t.nid,t.life,t.alive?1:0,Ge(t.x),Ge(t.y),Ge(t.z),Ge(t.vx),Ge(t.vy),Ge(t.vz),Ge(t.yaw),Ge(t.pitch),t.cur,t.ground?1:0,Ge(t.crouch),Ge(t.ads),Ge(t.throwT),Ge(t.swing),Ge(t.reloadT),Ge(t.raise),Ge(t.protect),Ge(t.freeze),Math.ceil(t.hp)]}flush(){let t=this.game,e={s:t.fighters.filter(i=>!i.remote).map(i=>this.state(i)),e:this.events};this.isHost&&(e.c=Ge(t.left)),this.events=[],this.acc=0,this.net.send({t:"g",d:e})}update(t){!this.go&&this.isHost&&(this.wait+=t,(this.match.players.every(e=>e.name===this.host||this.ready.has(e.name)||this.gone?.includes(e.name))||this.wait>20)&&(this.go=!0,this.net.send({t:"g",d:{go:1}}))),this.acc+=t,this.acc>=O_&&this.flush()}receive(t,e){if(e.ready)return void this.ready.add(t);if(e.go&&t===this.host)return void(this.go=!0);let i=this.game;if(i){t===this.host&&typeof e.c=="number"&&!this.isHost&&(i.left=jt(e.c,0,3600,i.left));for(let s of Array.isArray(e.e)?e.e:[])Array.isArray(s)&&this.event(t,s);for(let s of Array.isArray(e.s)?e.s:[])Array.isArray(s)&&this.snapshot(t,s)}}of(t,e){let i=this.byId.get(t);return i&&i.owner===e&&i.remote?i:null}snapshot(t,e){let i=this.of(e[0],t);if(!i)return;let[,s,r,a,o,l,c,h,d,u,f,p,v,m,g,_,w,M,A,T,x,E]=e,N={x:jt(a,-99,99),y:jt(o,-20,99),z:jt(l,-99,99),vx:jt(c,-60,60),vy:jt(h,-60,60),vz:jt(d,-60,60),yaw:jt(u,-7,7),pitch:jt(f,-1.6,1.6),age:0};if(s>i.life&&(i.life=s,r&&this.appear(i,N)),s!==i.life||(i.net=N,E<i.hp&&(i.flash=1),i.hp=jt(E,-999,150),!i.alive))return;let R=jt(w,0,1.2);R>0&&!(i.swing>0)&&i.items[i.cur].s.slot===2&&nt(i.items[i.cur].s.snd,i,.6),Object.assign(i,{cur:Math.floor(jt(p,0,2)),ground:!!v,crouch:jt(m,0,1),ads:jt(g,0,1),throwT:jt(_,0,1.2),swing:R,reloadT:jt(M,0,1.2),raise:jt(A,0,1),protect:jt(T,0,2),freeze:jt(x,0,9)}),i.h=1.72-.6*i.crouch,i.eye=1.62-.68*i.crouch}appear(t,e){let i=this.game;t.revive(),Object.assign(t,{x:e.x,y:e.y,z:e.z,yaw:e.yaw,pitch:e.pitch,net:e}),t.rig&&(t.rig.root.visible=!0,t.rig.mat.u.uGone.value=0),i.first||(nt("spawn",t,.5),i.fx.burst({x:t.x,y:t.y+1,z:t.z},12,"#9be8ff",3,{size:.12,life:.5,glow:1.5}))}move(t,e){t.kick=Math.max(0,t.kick-e*9),t.flash=Math.max(0,t.flash-e*7),t.protect=Math.max(0,t.protect-e);let i=t.net;if(!i||!t.alive)return;i.age+=e;let s=Math.min(i.age,.2),r=i.x+i.vx*s,a=i.z+i.vz*s,o=i.y,l=1-Math.exp(-e*16);Math.hypot(r-t.x,o-t.y,a-t.z)>4?(t.x=r,t.y=o,t.z=a):(t.x+=(r-t.x)*l,t.y+=(o-t.y)*l,t.z+=(a-t.z)*l),t.yaw=Am(t.yaw+Am(i.yaw-t.yaw)*l),t.pitch+=(i.pitch-t.pitch)*l,t.vx=i.vx,t.vy=i.vy,t.vz=i.vz;let c=Math.hypot(t.vx,t.vz),h=this.game.me;t.ground&&t.crouch<.5&&c>2&&(t.stepD+=c*e,t.stepD>2.5&&(t.stepD=0,Math.hypot(t.x-h.x,t.z-h.z)<22&&nt("step",t,.75)))}event(t,[e,i,s,r,a,o]){let l=this.game;if(e==="die"){let c=this.of(i,t);c&&c.alive&&l.kill(c,this.byId.get(s)||null,{w:Object.hasOwn(Lt,r)?r:void 0,head:!!a})}else if(e==="hit"){let c=this.byId.get(i),h=this.of(s,t);c&&!c.remote&&h&&l.hurt(c,jt(r,1,400,1),h,{head:!!a,w:Object.hasOwn(Lt,o)?o:void 0,scaled:!0})}else if(e==="dmg"){let c=this.of(i,t),h=this.byId.get(s);c&&h&&(h.dmgDone+=jt(r,0,150))}else if(e==="fx"){let c=this.of(i,t),h=this.byId.get(s);c&&h&&!h.remote&&h.alive&&r&&l.apply(h,c,{vx:jt(r.vx,-30,30),vz:jt(r.vz,-30,30),vy:r.vy===void 0?void 0:jt(r.vy,-30,30),keep:jt(r.keep,0,1),freeze:jt(r.freeze,0,9),slow:jt(r.slow,0,9),burn:jt(r.burn,0,9),...typeof r.tx=="number"?{tx:jt(r.tx,-99,99),ty:jt(r.ty,-20,99),tz:jt(r.tz,-99,99)}:null,w:Object.hasOwn(Lt,r.w)?r.w:void 0})}else if(e==="shot"){let c=this.of(i,t);c&&c.alive&&Array.isArray(r)&&this.showShot(c,c.items[Math.floor(jt(s,0,2))],r.slice(0,12))}else if(e==="proj"){let c=this.of(i,t);c&&Array.isArray(r)&&this.ghost(c,Math.floor(jt(s,0,3)),r)}else if(e==="med"){let c=l.medkits[i];c&&(c.on=!1,c.t=16,c.o.visible=!1)}else if(e==="end"&&t===this.host&&!this.isHost&&Array.isArray(i)){for(let[c,h,d,u,f,p]of i){let v=this.byId.get(c);v&&Object.assign(v,{kills:jt(h,0,999),deaths:jt(d,0,999),heads:jt(u,0,999),dmgDone:jt(f,0,1e6),best:jt(p,0,999)})}l.end()}}showShot(t,e,i){let s=this.game,r=e.s;if(r.proj||r.slot===2)return;t.kick=1,t.protect=0;let a=t.rightOff(.16,-.13,.75,new H),o={x:t.x,y:t.y+t.eye,z:t.z};nt(r.silent?"silent":r.snd,t,.75),!r.beam&&!r.silent&&(s.fx.add(a.x,a.y,a.z,t.vx,0,t.vz,.3,.05,"#ffd27a",{glow:3}),s.fx.flash(a,"#ffb45a",14,7,.06));for(let l of i){if(!Array.isArray(l))continue;let c={x:jt(l[0],-200,200),y:jt(l[1],-50,200),z:jt(l[2],-200,200)};if(s.fx.tracer(a.x,a.y,a.z,c.x,c.y,c.z,...ed(e)),l[3]===1)s.fx.burst(c,3,"#ff8f7a",2.4,{size:.06,life:.3,grav:6});else if(l[3]===2){let h=c.x-o.x,d=c.y-o.y,u=c.z-o.z,f=Math.hypot(h,d,u)||1;s.world.ray(o.x,o.y,o.z,h/f,d/f,u/f,f+.2),s.world.rs&&s.fx.impact(c,{x:s.world.nx,y:s.world.ny,z:s.world.nz},s.world.rs.mat)}}}ghost(t,e,i){let s=this.game,r=t.items[e],a=r.s,o=e===3?a.thr:a.proj;if(!o)return;let[l,c,h,d,u,f]=i.map(v=>jt(v,-200,200)),p={x:l,y:c,z:h,vx:d,vy:u,vz:f,by:t,s:a,q:o,id:a.id,ghost:!0};e===3?(Object.assign(p,{g:17,life:o.fuse||5,fuse:!!o.fuse,bounce:o.bounce,spin:9}),p.o=new ae(Qn([{name:r.it.w,st:r.it.skin}]),t.wm[3].mat),p.o.scale.setScalar(1.5),nt("swish",t,.5)):(Object.assign(p,{g:o.grav,life:o.life||4,ric:o.ric}),o.model&&(p.o=new ae(Qn([{name:o.model,st:r.it.skin,p:o.off||[0,0,0]}]),t.wm[e].mat)),t.kick=1,nt(a.snd,t,.75)),p.o&&s.root.add(p.o),s.proj.push(p)}leftGame(t){this.gone||=[],this.gone.includes(t)||this.gone.push(t);let e=this.byId.get("p:"+t);e&&(e.left=!0,e.alive=!1,e.respawn=0,e.rig&&(e.rig.root.visible=!1))}};var gd={borgo:"Borgo di Natale",porto:"Porto Vecchio"},V_={online:"online",stanza:"in una stanza",partita:"in partita",offline:"non collegato"},Pm=n=>n==="tutti"?"Tutti contro tutti":`Squadre ${n} contro ${n}`,Kc=class{constructor(t){this.app=t,this.net=t.net,this.view="",this.net.on("change",()=>this.refresh()),this.net.on("login",e=>{V.name=e,Jt()}),this.net.on("invite",e=>this.invite(e)),this.net.on("notice",e=>this.say(e))}get ui(){return this.app.ui}get here(){return this.ui.scr==="online"}say(t,e=""){this.app.mode==="gioco"?this.app.hud.toast(t,"ok"):this.ui.toast(t,e)}async ask(t,e){try{return await this.net.request(t,e)}catch(i){return nt("no"),this.ui.toast(i.message,"no"),null}}mine(){return{profile:md(V.look,Fr())}}sync(){this.net.lobby?.state==="wait"&&this.net.send({t:"lobby.profile",...this.mine()})}open(){let t=this.app;t.stage.weapon(null),t.stage.focus(""),this.view="",this.ui.show("online",this.ui.bar("Online"),this.body=y("div.body.onl")),!this.net.ws&&this.net.token&&this.net.resume(),this.sync(),this.refresh()}refresh(){if(!this.here){this.ui.scr==="home"&&this.ui.onlineDot();return}let t=eo()?this.net.name?"main":this.net.connecting?"wait":"auth":"none";t!==this.view&&(this.view=t,t==="none"?this.body.replaceChildren(y("p.hint","Il server online non \xE8 ancora configurato per questo sito. Vedi \u201COnline\u201D nel README.")):t==="wait"?this.body.replaceChildren(y("p.hint","Collegamento al server\u2026")):t==="auth"?this.body.replaceChildren(this.authForm()):this.body.replaceChildren(y("div.col",this.roomBox=y("section")),y("div.col",this.addForm(),this.friendsBox=y("section")))),t==="main"&&(this.roomBox.replaceChildren(...this.room()),this.friendsBox.replaceChildren(...this.friends()))}authForm(){let t,e,i=!1,s=async a=>{if(!i){i=!0;try{await this.net[a](t.value.trim(),e.value),nt("buy")}catch(o){nt("no"),this.ui.toast(o.message,"no")}i=!1}},r=a=>{a.key==="Enter"&&s("login")};return y("div.auth",y("p.hint","Per giocare con gli amici serve un account: bastano un nome utente e una password. Non c\u2019\xE8 recupero password: segnatela."),y("label",y("span","Nome utente"),t=y("input.txt",{maxlength:14,autocomplete:"username",autocapitalize:"none",spellcheck:"false",onkeydown:r})),y("label",y("span","Password"),e=y("input.txt",{type:"password",maxlength:64,autocomplete:"current-password",onkeydown:r})),y("div.row",this.ui.btn("","Crea account",()=>s("register")),this.ui.btn("red","Accedi",()=>s("login"))))}addForm(){let t,e=async()=>{let i=t.value.trim();if(!i)return;let s=await this.ask("friend.add",{name:i});s&&(t.value="",this.ui.toast(s.accepted?"Ora siete amici":"Invito inviato","ok"))};return y("section",y("h3","Aggiungi un amico"),y("div.add",t=y("input.txt",{maxlength:14,placeholder:"Nome utente","aria-label":"Nome utente dell\u2019amico",autocapitalize:"none",autocomplete:"off",spellcheck:"false",onkeydown:i=>{i.key==="Enter"&&e()}}),this.ui.btn("red","Invita",e)))}row(t,e,i,...s){return y("div.pl"+(i?"."+i:""),y("div.who",y("b",t),e?y("span",e):null),y("div.row",...s))}friends(){let t=this.net,e=t.lobby,i=r=>e?.members.some(a=>a.name===r),s={online:0,stanza:1,partita:2,offline:3};return[t.incoming.length?y("section",y("h3","Ti hanno chiesto l\u2019amicizia"),t.incoming.map(r=>this.row(r,"","new",this.ui.btn("mini.red","Accetta",()=>this.ask("friend.accept",{name:r})),this.ui.btn("mini","No",()=>this.ask("friend.remove",{name:r}))))):null,y("section",y("h3","Amici"),t.friends.length?[...t.friends].sort((r,a)=>s[r.status]-s[a.status]||r.name.localeCompare(a.name)).map(r=>this.row(r.name,V_[r.status],r.status,e&&e.state==="wait"&&r.status!=="offline"&&!i(r.name)?this.ui.btn("mini.red","Invita in stanza",async()=>{await this.ask("lobby.invite",{name:r.name})&&this.ui.toast(`Invito mandato a ${r.name}`,"ok")}):null,y("button.x",{"aria-label":"Togli "+r.name,onclick:()=>this.ui.ask("Togliere dagli amici?",r.name,"Togli",()=>this.ask("friend.remove",{name:r.name}))},ii("x")))):y("p.hint","Nessun amico ancora. Scrivi il suo nome utente qui sopra.")),t.outgoing.length?y("section",y("h3","Inviti mandati"),t.outgoing.map(r=>this.row(r,"in attesa","",this.ui.btn("mini","Ritira",()=>this.ask("friend.remove",{name:r}))))):null,y("p.hint.acc",`Sei ${t.name}. `,y("button.link",{onclick:()=>this.ui.ask("Uscire dall\u2019account?","Monete e armi restano su questo dispositivo.","Esci",()=>t.logout())},"Esci"))].filter(Boolean)}room(){let t=this.net,e=t.lobby;if(!e)return[y("h3","Gioca con gli amici"),...t.invites.map(c=>this.row(c.from,"ti invita nella sua stanza","new",this.ui.btn("mini.red","Entra",()=>this.join(c)),this.ui.btn("mini","No",()=>this.refuse(c)))),y("p.hint","Crea una stanza e invita gli amici, oppure aspetta un loro invito."),y("div.row",this.ui.btn("red","Crea stanza",()=>{this.app.full(),this.ask("lobby.create",this.mine())},"buy"))];let i=e.host===t.name,s=e.settings,r=s.mode!=="tutti",a=e.members.find(c=>c.name===t.name),o=(c,h,d)=>y("div.f",y("span",c),this.ui.seg(d,s[h],u=>this.ask("lobby.settings",{settings:{[h]:u}}))),l=c=>c.map(h=>this.row(h.name,h.name===e.host?"capo stanza":"",h.name===t.name?"self":"",i&&h.name!==t.name&&e.state==="wait"?this.ui.btn("mini","Togli",()=>this.ask("lobby.kick",{name:h.name})):null));return[y("h3",i?"La tua stanza":`Stanza di ${e.host}`),r?y("div.teams2",[0,1].map(c=>y("div",y("h4",c?"Squadra Rossa":"Squadra Blu"),l(e.members.filter(h=>h.team===c)),a.team!==c&&e.state==="wait"?this.ui.btn("mini","Passa qui",()=>this.ask("lobby.team",{team:c})):null))):y("div",l(e.members)),i&&e.state==="wait"?y("div.opts",y("div.f",y("span","Mappa"),this.ui.seg(Object.entries(gd),s.map,c=>this.ask("lobby.settings",{settings:{map:c}}))),o("Modalit\xE0","mode",vc),r?null:o("Bot","bots",[0,3,5,7,9].map(c=>[c,c])),o("Forza bot","diff",Object.entries(Oi).map(([c,h])=>[c,h.n])),o("Durata","time",[3,5,8,12].map(c=>[c,c+" min"])),o("Obiettivo","goal",[10,20,30,50].map(c=>[c,c]))):y("p.hint",`${gd[s.map]} \xB7 ${Pm(s.mode)}${r?"":` \xB7 ${s.bots} bot`} \xB7 bot ${Oi[s.diff].n.toLowerCase()} \xB7 ${s.time} minuti \xB7 a ${s.goal} stesi`),r?y("p.hint","I posti vuoti nelle squadre li prendono i bot."):null,e.state==="match"?y("p.hint","Partita in corso."):i?null:y("p.hint",`Aspetta che ${e.host} avvii la partita.`),y("div.row",this.ui.btn("","Esci dalla stanza",()=>this.ask("lobby.leave"),"back"),i&&e.state==="wait"?this.ui.btn("red","Avvia partita",()=>this.start(),"buy"):null)].filter(Boolean)}start(){let t=this.net.lobby;return this.app.audio.init(),this.app.full(),this.net.send({t:"lobby.profile",...this.mine()}),this.ask("lobby.start",{bots:Im(t.settings,t.members)})}async join(t){this.app.audio.init(),this.app.full(),this.net.invites=this.net.invites.filter(e=>e!==t),await this.ask("lobby.join",{id:t.id,...this.mine()}),this.refresh()}refuse(t){this.net.invites=this.net.invites.filter(e=>e!==t),this.net.send({t:"lobby.decline",id:t.id}),this.refresh()}invite(t){if(nt("sell"),this.app.mode==="gioco")return this.say(`${t.from} ti invita: apri Online a fine partita`);if(this.here)return;let e=this.ui.dialog(y("h2",`${t.from} ti invita`),y("p",Pm(t.settings.mode)+" \xB7 "+gd[t.settings.map]),y("div.row",this.ui.btn("","No",()=>{e.remove(),this.refuse(t)},"back"),this.ui.btn("red","Entra",async()=>{e.remove(),await this.app.leaveResults(),this.open(),this.join(t)})))}};var G_=n=>document.querySelector(n),bd=(n,t,e)=>Math.min(e,Math.max(t,n)),jc=()=>new Promise(n=>{let t=setTimeout(n,60);requestAnimationFrame(()=>{clearTimeout(t),n()})}),K=window.__app={mode:"carico",S:V},zm=G_("#cv");matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch");var oi=K.renderer=new ic({canvas:zm,antialias:devicePixelRatio<2.5,powerPreference:"high-performance"});oi.toneMapping=Ea;oi.toneMappingExposure=1.12;oi.autoClear=!1;oi.info.autoReset=!1;var ki=K.scene=new an,be=K.cam=new Xe(60,1,.06,900),yd=new Wn("#ffffff","#8c8078",1.5),ih=new qn("#ffffff",1.9);ki.add(yd,ih,ih.target);var Nn=K.fx=new dc(ki),Fe=K.input=new Bc(zm),Ki=K.stage=new Hc(K);K.thumbs=new Vc(K);ki.add(Ki.root);var vi=null,Nt=null,es=1,xd=1,qs=1,VT=new Et(1,1,1),Lm=new bn,Nm=new $t;K.audio=Qu;K.STAGE=zr;var W_={bassa:1,media:1.5,alta:2};function Gr(){let n=innerWidth,t=innerHeight;es=n/t,xd=Math.min(devicePixelRatio,V.set.quality==="auto"?1.75:W_[V.set.quality])*(V.set.quality==="auto"?qs:1),oi.setPixelRatio(xd),oi.setSize(n,t,!1),K.M?.wx.material?.uniforms?.uH&&(K.M.wx.material.uniforms.uH.value=t*xd)}addEventListener("resize",Gr);K.size=Gr;K.setMap=async n=>{let t=await Vp(n,oi);return K.M===t||(K.M&&ki.remove(K.M.group),K.M=t,ki.add(t.group),ki.fog=t.fog,ki.environment=t.env,ki.environmentIntensity=.55,yd.color.set(t.night?"#c4d2ff":"#ffe9d2"),yd.groundColor.set(t.night?"#7a6a72":"#94786a"),ih.color.set(t.night?"#e4e6ff":"#ffd9a8"),ih.position.copy(t.sun).multiplyScalar(40),Gr()),t};K.applyAudio=()=>Fc(V.set.vol,V.set.music);K.full=()=>{let n=document.documentElement;Fe.touch&&!document.fullscreenElement&&n.requestFullscreen&&n.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})};var no=0,nh=0,fn=0,th=0,q_=9,vd=1,Xs={x:0,y:0},Dm=n=>{V.set.vib&&navigator.userActivation?.hasBeenActive!==!1&&navigator.vibrate?.(n)},X_={hit:(n,t,e,i,s)=>{Bi.hit(n,t,e,i,s),q_=0,Dm(s?30:8)},hurt:(n,t)=>{Bi.hurt(n,t,Nt),fn=Math.min(1,fn+.12+n*.006),Dm(18)},kill:(n,t,e)=>{Bi.kill(n,t,e,Nt),n.me&&(th=0,Fe.i.fire=!1,Fe.adsT=!1)},heal:()=>Bi.toast("+70 salute","ok"),go:()=>Bi.go(),shake:n=>{fn=Math.min(1.2,fn+n)},recoil:n=>{let t=n.recoil*(1-Nt.me.ads*.35)*(Nt.me.crouch>.5?.8:1);no+=t*.0135,nh+=(Math.random()-.5)*t*.008,fn=Math.min(1,fn+n.recoil*.025)},end:n=>Y_(n)},Dn=K.net=new Zc;K.play=async n=>{if(K.mode==="carico")return;Nt?.net?.dispose();let t=n?new Jc(Dn,n):null,e=t?t.opt:V.opt;K.loading=t,!t&&Dn.lobby&&Dn.send({t:"lobby.leave"}),K.mode="carico",$a(),K.applyAudio(),K.full(),Ye.loading("Si prepara lo scontro\u2026",.1),await jc();try{await K.setMap(e.map),Ye.loading("Si prepara lo scontro\u2026",.4),await jc(),Nn.clear(),Ki.root.visible=!1,Nt&&Nt.dispose(),vi?.dispose();let i=hn(V.look),s=Fr();Nt=K.G=new Oc({M:K.M,scene:ki,fx:Nn,opt:{...e},look:i,items:s,name:V.name,on:X_,net:t}),Nt.assist=V.set.assist;let r=Nt.fighters.length,a=0;for(let o of Nt.build())Ye.loading("Arrivano gli sfidanti\u2026",.4+.5*++a/r),await jc();vi=K.vm=new ja(i,Nt.me.items),vi.scene.environment=K.M.env,vi.scene.environmentIntensity=.6,await jc(),Bi.start(Nt),Ye.hide(),Fe.start(),Za(!1),no=nh=fn=0,K.mode="gioco",K.paused=!1;for(let o of Nt.fighters)o.rig.root.visible=!0;if(be.clearViewOffset(),oi.compile(ki,be),t){if(t.attach(Nt),t.aborted)return K.abort(t.aborted);t.go||Bi.toast("In attesa degli altri\u2026")}}catch(i){console.error(i),t&&(t.dispose(),Dn.send({t:"lobby.leave"}),Nt?.net&&(Nt.net=null)),K.mode="menu",Ki.root.visible=!0,Ye.fail("La partita non \xE8 partita. Controlla la connessione e riprova.")}};function Y_(n){Fe.stop(),Nt.net?.isHost&&Dn.request("lobby.end").catch(()=>{});let t=Nt.me,e=n.indexOf(t)+1,i=Oi[Nt.opt.diff],s=n.length,r=Nt.teams?Nt.winner===0?"win":Nt.winner===1?"lose":"draw":null,a=r?r==="win":e===1,o=r?{win:150,draw:80,lose:15}[r]:e===1?150:e===2?90:e===3?50:15,l=Math.min(1,(s-1)/5),c=Math.round((t.kills*18+t.heads*6+o*l)*i.m),h=Math.round((t.kills*18+o*l+30)*i.m),d=qa();V.coins+=c,V.xp+=h;let u=qa(),f=0;for(let v=d.l+1;v<=u.l;v++)f+=100+v*20;V.coins+=f;let p=V.stats;p.k+=t.kills,p.d+=t.deaths,p.games++,a&&p.win++,p.best=Math.max(p.best,t.best);for(let v of t.items)v.k&&(v.it.k=(v.it.k||0)+v.k);Jt(!0),nt((r?r!=="lose":e<=3)?"win":"lose",null,.7),K.res={box:_m(),online:!!Nt.net,rank:n,pos:e,outcome:r,score:r&&[Nt.score(0),Nt.score(1)],coins:c,xp:h,lvl:f,l0:d,l1:u,bonus:Math.round(o*l)},K.endT=1.6,Bi.end(e,r)}K.rearm=(n,t)=>{let e=Nt.me;e.items[t]={it:n,s:vs(n),ammo:vs(n).mag||0},vi.dispose(),vi=K.vm=new ja(e.look,e.items),vi.scene.environment=K.M.env,vi.scene.environmentIntensity=.6,e.cur=t<3?t:e.cur,e.raise=1,e.reloadT=0,e.next=0};K.podium=()=>{let n=Nt;K.mode="podio",Bi.stop(),Nn.clear(),n.proj.forEach(s=>{s.o&&n.root.remove(s.o)}),n.proj=[],n.zones=[];let t=zr[K.M.id],e=Math.sin(t.yaw),i=Math.cos(t.yaw);n.fighters.forEach(s=>{s.rig.root.visible=!1}),n.medkits.forEach(s=>s.o.visible=!1),K.pod=(n.teams&&n.winner>=0?n.rank.filter(s=>s.team===n.winner):n.rank).slice(0,3).map((s,r)=>{let a=[0,.98,-.98][r],o=[0,-.35,-.35][r];return s.rig.root.visible=!0,s.rig.mat.u.uGone.value=0,s.rig.mat.u.uFlash.value=0,s.rig.mat.u.uIce.value=0,s.rig.mat.u.uTint.value.setRGB(1.12,1.06,1),s.wm.forEach(l=>l.visible=!1),s.rig.root.position.set(t.p[0]+a*i+o*e,t.p[1],t.p[2]-a*e+o*i),s.rig.root.rotation.y=t.yaw-a*.12,s.dead=0,{f:s,e:r?[s.look.emote==="inchino"?"braccia":s.look.emote||"saluto","braccia"][0]:"vittoria"}}),Ye.result(K.res,n)};K.menu=async()=>{Bi.stop(),Fe.stop(),K.mode="menu",K.paused=!1,Nt&&(Nt.net&&(Nt.phase!=="fine"&&Dn.send({t:"lobby.leave"}),Nt.net.dispose()),Nt.dispose(),Nt=K.G=null),vi?.dispose(),vi=null,Nn.clear(),Ki.root.visible=!0,Ki.look(),Ki.hold(),await K.setMap(V.opt.map),Ye.home(),Za(!0)};K.pause=n=>{K.mode!=="gioco"||Nt.phase==="fine"||(K.paused=n,n?(Fe.stop(),Ye.pause()):(Ye.hide(),Fe.start()))};Fe.onPause=()=>{K.paused||K.pause(!0)};Fe.onTab=n=>Bi.board(n);document.addEventListener("visibilitychange",()=>{document.hidden&&(K.mode==="gioco"&&K.pause(!0),Jt(!0))});var eh=new H,Qc=new H,km=n=>Math.atan2(Math.sin(n),Math.cos(n));function $_(n,t){let e=Nt.me;e.onT=null;let i=e.dir(eh),s=Nt.world.ray(e.x,e.y+e.eye,e.z,i.x,i.y,i.z,90),r=Nt.rayFighters(e.x,e.y+e.eye,e.z,i,s,e,.06);if(r&&!Nt.smoked(e,r)&&(e.onT=r),!V.set.assist||!Fe.touch)return 1;let a=null,o=.13;for(let l of Nt.fighters){if(!Nt.foe(e,l)||!l.alive)continue;let c=l.x-e.x,h=l.z-e.z,d=Math.hypot(c,h);if(d>45||d<1)continue;let u=km(Math.atan2(c,h)-e.yaw),f=Math.atan2(l.y+1.2-e.y-e.eye,d)-e.pitch,p=Math.hypot(u,f*.8),v=Math.min(o,.045+1.1/d);p<v&&Nt.world.los({x:e.x,y:e.y+e.eye,z:e.z},{x:l.x,y:l.y+1.2,z:l.z})&&!Nt.smoked(e,l)&&(o=p,a={a:u,ay:f,f:l,D:d})}if(!a)return 1;if(e.w.s.slot<2&&(t||Fe.i.fire||Math.hypot(e.vx,e.vz)>1)){let l=(Fe.i.fire?3.4:1.7)*n,c=Math.min(.04,.28/a.D);Math.abs(a.a)>c&&(e.yaw+=(a.a-Math.sign(a.a)*c)*l),Math.abs(a.ay)>.5/a.D&&(e.pitch+=(a.ay-Math.sign(a.ay)*.5/a.D)*l*.7)}return .62}function Z_(n){let t=Nt.me,e=t.w.s,i=Fe.poll(t);if(Xs.x=Xs.y=0,t.alive){let s=Fe.look.x||Fe.look.y,r=$_(n,s),a=1+(e.zoom-1)*t.ads;vd=V.set.sens*r*(1-t.ads*(1-V.set.adsSens))/Math.pow(a,.75),Xs.x=Fe.look.x*vd,Xs.y=Fe.look.y*vd*(V.set.invert?-1:1),t.yaw=km(t.yaw-Xs.x),t.pitch=bd(t.pitch-Xs.y,-1.5,1.5);let o=1-Math.exp(-n*26);if(t.pitch=Math.min(1.5,t.pitch+no*o),t.yaw+=nh*o,K.rb=(K.rb||0)+no*o*.55,no*=1-o,nh*=1-o,!i.fire){let l=Math.min(K.rb,K.rb*n*9+4e-4);t.pitch-=l,K.rb=Math.max(0,K.rb-l)}if(V.set.autofire&&!K.paused&&Fe.touch&&t.onT&&t.onT.protect<=0){let l=Math.hypot(t.onT.x-t.x,t.onT.z-t.z);(e.slot!==2||l<e.reach)&&(i.fire=!0)}}return Fe.look.x=Fe.look.y=0,Nt.tick(n,i),Fe.done(),i}function J_(n){let t=Nt.me;if(t.alive){let o=eh.set(t.x,t.y+t.eye,t.z);K.cy=K.cy===void 0||Math.abs(K.cy-o.y)>1.2?o.y:K.cy+(o.y-K.cy)*(1-Math.exp(-n*(t.ground?22:60))),be.position.set(o.x,K.cy,o.z),be.rotation.order="YXZ";let l=Ci.value*38,c=fn*fn*.035;be.rotation.set(t.pitch+Math.sin(l)*c,t.yaw+Math.PI+Math.cos(l*1.13)*c,t.crouch*-.035+Math.sin(l*.7)*c)}else{th+=n;let o=t.killer,l=o?Math.atan2(o.x-t.x,o.z-t.z):t.yaw,c=Math.min(3.4,1+th*3),h=Qc.set(-Math.sin(l),.62,-Math.cos(l)).normalize(),d=Math.min(c,Nt.world.ray(t.x,t.y+1,t.z,h.x,h.y,h.z,c+.3)-.3);eh.set(t.x,t.y+1,t.z).addScaledVector(h,Math.max(.3,d)),be.position.lerp(eh,1-Math.exp(-n*8));let u=o&&o.alive&&th>.5?o:t;Qc.set(u.x,u.y+1,u.z),K.lt||=Qc.clone(),K.lt.lerp(Qc,1-Math.exp(-n*6)),be.up.set(0,1,0),be.lookAt(K.lt),K.cy=void 0}t.alive&&(K.lt=null),fn=Math.max(0,fn-n*2.6);let e=t.alive?t.ads*t.ads*(3-2*t.ads):0,i=1+(t.w.s.zoom-1||0)*e,s=2*Math.atan(Math.tan(V.set.fov*Math.PI/360)/es),r=bd(s,.8,1.35),a=t.slideT>0?1.05:1;K.sl=(K.sl||1)+(a-(K.sl||1))*(1-Math.exp(-n*8)),be.fov=2*Math.atan(Math.tan(r/2)*K.sl/i)*180/Math.PI,be.aspect=es,be.updateProjectionMatrix(),be.updateMatrixWorld()}var _d=performance.now(),_s=0,Vr=0,Um=0,Fm=0,Om=new Et(1,1,1);function Bm(n){requestAnimationFrame(Bm);let t=(n-_d)/1e3;_d=n;let e=Math.min(.05,t);!K.M||K.mode==="carico"||K.frame(e,t)}K.frame=(n,t=n)=>{if(innerWidth<innerHeight&&Fe.touch&&K.mode==="gioco"&&!K.paused&&K.pause(!0),Ci.value+=n,K.M.wx.update?.(),oi.info.reset(),K.mode==="gioco"){if((!K.paused||Nt.net)&&!Hm(n))return;oi.clear(),oi.render(ki,be);let e=Nt.me,i=e.alive&&e.w.s.scoped&&e.ads>.82;e.alive&&!i&&(vi.cam.aspect=es,vi.cam.fov=bd(56*1.6/Math.max(es,1.2),44,62),vi.cam.updateProjectionMatrix(),oi.clearDepth(),oi.render(vi.scene,vi.cam))}else if(K.mode==="podio"){for(let{f:e,e:i}of K.pod)e.rig.update({vx:0,vz:0,vy:0,ground:!0,menu:!0,pitch:0,raise:1,emote:i},n);if(Math.random()<n*14){let e=zr[K.M.id].p;Nn.add(e[0]+(Math.random()-.5)*5,e[1]+3.6,e[2]+(Math.random()-.5)*3,0,-1.2,0,.1,3.2,["#ffb627","#e5383b","#5fc9e8","#fff3dc"][Math.floor(Math.random()*4)],{t:2,spin:5})}Nn.shadows(K.pod.map(e=>e.f.rig.root.position),K.M.world),Nn.update(n),K_(),oi.clear(),oi.render(ki,be)}else if(Ki.off=Ye.off(),Ki.update(n,be,K.M,es),Nn.shadows(Ki.mode==="char"?[Ki.root.position]:[],K.M.world),Nn.update(n),K.thumbs.tick(),oi.clear(),oi.render(ki,be),(Fm-=n)<0){Fm=1;let e=rm();Ye.tick(e)}if(V.set.quality==="auto"&&K.mode==="gioco"&&!K.paused&&t<.2){if(_s+=t,Vr++,_s>2.5){let e=Vr/_s;K.fps=e,_s=Vr=0,e<44&&qs>.5?(qs=Math.max(.5,qs-.13),Gr()):e>57&&qs<1&&!K.hold&&(qs=Math.min(1,qs+.06),Gr(),K.hold=!0,setTimeout(()=>K.hold=!1,15e3))}}else K.mode==="gioco"&&(_s+=t,Vr++,_s>1&&(K.fps=Vr/_s,_s=Vr=0))};function Hm(n){let t=n>.026?2:1;for(let i=0;i<t;i++)Z_(n/t);J_(n),ju(be.position.x,be.position.z,Nt.me.yaw),Nm.multiplyMatrices(be.projectionMatrix,be.matrixWorldInverse),Lm.setFromProjectionMatrix(Nm),Nt.animate(n,be.position,Lm),Nn.update(n);let e=Nt.me;return(Um-=n)<0&&(Um=.18,Ir(K.M,e.x,e.y+1.3,e.z,Om)),e.alive&&vi.update(e,n,Xs,Om),Bi.update(n,Nt,be),Nt.phase==="fine"&&(K.endT-=n)<0?(K.podium(),!1):!0}var io=null;document.addEventListener("visibilitychange",()=>{if(!document.hidden){io?.terminate(),io=null,_d=performance.now();return}if(!Nt?.net||io)return;let n=performance.now();io=new Worker(URL.createObjectURL(new Blob(["setInterval(() => postMessage(0), 50)"],{type:"text/javascript"}))),io.onmessage=()=>{let t=performance.now(),e=Math.min(.25,(t-n)/1e3);if(n=t,K.mode==="gioco"&&Nt?.net)for(let i=e;i>0&&Hm(Math.min(.05,i));i-=.05);}});function K_(){let n=zr[K.M.id],t=6.6,e=Math.sin(n.yaw),i=Math.cos(n.yaw);be.position.set(n.p[0]+e*t,n.p[1]+1.35,n.p[2]+i*t),be.up.set(0,1,0),be.lookAt(n.p[0],n.p[1]+1,n.p[2]),be.fov=34,be.aspect=es,be.setViewOffset(1e3,1e3/es,Ye.off()*1e3,0,1e3,1e3/es),be.updateProjectionMatrix()}var Bi=K.hud=new Gc(K),Ye=K.ui=new $c(K);K.online=new Kc(K);K.leaveResults=async()=>{K.mode==="podio"&&await K.menu()};K.abort=async n=>{if(K.mode==="carico"){K.loading&&(K.loading.aborted=n);return}if(K.mode!=="gioco"||!Nt?.net||Nt.phase==="fine")return Ye.toast(n,"no");Nt.phase="fine",await K.menu(),K.online.open(),Ye.toast(n,"no")};Dn.on("match",n=>K.play(n));Dn.on("abort",n=>K.abort(n));Dn.on("left",n=>{K.mode==="gioco"&&Bi.toast(n+" \xE8 uscito")});(async()=>{try{Gr(),Ye.loading("Affilo i bastoncini di zucchero\u2026",.08);let n=.1,t=()=>Ye.loading(null,n+=.28);await Promise.all([ka("chars").then(t),ka("weapons").then(t),K.setMap(V.opt.map).then(t),document.fonts.ready]),Ki.look(),Ki.hold(),K.mode="menu",Ye.home(),Ye.whatsNew(()=>Ye.offerInstall()),Dn.start(),requestAnimationFrame(Bm);let e=()=>{$a(),K.applyAudio(),K.mode==="menu"&&Za(!0)};addEventListener("pointerup",e,{once:!0}),addEventListener("keydown",e,{once:!0})}catch(n){console.error(n),Ye.fail("Caricamento non riuscito. Controlla la connessione e ricarica la pagina.")}})();addEventListener("pointerdown",()=>$a());
/*! For license information please see game.js.LEGAL.txt */
