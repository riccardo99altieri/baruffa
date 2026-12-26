var Rm=Object.defineProperty;var Cm=(n,t)=>{for(var e in t)Rm(n,e,{get:t[e],enumerable:!0})};var me={"borgo.bin":"401c6e2f","borgo.json":"eef66d10","chars.bin":"ad3a7ad0","chars.json":"65a9c366","porto.bin":"9662a53a","porto.json":"5a0cea25","weapons.bin":"a4dc1875","weapons.json":"8253d29d"};var rf=0,Rh=1,af=2;var ya=1,of=2,_r=3,ls=0,Ke=1,Ti=2,Cs=0,cs=1,Is=2,Ch=3,Ih=4,lf=5;var Ps=100,cf=101,hf=102,uf=103,df=104,ff=200,pf=201,mf=202,gf=203,Ph=204,Lh=205,xf=206,vf=207,yf=208,_f=209,Mf=210,bf=211,Sf=212,wf=213,Tf=214,Po=0,Lo=1,No=2,ar=3,Do=4,Uo=5,Fo=6,Oo=7,Nh=0,Ef=1,Af=2,_n=0,Dh=1,Uh=2,Fh=3,_a=4,Oh=5,zh=6,kh=7,vh="attached",Rf="detached",Bh=300,Gn=301,hs=302,Ma=303,ba=304,or=1e3,mn=1001,zo=1002,De=1003,rl=1004;var Hh=1005;var si=1006,Cf=1007;var Ls=1008;var Ei=1009,Vh=1010,Gh=1011,Mr=1012,al=1013,an=1014,Ai=1015,on=1016,ol=1017,ll=1018,Ns=1020,Wh=35902,qh=35899,Xh=1021,Yh=1022,Wi=1023,xn=1026,Mn=1027,cl=1028,hl=1029,us=1030,ul=1031;var dl=1033,Sa=33776,wa=33777,Ta=33778,Ea=33779,fl=35840,pl=35841,ml=35842,gl=35843,xl=36196,vl=37492,yl=37496,_l=37488,Ml=37489,Aa=37490,bl=37491,Sl=37808,wl=37809,Tl=37810,El=37811,Al=37812,Rl=37813,Cl=37814,Il=37815,Pl=37816,Ll=37817,Nl=37818,Dl=37819,Ul=37820,Fl=37821,Ol=36492,zl=36494,kl=36495,Bl=36283,Hl=36284,Ra=36285,Vl=36286;var Zr=2300,ko=2301,Ro=2302,yh=2303,_h=2400,Mh=2401,bh=2402;var If=3200;var Gl=0,Pf=1,ln="",ni="srgb",Jr="srgb-linear",Kr="linear",ve="srgb";var Co=7680;var Lf=519,Nf=512,Df=513,Uf=514,$h=515,Ff=516,Of=517,Zh=518,Jh=519,zf=35044;var Kh="300 es",Gi=2e3,lr=2001;function Pm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Lm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Lm.Float16Array=Float16Array);function Nm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kf(){let n=cr("canvas");return n.style.display="block",n}var Md={},hr=null;function jh(...n){let t="THREE."+n.shift();hr?hr("log",t,...n):console.log(t,...n)}function Bf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ut(...n){n=Bf(n);let t="THREE."+n.shift();if(hr)hr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Bt(...n){n=Bf(n);let t="THREE."+n.shift();if(hr)hr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function gn(...n){let t=n.join(" ");t in Md||(Md[t]=!0,Ut(...n))}function Hf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Vf={[Po]:Po,[No]:Fo,[Do]:Do,[ar]:Uo,[Lo]:Lo,[Fo]:No,[Oo]:Oo,[Uo]:ar},vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=1234567,Yr=Math.PI/180,ur=180/Math.PI;function Ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[n&255]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Qh(n,t){return(n%t+t)%t}function Dm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Um(n,t,e){return n!==t?(e-n)/(t-n):0}function $r(n,t,e){return(1-e)*n+e*t}function Fm(n,t,e,i){return $r(n,t,1-Math.exp(-e*i))}function Om(n,t=1){return t-Math.abs(Qh(n,t*2)-t)}function zm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function km(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Bm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Hm(n,t){return n+Math.random()*(t-n)}function Vm(n){return n*(.5-Math.random())}function Gm(n){n!==void 0&&(bd=n);let t=bd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wm(n){return n*Yr}function qm(n){return n*ur}function Xm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ym(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ca(n){return Math.pow(2,Math.floor(Math.log2(n)))}function $m(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Wf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=tu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Us={DEG2RAD:Yr,RAD2DEG:ur,generateUUID:Ds,clamp:ae,euclideanModulo:Qh,mapLinear:Dm,inverseLerp:Um,lerp:$r,damp:Fm,pingpong:Om,smoothstep:zm,smootherstep:km,randInt:Bm,randFloat:Hm,randFloatSpread:Vm,seededRandom:Gm,degToRad:Wm,radToDeg:qm,isPowerOfTwo:Xm,ceilPowerOfTwo:Ym,floorPowerOfTwo:Ca,setQuaternionFromProperEuler:$m,normalize:Wf,denormalize:Gf},Qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*v;g<0&&(u=-u,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),w=Math.sin(y);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $c.copy(this).projectOnVector(t),this.sub($c)}reflect(t){return this.sub($c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new H,Sd=new ii,qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=s[0],g=s[3],m=s[6],y=s[1],w=s[4],S=s[7],A=s[2],T=s[5],x=s[8];return r[0]=a*v+o*y+l*A,r[3]=a*g+o*w+l*T,r[6]=a*m+o*S+l*x,r[1]=c*v+h*y+d*A,r[4]=c*g+h*w+d*T,r[7]=c*m+h*S+d*x,r[2]=u*v+f*y+p*A,r[5]=u*g+f*w+p*T,r[8]=u*m+f*S+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zc.makeScale(t,e)),this}rotate(t){return gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zc.makeRotation(-t)),this}translate(t,e){return gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zc=new qt,wd=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zm(){let n={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ve&&(s.r=On(s.r),s.g=On(s.g),s.b=On(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ve&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ln?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Jr]:{primaries:t,whitePoint:i,transfer:Kr,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ni},outputColorSpaceConfig:{drawingBufferColorSpace:ni}},[ni]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ni}}}),n}var ce=Zm();function On(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ws,Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ws===void 0&&(Ws=cr("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ws}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(On(e[i]/255)*255):e[i]=On(e[i]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jm=0,dr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jc(s[a].image)):r.push(Jc(s[a]))}else r=Jc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Jc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Km=0,Kc=new H,Mi=class n extends vn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=mn,s=mn,r=si,a=Ls,o=Wi,l=Ei,c=n.DEFAULT_ANISOTROPY,h=ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Ds(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=Bh;Mi.DEFAULT_ANISOTROPY=1;var fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,S=(f+1)/2,A=(m+1)/2,T=(h+u)/4,x=(d+v)/4,E=(p+g)/4;return w>S&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=T/i,r=x/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=E/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=E/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends vn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends Ho{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},jr=class extends Mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends Mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Wt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,g)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),a=1/qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jm,t,Qm)}lookAt(t,e,i){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Qn.crossVectors(i,Pi),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Qn.crossVectors(i,Pi)),Qn.normalize(),ja.crossVectors(Pi,Qn),s[0]=Qn.x,s[4]=ja.x,s[8]=Pi.x,s[1]=Qn.y,s[5]=ja.y,s[9]=Pi.y,s[2]=Qn.z,s[6]=ja.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],y=i[3],w=i[7],S=i[11],A=i[15],T=s[0],x=s[4],E=s[8],N=s[12],R=s[1],U=s[5],B=s[9],L=s[13],k=s[2],W=s[6],J=s[10],P=s[14],F=s[3],O=s[7],$=s[11],ot=s[15];return r[0]=a*T+o*R+l*k+c*F,r[4]=a*x+o*U+l*W+c*O,r[8]=a*E+o*B+l*J+c*$,r[12]=a*N+o*L+l*P+c*ot,r[1]=h*T+d*R+u*k+f*F,r[5]=h*x+d*U+u*W+f*O,r[9]=h*E+d*B+u*J+f*$,r[13]=h*N+d*L+u*P+f*ot,r[2]=p*T+v*R+g*k+m*F,r[6]=p*x+v*U+g*W+m*O,r[10]=p*E+v*B+g*J+m*$,r[14]=p*N+v*L+g*P+m*ot,r[3]=y*T+w*R+S*k+A*F,r[7]=y*x+w*U+S*W+A*O,r[11]=y*E+w*B+S*J+A*$,r[15]=y*N+w*L+S*P+A*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],y=l*f-c*u,w=o*f-c*d,S=o*u-l*d,A=a*f-c*h,T=a*u-l*h,x=a*d-o*h;return e*(v*y-g*w+m*S)-i*(p*y-g*A+m*T)+s*(p*w-v*A+m*x)-r*(p*S-v*T+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],y=e*o-i*a,w=e*l-s*a,S=e*c-r*a,A=i*l-s*o,T=i*c-r*o,x=s*c-r*l,E=h*v-d*p,N=h*g-u*p,R=h*m-f*p,U=d*g-u*v,B=d*m-f*v,L=u*m-f*g,k=y*L-w*B+S*U+A*R-T*N+x*E;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/k;return t[0]=(o*L-l*B+c*U)*W,t[1]=(s*B-i*L-r*U)*W,t[2]=(v*x-g*T+m*A)*W,t[3]=(u*T-d*x-f*A)*W,t[4]=(l*R-a*L-c*N)*W,t[5]=(e*L-s*R+r*N)*W,t[6]=(g*S-p*x-m*w)*W,t[7]=(h*x-u*S+f*w)*W,t[8]=(a*B-o*R+c*E)*W,t[9]=(i*R-e*B-r*E)*W,t[10]=(p*T-v*S+m*y)*W,t[11]=(d*S-h*T-f*y)*W,t[12]=(o*N-a*U-l*E)*W,t[13]=(e*U-i*N+s*E)*W,t[14]=(v*w-p*A-g*y)*W,t[15]=(h*A-d*w+u*y)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,v=a*h,g=a*d,m=o*d,y=l*c,w=l*h,S=l*d,A=i.x,T=i.y,x=i.z;return s[0]=(1-(v+m))*A,s[1]=(f+S)*A,s[2]=(p-w)*A,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(u+m))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(p+w)*x,s[9]=(g-y)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),l=qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qi.copy(this);let c=1/a,h=1/o,d=1/l;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=h,Qi.elements[5]*=h,Qi.elements[6]*=h,Qi.elements[8]*=d,Qi.elements[9]*=d,Qi.elements[10]*=d,e.setFromRotationMatrix(Qi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Gi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Gi)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===lr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Gi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Gi)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===lr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},qs=new H,Qi=new Wt,jm=new H(0,0,0),Qm=new H(1,1,1),Qn=new H,ja=new H,Pi=new H,Ed=new Wt,Ad=new ii,Ni=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ed,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},t0=0,Rd=new H,Xs=new ii,Ln=new Wt,Qa=new H,kr=new H,e0=new H,i0=new ii,Cd=new H(1,0,0),Id=new H(0,1,0),Pd=new H(0,0,1),Ld={type:"added"},n0={type:"removed"},Ys={type:"childadded",child:null},jc={type:"childremoved",child:null},Qc=!0,th=!0,fi=class n extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Ni,i=new ii,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new qt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Qc,this.matrixWorldAutoUpdate=th,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Cd,t)}rotateY(t){return this.rotateOnAxis(Id,t)}rotateZ(t){return this.rotateOnAxis(Pd,t)}translateOnAxis(t,e){return Rd.copy(t).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cd,t)}translateY(t){return this.translateOnAxis(Id,t)}translateZ(t){return this.translateOnAxis(Pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Qa.copy(t):Qa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(kr,Qa,this.up):Ln.lookAt(Qa,kr,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Ln),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ld),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),jc.child=t,this.dispatchEvent(jc),jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ld),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,e0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,i0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th=t}};fi.DEFAULT_UP=new H(0,1,0);var ze=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},s0={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tn={h:0,s:0,l:0},bs={h:0,s:0,l:0};function eh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ni){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=Qh(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=eh(a,r,t+1/3),this.g=eh(a,r,t),this.b=eh(a,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=ni){function i(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ni){let i=qf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ni){return ce.workingToColorSpace(di.copy(this),t),Math.round(ae(di.r*255,0,255))*65536+Math.round(ae(di.g*255,0,255))*256+Math.round(ae(di.b*255,0,255))}getHexString(t=ni){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(di.copy(this),e);let i=di.r,s=di.g,r=di.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=ni){ce.workingToColorSpace(di.copy(this),t);let e=di.r,i=di.g,s=di.b;return t!==ni?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(tn),this.setHSL(tn.h+t,tn.s+e,tn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(tn),t.getHSL(bs),tn.s===0&&(tn.h=bs.h),bs.s===0&&(bs.h=tn.h);let i=$r(tn.h,bs.h,e),s=$r(tn.s,bs.s,e),r=$r(tn.l,bs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Tt;Tt.NAMES=qf;var ta=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rn=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},en=new H,Nn=new H,ih=new H,Dn=new H,$s=new H,Zs=new H,Nd=new H,nh=new H,sh=new H,rh=new H,ah=new fe,oh=new fe,lh=new fe,ea=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),en.subVectors(t,e),s.cross(en);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){en.subVectors(s,e),Nn.subVectors(i,e),ih.subVectors(t,e);let a=en.dot(en),o=en.dot(Nn),l=en.dot(ih),c=Nn.dot(Nn),h=Nn.dot(ih),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ah.setScalar(0),oh.setScalar(0),lh.setScalar(0),ah.fromBufferAttribute(t,e),oh.fromBufferAttribute(t,i),lh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ah,r.x),a.addScaledVector(oh,r.y),a.addScaledVector(lh,r.z),a}static isFrontFacing(t,e,i,s){return en.subVectors(i,e),Nn.subVectors(t,e),en.cross(Nn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return en.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),en.cross(Nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;$s.subVectors(s,i),Zs.subVectors(r,i),nh.subVectors(t,i);let l=$s.dot(nh),c=Zs.dot(nh);if(l<=0&&c<=0)return e.copy(i);sh.subVectors(t,s);let h=$s.dot(sh),d=Zs.dot(sh);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector($s,a);rh.subVectors(t,r);let f=$s.dot(rh),p=Zs.dot(rh);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Zs,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return Nd.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(Nd,o);let m=1/(g+v+u);return a=v*m,o=u*m,e.copy(i).addScaledVector($s,a).addScaledVector(Zs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,nn):nn.fromBufferAttribute(r,a),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),to.copy(i.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Br),eo.subVectors(this.max,Br),Js.subVectors(t.a,Br),Ks.subVectors(t.b,Br),js.subVectors(t.c,Br),!ch(r0,Js,Ks,js,eo)))return!1;ts.subVectors(Ks,Js),es.subVectors(js,Ks),Ss.subVectors(Js,js);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Ss.z,Ss.y,ts.z,0,-ts.x,es.z,0,-es.x,Ss.z,0,-Ss.x,-ts.y,ts.x,0,-es.y,es.x,0,-Ss.y,Ss.x,0];return ch(e,Js,Ks,js,eo)?(io.crossVectors(ts,es),e=[io.x,io.y,io.z],ch(e,Js,Ks,js,eo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new H,new H,new H,new H,new H,new H,new H,new H],nn=new H,to=new Si,Js=new H,Ks=new H,js=new H,ts=new H,es=new H,Ss=new H,Br=new H,eo=new H,io=new H,ws=new H,r0=[1,0,0,0,1,0,0,0,1];function ch(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ws.fromArray(n,r);let o=s.x*Math.abs(ws.x)+s.y*Math.abs(ws.y)+s.z*Math.abs(ws.z),l=t.dot(ws),c=e.dot(ws),h=i.dot(ws);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qe=new H,no=new Qt,a0=0,Se=class extends vn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=zf,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=t!==void 0?tu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wf(t,this.array)}};var ia=class extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var na=class extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ve=class extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}},o0=new Si,Hr=new H,hh=new H,pi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):o0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Hr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(hh)),this.expandByPoint(Hr.copy(t.center).sub(hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},l0=0,Vi=new Wt,uh=new fi,Qs=new H,Li=new Si,Vr=new Si,fn=new H,so=new H,ro=new H,ke=class n extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pm(t)?na:ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,i){return Vi.makeTranslation(t,e,i),this.applyMatrix4(Vi),this}scale(t,e,i){return Vi.makeScale(t,e,i),this.applyMatrix4(Vi),this}lookAt(t){return uh.lookAt(t),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,Li.min),ro.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(so.addVectors(Li.min,Vr.min),ro.addVectors(Li.max,Vr.max),Li.expandByPoint(so),Li.expandByPoint(ro)):(Li.expandByPoint(Vr.min),Li.expandByPoint(Vr.max))}Li.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)fn.fromBufferAttribute(o,c),l&&(Qs.fromBufferAttribute(t,c),fn.add(Qs)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Se(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new H,l[N]=new H;let h=new H,d=new H,u=new H,f=new Qt,p=new Qt,v=new Qt,g=new H,m=new H;function y(N,R,U){c[N]=c[R]=c[U]=1,h.fromBufferAttribute(i,N),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,U),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,U),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let B=1/(p.x*v.y-v.x*p.y);isFinite(B)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(B),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(B),o[N].add(g),o[R].add(g),o[U].add(g),l[N].add(m),l[R].add(m),l[U].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let N=0,R=w.length;N<R;++N){let U=w[N],B=U.start,L=U.count;for(let k=B,W=Math.min(t.count,B+L);k<W;k+=3)y(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let S=new H,A=new H,T=new H,x=new H;function E(N){T.fromBufferAttribute(s,N),x.copy(T);let R=o[N];S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(x.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(x,S).normalize()),A.crossVectors(x,R);let B=A.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,B)}for(let N=0,R=i.count;N<R;++N)c[N]&&E(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,d=new H;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new Se(u,h,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dh=new H,c0=new H,h0=new qt,sn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dh.subVectors(i,e).cross(c0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||h0.getNormalMatrix(t),s=this.coplanarPoint(dh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},u0=0,zn=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=cs,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Lh,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new sn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Fn=new H,fh=new H,ao=new H,oo=new H,pr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fh.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),oo.copy(this.origin).sub(fh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),c=oo.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fh).addScaledVector(ao,u),f}intersectSphere(t,e){if(t.radius<0)return null;Fn.subVectors(t.center,this.origin);let i=Fn.dot(this.direction),s=Fn.dot(Fn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=i.x-a.x,y=i.y-a.y,w=i.z-a.z,S=Math.abs(l),A=Math.abs(c),T=Math.abs(h),x,E,N,R,U,B,L,k,W,J,P,F;if(S>=A&&S>=T?(N=l,B=d,W=p,F=m,l>=0?(x=c,E=h,R=u,U=f,L=v,k=g,J=y,P=w):(x=h,E=c,R=f,U=u,L=g,k=v,J=w,P=y)):A>=T?(N=c,B=u,W=v,F=y,c>=0?(x=h,E=l,R=f,U=d,L=g,k=p,J=w,P=m):(x=l,E=h,R=d,U=f,L=p,k=g,J=m,P=w)):(N=h,B=f,W=g,F=w,h>=0?(x=l,E=c,R=d,U=u,L=p,k=v,J=m,P=y):(x=c,E=l,R=u,U=d,L=v,k=p,J=y,P=m)),N===0)return null;let O=x/N,$=E/N,ot=1/N,_t=R-O*B,Nt=U-$*B,Z=L-O*W,it=k-$*W,lt=J-O*F,ft=P-$*F,at=lt*it-ft*Z,Ft=_t*ft-Nt*lt,ne=Z*Nt-it*_t;if(s){if(at<0||Ft<0||ne<0)return null}else if((at<0||Ft<0||ne<0)&&(at>0||Ft>0||ne>0))return null;let Lt=at+Ft+ne;if(Lt===0)return null;let ee=ot*(at*B+Ft*W+ne*F);return(Lt>0?ee<0:ee>0)?null:this.at(ee/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dd=new Wt,Ts=new pr,lo=new pi,Ud=new H,co=new H,ho=new H,uo=new H,Fd=new H,Od=new H,zd=new H,fo=new Qt,po=new Qt,mo=new Qt,ph=new fe,go=new fe,kd=new H,xo=new H,re=class extends fi{constructor(t=new ke,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){go.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(ph.fromBufferAttribute(a[c],e),o?go.addScaledVector(ph,d):go.addScaledVector(ph.sub(i),d))}i.add(go)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(r),Ts.copy(t.ray).recast(t.near),!(lo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(lo,Ud)===null||Ts.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(Dd.copy(r).invert(),Ts.copy(t.ray).applyMatrix4(Dd),!(i.boundingBox!==null&&Ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ts)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,A=w;S<A;S+=3){let T=o.getX(S),x=o.getX(S+1),E=o.getX(S+2);s=vo(this,m,t,i,c,h,d,T,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let y=o.getX(g),w=o.getX(g+1),S=o.getX(g+2);s=vo(this,a,t,i,c,h,d,y,w,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=y,A=w;S<A;S+=3){let T=S,x=S+1,E=S+2;s=vo(this,m,t,i,c,h,d,T,x,E),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let y=g,w=g+1,S=g+2;s=vo(this,a,t,i,c,h,d,y,w,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function d0(n,t,e,i,s,r,a,o){let l;if(t.side===Ke?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===ls,o),l===null)return null;xo.copy(o),xo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xo);return c<e.near||c>e.far?null:{distance:c,point:xo.clone(),object:n}}function vo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,co),n.getVertexAttribute("position",l,ho),n.getVertexAttribute("position",c,uo);let h=d0(n,t,e,i,co,ho,uo,kd);if(h){let d=new H;ea.getBarycoord(kd,co,ho,uo,d),s&&(n.getVertexAttribute("uv",o,fo),n.getVertexAttribute("uv",l,po),n.getVertexAttribute("uv",c,mo),h.uv=new Qt().addScaledVector(fo,d.x).addScaledVector(po,d.y).addScaledVector(mo,d.z)),r&&(n.getVertexAttribute("uv1",o,fo),n.getVertexAttribute("uv1",l,po),n.getVertexAttribute("uv1",c,mo),h.uv1=new Qt().addScaledVector(fo,d.x).addScaledVector(po,d.y).addScaledVector(mo,d.z)),a&&(n.getVertexAttribute("normal",o,Fd),n.getVertexAttribute("normal",l,Od),n.getVertexAttribute("normal",c,zd),h.normal=new H().addScaledVector(Fd,d.x).addScaledVector(Od,d.y).addScaledVector(zd,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};ea.getNormal(co,ho,uo,u.normal),h.face=u,h.barycoord=d}return h}var Gr=new fe,Bd=new fe,Hd=new fe,Vd=new fe,Wr=new fe,yo=new H,mh=new pi,Gd=new Wt,gh=new pr,sa=class extends re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vh,this.bindMatrix=new Wt,this.bindMatrixInverse=new Wt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,yo),this.boundingBox.expandByPoint(yo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,yo),this.boundingSphere.expandByPoint(yo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mh.copy(this.boundingSphere),mh.applyMatrix4(s),t.ray.intersectsSphere(mh)!==!1&&(Gd.copy(s).invert(),gh.copy(t.ray).applyMatrix4(Gd),!(this.boundingBox!==null&&gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,gh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Wr.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Wr),i.x=Wr.x,i.y=Wr.y,i.z=Wr.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new fe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===vh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Bd.fromBufferAttribute(s.attributes.skinIndex,t),Hd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Gr.copy(e),e.set(0,0,0,0)):(Gr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Gr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Hd.getComponent(r);if(a!==0){let o=Bd.getComponent(r);Vd.copy(Gr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(Vd,a)}}return e.isVector4&&(e.w=Gr.w),e.applyMatrix4(this.bindMatrixInverse)}},mr=class extends fi{constructor(){super(),this.isBone=!0,this.type="Bone"}},gr=class extends Mi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=De,h=De,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wd=new Wt,f0=new Wt,ra=class n{constructor(t=[],e=[]){this.uuid=Ds(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Wt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Wt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:f0;Wd.multiplyMatrices(o,e[r]),Wd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new gr(e,t,t,Wi,Ai);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(Ut("Skeleton: No bone found with UUID:",r),a=new mr),this.bones.push(a),this.boneInverses.push(new Wt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},kn=class extends Se{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new Wt,qd=new Wt,_o=[],Xd=new Si,p0=new Wt,qr=new re,Xr=new pi,As=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,p0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,tr),Xd.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(Xd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,tr),Xr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(i),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),qd.multiplyMatrices(i,tr),qr.matrixWorld=qd,qr.raycast(t,_o);for(let a=0,o=_o.length;a<o;a++){let l=_o[a];l.instanceId=r,l.object=this,e.push(l)}_o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new gr(new Float32Array(s*this.count),s,this.count,cl,Ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new pi,m0=new Qt(.5,.5),Mo=new H,yn=class{constructor(t=new sn,e=new sn,i=new sn,s=new sn,r=new sn,a=new sn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],y=r[12],w=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,m-p,A-y).normalize(),s[1].setComponents(c+a,f+h,m+p,A+y).normalize(),s[2].setComponents(c+o,f+d,m+v,A+w).normalize(),s[3].setComponents(c-o,f-d,m-v,A-w).normalize(),i)s[4].setComponents(l,u,g,S).normalize(),s[5].setComponents(c-l,f-u,m-g,A-S).normalize();else if(s[4].setComponents(c-l,f-u,m-g,A-S).normalize(),e===Gi)s[5].setComponents(c+l,f+u,m+g,A+S).normalize();else if(e===lr)s[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=m0.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Mo.x=s.normal.x>0?t.max.x:t.min.x,Mo.y=s.normal.y>0?t.max.y:t.min.y,Mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yd=new Wt,Go=class n{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new yn),i[s].setFromProjectionMatrix(Yd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new yn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Wo=class extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$d=new Wt,Sh=new pr,bo=new pi,So=new H,aa=class extends fi{constructor(t=new ke,e=new Wo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,t.ray.intersectsSphere(bo)===!1)return;$d.copy(s).invert(),Sh.copy(t.ray).applyMatrix4($d);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,v=f;p<v;p++){let g=c.getX(p);So.fromBufferAttribute(d,g),Zd(So,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,v=f;p<v;p++)So.fromBufferAttribute(d,p),Zd(So,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zd(n,t,e,i,s,r,a){let o=Sh.distanceSqToPoint(n);if(o<e){let l=new H;Sh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var oa=class extends Mi{constructor(t=[],e=Gn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Bn=class extends Mi{constructor(t,e,i=an,s,r,a,o=De,l=De,c,h=xn,d=1){if(h!==xn&&h!==Mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends Bn{constructor(t,e=an,i=Gn,s,r,a=De,o=De,l,c=xn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends Mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ns=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2));function p(v,g,m,y,w,S,A,T,x,E,N){let R=S/x,U=A/E,B=S/2,L=A/2,k=T/2,W=x+1,J=E+1,P=0,F=0,O=new H;for(let $=0;$<J;$++){let ot=$*U-L;for(let _t=0;_t<W;_t++){let Nt=_t*R-B;O[v]=Nt*y,O[g]=ot*w,O[m]=k,c.push(O.x,O.y,O.z),O[v]=0,O[g]=0,O[m]=T>0?1:-1,h.push(O.x,O.y,O.z),d.push(_t/x),d.push(1-$/E),P+=1}}for(let $=0;$<E;$++)for(let ot=0;ot<x;ot++){let _t=u+ot+W*$,Nt=u+ot+W*($+1),Z=u+(ot+1)+W*($+1),it=u+(ot+1)+W*$;l.push(_t,Nt,it),l.push(Nt,Z,it),F+=6}o.addGroup(f,F,N),f+=F,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ss=class n extends ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,h=new Qt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ha=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],g=i/2,m=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(f,2));function y(){let S=new H,A=new H,T=0,x=(e-t)/i;for(let E=0;E<=r;E++){let N=[],R=E/r,U=R*(e-t)+t;for(let B=0;B<=s;B++){let L=B/s,k=L*l+o,W=Math.sin(k),J=Math.cos(k);A.x=U*W,A.y=-R*i+g,A.z=U*J,d.push(A.x,A.y,A.z),S.set(W,x,J).normalize(),u.push(S.x,S.y,S.z),f.push(L,1-R),N.push(p++)}v.push(N)}for(let E=0;E<s;E++)for(let N=0;N<r;N++){let R=v[N][E],U=v[N+1][E],B=v[N+1][E+1],L=v[N][E+1];(t>0||N!==0)&&(h.push(R,U,L),T+=3),(e>0||N!==r-1)&&(h.push(U,B,L),T+=3)}c.addGroup(m,T,0),m+=T}function w(S){let A=p,T=new Qt,x=new H,E=0,N=S===!0?t:e,R=S===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),p++;let U=p;for(let B=0;B<=s;B++){let k=B/s*l+o,W=Math.cos(k),J=Math.sin(k);x.x=N*J,x.y=g*R,x.z=N*W,d.push(x.x,x.y,x.z),u.push(0,R,0),T.x=W*.5+.5,T.y=J*.5*R+.5,f.push(T.x,T.y),p++}for(let B=0;B<s;B++){let L=A+B,k=U+B;S===!0?h.push(k,k+1,L):h.push(k+1,k,L),E+=3}c.addGroup(m,E,S===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Di=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let y=m*u-a;for(let w=0;w<c;w++){let S=w*d-r;p.push(S,-y,0),v.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let w=y+c*m,S=y+c*(m+1),A=y+1+c*(m+1),T=y+1+c*m;f.push(w,S,T),f.push(S,A,T)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Rs=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new H,u=new H,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let y=[],w=m/i,S=a+w*o,A=t*Math.cos(S),T=Math.sqrt(t*t-A*A),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let N=E/e,R=s+N*r;d.x=-T*Math.cos(R),d.y=A,d.z=T*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(N+x,1-w),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let w=h[m][y+1],S=h[m][y],A=h[m+1][y],T=h[m+1][y+1];(m!==0||a>0)&&f.push(w,S,T),(m!==i-1||l<Math.PI)&&f.push(S,A,T)}this.setIndex(f),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(v,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Fs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Jd(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Jd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function gi(n){let t={};for(let e=0;e<n.length;e++){let i=Fs(n[e]);for(let s in i)t[s]=i[s]}return t}function Jd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function g0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function eu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Xf={clone:Fs,merge:gi},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=g0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qo=class extends Je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ua=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xo=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function wo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mh:r=t,o=2*e-i;break;case bh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mh:a=t,l=2*i-e;break;case bh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,y=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,w=(-1-f)*g+(1.5+f)*v+.5*p,S=f*g-f*v;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[c+A]+w*a[l+A]+S*a[d+A];return r}},Zo=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Jo=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ko=class extends rs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=f*u+p*2,y=d[m],w=d[m+1],S=t*u+p*2,A=h[S],T=h[S+1],x=_0(i,e,y,A,s);r[p]=Yf(x,v,w,T,g)}return r}};function Yf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function y0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function _0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Yf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=y0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),wo(t.settings)&&(i.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case yh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ut("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return yh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;wo(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;wo(this.settings)&&(jd(this.settings.inTangents,t),jd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Nm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function jd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=ko;var as=class extends Ui{constructor(t,e,i){super(t,e,i)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Zr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};jo.prototype.ValueTypeName="color";var Qo=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Qo.prototype.ValueTypeName="number";var tl=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ii.slerpFlat(r,0,a,c-o,a,c,l);return r}},da=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Ui{constructor(t,e,i){super(t,e,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Zr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};el.prototype.ValueTypeName="vector";var Io={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Qd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Qd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Qd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var il=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new il,xr=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=new WeakMap,nl=class extends xr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Io.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=ir.get(a);d===void 0&&(d=[],ir.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=cr("img");function l(){h(),e&&e(this);let d=ir.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}ir.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),Io.remove(`image:${t}`);let u=ir.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}ir.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Io.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var fa=class extends xr{constructor(t){super(t)}load(t,e,i,s){let r=new Mi,a=new nl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},vr=class extends fi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Hn=class extends vr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xh=new Wt,tf=new H,ef=new H,pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yn,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(xh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===lr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(xh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},To=new H,Eo=new ii,pn=new H,ma=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(To,Eo,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Eo,pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(To,Eo,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Eo,pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},is=new H,nf=new Qt,sf=new Qt,Xe=class extends ma{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wh=class extends pa{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0}},ga=class extends vr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},xa=class extends ma{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Th=class extends pa{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vn=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new Th}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var va=class extends ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var nr=-90,sr=1,yr=class extends fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(nr,sr,t,e);s.layers=this.layers,this.add(s);let r=new Xe(nr,sr,t,e);r.layers=this.layers,this.add(r);let a=new Xe(nr,sr,t,e);a.layers=this.layers,this.add(a);let o=new Xe(nr,sr,t,e);o.layers=this.layers,this.add(o);let l=new Xe(nr,sr,t,e);l.layers=this.layers,this.add(l);let c=new Xe(nr,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},sl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var iu="\\[\\]\\.:\\/",M0=new RegExp("["+iu+"]","g"),nu="[^"+iu+"]",b0="[^"+iu.replace("\\.","")+"]",S0=/((?:WC+[\/:])*)/.source.replace("WC",nu),w0=/(WCOD+)?/.source.replace("WCOD",b0),T0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),E0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),A0=new RegExp("^"+S0+w0+T0+E0+"$"),R0=["material","materials","bones","map"],Ao=["__proto__","constructor","prototype"],Eh=class{constructor(t,e,i){let s=i||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ae=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(M0,"")}static parseTrackName(t){let e=A0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);R0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ao.includes(i)||Ao.includes(e.objectIndex)||Ao.includes(s)||Ao.includes(r)){Bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=Eh;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var Ah=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function su(n,t,e,i){let s=C0(i);switch(e){case Xh:return n*t;case cl:return n*t/s.components*s.byteLength;case hl:return n*t/s.components*s.byteLength;case us:return n*t*2/s.components*s.byteLength;case ul:return n*t*2/s.components*s.byteLength;case Yh:return n*t*3/s.components*s.byteLength;case Wi:return n*t*4/s.components*s.byteLength;case dl:return n*t*4/s.components*s.byteLength;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(n,16)*Math.max(t,8)/4;case fl:case ml:return Math.max(n,8)*Math.max(t,8)/2;case xl:case vl:case _l:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yl:case Aa:case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ol:case zl:case kl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ra:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function C0(n){switch(n){case Ei:case Vh:return{byteLength:1,components:1};case Mr:case Gh:case on:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case an:case al:case Ai:return{byteLength:4,components:1};case Wh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function P0(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let v=u[f],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,eg=`#define PI 3.141592653589793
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
} // validated`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ANISOTROPY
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
#endif`,wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Cg=`uniform sampler2D dfgLUT;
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
}`,Ig=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ox=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ux=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gx=`float getShadowMask() {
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
}`,xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,Mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lx=`uniform sampler2D t2D;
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform float backgroundBlurriness;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Bx=`#define DISTANCE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`uniform float scale;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Xx=`uniform vec3 diffuse;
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
}`,Yx=`#define LAMBERT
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
}`,$x=`#define LAMBERT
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
}`,Zx=`#define MATCAP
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
}`,Jx=`#define MATCAP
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
}`,Kx=`#define NORMAL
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,nv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,lv=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:L0,alphahash_pars_fragment:N0,alphamap_fragment:D0,alphamap_pars_fragment:U0,alphatest_fragment:F0,alphatest_pars_fragment:O0,aomap_fragment:z0,aomap_pars_fragment:k0,batching_pars_vertex:B0,batching_vertex:H0,begin_vertex:V0,beginnormal_vertex:G0,bsdfs:W0,iridescence_fragment:q0,bumpmap_pars_fragment:X0,clipping_planes_fragment:Y0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:Z0,clipping_planes_vertex:J0,color_fragment:K0,color_pars_fragment:j0,color_pars_vertex:Q0,color_vertex:tg,common:eg,defaultnormal_vertex:ig,displacementmap_pars_vertex:ng,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:ag,colorspace_fragment:og,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:dg,envmap_physical_pars_fragment:Sg,envmap_vertex:fg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:xg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:yg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:Mg,lights_pars_begin:bg,lights_toon_fragment:wg,lights_toon_pars_fragment:Tg,lights_phong_fragment:Eg,lights_phong_pars_fragment:Ag,lights_physical_fragment:Rg,lights_physical_pars_fragment:Cg,lights_fragment_begin:Ig,lights_fragment_maps:Pg,lights_fragment_end:Lg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:zg,map_pars_fragment:kg,map_particle_fragment:Bg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Vg,metalnessmap_pars_fragment:Gg,morphinstance_vertex:Wg,morphcolor_vertex:qg,morphnormal_vertex:Xg,morphtarget_pars_vertex:Yg,morphtarget_vertex:$g,normal_fragment_begin:Zg,normal_fragment_maps:Jg,normal_pars_fragment:Kg,normal_pars_vertex:jg,normal_vertex:Qg,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:ex,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:nx,iridescence_pars_fragment:sx,opaque_fragment:rx,packing:ax,premultiplied_alpha_fragment:ox,project_vertex:lx,dithering_fragment:cx,dithering_pars_fragment:hx,roughnessmap_fragment:ux,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:fx,shadowmap_pars_vertex:px,shadowmap_vertex:mx,shadowmask_pars_fragment:gx,skinbase_vertex:xx,skinning_pars_vertex:vx,skinning_vertex:yx,skinnormal_vertex:_x,specularmap_fragment:Mx,specularmap_pars_fragment:bx,tonemapping_fragment:Sx,tonemapping_pars_fragment:wx,transmission_fragment:Tx,transmission_pars_fragment:Ex,uv_pars_fragment:Ax,uv_pars_vertex:Rx,uv_vertex:Cx,worldpos_vertex:Ix,background_vert:Px,background_frag:Lx,backgroundCube_vert:Nx,backgroundCube_frag:Dx,cube_vert:Ux,cube_frag:Fx,depth_vert:Ox,depth_frag:zx,distance_vert:kx,distance_frag:Bx,equirect_vert:Hx,equirect_frag:Vx,linedashed_vert:Gx,linedashed_frag:Wx,meshbasic_vert:qx,meshbasic_frag:Xx,meshlambert_vert:Yx,meshlambert_frag:$x,meshmatcap_vert:Zx,meshmatcap_frag:Jx,meshnormal_vert:Kx,meshnormal_frag:jx,meshphong_vert:Qx,meshphong_frag:tv,meshphysical_vert:ev,meshphysical_frag:iv,meshtoon_vert:nv,meshtoon_frag:sv,points_vert:rv,points_frag:av,shadow_vert:ov,shadow_frag:lv,sprite_vert:cv,sprite_frag:hv},La=class extends bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:Cs});r.uniforms.tEquirect.value=e;let a=new re(s,r),o=e.minFilter;return e.minFilter===Ls&&(e.minFilter=si),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new re(new ns(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Gn||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yl(n,t,e){return new La(n,{minFilter:Ls,generateMipmaps:t,type:on,colorSpace:Jr,depthBuffer:e})}function wr(n,t,e){return new Je({name:n,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:Ke,blending:Cs,depthTest:!1,depthWrite:!1})}function Zf(n){return wr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jf(n){return wr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uv=256,Kf=256,dv=512,ou=class{constructor(t){this._cubeMapGenerator=new Xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ca(6/r),16),uv),o=Math.min(2*a,Kf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Yl(a,!1,!1),i.texture.minFilter=si);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=fv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gn||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ca(s),Kf),dv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function fv(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Sn={basic:{uniforms:gi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:gi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:gi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:gi([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:gi([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Tt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:gi([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:gi([St.points,St.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:gi([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:gi([St.common,St.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:gi([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:gi([St.sprite,St.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:gi([St.common,St.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:gi([St.lights,St.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Sn.physical={uniforms:gi([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Wl={r:0,b:0,g:0},pv=new Wt,xp=new qt;xp.set(-1,0,0,0,1,0,0,0,1);function mv(n,t,e,i,s,r){let a=new Tt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function v(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Gn||x===hs||x===Ma||x===ba)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(A):T=t.get(T)}return T}function g(A){let T=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let E=A.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==E){let N=T.image;if(!(N&&(T.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new ou(n)),x.renderTarget=p.fromTexture(T,E,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function m(A){let T=!1,x=v(A);x===null?w(a,o):x&&x.isColor&&(w(x,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(A,T){let x=v(T);x&&x.isCubeTexture?(c===void 0&&(c=new re(new ns(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Fs(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xp),c.material.toneMapped=ce.getTransfer(x.colorSpace)!==ve,(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new re(new Di(2,2),new Je({name:"BackgroundMaterial",uniforms:Fs(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==ve,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,T){A.getRGB(Wl,eu(n)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,T,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:m,addToRenderList:y,dispose:S}}function gv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(U,B,L,k,W){let J=!1,P=d(U,k,L,B);r!==P&&(r=P,c(r.object)),J=f(U,k,L,W),J&&p(U,k,L,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(U,B,L,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function d(U,B,L,k){let W=k.wireframe===!0,J=i[B.id];J===void 0&&(J={},i[B.id]=J);let P=U.isInstancedMesh===!0?U.id:0,F=J[P];F===void 0&&(F={},J[P]=F);let O=F[L.id];O===void 0&&(O={},F[L.id]=O);let $=O[W];return $===void 0&&($=u(l()),O[W]=$),$}function u(U){let B=[],L=[],k=[];for(let W=0;W<e;W++)B[W]=0,L[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:k,object:U,attributes:{},index:null}}function f(U,B,L,k){let W=r.attributes,J=B.attributes,P=0,F=L.getAttributes();for(let O in F)if(F[O].location>=0){let ot=W[O],_t=J[O];if(_t===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(_t=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(_t=U.instanceColor)),ot===void 0||ot.attribute!==_t||_t&&ot.data!==_t.data)return!0;P++}return r.attributesNum!==P||r.index!==k}function p(U,B,L,k){let W={},J=B.attributes,P=0,F=L.getAttributes();for(let O in F)if(F[O].location>=0){let ot=J[O];ot===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));let _t={};_t.attribute=ot,ot&&ot.data&&(_t.data=ot.data),W[O]=_t,P++}r.attributes=W,r.attributesNum=P,r.index=k}function v(){let U=r.newAttributes;for(let B=0,L=U.length;B<L;B++)U[B]=0}function g(U){m(U,0)}function m(U,B){let L=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;L[U]=1,k[U]===0&&(n.enableVertexAttribArray(U),k[U]=1),W[U]!==B&&(n.vertexAttribDivisor(U,B),W[U]=B)}function y(){let U=r.newAttributes,B=r.enabledAttributes;for(let L=0,k=B.length;L<k;L++)B[L]!==U[L]&&(n.disableVertexAttribArray(L),B[L]=0)}function w(U,B,L,k,W,J,P){P===!0?n.vertexAttribIPointer(U,B,L,W,J):n.vertexAttribPointer(U,B,L,k,W,J)}function S(U,B,L,k){v();let W=k.attributes,J=L.getAttributes(),P=B.defaultAttributeValues;for(let F in J){let O=J[F];if(O.location>=0){let $=W[F];if($===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&($=U.instanceColor)),$!==void 0){let ot=$.normalized,_t=$.itemSize,Nt=t.get($);if(Nt===void 0)continue;let Z=Nt.buffer,it=Nt.type,lt=Nt.bytesPerElement,ft=it===n.INT||it===n.UNSIGNED_INT||$.gpuType===al;if($.isInterleavedBufferAttribute){let at=$.data,Ft=at.isInterleavedBuffer===!0?at.stride:at.itemSize,ne=$.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Lt=0;Lt<O.locationSize;Lt++)m(O.location+Lt,at.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Lt=0;Lt<O.locationSize;Lt++)g(O.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Lt=0;Lt<O.locationSize;Lt++)w(O.location+Lt,_t/O.locationSize,it,ot,Ft*lt,(ne+_t/O.locationSize*Lt)*lt,ft)}else{if($.isInstancedBufferAttribute){for(let at=0;at<O.locationSize;at++)m(O.location+at,$.meshPerAttribute);U.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let at=0;at<O.locationSize;at++)g(O.location+at);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let at=0;at<O.locationSize;at++)w(O.location+at,_t/O.locationSize,it,ot,_t*lt,_t/O.locationSize*at*lt,ft)}}else if(P!==void 0){let ot=P[F];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(O.location,ot);break;case 3:n.vertexAttrib3fv(O.location,ot);break;case 4:n.vertexAttrib4fv(O.location,ot);break;default:n.vertexAttrib1fv(O.location,ot)}}}}y()}function A(){N();for(let U in i){let B=i[U];for(let L in B){let k=B[L];for(let W in k){let J=k[W];for(let P in J)h(J[P].object),delete J[P];delete k[W]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;let B=i[U.id];for(let L in B){let k=B[L];for(let W in k){let J=k[W];for(let P in J)h(J[P].object),delete J[P];delete k[W]}}delete i[U.id]}function x(U){for(let B in i){let L=i[B];for(let k in L){let W=L[k];if(W[U.id]===void 0)continue;let J=W[U.id];for(let P in J)h(J[P].object),delete J[P];delete W[U.id]}}}function E(U){for(let B in i){let L=i[B],k=U.isInstancedMesh===!0?U.id:0,W=L[k];if(W!==void 0){for(let J in W){let P=W[J];for(let F in P)h(P[F].object),delete P[F];delete W[J]}delete L[k],Object.keys(L).length===0&&delete i[B]}}}function N(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function xv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function vv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Wi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Ei&&x!==Ai&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:S,maxSamples:A,samples:T}}function yv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new sn,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,w=y*4,S=m.clippingState||null;l.value=S,S=h(p,u,w,f);for(let A=0;A!==w;++A)S[A]=e[A];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,S=f;w!==v;++w,S+=4)a.copy(d[w]).applyMatrix4(y,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var jf=256,_v=3,Mv=20,vp=256,yp=16,bv=3,Sv=new H,wv=new Tt,Sr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Sv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(wv));let g=new yr(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jf,Ca(t))}_fromTexture(t,e){t.mapping===Gn||t.mapping===hs?this._setSize(t.image.length===0?jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Yl(t,!1,!1),i=Math.log2(t)-_v;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Tv(),this._integrationMaterial=Ev());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-bv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Av());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Tv(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vp}u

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
	`)}function Ev(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yp}},`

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
	`)}function Av(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mv}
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
	`)}function Rv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ma||f===ba)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new La(p.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Ma||f===ba,v=f===Gn||f===hs;if(p||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Sr(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return p&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Sr(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Ma?u.mapping=Gn:f===ba&&(u.mapping=hs),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Cv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&gn("WebGLRenderer: "+i+" extension not supported."),s}}}function Iv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],n.ARRAY_BUFFER)}function d(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=v!==null?v.count:g.count-1,w=g.count>=65535?na:ia,S=new w(Math.ceil(y/3)*6,1),A=S.array;if(v!==null){let x=v.array;m=v.version;for(let E=0,N=0;E<y;E+=3){let R=x[E+0],U=x[E+1],B=x[E+2];A[N++]=R,A[N++]=U,A[N++]=U,A[N++]=B,A[N++]=B,A[N++]=R}}else{m=g.version;for(let x=0,E=0;x<y;x+=3){let N=x+0,R=x+1,U=x+2;A[E++]=N,A[E++]=R,A[E++]=R,A[E++]=U,A[E++]=U,A[E++]=N}}S.version=m;let T=r.get(p);T&&t.remove(T),r.set(p,S)}function u(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function Pv(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Lv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Nv(n,t,e){let i=new WeakMap,s=new fe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let N=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let S=o.attributes.position.count*w,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*A*4*d),x=new jr(T,S,A,d);x.type=Ai,x.needsUpdate=!0;let E=w*4;for(let R=0;R<d;R++){let U=g[R],B=m[R],L=y[R],k=S*A*4*R;for(let W=0;W<U.count;W++){let J=W*E;f===!0&&(s.fromBufferAttribute(U,W),T[k+J+0]=s.x,T[k+J+1]=s.y,T[k+J+2]=s.z,T[k+J+3]=0),p===!0&&(s.fromBufferAttribute(B,W),T[k+J+4]=s.x,T[k+J+5]=s.y,T[k+J+6]=s.z,T[k+J+7]=0),v===!0&&(s.fromBufferAttribute(L,W),T[k+J+8]=s.x,T[k+J+9]=s.y,T[k+J+10]=s.z,T[k+J+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Qt(S,A)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Dv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Uv={[Dh]:"LINEAR_TONE_MAPPING",[Uh]:"REINHARD_TONE_MAPPING",[Fh]:"CINEON_TONE_MAPPING",[_a]:"ACES_FILMIC_TONE_MAPPING",[zh]:"AGX_TONE_MAPPING",[kh]:"NEUTRAL_TONE_MAPPING",[Oh]:"CUSTOM_TONE_MAPPING"};function Fv(n,t,e,i,s,r){let a=new bi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ke;h.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let d=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new re(h,d),f=new xa(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,y=null,w=[],S=!1,A=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let E=0;E<w.length;E++){let N=w[E];N.setSize&&N.setSize(T,x)}},this.setEffects=function(T){w=T,S=w.length>0&&w[0].isRenderPass===!0;let x=a.width,E=a.height;w.length>0&&o===null&&(o=new bi(x,E,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new bi(x,E,{type:on,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&w.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Bn(x,E),r===!0&&(c.format=Mn,c.type=Ns)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<w.length;R++){let U=w[R];U.setSize&&U.setSize(x,E),N&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(T,x){if(g||T.toneMapping===_n&&w.length===0)return!1;if(y=x,x!==null){let E=x.width,N=x.height;(a.width!==E||a.height!==N)&&this.setSize(E,N)}return S===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=_n,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=m,g=!0;let x=performance.now(),E=(x-A)/1e3;A=x;let N=a,R=o;for(let U=0;U<w.length;U++){let B=w[U];B.enabled!==!1&&(B.render(T,R,N,E),B.needsSwap!==!1&&(N=R,R=R===o?l:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,d.defines={},ce.getTransfer(p)===ve&&(d.defines.SRGB_TRANSFER="");let U=Uv[v];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,T.setRenderTarget(y),T.render(u,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var _p=new Mi,Mp=new Bn(1,1),bp=new la(1),Sp=new jr,wp=new Vo,Tp=new oa,Qf=[],tp=[],ep=new Float32Array(16),ip=new Float32Array(9),np=new Float32Array(4);function Tr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Qf[s];if(r===void 0&&(r=new Float32Array(s),Qf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zl(n,t){let e=tp[t];e===void 0&&(e=new Int32Array(t),tp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ov(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function Hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;np.set(i),n.uniformMatrix2fv(this.addr,!1,np),Qe(e,i)}}function Vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;ip.set(i),n.uniformMatrix3fv(this.addr,!1,ip),Qe(e,i)}}function Gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;ep.set(i),n.uniformMatrix4fv(this.addr,!1,ep),Qe(e,i)}}function Wv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function Xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function Yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function $v(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function Kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function Jl(n){return n.version===0&&(n.compareFunction=Jh,n.needsUpdate=!0),n}function jv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Jl(Mp):r=_p,e.setTexture2D(t||r,s)}function Qv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||wp,s)}function t1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jl(bp):r=Tp,e.setTextureCube(t||r,s)}function e1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Sp,s)}function i1(n){switch(n){case 5126:return Ov;case 35664:return zv;case 35665:return kv;case 35666:return Bv;case 35674:return Hv;case 35675:return Vv;case 35676:return Gv;case 5124:case 35670:return Wv;case 35667:case 35671:return qv;case 35668:case 35672:return Xv;case 35669:case 35673:return Yv;case 5125:return $v;case 36294:return Zv;case 36295:return Jv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return jv;case 35679:case 36299:case 36307:return Qv;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}function n1(n,t){n.uniform1fv(this.addr,t)}function s1(n,t){let e=Tr(t,this.size,2);n.uniform2fv(this.addr,e)}function r1(n,t){let e=Tr(t,this.size,3);n.uniform3fv(this.addr,e)}function a1(n,t){let e=Tr(t,this.size,4);n.uniform4fv(this.addr,e)}function o1(n,t){let e=Tr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function l1(n,t){let e=Tr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function c1(n,t){let e=Tr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function h1(n,t){n.uniform1iv(this.addr,t)}function u1(n,t){n.uniform2iv(this.addr,t)}function d1(n,t){n.uniform3iv(this.addr,t)}function f1(n,t){n.uniform4iv(this.addr,t)}function p1(n,t){n.uniform1uiv(this.addr,t)}function m1(n,t){n.uniform2uiv(this.addr,t)}function g1(n,t){n.uniform3uiv(this.addr,t)}function x1(n,t){n.uniform4uiv(this.addr,t)}function v1(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Jl(Mp):a=_p;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function y1(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wp,r[a])}function _1(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Jl(bp):a=Tp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function M1(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Sp,r[a])}function b1(n){switch(n){case 5126:return n1;case 35664:return s1;case 35665:return r1;case 35666:return a1;case 35674:return o1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return d1;case 35669:case 35673:return f1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return M1}}var lu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=i1(e.type)}},cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b1(e.type)}},hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ru=/(\w+)(\])?(\[|\.)?/g;function sp(n,t){n.seq.push(t),n.map[t.id]=t}function S1(n,t,e){let i=n.name,s=i.length;for(ru.lastIndex=0;;){let r=ru.exec(i),a=ru.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){sp(e,c===void 0?new lu(o,n,t):new cu(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new hu(o),sp(e,d)),e=d}}}var br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);S1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function rp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var w1=37297,T1=0;function E1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ap=new qt;function A1(n){ce._getMatrix(ap,ce.workingColorSpace,n);let t=`mat3( ${ap.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Kr:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function op(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+E1(n.getShaderSource(t),o)}else return r}function R1(n,t){let e=A1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var C1={[Dh]:"Linear",[Uh]:"Reinhard",[Fh]:"Cineon",[_a]:"ACESFilmic",[zh]:"AgX",[kh]:"Neutral",[Oh]:"Custom"};function I1(n,t){let e=C1[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ql=new H;function P1(){ce.getLuminanceCoefficients(ql);let n=ql.x.toFixed(4),t=ql.y.toFixed(4),e=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function N1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function D1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Pa(n){return n!==""}function lp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(n){return n.replace(U1,F1)}function F1(n,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uu(e)}var O1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hp(n){return n.replace(O1,z1)}function z1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function up(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var k1={[ya]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};function B1(n){return k1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H1={[hs]:"ENVMAP_MODE_REFRACTION"};function V1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":H1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G1={[Nh]:"ENVMAP_BLENDING_MULTIPLY",[Ef]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function W1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":G1[n.combine]||"ENVMAP_BLENDING_NONE"}function q1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=B1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V1(e),d=W1(e),u=L1(e),f=N1(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),g.length>0&&(g+=`
`)):(v=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),g=[up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?te.tonemapping_pars_fragment:"",e.toneMapping!==_n?I1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,R1("linearToOutputTexel",e.outputColorSpace),P1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),a=uu(a),a=lp(a,e),a=cp(a,e),o=uu(o),o=lp(o,e),o=cp(o,e),a=hp(a),o=hp(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+v+a,w=m+g+o,S=rp(s,s.VERTEX_SHADER,y),A=rp(s,s.FRAGMENT_SHADER,w);s.attachShader(p,S),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(A)||"",k=U.trim(),W=B.trim(),J=L.trim(),P=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,A);else{let O=op(s,S,"vertex"),$=op(s,A,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+O+`
`+$)}else k!==""?Ut("WebGLProgram: Program Info Log:",k):(W===""||J==="")&&(F=!1);F&&(R.diagnostics={runnable:P,programLog:k,vertexShader:{log:W,prefix:v},fragmentShader:{log:J,prefix:g}})}s.deleteShader(S),s.deleteShader(A),x=new br(s,p),E=D1(s,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,w1)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=A,this}var X1=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fu(t),e.set(t,i)),i}},fu=class{constructor(t){this.id=X1++,this.code=t,this.usedTimes=0}};function Y1(n){return n===us||n===Aa||n===Ra}function $1(n,t,e,i,s,r){let a=new Qr,o=new du,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,E,N,R,U,B){let L=R.fog,k=U.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=t.get(x.envMap||W,J),F=u[x.type],O=i.precision;x.precision!==null&&(O=i.getMaxPrecision(x.precision),O!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",O,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ot=$!==void 0?$.length:0,_t=0;k.morphAttributes.position!==void 0&&(_t=1),k.morphAttributes.normal!==void 0&&(_t=2),k.morphAttributes.color!==void 0&&(_t=3);let Nt,Z,it,lt;if(F){let bt=Sn[F];Nt=bt.vertexShader,Z=bt.fragmentShader}else{Nt=x.vertexShader,Z=x.fragmentShader;let bt=o.getVertexShaderStage(x),jt=o.getFragmentShaderStage(x);o.update(x,bt,jt),it=bt.id,lt=jt.id}let ft=n.getRenderTarget(),at=n.state.buffers.depth.getReversed(),Ft=U.isInstancedMesh===!0,ne=U.isBatchedMesh===!0,Lt=!!x.map,ee=!!x.matcap,Me=!!P,Zt=Me&&P.isPMREMTexture===!0,Ot=!!x.aoMap,Vt=!!x.lightMap,xe=!!x.bumpMap&&x.wireframe===!1,oe=!!x.normalMap,de=!!x.displacementMap,Ne=!!x.emissiveMap,yi=!!x.metalnessMap,li=!!x.roughnessMap,Bi=x.anisotropy>0,z=x.clearcoat>0,Hi=x.diffuseRoughness>0,Re=x.dispersion>0,Ce=x.retroreflectivity>0,mt=x.iridescence>0,$e=x.sheen>0,zt=x.transmission>0,Xt=Bi&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,M=z&&!!x.clearcoatNormalMap,V=z&&!!x.clearcoatRoughnessMap,nt=Hi&&!!x.diffuseRoughnessMap,et=mt&&!!x.iridescenceMap,dt=mt&&!!x.iridescenceThicknessMap,gt=$e&&!!x.sheenColorMap,Q=$e&&!!x.sheenRoughnessMap,tt=!!x.specularMap,pt=!!x.specularColorMap,Et=!!x.specularIntensityMap,I=zt&&!!x.transmissionMap,j=zt&&!!x.thicknessMap,st=!!x.gradientMap,ct=!!x.alphaMap,yt=x.alphaTest>0,Mt=!!x.alphaHash,kt=!!x.extensions,rt=_n;x.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(rt=n.toneMapping);let Jt=Zt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,It={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:Nt,fragmentShader:Z,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:O,batching:ne,batchingColor:ne&&U._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&U.instanceColor!==null,instancingMorph:Ft&&U.morphTexture!==null,outputColorSpace:ft===null?n.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:ee,envMap:Me,envMapMode:Me&&P.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Jt.length-1:null,envMapSize:Zt?Jt[0].width:null,aoMap:Ot,lightMap:Vt,bumpMap:xe,normalMap:oe,displacementMap:de,emissiveMap:Ne,normalMapObjectSpace:oe&&x.normalMapType===Pf,normalMapTangentSpace:oe&&x.normalMapType===Gl,packedNormalMap:oe&&x.normalMapType===Gl&&Y1(x.normalMap.format),metalnessMap:yi,roughnessMap:li,anisotropy:Bi,anisotropyMap:Xt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:V,diffuseRoughness:Hi,diffuseRoughnessMap:nt,dispersion:Re,retroreflection:Ce,iridescence:mt,iridescenceMap:et,iridescenceThicknessMap:dt,sheen:$e,sheenColorMap:gt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:pt,specularIntensityMap:Et,transmission:zt,transmissionMap:I,thicknessMap:j,gradientMap:st,opaque:x.transparent===!1&&x.blending===cs&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:yt,alphaHash:Mt,combine:x.combine,mapUv:Lt&&f(x.map.channel),aoMapUv:Ot&&f(x.aoMap.channel),lightMapUv:Vt&&f(x.lightMap.channel),bumpMapUv:xe&&f(x.bumpMap.channel),normalMapUv:oe&&f(x.normalMap.channel),displacementMapUv:de&&f(x.displacementMap.channel),emissiveMapUv:Ne&&f(x.emissiveMap.channel),metalnessMapUv:yi&&f(x.metalnessMap.channel),roughnessMapUv:li&&f(x.roughnessMap.channel),anisotropyMapUv:Xt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:tt&&f(x.specularMap.channel),specularColorMapUv:pt&&f(x.specularColorMap.channel),specularIntensityMapUv:Et&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:j&&f(x.thicknessMap.channel),alphaMapUv:ct&&f(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(oe||Bi),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(Lt||ct),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&oe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:at,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:_t,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===ve,decodeVideoTextureEmissive:Ne&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ti,flipSided:x.side===Ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function v(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)E.push(N),E.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(g(E,x),m(E,x)),E.push(x.customProgramCacheKey),E.join()}function g(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function m(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let E=u[x.type],N;if(E){let R=Sn[E];N=Xf.clone(R.uniforms)}else N=x.uniforms;return N}function w(x,E){let N=h.get(E);return N!==void 0?++N.usedTimes:(N=new q1(n,E,x,s),c.push(N),h.set(E,N)),N}function S(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:T}}function Z1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function J1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function dp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,g,m){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},n[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=p,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=g,y.group=m),t++,y}function l(u,f,p,v,g,m,y){y.reversedDepth===!0&&(g=-g);let w=o(u,f,p,v,g,m);p.transmission>0?i.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(u,f,p,v,g,m){let y=o(u,f,p,v,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||J1),i.length>1&&i.sort(f||dp),s.length>1&&s.sort(f||dp)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function K1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new fp,n.set(i,[a])):s>=r.length?(a=new fp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function j1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Tt};break;case"SpotLight":e={position:new H,direction:new H,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function Q1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ty=0;function ey(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function iy(n){let t=new j1,e=Q1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Wt,a=new Wt;function o(c){let h=0,d=0,u=0,f=0,p=0,v=0,g=0,m=0,y=0,w=0,S=0,A=0,T=0,x=0,E=0,N=0;c.sort(ey);for(let U=0,B=c.length;U<B;U++){let L=c[U],k=L.color,W=L.intensity,J=L.distance,P=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===us?P=L.shadow.map.texture:P=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*W,d+=k.g*W,u+=k.b*W;else if(L.isSunLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,$=e.get(L);$.shadowIntensity=O.intensity,$.shadowBias=O.bias,$.shadowNormalBias=O.normalBias,$.shadowRadius=O.radius,$.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=P;let ot=O.getViewportCount();for(let _t=0;_t<ot;_t++)i.sunShadowMatrix[v+_t]=O.getMatrix(_t),i.sunShadowCascade[v+_t]=O._cascadeData[_t];v+=ot,p++}i.sun[f]=F,f++}else if(L.isDirectionalLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,$=e.get(L);$.shadowIntensity=O.intensity,$.shadowBias=O.bias,$.shadowNormalBias=O.normalBias,$.shadowRadius=O.radius,$.shadowMapSize=O.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=P,i.directionalShadowMatrix[g]=L.shadow.matrix,A++}i.directional[g]=F,g++}else if(L.isSpotLight){let F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(k).multiplyScalar(W),F.distance=J,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,i.spot[y]=F;let O=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,O.updateMatrices(L),L.castShadow&&N++),i.spotLightMatrix[y]=O.matrix,L.castShadow){let $=e.get(L);$.shadowIntensity=O.intensity,$.shadowBias=O.bias,$.shadowNormalBias=O.normalBias,$.shadowRadius=O.radius,$.shadowMapSize=O.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=P,x++}y++}else if(L.isRectAreaLight){let F=t.get(L);F.color.copy(k).multiplyScalar(W),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=F,w++}else if(L.isPointLight){let F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let O=L.shadow,$=e.get(L);$.shadowIntensity=O.intensity,$.shadowBias=O.bias,$.shadowNormalBias=O.normalBias,$.shadowRadius=O.radius,$.shadowMapSize=O.mapSize,$.shadowCameraNear=O.camera.near,$.shadowCameraFar=O.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=P,i.pointShadowMatrix[m]=L.shadow.matrix,T++}i.point[m]=F,m++}else if(L.isHemisphereLight){let F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(W),F.groundColor.copy(L.groundColor).multiplyScalar(W),i.hemi[S]=F,S++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==w||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==E)&&(i.sun.length=f,i.directional.length=g,i.spot.length=y,i.rectArea.length=w,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-N,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=N,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=y,R.rectAreaLength=w,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=E,i.version=ty++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let S=c[y];if(S.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(S.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function pp(n){let t=new iy(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ny(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new pp(n),t.set(s,[o])):r>=a.length?(o=new pp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ry=`uniform sampler2D shadow_pass;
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
}`,ay=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],oy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],mp=new Wt,Ia=new H,au=new H;function ly(n,t,e){let i=new yn,s=new Qt,r=new Qt,a=new fe,o=new Xo,l=new Yo,c={},h=e.maxTextureSize,d={[ls]:Ke,[Ke]:ls,[Ti]:Ti},u=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:sy,fragmentShader:ry}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ke;p.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new re(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let m=this.type;this.render=function(T,x,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===of&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ya);let N=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Cs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(W=>W.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,W=T.length;k<W;k++){let J=T[k],P=J.shadow;if(P===void 0){Ut("WebGLShadowMap:",J,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let F=P.getFrameExtents();s.multiply(F),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,P.mapSize.y=r.y));let O=n.state.buffers.depth.getReversed();if(P.camera._reversedDepth=O,P.map===null||L===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===_r){if(J.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new bi(s.x,s.y,{format:us,type:on,minFilter:si,magFilter:si,generateMipmaps:!1}),P.map.texture.name=J.name+".shadowMap",P.map.depthTexture=new Bn(s.x,s.y,Ai),P.map.depthTexture.name=J.name+".shadowMapDepth",P.map.depthTexture.format=xn,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=De,P.map.depthTexture.magFilter=De}else J.isPointLight?(P.map=new La(s.x),P.map.depthTexture=new la(s.x,an)):(P.map=new bi(s.x,s.y),P.map.depthTexture=new Bn(s.x,s.y,an)),P.map.depthTexture.name=J.name+".shadowMap",P.map.depthTexture.format=xn,this.type===ya?(P.map.depthTexture.compareFunction=O?Zh:$h,P.map.depthTexture.minFilter=si,P.map.depthTexture.magFilter=si):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=De,P.map.depthTexture.magFilter=De);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let $=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();J.isPointLight!==!0&&P.updateMatrices(J,E);let ot=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:E.layers;for(let _t=0;_t<$;_t++){let Nt=P.getCamera(_t);if(J.isPointLight){let Z=P.camera,it=P.matrix,lt=J.distance||Z.far;lt!==Z.far&&(Z.far=lt,Z.updateProjectionMatrix()),Ia.setFromMatrixPosition(J.matrixWorld),Z.position.copy(Ia),au.copy(Z.position),au.add(ay[_t]),Z.up.copy(oy[_t]),Z.lookAt(au),Z.updateMatrixWorld(),it.makeTranslation(-Ia.x,-Ia.y,-Ia.z),mp.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),P._frustum.setFromProjectionMatrix(mp,Z.coordinateSystem,Z.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)n.setRenderTarget(P.map,_t),n.clear();else{_t===0&&(n.setRenderTarget(P.map),n.clear());let Z=P.getViewport(_t);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(a)}i=P.getFrustum(_t),S(x,E,Nt,J,ot,this.type)}P.isPointLightShadow!==!0&&this.type===_r&&y(P,E),P.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(N,R,U)};function y(T,x){let E=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new bi(s.x,s.y,{format:us,type:on}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,E,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,E,f,v,null)}function w(T,x,E,N){let R=null,U=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)R=U;else if(R=E.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=R.uuid,L=x.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let W=k[L];W===void 0&&(W=R.clone(),k[L]=W,x.addEventListener("dispose",A)),R=W}if(R.visible=x.visible,R.wireframe=x.wireframe,N===_r?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=n.properties.get(R);B.light=E}return R}function S(T,x,E,N,R,U){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===_r)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let k=t.update(T),W=T.material;if(Array.isArray(W)){let J=k.groups;for(let P=0,F=J.length;P<F;P++){let O=J[P],$=W[O.materialIndex];if($&&$.visible){let ot=w(T,$,N,U);T.onBeforeShadow(n,T,x,E,k,ot,O),n.renderBufferDirect(E,null,k,ot,T,O),T.onAfterShadow(n,T,x,E,k,ot,O)}}}else if(W.visible){let J=w(T,W,N,U);T.onBeforeShadow(n,T,x,E,k,J,null),n.renderBufferDirect(E,null,k,J,T,null),T.onAfterShadow(n,T,x,E,k,J,null)}}let L=T.children;for(let k=0,W=L.length;k<W;k++)S(L[k],x,E,N,R,U)}function A(T){T.target.removeEventListener("dispose",A);for(let E in c){let N=c[E],R=T.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function cy(n,t){function e(){let I=!1,j=new fe,st=null,ct=new fe(0,0,0,0);return{setMask:function(yt){st!==yt&&!I&&(n.colorMask(yt,yt,yt,yt),st=yt)},setLocked:function(yt){I=yt},setClear:function(yt,Mt,kt,rt,Jt){Jt===!0&&(yt*=rt,Mt*=rt,kt*=rt),j.set(yt,Mt,kt,rt),ct.equals(j)===!1&&(n.clearColor(yt,Mt,kt,rt),ct.copy(j))},reset:function(){I=!1,st=null,ct.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,st=null,ct=null,yt=null;return{setReversed:function(Mt){if(j!==Mt){let kt=t.get("EXT_clip_control");Mt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),j=Mt;let rt=yt;yt=null,this.setClear(rt)}},getReversed:function(){return j},setTest:function(Mt){Mt?at(n.DEPTH_TEST):Ft(n.DEPTH_TEST)},setMask:function(Mt){st!==Mt&&!I&&(n.depthMask(Mt),st=Mt)},setFunc:function(Mt){if(j&&(Mt=Vf[Mt]),ct!==Mt){switch(Mt){case Po:n.depthFunc(n.NEVER);break;case Lo:n.depthFunc(n.ALWAYS);break;case No:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case Do:n.depthFunc(n.EQUAL);break;case Uo:n.depthFunc(n.GEQUAL);break;case Fo:n.depthFunc(n.GREATER);break;case Oo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=Mt}},setLocked:function(Mt){I=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,j&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){I=!1,st=null,ct=null,yt=null,j=!1}}}function s(){let I=!1,j=null,st=null,ct=null,yt=null,Mt=null,kt=null,rt=null,Jt=null;return{setTest:function(It){I||(It?at(n.STENCIL_TEST):Ft(n.STENCIL_TEST))},setMask:function(It){j!==It&&!I&&(n.stencilMask(It),j=It)},setFunc:function(It,bt,jt){(st!==It||ct!==bt||yt!==jt)&&(n.stencilFunc(It,bt,jt),st=It,ct=bt,yt=jt)},setOp:function(It,bt,jt){(Mt!==It||kt!==bt||rt!==jt)&&(n.stencilOp(It,bt,jt),Mt=It,kt=bt,rt=jt)},setLocked:function(It){I=It},setClear:function(It){Jt!==It&&(n.clearStencil(It),Jt=It)},reset:function(){I=!1,j=null,st=null,ct=null,yt=null,Mt=null,kt=null,rt=null,Jt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,w=null,S=null,A=null,T=null,x=null,E=new Tt(0,0,0),N=0,R=!1,U=null,B=null,L=null,k=null,W=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),P=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),P=F>=2);let $=null,ot={},_t=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),Z=new fe().fromArray(_t),it=new fe().fromArray(Nt);function lt(I,j,st,ct){let yt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(I,Mt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<st;kt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(j+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return Mt}let ft={};ft[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),ft[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ft[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(n.DEPTH_TEST),a.setFunc(ar),oe(!1),de(Rh),at(n.CULL_FACE),Vt(Cs);function at(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Ft(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function ne(I,j){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[I]===j?!1:(n.bindFramebuffer(I,j),u[I]=j,!0)}function Lt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function ee(I,j){let st=p,ct=!1;if(I){st=f.get(j),st===void 0&&(st=[],f.set(j,st));let yt=I.textures;if(st.length!==yt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,kt=yt.length;Mt<kt;Mt++)st[Mt]=n.COLOR_ATTACHMENT0+Mt;st.length=yt.length,ct=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ct=!0);ct&&n.drawBuffers(st)}function Me(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let Zt={[Ps]:n.FUNC_ADD,[cf]:n.FUNC_SUBTRACT,[hf]:n.FUNC_REVERSE_SUBTRACT};Zt[uf]=n.MIN,Zt[df]=n.MAX;let Ot={[ff]:n.ZERO,[pf]:n.ONE,[mf]:n.SRC_COLOR,[Ph]:n.SRC_ALPHA,[Mf]:n.SRC_ALPHA_SATURATE,[yf]:n.DST_COLOR,[xf]:n.DST_ALPHA,[gf]:n.ONE_MINUS_SRC_COLOR,[Lh]:n.ONE_MINUS_SRC_ALPHA,[_f]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[bf]:n.CONSTANT_COLOR,[Sf]:n.ONE_MINUS_CONSTANT_COLOR,[wf]:n.CONSTANT_ALPHA,[Tf]:n.ONE_MINUS_CONSTANT_ALPHA};function Vt(I,j,st,ct,yt,Mt,kt,rt,Jt,It){if(I===Cs){g===!0&&(Ft(n.BLEND),g=!1);return}if(g===!1&&(at(n.BLEND),g=!0),I!==lf){if(I!==m||It!==R){if((y!==Ps||A!==Ps)&&(n.blendEquation(n.FUNC_ADD),y=Ps,A=Ps),It)switch(I){case cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Is:n.blendFunc(n.ONE,n.ONE);break;case Ch:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Bt("WebGLState: Invalid blending: ",I);break}else switch(I){case cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ch:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",I);break}w=null,S=null,T=null,x=null,E.set(0,0,0),N=0,m=I,R=It}return}yt=yt||j,Mt=Mt||st,kt=kt||ct,(j!==y||yt!==A)&&(n.blendEquationSeparate(Zt[j],Zt[yt]),y=j,A=yt),(st!==w||ct!==S||Mt!==T||kt!==x)&&(n.blendFuncSeparate(Ot[st],Ot[ct],Ot[Mt],Ot[kt]),w=st,S=ct,T=Mt,x=kt),(rt.equals(E)===!1||Jt!==N)&&(n.blendColor(rt.r,rt.g,rt.b,Jt),E.copy(rt),N=Jt),m=I,R=!1}function xe(I,j){I.side===Ti?Ft(n.CULL_FACE):at(n.CULL_FACE);let st=I.side===Ke;j&&(st=!st),oe(st),I.blending===cs&&I.transparent===!1?Vt(Cs):Vt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ct=I.stencilWrite;o.setTest(ct),ct&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),yi(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):Ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function de(I){I!==rf?(at(n.CULL_FACE),I!==B&&(I===Rh?n.cullFace(n.BACK):I===af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ft(n.CULL_FACE),B=I}function Ne(I){I!==L&&(P&&n.lineWidth(I),L=I)}function yi(I,j,st){I?(at(n.POLYGON_OFFSET_FILL),(k!==j||W!==st)&&(k=j,W=st,a.getReversed()&&(j=-j,st=-st),n.polygonOffset(j,st))):Ft(n.POLYGON_OFFSET_FILL)}function li(I){I?at(n.SCISSOR_TEST):Ft(n.SCISSOR_TEST)}function Bi(I){I===void 0&&(I=n.TEXTURE0+J-1),$!==I&&(n.activeTexture(I),$=I)}function z(I,j,st){st===void 0&&($===null?st=n.TEXTURE0+J-1:st=$);let ct=ot[st];ct===void 0&&(ct={type:void 0,texture:void 0},ot[st]=ct),(ct.type!==I||ct.texture!==j)&&($!==st&&(n.activeTexture(st),$=st),n.bindTexture(I,j||ft[I]),ct.type=I,ct.texture=j)}function Hi(){let I=ot[$];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Re(){try{n.compressedTexImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function Ce(){try{n.compressedTexImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function mt(){try{n.texSubImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function $e(){try{n.texSubImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function zt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function Xt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function C(){try{n.texStorage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function M(){try{n.texStorage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function V(){try{n.texImage2D(...arguments)}catch(I){Bt("WebGLState:",I)}}function nt(){try{n.texImage3D(...arguments)}catch(I){Bt("WebGLState:",I)}}function et(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function dt(I,j){d[I]!==j&&(n.pixelStorei(I,j),d[I]=j)}function gt(I){Z.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function Q(I){it.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),it.copy(I))}function tt(I,j){let st=c.get(j);st===void 0&&(st=new WeakMap,c.set(j,st));let ct=st.get(I);ct===void 0&&(ct=n.getUniformBlockIndex(j,I.name),n.uniformBlockBinding(j,ct,ct),st.set(I,ct))}function pt(I,j,st){let yt=c.get(j).get(I);l[yt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,yt,st),l[yt]=st)}function Et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},$=null,ot={},u={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,y=null,w=null,S=null,A=null,T=null,x=null,E=new Tt(0,0,0),N=0,R=!1,U=null,B=null,L=null,k=null,W=null,Z.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Ft,bindFramebuffer:ne,getBoundFramebuffer:Lt,drawBuffers:ee,useProgram:Me,setBlending:Vt,setMaterial:xe,setFlipSided:oe,setCullFace:de,setLineWidth:Ne,setPolygonOffset:yi,setScissorTest:li,activeTexture:Bi,bindTexture:z,unbindTexture:Hi,compressedTexImage2D:Re,compressedTexImage3D:Ce,texImage2D:V,texImage3D:nt,pixelStorei:dt,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:pt,texStorage2D:C,texStorage3D:M,texSubImage2D:mt,texSubImage3D:$e,compressedTexSubImage2D:zt,compressedTexSubImage3D:Xt,scissor:gt,viewport:Q,reset:Et}}function hy(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return g?new OffscreenCanvas(C,M):cr("canvas")}function y(C,M,V){let nt=1,et=Xt(C);if((et.width>V||et.height>V)&&(nt=V/Math.max(et.width,et.height)),nt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(nt*et.width),gt=Math.floor(nt*et.height);u===void 0&&(u=m(dt,gt));let Q=M?m(dt,gt):u;return Q.width=dt,Q.height=gt,Q.getContext("2d").drawImage(C,0,0,dt,gt),Ut("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+dt+"x"+gt+")."),Q}else return"data"in C&&Ut("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function w(C){return C.type===Ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,M,V,nt,et,dt=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let gt;nt&&(gt=t.get("EXT_texture_norm16"),gt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8),V===n.UNSIGNED_SHORT&&gt&&(Q=gt.R16_EXT),V===n.SHORT&&gt&&(Q=gt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),M===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8),V===n.UNSIGNED_SHORT&&gt&&(Q=gt.RG16_EXT),V===n.SHORT&&gt&&(Q=gt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(V===n.UNSIGNED_SHORT&&gt&&(Q=gt.RGB16_EXT),V===n.SHORT&&gt&&(Q=gt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){let tt=dt?Kr:ce.getTransfer(et);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=tt===ve?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&gt&&(Q=gt.RGBA16_EXT),V===n.SHORT&&gt&&(Q=gt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(C,M){let V;return C?M===null||M===an||M===Ns?V=n.DEPTH24_STENCIL8:M===Ai?V=n.DEPTH32F_STENCIL8:M===Mr&&(V=n.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===an||M===Ns?V=n.DEPTH_COMPONENT24:M===Ai?V=n.DEPTH_COMPONENT32F:M===Mr&&(V=n.DEPTH_COMPONENT16),V}function E(C,M){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==De&&C.minFilter!==si?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function N(C){let M=new WeakRef(C);i.get(C).__ref=M,p.add(M),v.register(C,M,M)}function R(C){let M=i.get(C).__ref;M!==void 0&&(p.delete(M),v.unregister(M))}function U(C){L(C.target)}function B(C){k(C.target)}function L(C){C.removeEventListener("dispose",U),R(C),J(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function k(C){C.removeEventListener("dispose",B),R(C),F(C)}function W(){for(let C of p){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):L(M))}p.clear(),d.clear()}function J(C){let M=i.get(C);if(M.__webglInit===void 0)return;let V=C.source,nt=f.get(V);if(nt){let et=nt[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&P(C),Object.keys(nt).length===0&&f.delete(V)}i.remove(C)}function P(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let V=C.source,nt=f.get(V);delete nt[M.__cacheKey],a.memory.textures--}function F(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&L(V),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let dt=0;dt<M.__webglFramebuffer[et].length;dt++)n.deleteFramebuffer(M.__webglFramebuffer[et][dt]);else n.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)n.deleteFramebuffer(M.__webglFramebuffer[et]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let nt=C.textures;for(let et=0,dt=nt.length;et<dt;et++){let gt=i.get(nt[et]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(nt[et])}i.remove(C)}let O=0;function $(){O=0}function ot(){return O}function _t(C){O=C}function Nt(){let C=O;return C>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,C}function Z(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function it(C,M){let V=i.get(C);if(C.isVideoTexture&&$e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let nt=C.image;if(nt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(V,C,M);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+M)}function lt(C,M){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Vt(V,C,M);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+M)}function ft(C,M){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Vt(V,C,M);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+M)}function at(C,M){let V=i.get(C);if(C.version>0&&V.__version!==C.version){xe(V,C,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+M)}let Ft={[or]:n.REPEAT,[mn]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},ne={[De]:n.NEAREST,[rl]:n.NEAREST_MIPMAP_NEAREST,[Hh]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Cf]:n.LINEAR_MIPMAP_NEAREST,[Ls]:n.LINEAR_MIPMAP_LINEAR},Lt={[Nf]:n.NEVER,[Jh]:n.ALWAYS,[Df]:n.LESS,[$h]:n.LEQUAL,[Uf]:n.EQUAL,[Zh]:n.GEQUAL,[Ff]:n.GREATER,[Of]:n.NOTEQUAL};function ee(C,M){let V=M.magFilter,nt=M.minFilter;if(M.type===Ai&&M.format!==xn&&M.format!==Mn&&t.has("OES_texture_float_linear")===!1&&((V!==De||nt!==De&&nt!==rl)&&gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=De,nt=nt!==De&&nt!==si&&M.mipmaps.length>0?rl:De),n.texParameteri(C,n.TEXTURE_WRAP_S,Ft[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ft[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ft[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ne[V]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ne[nt]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Lt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===De||M.minFilter!==Hh&&M.minFilter!==Ls||M.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Me(C,M){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",U),N(M));let nt=M.source,et=f.get(nt);et===void 0&&(et={},f.set(nt,et));let dt=Z(M);if(dt!==C.__cacheKey){et[dt]===void 0&&(et[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[dt].usedTimes++;let gt=et[C.__cacheKey];gt!==void 0&&(et[C.__cacheKey].usedTimes--,gt.usedTimes===0&&P(M)),C.__cacheKey=dt,C.__webglTexture=et[dt].texture}return V}function Zt(C,M,V){return Math.floor(Math.floor(C/V)/M)}function Ot(C,M,V,nt){let dt=C.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,V,nt,M.data);else{dt.sort((Et,I)=>Et.start-I.start);let gt=0;for(let Et=1;Et<dt.length;Et++){let I=dt[gt],j=dt[Et],st=I.start+I.count,ct=Zt(j.start,M.width,4),yt=Zt(I.start,M.width,4);j.start<=st+1&&ct===yt&&Zt(j.start+j.count-1,M.width,4)===ct?I.count=Math.max(I.count,j.start+j.count-I.start):(++gt,dt[gt]=j)}dt.length=gt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Et=0,I=dt.length;Et<I;Et++){let j=dt[Et],st=Math.floor(j.start/4),ct=Math.ceil(j.count/4),yt=st%M.width,Mt=Math.floor(st/M.width),kt=ct,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(n.TEXTURE_2D,0,yt,Mt,kt,rt,V,nt,M.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function Vt(C,M,V){let nt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=n.TEXTURE_3D);let et=Me(C,M),dt=M.source;e.bindTexture(nt,C.__webglTexture,n.TEXTURE0+V);let gt=i.get(dt);if(dt.version!==gt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let rt=ce.getPrimaries(ce.workingColorSpace),Jt=M.colorSpace===ln?null:ce.getPrimaries(M.colorSpace),It=M.colorSpace===ln||rt===Jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let tt=y(M.image,!1,s.maxTextureSize);tt=zt(M,tt);let pt=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),I=T(M.internalFormat,pt,Et,M.normalized,M.colorSpace,M.isVideoTexture);ee(nt,M);let j,st=M.mipmaps,ct=M.isVideoTexture!==!0,yt=gt.__version===void 0||et===!0,Mt=dt.dataReady,kt=E(M,tt);if(M.isDepthTexture)I=x(M.format===Mn,M.type),yt&&(ct?e.texStorage2D(n.TEXTURE_2D,1,I,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,I,tt.width,tt.height,0,pt,Et,null));else if(M.isDataTexture)if(st.length>0){ct&&yt&&e.texStorage2D(n.TEXTURE_2D,kt,I,st[0].width,st[0].height);for(let rt=0,Jt=st.length;rt<Jt;rt++)j=st[rt],ct?Mt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,j.width,j.height,pt,Et,j.data):e.texImage2D(n.TEXTURE_2D,rt,I,j.width,j.height,0,pt,Et,j.data);M.generateMipmaps=!1}else ct?(yt&&e.texStorage2D(n.TEXTURE_2D,kt,I,tt.width,tt.height),Mt&&Ot(M,tt,pt,Et)):e.texImage2D(n.TEXTURE_2D,0,I,tt.width,tt.height,0,pt,Et,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ct&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,I,st[0].width,st[0].height,tt.depth);for(let rt=0,Jt=st.length;rt<Jt;rt++)if(j=st[rt],M.format!==Wi)if(pt!==null)if(ct){if(Mt)if(M.layerUpdates.size>0){let It=su(j.width,j.height,M.format,M.type);for(let bt of M.layerUpdates){let jt=j.data.subarray(bt*It/j.data.BYTES_PER_ELEMENT,(bt+1)*It/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,bt,j.width,j.height,1,pt,jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,j.width,j.height,tt.depth,pt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,I,j.width,j.height,tt.depth,0,j.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,j.width,j.height,tt.depth,pt,Et,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,I,j.width,j.height,tt.depth,0,pt,Et,j.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ct&&yt&&e.texStorage2D(n.TEXTURE_2D,kt,I,st[0].width,st[0].height);for(let rt=0,Jt=st.length;rt<Jt;rt++)j=st[rt],M.format!==Wi?pt!==null?ct?Mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,j.width,j.height,pt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,I,j.width,j.height,0,j.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Mt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,j.width,j.height,pt,Et,j.data):e.texImage2D(n.TEXTURE_2D,rt,I,j.width,j.height,0,pt,Et,j.data)}else if(M.isDataArrayTexture)if(ct){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,kt,I,tt.width,tt.height,tt.depth),Mt)if(M.layerUpdates.size>0){let rt=su(tt.width,tt.height,M.format,M.type);for(let Jt of M.layerUpdates){let It=tt.data.subarray(Jt*rt/tt.data.BYTES_PER_ELEMENT,(Jt+1)*rt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Jt,tt.width,tt.height,1,pt,Et,It)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,pt,Et,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,tt.width,tt.height,tt.depth,0,pt,Et,tt.data);else if(M.isData3DTexture)ct?(yt&&e.texStorage3D(n.TEXTURE_3D,kt,I,tt.width,tt.height,tt.depth),Mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,pt,Et,tt.data)):e.texImage3D(n.TEXTURE_3D,0,I,tt.width,tt.height,tt.depth,0,pt,Et,tt.data);else if(M.isFramebufferTexture){if(yt)if(ct)e.texStorage2D(n.TEXTURE_2D,kt,I,tt.width,tt.height);else{let rt=tt.width,Jt=tt.height;for(let It=0;It<kt;It++)e.texImage2D(n.TEXTURE_2D,It,I,rt,Jt,0,pt,Et,null),rt>>=1,Jt>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==rt){rt.appendChild(tt),d.add(M),rt.onpaint=jt=>{let We=jt.changedElements;for(let Ki of d)We.includes(Ki.image)&&(Ki.needsUpdate=!0)},rt.requestPaint();return}let Jt;try{Jt=rt.getElementImageDefaultSize(tt)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;rt.requestPaint();return}let It=Math.ceil(Jt.width),bt=Math.ceil(Jt.height);if(It===0||bt===0)return;(yt||C.__width!==It||C.__height!==bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,It,bt,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=It,C.__height=bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:It,height:bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(ct&&yt){let rt=Xt(st[0]);e.texStorage2D(n.TEXTURE_2D,kt,I,rt.width,rt.height)}for(let rt=0,Jt=st.length;rt<Jt;rt++)j=st[rt],ct?Mt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,pt,Et,j):e.texImage2D(n.TEXTURE_2D,rt,I,pt,Et,j);M.generateMipmaps=!1}else if(ct){if(yt){let rt=Xt(tt);e.texStorage2D(n.TEXTURE_2D,kt,I,rt.width,rt.height)}Mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Et,tt)}else e.texImage2D(n.TEXTURE_2D,0,I,pt,Et,tt);w(M)&&M.mipmapsAutoUpdate===!0&&S(nt),gt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function xe(C,M,V){if(M.image.length!==6)return;let nt=Me(C,M),et=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);let dt=i.get(et);if(et.version!==dt.__version||nt===!0){e.activeTexture(n.TEXTURE0+V);let gt=ce.getPrimaries(ce.workingColorSpace),Q=M.colorSpace===ln?null:ce.getPrimaries(M.colorSpace),tt=M.colorSpace===ln||gt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let pt=M.isCompressedTexture||M.image[0].isCompressedTexture,Et=M.image[0]&&M.image[0].isDataTexture,I=[];for(let bt=0;bt<6;bt++)!pt&&!Et?I[bt]=y(M.image[bt],!0,s.maxCubemapSize):I[bt]=Et?M.image[bt].image:M.image[bt],I[bt]=zt(M,I[bt]);let j=I[0],st=r.convert(M.format,M.colorSpace),ct=r.convert(M.type),yt=T(M.internalFormat,st,ct,M.normalized,M.colorSpace),Mt=M.isVideoTexture!==!0,kt=dt.__version===void 0||nt===!0,rt=et.dataReady,Jt=E(M,j);ee(n.TEXTURE_CUBE_MAP,M);let It;if(M.isDepthTexture){if(yt=x(M.format===Mn,M.type),kt)if(Mt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,yt,j.width,j.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,j.width,j.height,0,st,ct,null)}else if(pt){Mt&&kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Jt,yt,j.width,j.height);for(let bt=0;bt<6;bt++){It=I[bt].mipmaps;for(let jt=0;jt<It.length;jt++){let We=It[jt];M.format!==Wi?st!==null?Mt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,We.width,We.height,st,We.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,yt,We.width,We.height,0,We.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,0,0,We.width,We.height,st,ct,We.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt,yt,We.width,We.height,0,st,ct,We.data)}}}else{if(It=M.mipmaps,Mt&&kt){It.length>0&&Jt++;let bt=Xt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Jt,yt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Et){Mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,I[bt].width,I[bt].height,st,ct,I[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,I[bt].width,I[bt].height,0,st,ct,I[bt].data);for(let jt=0;jt<It.length;jt++){let Ki=It[jt].image[bt].image;Mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,Ki.width,Ki.height,st,ct,Ki.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,yt,Ki.width,Ki.height,0,st,ct,Ki.data)}}else{Mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,st,ct,I[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,yt,st,ct,I[bt]);for(let jt=0;jt<It.length;jt++){let We=It[jt];Mt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,0,0,st,ct,We.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,jt+1,yt,st,ct,We.image[bt])}}}w(M)&&M.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),dt.__version=et.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function oe(C,M,V,nt,et,dt){let gt=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),tt=T(V.internalFormat,gt,Q,V.normalized,V.colorSpace),pt=i.get(M),Et=i.get(V);if(Et.__renderTarget=M,!pt.__hasExternalTextures){let I=Math.max(1,M.width>>dt),j=Math.max(1,M.height>>dt);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,dt,tt,I,j,M.depth,0,gt,Q,null):e.texImage2D(et,dt,tt,I,j,0,gt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),mt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,et,Et.__webglTexture,0,Ce(M)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,et,Et.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(C,M,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let nt=M.depthTexture,et=nt&&nt.isDepthTexture?nt.type:null,dt=x(M.stencilBuffer,et),gt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;mt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(M),dt,M.width,M.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(M),dt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,dt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,C)}else{let nt=M.textures;for(let et=0;et<nt.length;et++){let dt=nt[et],gt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),tt=T(dt.internalFormat,gt,Q,dt.normalized,dt.colorSpace);mt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ce(M),tt,M.width,M.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce(M),tt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,tt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(C,M,V){let nt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(M.depthTexture);et.__renderTarget=M;let dt=nt?M.depthTexture.image[0]:M.depthTexture.image;(!et.__webglTexture||dt.width!==M.width||dt.height!==M.height)&&(dt.width=M.width,dt.height=M.height,M.depthTexture.needsUpdate=!0),nt?at(M.depthTexture,0):it(M.depthTexture,0);let gt=et.__webglTexture,Q=Ce(M),tt=nt?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,pt=M.depthTexture.format===Mn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===xn)mt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,tt,gt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,pt,tt,gt,0);else if(M.depthTexture.format===Mn)mt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,tt,gt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,pt,tt,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yi(C){let M=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let nt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",et)};nt.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=nt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let nt=0;nt<6;nt++)Ne(M.__webglFramebuffer[nt],C,nt);else C.texture.mipmaps.length>0?Ne(M.__webglFramebuffer[0],C,0):Ne(M.__webglFramebuffer,C,0);else if(V){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=n.createRenderbuffer(),de(M.__webglDepthbuffer[nt],C,!1);else{let et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,dt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),de(M.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function li(C,M,V){let nt=i.get(C);M!==void 0&&oe(nt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&yi(C)}function Bi(C){let M=C.texture,V=i.get(C),nt=i.get(M);C.addEventListener("dispose",B),N(C);let et=C.textures,dt=C.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=M.version,a.memory.textures++),dt){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let tt=0;tt<M.mipmaps.length;tt++)V.__webglFramebuffer[Q][tt]=n.createFramebuffer()}else V.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(M.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)V.__webglFramebuffer[Q]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(gt)for(let Q=0,tt=et.length;Q<tt;Q++){let pt=i.get(et[Q]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&mt(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let tt=et[Q];V.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let pt=r.convert(tt.format,tt.colorSpace),Et=r.convert(tt.type),I=T(tt.internalFormat,pt,Et,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),j=Ce(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,I,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),de(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),ee(n.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)oe(V.__webglFramebuffer[Q][tt],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else oe(V.__webglFramebuffer[Q],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(M)?S(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let Q=0,tt=et.length;Q<tt;Q++){let pt=et[Q],Et=i.get(pt),I=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Et.__webglTexture),ee(I,pt),oe(V.__webglFramebuffer,C,pt,n.COLOR_ATTACHMENT0+Q,I,0),w(pt)&&S(I)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,nt.__webglTexture),ee(Q,M),M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)oe(V.__webglFramebuffer[tt],C,M,n.COLOR_ATTACHMENT0,Q,tt);else oe(V.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,Q,0);w(M)?S(Q):M.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&yi(C)}function z(C){let M=C.textures;for(let V=0,nt=M.length;V<nt;V++){let et=M[V];if(w(et)&&et.mipmapsAutoUpdate===!0){let dt=A(C),gt=i.get(et).__webglTexture;e.bindTexture(dt,gt),S(dt),e.unbindTexture()}}}let Hi=[];function Re(C){if(C.samples>0){if(mt(C)===!1){let M=C.textures,V=C.width,nt=C.height,et=n.COLOR_BUFFER_BIT,dt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(C),Q=M.length>1;if(Q)for(let pt=0;pt<M.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Et=i.get(M[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Et,0)}n.blitFramebuffer(0,0,V,nt,0,0,V,nt,et,n.NEAREST),l===!0&&(Hi.length=0,Hi.push(n.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Hi.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Hi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let pt=0;pt<M.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Et=i.get(M[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,Et,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ce(C){return Math.min(s.maxSamples,C.samples)}function mt(C){let M=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function $e(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function zt(C,M){let V=C.colorSpace,nt=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Jr&&V!==ln&&(ce.getTransfer(V)===ve?(nt!==Wi||et!==Ei)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",V)),M}function Xt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=$,this.getTextureUnits=ot,this.setTextureUnits=_t,this.setTexture2D=it,this.setTexture2DArray=lt,this.setTexture3D=ft,this.setTextureCube=at,this.rebindTextures=li,this.setupRenderTarget=Bi,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=yi,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=mt,this.dispose=W}function uy(n,t){function e(i,s=ln){let r,a=ce.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vh)return n.BYTE;if(i===Gh)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===al)return n.INT;if(i===an)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===on)return n.HALF_FLOAT;if(i===Xh)return n.ALPHA;if(i===Yh)return n.RGB;if(i===Wi)return n.RGBA;if(i===xn)return n.DEPTH_COMPONENT;if(i===Mn)return n.DEPTH_STENCIL;if(i===cl)return n.RED;if(i===hl)return n.RED_INTEGER;if(i===us)return n.RG;if(i===ul)return n.RG_INTEGER;if(i===dl)return n.RGBA_INTEGER;if(i===Sa||i===wa||i===Ta||i===Ea)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===pl||i===ml||i===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xl||i===vl||i===yl||i===_l||i===Ml||i===Aa||i===bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xl||i===vl)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===_l)return r.COMPRESSED_R11_EAC;if(i===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Aa)return r.COMPRESSED_RG11_EAC;if(i===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sl||i===wl||i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Nl||i===Dl||i===Ul||i===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===El)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Al)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ll)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ul)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===zl||i===kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ol)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bl||i===Hl||i===Ra||i===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var dy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fy=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Je({vertexShader:dy,fragmentShader:fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends vn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new pu,m={},y=e.getContextAttributes(),w=null,S=null,A=[],T=[],x=new Qt,E=null,N=null,R=new Xe;R.viewport=new fe;let U=new Xe;U.viewport=new fe;let B=[R,U],L=new sl,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=A[Z];return it===void 0&&(it=new fr,A[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=A[Z];return it===void 0&&(it=new fr,A[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=A[Z];return it===void 0&&(it=new fr,A[Z]=it),it.getHandSpace()};function J(Z){let it=T.indexOf(Z.inputSource);if(it===-1)return;let lt=A[it];lt!==void 0&&(lt.update(Z.inputSource,Z.frame,c||a),lt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",F);for(let Z=0;Z<A.length;Z++){let it=T[Z];it!==null&&(T[Z]=null,A[Z].disconnect(it))}k=null,W=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,S=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),N!==null){let Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",P),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,ft=null,at=null;y.depth&&(at=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=y.stencil?Mn:xn,ft=y.stencil?Ns:an);let Ft={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new bi(u.textureWidth,u.textureHeight,{format:Wi,type:Ei,depthTexture:new Bn(u.textureWidth,u.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new bi(f.framebufferWidth,f.framebufferHeight,{format:Wi,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Nt.setContext(s),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(Z){for(let it=0;it<Z.removed.length;it++){let lt=Z.removed[it],ft=T.indexOf(lt);ft>=0&&(T[ft]=null,A[ft].disconnect(lt))}for(let it=0;it<Z.added.length;it++){let lt=Z.added[it],ft=T.indexOf(lt);if(ft===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=T.length){T.push(lt),ft=Ft;break}else if(T[Ft]===null){T[Ft]=lt,ft=Ft;break}if(ft===-1)break}let at=A[ft];at&&at.connect(lt)}}function O(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,lt=Z.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),L.near=U.near=R.near=it,L.far=U.far=R.far=lt,(k!==L.near||W!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,W=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let ft=Z.parent,at=L.cameras;O(L,ft);for(let Ft=0;Ft<at.length;Ft++)O(at[Ft],ft);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),$(Z,L,ft)};function $(Z,it,lt){lt===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(lt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ur*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Z){return m[Z]};let ot=null;function _t(Z,it){if(h=it.getViewerPose(c||a),p=it,h!==null){let lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let ft=!1;lt.length!==L.cameras.length&&(L.cameras.length=0,ft=!0);for(let Lt=0;Lt<lt.length;Lt++){let ee=lt[Lt],Me=null;if(f!==null)Me=f.getViewport(ee);else{let Ot=d.getViewSubImage(u,ee);Me=Ot.viewport,Lt===0&&(t.setRenderTargetTextures(S,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(S))}let Zt=B[Lt];Zt===void 0&&(Zt=new Xe,Zt.layers.enable(Lt),Zt.viewport=new fe,B[Lt]=Zt),Zt.matrix.fromArray(ee.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(ee.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(Me.x,Me.y,Me.width,Me.height),Lt===0&&(L.matrix.copy(Zt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ft===!0&&L.cameras.push(Zt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Lt=d.getDepthInformation(lt[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,s.renderState)}if(at&&at.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let Lt=0;Lt<lt.length;Lt++){let ee=lt[Lt].camera;if(ee){let Me=m[ee];Me||(Me=new ca,m[ee]=Me);let Zt=d.getCameraImage(ee);Me.sourceTexture=Zt}}}}for(let lt=0;lt<A.length;lt++){let ft=T[lt],at=A[lt];ft!==null&&at!==void 0&&at.update(ft,it,c||a)}ot&&ot(Z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),p=null}let Nt=new gp;Nt.setAnimationLoop(_t),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}},py=new Wt,Ep=new qt;Ep.set(-1,0,0,0,1,0,0,0,1);function my(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,eu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,w,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ke&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ke&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),w=y.envMap,S=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(S)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Ep),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gy(n,t,e,i){let s={},r={};function a(y,w){let S=w.program;i.uniformBlockBinding(y,S,s[y.id])}function o(y,w){let S=s[y.id];S===void 0&&(p(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",g));let A=w.program;i.updateUBOMapping(y,A);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let w=n.createBuffer(),S=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],S=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let T=0,x=S.length;T<x;T++){let E=S[T];if(Array.isArray(E))for(let N=0,R=E.length;N<R;N++)h(E[N],T,N,A);else h(E,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,S,A){if(u(y,w,S,A)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let N=0;N<x.length;N++){let R=x[N],U=v(R,!0);d(R,y.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function d(y,w,S){typeof y=="number"||typeof y=="boolean"?w[S]=y:y.isMatrix3?(w[S]=y.elements[0],w[S+1]=y.elements[1],w[S+2]=y.elements[2],w[S+3]=0,w[S+4]=y.elements[3],w[S+5]=y.elements[4],w[S+6]=y.elements[5],w[S+7]=0,w[S+8]=y.elements[6],w[S+9]=y.elements[7],w[S+10]=y.elements[8],w[S+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-S),S):y.toArray(w,S)}function u(y,w,S,A){let T=y.value,x=w+"_"+S;if(Array.isArray(T)){A[x]===void 0&&(A[x]=[]);let E=A[x],N=!1;for(let R=0;R<T.length;R++)f(T[R],E,R)===!0&&(N=!0);return N}return f(T,A,x)}function f(y,w,S){if(w[S]===void 0)return typeof y=="number"||typeof y=="boolean"?w[S]=y:ArrayBuffer.isView(y)?w[S]=y.slice():w[S]=y.clone(),!0;{let A=w[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let w=y.uniforms,S=0,A=16;for(let x=0,E=w.length;x<E;x++){let N=Array.isArray(w[x])?w[x]:[w[x]];for(let R=0,U=N.length;R<U;R++){let B=N[R],L=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(w[x])||Array.isArray(B.value),W=S;for(let P=0,F=L.length;P<F;P++){let O=L[P],$=v(O,k),ot=S%A,_t=ot%$.boundary,Nt=ot+_t;S+=_t,Nt!==0&&A-Nt<$.storage&&(S+=A-Nt),P===0&&(W=S),S+=$.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((S-W)/Float32Array.BYTES_PER_ELEMENT),B.__offset=W}}let T=S%A;return T>0&&(S+=A-T),y.__size=S,y.__cache={},this}function v(y,w){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(y){let w=y.target;w.removeEventListener("dispose",g),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bn=null;function vy(){return bn===null&&(bn=new gr(xy,16,16,us,on),bn.name="DFG_LUT",bn.minFilter=si,bn.magFilter=si,bn.wrapS=mn,bn.wrapT=mn,bn.generateMipmaps=!1,bn.needsUpdate=!0),bn}var $l=class{constructor(t={}){let{canvas:e=kf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ei}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,g=new Set([dl,ul,hl]),m=new Set([Ei,an,Mr,Ns,ol,ll]),y=new Uint32Array(4),w=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,x=[],E=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,B=null,L=null,k=null,W=null;this._outputColorSpace=ni;let J=0,P=0,F=null,O=-1,$=null,ot=new fe,_t=new fe,Nt=null,Z=new Tt(0),it=0,lt=e.width,ft=e.height,at=1,Ft=null,ne=null,Lt=new fe(0,0,lt,ft),ee=new fe(0,0,lt,ft),Me=!1,Zt=new yn,Ot=new Go,Vt=!1,xe=!1,oe=new Wt,de=new H,Ne=new fe,yi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},li=!1;function Bi(){return F===null?at:1}let z=i;function Hi(b,D){return e.getContext(b,D)}let Re,Ce,mt,$e,zt,Xt,C,M,V,nt,et,dt,gt,Q,tt,pt,Et,I,j,st,ct,yt,Mt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",bt,!1),z===null){let D="webgl2";if(z=Hi(D,b),z===null)throw Hi(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(b){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Bt("WebGLRenderer: "+b.message),b}function kt(){Re=new Cv(z),Re.init(),ct=new uy(z,Re),Ce=new vv(z,Re,t,ct),mt=new cy(z,Re),Ce.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),L=z.createFramebuffer(),k=z.createFramebuffer(),W=z.createFramebuffer(),$e=new Lv(z),zt=new Z1,Xt=new hy(z,Re,mt,zt,Ce,ct,$e),C=new Rv(R),M=new P0(z),yt=new gv(z,M),V=new Iv(z,M,$e,yt),nt=new Dv(z,V,M,yt,$e),I=new Nv(z,Ce,Xt),tt=new yv(zt),et=new $1(R,C,Re,Ce,yt,tt),dt=new my(R,zt),gt=new K1,Q=new ny(Re),Et=new mv(R,C,mt,nt,p,l),pt=new ly(R,nt,Ce),Mt=new gy(z,$e,Ce,mt),j=new xv(z,Re,$e),st=new Pv(z,Re,$e),$e.programs=et.programs,R.capabilities=Ce,R.extensions=Re,R.properties=zt,R.renderLists=gt,R.shadowMap=pt,R.state=mt,R.info=$e}v!==Ei&&(N=new Fv(v,e.width,e.height,o,s,r));let rt=new mu(R,z);this.xr=rt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=Re.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Re.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(b){b===void 0||b===at||(at=b,this.setSize(lt,ft,!1))},this.getSize=function(b){return b.set(lt,ft)},this.setSize=function(b,D,Y=!0){if(rt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=b,ft=D,e.width=Math.floor(b*at),e.height=Math.floor(D*at),Y===!0&&(e.style.width=b+"px",e.style.height=D+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(lt*at,ft*at).floor()},this.setDrawingBufferSize=function(b,D,Y){lt=b,ft=D,at=Y,e.width=Math.floor(b*Y),e.height=Math.floor(D*Y),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(v===Ei){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ot)},this.getViewport=function(b){return b.copy(Lt)},this.setViewport=function(b,D,Y,G){b.isVector4?Lt.set(b.x,b.y,b.z,b.w):Lt.set(b,D,Y,G),mt.viewport(ot.copy(Lt).multiplyScalar(Bi()).round())},this.getScissor=function(b){return b.copy(ee)},this.setScissor=function(b,D,Y,G){b.isVector4?ee.set(b.x,b.y,b.z,b.w):ee.set(b,D,Y,G),mt.scissor(_t.copy(ee).multiplyScalar(Bi()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(b){mt.setScissorTest(Me=b)},this.setOpaqueSort=function(b){Ft=b},this.setTransparentSort=function(b){ne=b},this.getClearColor=function(b){return b.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,Y=!0){let G=0;if(b){let q=!1;if(F!==null){let xt=F.texture.format;q=g.has(xt)}if(q){let xt=F.texture.type,At=m.has(xt),vt=Et.getClearColor(),wt=Et.getClearAlpha(),Dt=vt.r,Ht=vt.g,le=vt.b;At?(y[0]=Dt,y[1]=Ht,y[2]=le,y[3]=wt,z.clearBufferuiv(z.COLOR,0,y)):(w[0]=Dt,w[1]=Ht,w[2]=le,w[3]=wt,z.clearBufferiv(z.COLOR,0,w))}else G|=z.COLOR_BUFFER_BIT}D&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),B=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),N!==null&&N.dispose(),Et.dispose(),gt.dispose(),Q.dispose(),Xt.dispose(),zt.dispose(),C.dispose(),nt.dispose(),V.dispose(),yt.dispose(),Mt.dispose(),et.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",ud),rt.removeEventListener("sessionend",dd),ys.stop()};function Jt(b){b.preventDefault(),jh("WebGLRenderer: Context Lost."),U=!0}function It(){jh("WebGLRenderer: Context Restored."),U=!1;let b=$e.autoReset,D=pt.enabled,Y=pt.autoUpdate,G=pt.needsUpdate,q=pt.type;kt(),$e.autoReset=b,pt.enabled=D,pt.autoUpdate=Y,pt.needsUpdate=G,pt.type=q}function bt(b){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function jt(b){let D=b.target;D.removeEventListener("dispose",jt),We(D)}function We(b){Ki(b),zt.remove(b)}function Ki(b){let D=zt.get(b).programs;D!==void 0&&(D.forEach(function(Y){et.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&et.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,Y,G,q,xt){D===null&&(D=yi);let At=q.isMesh&&q.matrixWorld.determinantAffine()<0,vt=Tm(b,D,Y,G,q);mt.setMaterial(G,At);let wt=Y.index,Dt=1;if(G.wireframe===!0){if(wt=V.getWireframeAttribute(Y),wt===void 0)return;Dt=2}let Ht=Y.drawRange,le=Y.attributes.position,Ct=Ht.start*Dt,se=(Ht.start+Ht.count)*Dt;xt!==null&&(Ct=Math.max(Ct,xt.start*Dt),se=Math.min(se,(xt.start+xt.count)*Dt)),wt!==null?(Ct=Math.max(Ct,0),se=Math.min(se,wt.count)):le!=null&&(Ct=Math.max(Ct,0),se=Math.min(se,le.count));let Oe=se-Ct;if(Oe<0||Oe===1/0)return;yt.setup(q,G,vt,Y,wt);let Te,be=j;if(wt!==null&&(Te=M.get(wt),be=st,be.setIndex(Te)),q.isMesh)G.wireframe===!0?(mt.setLineWidth(G.wireframeLinewidth*Bi()),be.setMode(z.LINES)):be.setMode(z.TRIANGLES);else if(q.isLine){let ci=G.linewidth;ci===void 0&&(ci=1),mt.setLineWidth(ci*Bi()),q.isLineSegments?be.setMode(z.LINES):q.isLineLoop?be.setMode(z.LINE_LOOP):be.setMode(z.LINE_STRIP)}else q.isPoints?be.setMode(z.POINTS):q.isSprite&&be.setMode(z.TRIANGLES);if(q.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))be.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ci=q._multiDrawStarts,Rt=q._multiDrawCounts,_i=q._multiDrawCount,pe=wt?M.get(wt).bytesPerElement:1,_s=zt.get(G).currentProgram.getUniforms();for(let hi=0;hi<_i;hi++)_s.setValue(z,"_gl_DrawID",hi),be.render(ci[hi]/pe,Rt[hi])}else if(q.isInstancedMesh)be.renderInstances(Ct,Oe,q.count);else if(Y.isInstancedBufferGeometry){let ci=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Rt=Math.min(Y.instanceCount,ci);be.renderInstances(Ct,Oe,Rt)}else be.render(Ct,Oe)};function hd(b,D,Y,G){B!==null&&b.isNodeMaterial&&B.setObject(G,b),Vt===!0&&tt.setState(b,Y,!1),b.transparent===!0&&b.side===Ti&&b.forceSinglePass===!1?(b.side=Ke,b.needsUpdate=!0,zr(b,D,G),b.side=ls,b.needsUpdate=!0,zr(b,D,G),b.side=Ti):zr(b,D,G)}this.compile=function(b,D,Y=null){Y===null&&(Y=b),B!==null&&B.renderStart(b,D,Y),T=Q.get(Y),T.init(D),E.push(T),Y.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),b!==Y&&b.traverseVisible(function(q){q.isLight&&q.layers.test(D.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),B!==null&&B.updateLights(T.state.lightsArray),xe=this.localClippingEnabled,Vt=tt.init(this.clippingPlanes,xe),Vt===!0&&tt.setGlobalState(this.clippingPlanes,D),B!==null&&pt.render(T.state.shadowsArray,Y,D);let G=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let At=0;At<xt.length;At++){let vt=xt[At];hd(vt,Y,D,q),G.add(vt)}else hd(xt,Y,D,q),G.add(xt)}),T=E.pop(),B!==null&&B.renderEnd(),G},this.compileAsync=function(b,D,Y=null){let G=this.compile(b,D,Y);return new Promise(q=>{function xt(){if(G.forEach(function(At){let wt=zt.get(At).currentProgram;(wt===void 0||wt.isReady())&&G.delete(At)}),G.size===0){q(b);return}setTimeout(xt,10)}Re.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Xc=null;function Sm(b){Xc&&Xc(b)}function ud(){ys.stop()}function dd(){ys.start()}let ys=new gp;ys.setAnimationLoop(Sm),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(b){Xc=b,rt.setAnimationLoop(b),b===null?ys.stop():ys.start()},rt.addEventListener("sessionstart",ud),rt.addEventListener("sessionend",dd),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(b,D);let Y=rt.enabled===!0&&rt.isPresenting===!0,G=N!==null&&(F===null||Y)&&N.begin(R,F);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(D),D=rt.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,D,F),T=Q.get(b,E.length),T.init(D),T.state.textureUnits=Xt.getTextureUnits(),E.push(T),oe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ot.setFromArrayCamera(D):Zt.setFromProjectionMatrix(oe,Gi,D.reversedDepth),xe=this.localClippingEnabled,Vt=tt.init(this.clippingPlanes,xe),A=gt.get(b,x.length),A.init(),x.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Yc(At,D,-1/0,R.sortObjects)}Yc(b,D,0,R.sortObjects),A.finish(),B!==null&&B.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(Ft,ne),li=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,li&&Et.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&tt.beginShadows();let q=T.state.shadowsArray;if(pt.render(q,b,D),Vt===!0&&tt.endShadows(),(G&&N.hasRenderPass())===!1){let At=A.opaque,vt=A.transmissive;if(T.setupLights(),D.isArrayCamera){let wt=D.cameras;if(vt.length>0)for(let Dt=0,Ht=wt.length;Dt<Ht;Dt++){let le=wt[Dt];pd(At,vt,b,le)}li&&Et.render(b);for(let Dt=0,Ht=wt.length;Dt<Ht;Dt++){let le=wt[Dt];fd(A,b,le,le.viewport)}}else vt.length>0&&pd(At,vt,b,D),li&&Et.render(b),fd(A,b,D)}F!==null&&P===0&&(Xt.updateMultisampleRenderTarget(F),Xt.updateRenderTargetMipmap(F)),G&&N.end(R),b.isScene===!0&&b.onAfterRender(R,b,D),yt.resetDefaultState(),O=-1,$=null,E.pop(),E.length>0?(T=E[E.length-1],Xt.setTextureUnits(T.state.textureUnits),Vt===!0&&tt.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,B!==null&&B.renderEnd()};function Yc(b,D,Y,G){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let At=D.isArrayCamera?Ot:Zt;if(!b.frustumCulled||b.intersectsFrustum(At)){G&&Ne.setFromMatrixPosition(b.matrixWorld).applyMatrix4(oe);let vt=nt.update(b),wt=b.material;wt.visible&&A.push(b,vt,wt,Y,Ne.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let At=D.isArrayCamera?Ot:Zt;if(!b.frustumCulled||b.intersectsFrustum(At)){let vt=nt.update(b),wt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ne.copy(b.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ne.copy(vt.boundingSphere.center)),Ne.applyMatrix4(b.matrixWorld).applyMatrix4(oe)),Array.isArray(wt)){let Dt=vt.groups;for(let Ht=0,le=Dt.length;Ht<le;Ht++){let Ct=Dt[Ht],se=wt[Ct.materialIndex];se&&se.visible&&A.push(b,vt,se,Y,Ne.z,Ct,D)}}else wt.visible&&A.push(b,vt,wt,Y,Ne.z,null,D)}}}let xt=b.children;for(let At=0,vt=xt.length;At<vt;At++)Yc(xt[At],D,Y,G)}function fd(b,D,Y,G){let{opaque:q,transmissive:xt,transparent:At}=b;T.setupLightsView(Y),Vt===!0&&tt.setGlobalState(R.clippingPlanes,Y),G&&mt.viewport(ot.copy(G)),q.length>0&&Ja(q,D,Y),xt.length>0&&Ja(xt,D,Y),At.length>0&&Ja(At,D,Y),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function pd(b,D,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Ct=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new bi(1,1,{generateMipmaps:!0,type:Ct?on:Ei,minFilter:Ls,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let xt=T.state.transmissionRenderTarget[G.id],At=G.viewport||ot;xt.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let vt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(Z),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),li&&Et.render(Y);let Ht=R.toneMapping;R.toneMapping=_n;let le=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),Vt===!0&&tt.setGlobalState(R.clippingPlanes,G),Ja(b,Y,G),Xt.updateMultisampleRenderTarget(xt),Xt.updateRenderTargetMipmap(xt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let se=0,Oe=D.length;se<Oe;se++){let Te=D[se],{object:be,geometry:ci,material:Rt,group:_i}=Te;if(Rt.side===Ti&&be.layers.test(G.layers)){let pe=Rt.side;Rt.side=Ke,Rt.needsUpdate=!0,md(be,Y,G,ci,Rt,_i),Rt.side=pe,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(Xt.updateMultisampleRenderTarget(xt),Xt.updateRenderTargetMipmap(xt))}R.setRenderTarget(vt,wt,Dt),R.setClearColor(Z,it),le!==void 0&&(G.viewport=le),R.toneMapping=Ht}function Ja(b,D,Y){let G=D.isScene===!0?D.overrideMaterial:null;for(let q=0,xt=b.length;q<xt;q++){let At=b[q],{object:vt,geometry:wt,group:Dt}=At,Ht=At.material;Ht.allowOverride===!0&&G!==null&&(Ht=G),vt.layers.test(Y.layers)&&md(vt,D,Y,wt,Ht,Dt)}}function md(b,D,Y,G,q,xt){B!==null&&q.isNodeMaterial&&B.setObject(b,q),b.onBeforeRender(R,D,Y,G,q,xt),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(R,D,Y,G,b,xt),q.transparent===!0&&q.side===Ti&&q.forceSinglePass===!1?(q.side=Ke,q.needsUpdate=!0,R.renderBufferDirect(Y,D,G,q,b,xt),q.side=ls,q.needsUpdate=!0,R.renderBufferDirect(Y,D,G,q,b,xt),q.side=Ti):R.renderBufferDirect(Y,D,G,q,b,xt),b.onAfterRender(R,D,Y,G,q,xt)}function gd(b){let D=0;for(let Y of b)Y.texture!==null&&D++;return D}function zr(b,D,Y){D.isScene!==!0&&(D=yi);let G=zt.get(b),q=T.state.lights,xt=T.state.shadowsArray,At=q.state.version,vt=et.getParameters(b,q.state,xt,D,Y,T.state.lightProbeGridArray),wt=et.getProgramCacheKey(vt),Dt=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let Ht=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=C.get(b.envMap||G.environment,Ht),G.envMapRotation=G.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Dt===void 0&&(b.addEventListener("dispose",jt),Dt=new Map,G.programs=Dt,G.programVariants=new Map);let le=Dt.get(wt);if(le!==void 0){if(G.currentProgram===le&&G.lightsStateVersion===At)return vd(b,vt),le}else vt.uniforms=et.getUniforms(b),B!==null&&b.isNodeMaterial&&B.build(b,Y,vt),b.onBeforeCompile(vt,R),le=et.acquireProgram(vt,wt),Dt.set(wt,le),G.uniforms=vt.uniforms;let Ct=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ct.clippingPlanes=tt.uniform),vd(b,vt),G.needsLights=Am(b),G.lightsStateVersion=At,G.needsLights&&(Ct.ambientLightColor.value=q.state.ambient,Ct.sunLights.value=q.state.sun,Ct.sunLightShadows.value=q.state.sunShadow,Ct.directionalLights.value=q.state.directional,Ct.directionalLightShadows.value=q.state.directionalShadow,Ct.spotLights.value=q.state.spot,Ct.spotLightShadows.value=q.state.spotShadow,Ct.rectAreaLights.value=q.state.rectArea,Ct.ltc_1.value=q.state.rectAreaLTC1,Ct.ltc_2.value=q.state.rectAreaLTC2,Ct.pointLights.value=q.state.point,Ct.pointLightShadows.value=q.state.pointShadow,Ct.hemisphereLights.value=q.state.hemi,Ct.sunShadowMatrix.value=q.state.sunShadowMatrix,Ct.sunShadowCascade.value=q.state.sunShadowCascade,Ct.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ct.spotLightMatrix.value=q.state.spotLightMatrix,Ct.spotLightMap.value=q.state.spotLightMap,Ct.pointShadowMatrix.value=q.state.pointShadowMatrix),G.numLightProbeGrids=gd(T.state.lightProbeGridArray),G.currentProgram=le,G.uniformsList=null,le}function wm(b,D,Y,G,q){let xt=zt.get(b),At=xt.currentProgram.id+","+G+","+q,vt=xt.programVariants.get(At);return vt===void 0?(vt=zr(b,D,Y),xt.programVariants.set(At,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=G,xt.toneMapping=q),vt}function xd(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=br.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function vd(b,D){let Y=zt.get(b);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function Tm(b,D,Y,G,q){D.isScene!==!0&&(D=yi),Xt.resetTextureUnits();let xt=D.fog,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,vt=F===null?R.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ce.workingColorSpace,wt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Dt=C.get(G.envMap||At,wt),Ht=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,le=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,Oe=!!Y.morphAttributes.color,Te=_n;G.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Te=R.toneMapping);let be=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ci=be!==void 0?be.length:0,Rt=zt.get(G),_i=T.state.lights;if(Vt===!0&&(xe===!0||b!==$)){let Ee=b===$&&G.id===O;tt.setState(G,b,Ee)}let pe=!1,_s=!1;G.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==_i.state.version||q.isBatchedMesh&&Rt.batching===!1||!q.isBatchedMesh&&Rt.batching===!0||q.isBatchedMesh&&Rt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Rt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Rt.instancing===!1||!q.isInstancedMesh&&Rt.instancing===!0||q.isSkinnedMesh&&Rt.skinning===!1||!q.isSkinnedMesh&&Rt.skinning===!0||q.isInstancedMesh&&Rt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Rt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Rt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Rt.instancingMorph===!1&&q.morphTexture!==null||Rt.envMap!==Dt||G.fog===!0&&Rt.fog!==xt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==tt.numPlanes||Rt.numIntersection!==tt.numIntersection)||Rt.vertexAlphas!==Ht||Rt.vertexTangents!==le||Rt.morphTargets!==Ct||Rt.morphNormals!==se||Rt.morphColors!==Oe||Rt.morphTargetsCount!==ci||Rt.numLightProbeGrids!==gd(T.state.lightProbeGridArray)?pe=!0:(Rt.outputColorSpace!==vt||Rt.toneMapping!==Te)&&(_s=!0):(pe=!0,Rt.__version=G.version);let hi=Rt.currentProgram;(pe===!0||_s===!0)&&(hi=_s===!0?wm(G,D,q,vt,Te):zr(G,D,q),B&&G.isNodeMaterial&&B.onUpdateProgram(G,hi,Rt));let Ka=!1,jn=!1,Ms=!1,ue=hi.getUniforms(),ei=Rt.uniforms;if(mt.useProgram(hi.program)&&(Ka=!0,jn=!0,Ms=!0),G.id!==O&&(O=G.id,jn=!0),Ka||$!==b){mt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ue.setValue(z,"projectionMatrix",b.projectionMatrix),ue.setValue(z,"viewMatrix",b.matrixWorldInverse);let Ze=ue.map.cameraPosition;Ze!==void 0&&Ze.setValue(z,de.setFromMatrixPosition(b.matrixWorld)),Ce.logarithmicDepthBuffer&&ue.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ue.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),$!==b&&($=b,jn=!0,Ms=!0)}if(Rt.needsLights&&(_i.state.sunShadowMap.length>0&&ue.setValue(z,"sunShadowMap",_i.state.sunShadowMap,Xt),_i.state.directionalShadowMap.length>0&&ue.setValue(z,"directionalShadowMap",_i.state.directionalShadowMap,Xt),_i.state.spotShadowMap.length>0&&ue.setValue(z,"spotShadowMap",_i.state.spotShadowMap,Xt),_i.state.pointShadowMap.length>0&&ue.setValue(z,"pointShadowMap",_i.state.pointShadowMap,Xt)),q.isSkinnedMesh){ue.setOptional(z,q,"bindMatrix"),ue.setOptional(z,q,"bindMatrixInverse");let Ee=q.skeleton;Ee&&(Ee.boneTexture===null&&Ee.computeBoneTexture(),ue.setValue(z,"boneTexture",Ee.boneTexture,Xt))}q.isBatchedMesh&&(ue.setOptional(z,q,"batchingTexture"),ue.setValue(z,"batchingTexture",q._matricesTexture,Xt),ue.setOptional(z,q,"batchingIdTexture"),ue.setValue(z,"batchingIdTexture",q._indirectTexture,Xt),ue.setOptional(z,q,"batchingColorTexture"),q._colorsTexture!==null&&ue.setValue(z,"batchingColorTexture",q._colorsTexture,Xt));let ji=Y.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&I.update(q,Y,hi),(jn||Rt.receiveShadow!==q.receiveShadow)&&(Rt.receiveShadow=q.receiveShadow,ue.setValue(z,"receiveShadow",q.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null&&(ei.envMapIntensity.value=D.environmentIntensity),ei.dfgLUT!==void 0&&(ei.dfgLUT.value=vy()),jn){if(ue.setValue(z,"toneMappingExposure",R.toneMappingExposure),Rt.needsLights&&Em(ei,Ms),xt&&G.fog===!0&&dt.refreshFogUniforms(ei,xt),dt.refreshMaterialUniforms(ei,G,at,ft,T.state.transmissionRenderTarget[b.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ee=S,Ze=0;for(let dn of T.state.lightProbeGridArray)dn.texture!==null&&(Ee.textures[Ze]=dn.texture,Ee.min[Ze]=dn.boundingBox.min,Ee.max[Ze]=dn.boundingBox.max,Ee.resolution[Ze]=dn.resolution,Ee.intensity[Ze]=dn.intensity,Ze++);for(let dn in Ee)Ee[dn].length=Ze;ei.probesSH.value=Ee.textures,ei.probesMin.value=Ee.min,ei.probesMax.value=Ee.max,ei.probesResolution.value=Ee.resolution,ei.probesIntensity.value=Ee.intensity}br.upload(z,xd(Rt),ei,Xt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(br.upload(z,xd(Rt),ei,Xt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ue.setValue(z,"center",q.center),ue.setValue(z,"modelViewMatrix",q.modelViewMatrix),ue.setValue(z,"normalMatrix",q.normalMatrix),ue.setValue(z,"modelMatrix",q.matrixWorld),G.uniformsGroups!==void 0){let Ee=G.uniformsGroups;for(let Ze=0,dn=Ee.length;Ze<dn;Ze++){let _d=Ee[Ze];Mt.update(_d,hi),Mt.bind(_d,hi)}}return hi}function Em(b,D){b.ambientLightColor.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Am(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(b,D,Y){let G=zt.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),zt.get(b.texture).__webglTexture=D,zt.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let Y=zt.get(b);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,Y=0){F=b,J=D,P=Y;let G=null,q=!1,xt=!1;if(b){let vt=zt.get(b);if(vt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,vt.__webglFramebuffer),ot.copy(b.viewport),_t.copy(b.scissor),Nt=b.scissorTest,mt.viewport(ot),mt.scissor(_t),mt.setScissorTest(Nt),O=-1;return}else if(vt.__webglFramebuffer===void 0)Xt.setupRenderTarget(b);else if(vt.__hasExternalTextures)Xt.rebindTextures(b,zt.get(b.texture).__webglTexture,zt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ht=b.depthTexture;if(vt.__boundDepthTexture!==Ht){if(Ht!==null&&zt.has(Ht)&&(b.width!==Ht.image.width||b.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(b)}}let wt=b.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(xt=!0);let Dt=zt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Dt[D])?G=Dt[D][Y]:G=Dt[D],q=!0):b.samples>0&&Xt.useMultisampledRTT(b)===!1?G=zt.get(b).__webglMultisampledFramebuffer:Array.isArray(Dt)?G=Dt[Y]:G=Dt,ot.copy(b.viewport),_t.copy(b.scissor),Nt=b.scissorTest}else ot.copy(Lt).multiplyScalar(at).round(),_t.copy(ee).multiplyScalar(at).round(),Nt=Me;if(Y!==0&&(G=L),mt.bindFramebuffer(z.FRAMEBUFFER,G)&&mt.drawBuffers(b,G),mt.viewport(ot),mt.scissor(_t),mt.setScissorTest(Nt),q){let vt=zt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+D,vt.__webglTexture,Y)}else if(xt){let vt=D;for(let wt=0;wt<b.textures.length;wt++){let Dt=zt.get(b.textures[wt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+wt,Dt.__webglTexture,Y,vt)}}else if(b!==null&&Y!==0){let vt=zt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,vt.__webglTexture,Y)}O=-1};function yd(b){let D=zt.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=Ce.textureFormatReadable(b.format),D.__typeReadable=Ce.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,Y,G,q,xt,At,vt=0){if(!(b&&b.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt){let Dt=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,wt);try{let Ht=b.textures[vt],le=Ht.format,Ct=Ht.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+vt);let se=yd(Ht);if(se.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-G&&Y>=0&&Y<=b.height-q&&z.readPixels(D,Y,G,q,ct.convert(le),ct.convert(Ct),xt)}finally{mt.bindFramebuffer(z.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(b,D,Y,G,q,xt,At,vt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&At!==void 0&&(wt=wt[At]),Array.isArray(wt)&&(wt=wt[0]),wt)if(D>=0&&D<=b.width-G&&Y>=0&&Y<=b.height-q){let Dt=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,wt);let Ht=b.textures[vt],le=Ht.format,Ct=Ht.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+vt);let se=yd(Ht);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.bufferData(z.PIXEL_PACK_BUFFER,xt.byteLength,z.STREAM_READ),z.readPixels(D,Y,G,q,ct.convert(le),ct.convert(Ct),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);let Te=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Hf(z,Te,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,xt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Oe),z.deleteSync(Te),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,Y=0){let G=Math.pow(2,-Y),q=Math.floor(b.image.width*G),xt=Math.floor(b.image.height*G),At=D!==null?D.x:0,vt=D!==null?D.y:0;Xt.setTexture2D(b,0),mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,At,vt,q,xt),mt.unbindTexture()},this.copyTextureToTexture=function(b,D,Y=null,G=null,q=0,xt=0){let At,vt,wt,Dt,Ht,le,Ct,se,Oe,Te=b.isCompressedTexture?b.mipmaps[xt]:b.image;if(Y!==null)At=Y.max.x-Y.min.x,vt=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Dt=Y.min.x,Ht=Y.min.y,le=Y.isBox3?Y.min.z:0;else{let ue=Math.pow(2,-q);At=Math.floor(b.width*ue),vt=Math.floor(b.height*ue),b.isDataArrayTexture?wt=Te.depth:b.isData3DTexture?wt=Math.floor(Te.depth*ue):wt=1,Dt=0,Ht=0,le=0}G!==null?(Ct=G.x,se=G.y,Oe=G.z):(Ct=0,se=0,Oe=0);let be=ct.convert(D.format),ci=ct.convert(D.type),Rt;D.isData3DTexture?(Xt.setTexture3D(D,0),Rt=z.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Xt.setTexture2DArray(D,0),Rt=z.TEXTURE_2D_ARRAY):(Xt.setTexture2D(D,0),Rt=z.TEXTURE_2D),mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,D.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,D.unpackAlignment);let _i=mt.getParameter(z.UNPACK_ROW_LENGTH),pe=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),_s=mt.getParameter(z.UNPACK_SKIP_PIXELS),hi=mt.getParameter(z.UNPACK_SKIP_ROWS),Ka=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,Te.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Te.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Dt),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Ht),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,le);let jn=b.isDataArrayTexture||b.isData3DTexture,Ms=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let ue=zt.get(b),ei=zt.get(D),ji=zt.get(ue.__renderTarget),Ee=zt.get(ei.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,ji.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ze=0;Ze<wt;Ze++)jn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.get(b).__webglTexture,q,le+Ze),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,zt.get(D).__webglTexture,xt,Oe+Ze)),z.blitFramebuffer(Dt,Ht,Dt+At,Ht+vt,Ct,se,Ct+At,se+vt,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||zt.has(b)){let ue=zt.get(b),ei=zt.get(D);mt.bindFramebuffer(z.READ_FRAMEBUFFER,k),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let ji=0;ji<wt;ji++)jn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ue.__webglTexture,q,le+ji):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ue.__webglTexture,q),Ms?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ei.__webglTexture,xt,Oe+ji):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ei.__webglTexture,xt),q!==0?z.blitFramebuffer(Dt,Ht,Dt+At,Ht+vt,Ct,se,Ct+At,se+vt,z.COLOR_BUFFER_BIT,z.NEAREST):Ms?z.copyTexSubImage3D(Rt,xt,Ct,se,Oe+ji,Dt,Ht,At,vt):z.copyTexSubImage2D(Rt,xt,Ct,se,Dt,Ht,At,vt);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ms?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Rt,xt,Ct,se,Oe,At,vt,wt,be,ci,Te.data):D.isCompressedArrayTexture?z.compressedTexSubImage3D(Rt,xt,Ct,se,Oe,Te.width,Te.height,wt,be,Te.data):z.texSubImage3D(Rt,xt,Ct,se,Oe,At,vt,wt,be,ci,Te):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,xt,Ct,se,At,vt,be,ci,Te.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,xt,Ct,se,Te.width,Te.height,be,Te.data):z.texSubImage2D(z.TEXTURE_2D,xt,Ct,se,At,vt,be,ci,Te);mt.pixelStorei(z.UNPACK_ROW_LENGTH,_i),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,_s),mt.pixelStorei(z.UNPACK_SKIP_ROWS,hi),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ka),xt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&z.generateMipmap(Rt),mt.unbindTexture()},this.initRenderTarget=function(b){zt.get(b).__webglFramebuffer===void 0&&Xt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Xt.setTextureCube(b,0):b.isData3DTexture?Xt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Xt.setTexture2DArray(b,0):Xt.setTexture2D(b,0),mt.unbindTexture()},this.resetState=function(){J=0,P=0,F=null,mt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Ri={},xu={},yy=typeof me>"u"?{}:me,Ap=n=>`assets/${n}?v=${yy[n]||0}`;async function _y(n){let[t,e]=await Promise.all([fetch(Ap(n+".json")).then(i=>i.json()),fetch(Ap(n+".bin")).then(i=>i.arrayBuffer())]);return t.buf=e,Ri[n]=t}var Na=n=>xu[n]||=_y(n).catch(t=>{throw delete xu[n],t}),gu={pos:[Int16Array,3],nor:[Int8Array,3],sn:[Int8Array,3],zone:[Uint8Array,1],ao:[Uint8Array,1],jo:[Uint8Array,4],we:[Uint8Array,4],reg:[Uint8Array,1]};function Kl(n,t){let e=Ri[n],i=e.pieces[t];if(!i)return null;if(i.d)return i.d;let s={n:i.n,meta:i,scale:1/(e.scale||16e3)};for(let r in gu)i[r]!==void 0&&(s[r]=new gu[r][0](e.buf,i[r],i.n*gu[r][1]));return s.idx=new Uint16Array(e.buf,i.idx,i.i),i.d=s}var My=new fa,vu=(n,t=!0)=>xu[n]||=My.loadAsync(n).then(e=>(e.colorSpace=t?ni:ln,e));var yu={neve:{t:"neve",s:5,c:[.93,.96,1]},ghiaccio:{t:"ghiaccio",s:6,c:[.62,.82,.95]},lastricato:{t:"ciottoli",s:3.2,c:[.62,.6,.62]},pietra:{t:"pietra",s:3,c:[.66,.64,.66]},intonaco:{t:"intonaco",s:4,c:[.92,.8,.6]},rosso:{t:"intonaco",s:4,c:[.72,.27,.2]},verde:{t:"intonaco",s:4,c:[.36,.55,.45]},crema:{t:"intonaco",s:4,c:[.95,.9,.78]},mattoni:{t:"mattoni",s:2.4,c:[.74,.36,.27]},legno:{t:"legno",s:2.4,c:[.62,.42,.26]},legnoscuro:{t:"legno",s:2.4,c:[.33,.2,.13]},tegole:{t:"tegole",s:2.6,c:[.7,.3,.22]},cemento:{t:"cemento",s:5,c:[.74,.71,.66]},lamiera:{t:"lamiera",s:2.4,c:[.6,.66,.68]},lamierablu:{t:"lamiera",s:2.4,c:[.2,.42,.58]},rosa:{t:"intonaco",s:4,c:[.93,.58,.48]},giallo:{t:"intonaco",s:4,c:[.96,.76,.38]},celeste:{t:"intonaco",s:4,c:[.5,.74,.8]},piastrelle:{t:"piastrelle",s:2,c:[.86,.78,.66]},asse:{t:"legno",s:2,c:[.78,.62,.44]}},by={abete:[.5,3,.5],alberone:[1,9,1],lampione:[.24,3.4,.24],panchina:[1.7,.5,.6],botte:[.8,1,.8],cassa:[1.2,1.2,1.2],regalo:[1,.9,1],pupazzo:[1,1.7,1],slitta:[1.8,1.2,3.6],bancarella:[2.6,1.05,1.2],roccia:[1.5,1.1,1.4],legnaia:[2.4,1.2,.9],staccionata:[2.4,1,.12],camino:[.9,1.6,.9],tavolo:[2.4,.9,1],scaffale:[2.6,2.3,.7],pozzo:[1.9,1,1.9],container:[6.1,2.6,2.44],bidone:[.62,.92,.62],pallet:[1.2,.5,1.2],palma:[.4,4,.4],bitta:[.5,.55,.5],peschereccio:[3.4,1,9],cabina:[2,2.4,2.2],ombrellone:[.1,2.2,.1],muletto:[1.3,1.9,2.5],vaso:[.7,.8,.7],faro:[4.6,14,4.6]},jl=class{constructor(t,e,i,s){Object.assign(this,{id:t,name:e,half:i,env:s,boxes:[],ramps:[],props:[],lights:[],spawns:[],medkits:[],wires:[]})}box(t,e,i,s,r,a,o,l={}){return this.boxes.push({a:[Math.min(t,s),Math.min(e,r),Math.min(i,a)],b:[Math.max(t,s),Math.max(e,r),Math.max(i,a)],mat:o,solid:l.solid!==!1,draw:l.draw!==!1&&!!o,ice:o==="ghiaccio"}),this}deco(...t){return this.box(...t,{solid:!1})}clip(...t){return this.box(...t,null)}ramp(t,e,i,s,r,a,o,l,c={}){return this.ramps.push({a:[Math.min(t,s),e,Math.min(i,a)],b:[Math.max(t,s),r,Math.max(i,a)],dir:o,mat:l,stairs:!!c.stairs,solid:c.solid!==!1}),this}prop(t,e,i,s,r=0,a=1,o=null,l=!0){this.props.push({t,p:[e,i,s],r,s:a,col:o});let c=by[t];if(!c||!l)return this;let h=Math.round(r/90)%2,d=(h?c[2]:c[0])*a/2,u=(h?c[0]:c[2])*a/2;if(this.clip(e-d,i,s-u,e+d,i+c[1]*a,s+u),t==="bancarella"){let f=(h?.75:1.45)*a,p=(h?1.45:.75)*a;this.clip(e-f,i+2.25*a,s-p,e+f,i+2.4*a,s+p)}return this}light(t,e,i,s=[1,.62,.28],r=60,a=.15){return this.lights.push({p:[t,e,i],c:s,w:r,r:a}),this}lamp(t,e,i,s=0){return this.prop("lampione",t,e,i,s).light(t,e+2.95,i,void 0,75,.2)}spawn(...t){return this.spawns.push(t),this}medkit(...t){return this.medkits.push(t),this}wall(t,e,i,s,r,a,o,l,c=[],h=null){let d=(f,p,v,g,m=l,y=o,w)=>{p-f>.01&&g-v>.01&&(t==="x"?this.box(f,v,e-y/2,p,g,e+y/2,m,w):this.box(e-y/2,v,f,e+y/2,g,p,m,w))},u=i;for(let[f,p,v,g]of[...c].sort((m,y)=>m[0]-y[0])){if(d(u,f-p/2,r,a),d(f-p/2,f+p/2,r,r+v),d(f-p/2,f+p/2,r+g,a),h){let m={solid:!1},y=o+.1;d(f-p/2-.12,f-p/2,r+v,r+g+.14,h,y,m),d(f+p/2,f+p/2+.12,r+v,r+g+.14,h,y,m),d(f-p/2,f+p/2,r+g,r+g+.14,h,y,m),v>0&&d(f-p/2-.18,f+p/2+.18,r+v-.1,r+v+.02,h,o+.26,m)}u=f+p/2}return d(u,s,r,a),this}house(t,e,i,s,r,a,o,l,c={}){let d={d:[1.7,0,2.45],w:[1.5,1,2.25],g:[3.2,0,3.1],b:[2.4,.95,2.4]},u=f=>(f||[]).map(([p,v,g=0])=>[v,d[p][0],d[p][1]+g,d[p][2]+g]);if(a.forEach((f,p)=>{let v=p*r,g=v+r;this.wall("x",e+.3/2,t,i,v,g,.3,o,u(f.n),l).wall("x",s-.3/2,t,i,v,g,.3,o,u(f.s),l).wall("z",t+.3/2,e+.3,s-.3,v,g,.3,o,u(f.w),l).wall("z",i-.3/2,e+.3,s-.3,v,g,.3,o,u(f.e),l)}),this.box(t+.3,0,e+.3,i-.3,.06,s-.3,c.floor||"legno"),l)for(let[f,p]of[[t,e],[i,e],[t,s],[i,s]])this.deco(f-.12,0,p-.12,f+.12,a.length*r-.01,p+.12,l);if(l)for(let f=1;f<=a.length;f++){let p=f*r;this.deco(t-.06,p-.22,e-.06,i+.06,p-.03,e+.02,l).deco(t-.06,p-.22,s-.02,i+.06,p-.03,s+.06,l).deco(t-.06,p-.22,e+.02,t+.02,p-.03,s-.02,l).deco(i-.02,p-.22,e+.02,i+.06,p-.03,s-.02,l)}return this}slab(t,e,i,s,r,a,o,l){if(!l)return this.box(t,r-a,e,i,r,s,o);let[c,h,d,u]=l;return h>e&&this.box(t,r-a,e,i,r,h,o),u<s&&this.box(t,r-a,u,i,r,s,o),c>t&&this.box(t,r-a,Math.max(h,e),c,r,Math.min(u,s),o),d<i&&this.box(d,r-a,Math.max(h,e),i,r,Math.min(u,s),o),this}gable(t,e,i,s,r,a,o,l,c=.5){if(o==="x"){let d=(e+s)/2;return this.ramp(t-c,r,e-c,i+c,r+a,d,"+z",l).ramp(t-c,r,d,i+c,r+a,s+c,"-z",l)}let h=(t+i)/2;return this.ramp(t-c,r,e-c,h,r+a,s+c,"+x",l).ramp(h,r,e-c,i+c,r+a,s+c,"-x",l)}rail(t,e,i,s,r,a="legnoscuro",o=.95){let l=Math.max(1,Math.round((s-i)/1.6)),c=(h,d,u,f,p,v)=>t==="x"?this.box(h,u,e-p,d,f,e+p,a,{solid:v}):this.box(e-p,u,h,e+p,f,d,a,{solid:v});c(i,s,r+o-.1,r+o,.07,!1),c(i,s,r+o*.45,r+o*.45+.08,.035,!1);for(let h=0;h<=l;h++){let d=i+(s-i-.12)*h/l;c(d,d+.12,r,r+o,.06,!1)}return t==="x"?this.clip(i,r,e-.08,s,r+o,e+.08):this.clip(e-.08,r,i,e+.08,r+o,s),this}bounds(t=40){let e=this.half;return this.clip(-e-3,-2,-e-3,e+3,t,-e).clip(-e-3,-2,e,e+3,t,e+3).clip(-e-3,-2,-e,-e,t,e).clip(e,-2,-e,e+3,t,e)}};function Sy(){let n=new jl("borgo","Borgo di Natale",28,{sky:"notte",fog:[2372700,.0105],sun:{dir:[-.45,.62,-.55],c:[.55,.7,1],w:1.05},amb:[.16,.23,.46],weather:"neve",apron:{t:"neve",s:5,c:4873356,rects:[[-200,-200,200,-28],[-200,28,200,200],[-200,-28,-28,28],[28,-28,200,28]]}});n.box(-28,-1,-28,28,0,28,"neve").bounds(),n.box(-11,0,-11,11,.05,11,"lastricato").box(-2.4,0,-16,2.4,.04,-11,"lastricato").box(-2.2,0,11,2.2,.04,17,"lastricato").box(11,0,-2,26,.04,2,"lastricato").box(-14.5,0,-2,-11,.04,2,"lastricato");for(let e of[-1,1]){n.box(-28,0,e*28,28,4.2,e*27.2,"pietra").box(e*28,0,-27.2,e*27.2,4.2,27.2,"pietra");for(let i=-27;i<28;i+=2.4)n.deco(i,4.2,e*28,i+1.3,4.9,e*27.3,"pietra").deco(i-.04,4.9,e*28.05,i+1.34,5.02,e*27.24,"neve").deco(e*28,4.2,i,e*27.3,4.9,i+1.3,"pietra").deco(e*28.05,4.9,i-.04,e*27.24,5.02,i+1.34,"neve")}n.house(-25,-25,-13,-15,3.2,[{s:[["d",-19],["w",-23],["w",-15.2]],e:[["d",-20]],n:[["w",-15.5]]},{e:[["d",-17.6]],s:[["w",-22.4],["w",-19],["w",-15.4]],w:[["w",-20]]}],"intonaco","legnoscuro"),n.slab(-24.7,-24.7,-13.3,-15.3,3.2,.22,"legno",[-23.6,-24.7,-18.6,-23.1]).ramp(-23.6,.06,-24.7,-18.6,3.2,-23.1,"+x","legnoscuro",{stairs:1}).rail("x",-23.05,-23.6,-18.7,3.2),n.slab(-24.7,-24.7,-13.3,-15.3,6.4,.22,"legnoscuro").gable(-25,-25,-13,-15,6.4,3.3,"x","neve").prop("camino",-22,7.6,-18.5,0,1,null,!1),n.prop("tavolo",-16,.06,-17.4,90).prop("scaffale",-24.2,.06,-18.5,90).prop("botte",-14.2,.06,-23.8).prop("cassa",-23.9,3.2,-16.3,0,.9).prop("tavolo",-15.6,3.2,-23.8,0).light(-19,2.6,-19.5,void 0,70).light(-18,5.8,-19.5,void 0,70),n.box(-13,2.95,-19.3,12,3.2,-16,"legno");for(let e of[-9,-4.2,4.2,9])n.box(e-.3,0,-19.1,e+.3,2.95,-18.5,"legnoscuro").box(e-.3,0,-16.8,e+.3,2.95,-16.2,"legnoscuro");n.rail("x",-19.2,-13,12,3.2).rail("x",-16.08,-13,-1.5,3.2).rail("x",-16.08,1.5,12,3.2).ramp(-1.5,.04,-16,1.5,3.2,-10.8,"-z","pietra",{stairs:1}),n.box(-6.5,3.2,-18.1,-5.3,4.3,-17.1,"legnoscuro").box(5.2,3.2,-18.1,6.4,4.3,-17.1,"legnoscuro"),n.house(12,-25,25,-13,3.2,[{s:[["d",15.2],["w",18.6]],w:[["d",-21.5]],e:[["w",-19]],n:[["w",18.5]]}],"rosso","legnoscuro").slab(12.3,-24.7,24.7,-13.3,3.2,.22,"legno").box(12,3.2,-25,25,4.1,-24.6,"rosso").box(24.6,3.2,-24.6,25,4.1,-13,"rosso").box(12,3.2,-24.6,12.4,4.1,-19.4,"rosso").box(12,3.2,-15.9,12.4,4.1,-13.4,"rosso").box(12,3.2,-13.4,20.8,4.1,-13,"rosso").box(23.2,3.2,-13.4,24.6,4.1,-13,"rosso");for(let e of[[11.95,-25.05,25.05,-24.55],[24.55,-24.55,25.05,-12.95],[11.95,-13.45,20.8,-12.95]])n.deco(e[0],4.1,e[1],e[2],4.2,e[3],"neve");n.ramp(20.8,0,-13,23.2,3.2,-7.6,"-z","pietra",{stairs:1}).box(16.6,3.2,-20,19.8,4.4,-18.8,"legno").deco(16.5,4.4,-20.1,19.9,4.5,-18.7,"neve").prop("camino",23.4,3.2,-23.4).prop("cassa",14,3.2,-23.4).prop("cassa",23.6,3.2,-15,0,.9),n.prop("scaffale",18,.06,-24.2).prop("tavolo",18,.06,-18).prop("regalo",22,.06,-23,0,1,["#c8303a","#f3d27a"]).prop("regalo",23.5,.06,-21.6,0,.8,["#2e7d5b","#f2f0e8"]).light(18.5,2.6,-19,void 0,80).light(18,5.5,-16,void 0,30),n.house(-25,13,-13,25,3.2,[{n:[["d",-19],["w",-22.8],["w",-15.2]],e:[["d",19],["w",15.6],["w",22.4]]},{n:[["d",-19],["w",-22.8],["w",-15.2]],e:[["w",16],["w",21.5]],s:[["w",-15.5]]}],"verde","legnoscuro"),n.slab(-24.7,13.3,-13.3,24.7,3.2,.22,"legno",[-23.6,23.1,-18.6,24.7]).ramp(-23.6,.06,23.1,-18.6,3.2,24.7,"+x","legnoscuro",{stairs:1}).rail("x",23.05,-23.6,-18.7,3.2).slab(-24.7,13.3,-13.3,24.7,6.4,.22,"legnoscuro").gable(-25,13,-13,25,6.4,3.6,"z","neve").prop("camino",-22.4,7.4,21,0,1,null,!1),n.box(-23.5,2.98,11.2,-14.5,3.2,13,"legno").rail("x",11.3,-23.5,-14.5,3.2).rail("z",-23.42,11.3,13,3.2).rail("z",-14.58,11.3,13,3.2);for(let e of[-23.2,-19-1.6,-19+1.6,-14.8])n.box(e-.12,0,11.3,e+.12,2.98,11.54,"legnoscuro");n.prop("tavolo",-21.5,.06,17).prop("tavolo",-17,.06,21.4).prop("botte",-24,.06,14.2).prop("botte",-23.1,.06,14.1).prop("cassa",-14.2,3.2,18.8,0,1).prop("scaffale",-24.2,3.2,17,90).light(-19,2.6,18.5,void 0,80).light(-18,5.8,18.5,void 0,70),n.house(12,12,25,25,5.6,[{n:[["g",16.2],["b",22.4,2.8]],w:[["g",18.5]],e:[["w",15,2.8],["w",21,2.8]]}],"mattoni","legnoscuro",{floor:"lastricato"}).box(20.4,2.55,12.3,24.7,2.8,24.7,"legno").ramp(15.2,.06,23,20.4,2.8,24.7,"+x","legnoscuro",{stairs:1}).rail("z",20.45,12.3,22.9,2.8).box(20.5,0,17.8,20.9,2.55,18.2,"legnoscuro").box(20.5,0,12.5,20.9,2.55,12.9,"legnoscuro"),n.slab(12.3,12.3,24.7,24.7,5.6,.22,"legnoscuro").gable(12,12,25,25,5.6,3.4,"z","neve").prop("tavolo",16,.06,17.4).prop("tavolo",16,.06,20.4).prop("regalo",16.4,.96,17.4,0,.5,["#d9a02b","#b3202c"]).prop("regalo",15.4,.96,20.4,0,.45,["#3a6ea5","#f3f0e6"]).prop("scaffale",24.1,.06,15,90).prop("scaffale",24.1,.06,19,90).prop("regalo",13.2,.06,24,0,1.1,["#b3202c","#f3f0e6"]).prop("regalo",13.1,.06,22.7,0,.8,["#2e7d5b","#d9a02b"]).prop("cassa",23.8,2.8,23.6).prop("regalo",23.9,2.8,14,0,.9,["#3a6ea5","#d9a02b"]).light(16.5,4.4,18.5,void 0,150,.3).light(22.6,2.1,17,void 0,45).light(22.6,5,20,void 0,60),n.box(-2.7,.05,-2.7,2.7,.45,2.7,"pietra").box(-1.9,.45,-1.9,1.9,.85,1.9,"pietra").prop("alberone",0,.85,0).light(2.6,2.2,2.6,[1,.75,.4],45,.3).light(-2.6,2.2,-2.6,[1,.75,.4],45,.3).light(0,7.5,3.4,[1,.7,.4],40,.3).light(0,7.5,-3.4,[1,.7,.4],40,.3);let t=[["#b3202c","#f3f0e6"],["#2e7d5b","#d9a02b"],["#d9a02b","#b3202c"],["#3a6ea5","#f3f0e6"]];[[2.1,1],[-2.2,.6],[.8,-2.25],[-1,2.2]].forEach(([e,i],s)=>n.prop("regalo",e,.45,i,20*s,.6,t[s])),[[-7.4,-5.6,90,"#b3202c"],[7.4,-5.6,90,"#2e7d5b"],[-7.4,5.6,90,"#d08a1e"],[7.4,5.6,90,"#2f5d8c"]].forEach(([e,i,s,r])=>n.prop("bancarella",e,.05,i,s,1,[r,"#f3ead8"]).light(e,1.95,i,void 0,28,.1)),[[-10.4,-10.4],[10.4,-10.4],[-10.4,10.4],[10.4,10.4],[13,-3],[-13.4,3],[3.4,18.4],[-3.4,18.4],[26,6],[-26.4,-10]].forEach(([e,i])=>n.lamp(e,0,i)),n.prop("panchina",-4.6,.05,9.6).prop("panchina",4.6,.05,9.6).prop("panchina",-4.6,.05,-9.2,180).prop("panchina",4.6,.05,-9.2,180).prop("botte",9.6,.05,-3).prop("botte",-9.7,.05,-3.1).prop("cassa",9.8,.05,9).prop("cassa",-9.7,.05,8.8),n.wires.push([[-10.4,3.2,-10.4],[0,8.3,0]],[[10.4,3.2,-10.4],[0,8.3,0]],[[-10.4,3.2,10.4],[0,8.3,0]],[[10.4,3.2,10.4],[0,8.3,0]],[[-10.4,3.2,10.4],[-3.4,3.2,18.4]],[[10.4,3.2,10.4],[3.4,3.2,18.4]],[[-13,5.6,-17.6],[12,4.4,-17.6]]),n.box(-7.5,0,19,7.5,1.2,27.2,"pietra").deco(-7.5,1.2,19.5,7.5,1.26,27.2,"neve").ramp(-2.2,0,16.6,2.2,1.2,19,"+z","pietra",{stairs:1}).box(-7.5,1.2,19,-2.4,2.1,19.4,"pietra").box(2.4,1.2,19,7.5,2.1,19.4,"pietra").deco(-7.5,2.1,18.95,-2.4,2.2,19.45,"neve").deco(2.4,2.1,18.95,7.5,2.2,19.45,"neve").prop("slitta",0,1.26,23.2,90).prop("regalo",-5.6,1.26,25.6,0,1.2,t[0]).prop("regalo",-4.2,1.26,26.2,0,.8,t[2]).prop("regalo",5.4,1.26,25.8,0,1.1,t[1]).prop("regalo",5.5,2.25,25.8,15,.7,t[3]).light(0,3.4,25.5,void 0,60).ramp(-10.2,0,24.6,-7.5,1.2,27.2,"+x","neve").ramp(7.5,0,24.6,10.2,1.2,27.2,"-x","neve"),n.box(-26,0,-8,-15,.03,7,"ghiaccio").prop("pupazzo",-20.5,.03,-.4,90).box(-18,0,4.4,-15.6,1.1,5.4,"neve").box(-25.6,0,-4.6,-23,1.1,-3.6,"neve").box(-17.8,0,-6.4,-16.8,1.1,-3.6,"neve").prop("abete",-26,0,8.8,20,1.1).prop("abete",-26.2,0,-12.4,70,1).prop("abete",-14.8,0,-11.6,0,.9).prop("roccia",-23.6,0,8.8,30).prop("staccionata",-16.6,0,7.7).prop("staccionata",-20,0,7.7).prop("cassa",-23.4,0,3.2,0,1).prop("abete",-15.6,0,9.6,0,.85),n.prop("abete",17,0,-4.4,0,1.2).prop("abete",25.4,0,-5,40,1.05).prop("abete",19,0,5.4,80,1.15).prop("abete",25.6,0,9.6,10,1.1).prop("abete",14,0,8,60,.9).prop("legnaia",22,0,4.4).prop("roccia",16.4,0,3.8,10,1).prop("roccia",23.4,0,-3.6,80,1.1).prop("cassa",25.8,0,-9.6).prop("cassa",25.8,1.2,-9.6,0,.85).prop("pozzo",20.4,.04,0).prop("pupazzo",14.8,0,-8.8,200,1).box(13,0,-7.2,16,1.05,-6.4,"neve"),[[-34,-40,1.2],[-14,-44,1.6],[8,-42,1.3],[30,-41,1.5],[44,-20,1.4],[43,6,1.7],[41,30,1.3],[18,43,1.5],[-8,42,1.3],[-31,41,1.6],[-44,18,1.4],[-43,-8,1.5]].forEach(([e,i,s],r)=>n.prop("monte",e*1.75,-2,i*1.75,r*77,s*1.5,null,!1)),[[-20,-33,0],[2,-34,1],[21,-33,2],[34,-14,1],[34,12,0],[33,26,2],[10,34,0],[-14,34,2],[-34,20,1],[-34,-2,0],[-33,-20,2]].forEach(([e,i,s],r)=>n.prop("casetta",e,0,i,[0,0,0,270,270,270,180,180,90,90,90][r],1.15,[["#a5423a","#cfa14a","#4d7565"][s],"#3a2618"],!1));for(let e=0;e<26;e++){let i=e/26*6.283+.1,s=41+e*37%9;n.prop("abete",Math.cos(i)*s,0,Math.sin(i)*s,e*50,1.6+e%3*.4,null,!1)}return[[-20,0,-12.5],[-23,.06,-20.5],[-16,3.2,-19],[0,3.2,-18],[18,3.2,-22],[22,.06,-16],[25.5,0,0],[15,0,-1],[22,.06,22],[22.5,2.8,16],[0,1.26,21],[-10,0,21],[-19,.06,21.6],[-17,3.2,15.5],[-25,0,6],[-14,0,8.6],[8.8,0,14.5],[0,0,-24],[-9,0,-23],[9,0,-23]].forEach(e=>n.spawn(...e)),[[-19,3.2,-17],[18,3.2,-16],[22.5,2.8,22],[-20.5,3.2,20],[0,.04,14.5],[-20.5,.03,2.4],[20.4,0,2.6],[0,0,-21.5]].forEach(e=>n.medkit(...e)),n}function wy(){let n=new jl("porto","Porto Vecchio",30,{sky:"tramonto",fog:[15776138,.0062],sun:{dir:[.62,.42,.52],c:[1,.74,.46],w:5.2},amb:[.42,.52,.7],weather:"gabbiani",sea:-1.1,apron:{t:"cemento",s:5,c:12168087,rects:[[-46,-34,-30.8,20],[30.8,-34,46,20]]}});n.box(-30,-1.6,-30,30,0,22,"cemento").bounds().clip(-30,0,21.8,-21.2,30,22.1).clip(-18.8,0,21.8,14.8,30,22.1).clip(17.2,0,21.8,30,30,22.1),n.prop("peschereccio",-20,-.9+.75,26,0,1,["#2f6f8f","#f0e6d2","#c8452f"],!1).clip(-21.7,-1,22.1,-18.3,.55,29.6).clip(-20.9,.55,25.8,-19.1,2.7,27.6).clip(-21.9,.55,22.2,-21.6,30,30).clip(-18.4,.55,22.2,-18.1,30,30).ramp(-21,0,20.8,-19,.55,22.1,"+z","asse"),n.prop("peschereccio",16,-.9+.75,26,0,1,["#c8452f","#f0e6d2","#2f6f8f"],!1).clip(14.3,-1,22.1,17.7,.55,29.6).clip(15.1,.55,25.8,16.9,2.7,27.6).clip(14.1,.55,22.2,14.4,30,30).clip(17.6,.55,22.2,17.9,30,30).ramp(15,0,20.8,17,.55,22.1,"+z","asse");for(let l=-26;l<28;l+=6)Math.abs(l+20)>2.5&&Math.abs(l-16)>2.5&&n.prop("bitta",l,0,21.2);n.deco(-30,-.02,20.4,30,.03,20.7,"giallo").deco(-30,0,21.7,30,.12,22,"pietra");let t=[-28,-23.4,-18.8,-14.2,-9.6,-5,-.4,4.2,8.8,13.4];n.box(-30,3.2,-26,14,3.5,-20.6,"piastrelle").box(-30,0,-30,14,3.2,-26,"crema");for(let l of t)n.box(l-.35,0,-21.3,l+.35,3.2,-20.6,"crema").deco(l-.45,2.85,-21.4,l+.45,3.2,-20.52,"pietra").deco(l-.45,0,-21.4,l+.45,.3,-20.52,"pietra");n.box(-30,3.5,-20.95,-26.6,4.35,-20.6,"crema").box(-24.2,3.5,-20.95,1.8,4.35,-20.6,"crema").box(4.2,3.5,-20.95,14,4.35,-20.6,"crema").box(13.65,3.5,-26,14,4.35,-20.95,"crema").ramp(-26.6,0,-20.6,-24.2,3.5,-14.8,"-z","pietra",{stairs:1}).ramp(1.8,0,-20.6,4.2,3.5,-14.8,"-z","pietra",{stairs:1}),[["rosa",-30,-21,11],["giallo",-21,-11.5,13],["celeste",-11.5,-3,10.4],["crema",-3,5,12.4],["rosso",5,14,10.8]].forEach(([l,c,h,d])=>{n.box(c,3.5,-30,h,d,-26,l).deco(c-.1,d,-30.2,h+.1,d+.25,-25.6,"tegole");for(let u=4.6;u<d-1.8;u+=3)for(let f=c+1.5;f<h-1;f+=2.7)n.prop("finestra",f,u,-26,0,1,[["#2f6b57","#7a3b2a","#2f5d7c"][Math.floor(f+40)%3]],!1)});for(let l=0;l<9;l++){let c=-25.7+4.6*l;l%2?n.prop("finestra",c,.9,-26,0,1.1,["#2f6b57"],!1):n.prop("portone",c,0,-26,0,1,["#6b3a25"],!1)}n.prop("tavolo",-16.5,0,-24.4).prop("botte",-8,0,-25).prop("botte",-7.1,0,-25.2).prop("cassa",6.4,0,-25).prop("vaso",-11.8,3.5,-21.6).prop("vaso",-2.6,3.5,-21.6).prop("ombrellone",-18,3.5,-23.5,0,1,["#c8452f","#f3ead8"]).prop("tavolo",-18,3.5,-23.5,0,.8).prop("ombrellone",8.6,3.5,-23.5,0,1,["#2f6f8f","#f3ead8"]).prop("tavolo",8.6,3.5,-23.5,0,.8).prop("cassa",-5.6,3.5,-23.4).prop("vaso",12.8,3.5,-25),n.house(-29,-13,-15,11,6.4,[{e:[["g",-8],["g",5],["b",-1.5,3]],n:[["g",-20]],s:[["g",-20],["b",-26.4,3]]}],"mattoni",null,{floor:"cemento"}).slab(-28.7,-12.7,-15.3,10.7,6.4,.25,"lamiera").box(-28.7,2.8,-12.7,-24.2,3,10.7,"lamiera").box(-24.2,2.8,-4.2,-15.3,3,-.2,"lamiera"),n.ramp(-24.2,.06,1.6,-18.6,3,3.4,"-x","lamierablu",{stairs:1}).rail("z",-24.15,-12.7,-4.2,3,"lamierablu").rail("z",-24.15,-.2,1.5,3,"lamierablu").rail("z",-24.15,3.5,10.7,3,"lamierablu").rail("x",-4.15,-24.2,-15.3,3,"lamierablu").rail("x",-.25,-24.2,-15.3,3,"lamierablu");for(let[l,c]of[[-24.4,-8],[-24.4,7],[-17,-4],[-17,-.4]])n.box(l-.15,0,c-.15,l+.15,2.8,c+.15,"lamierablu");n.prop("scaffale",-28.2,.06,-9,90).prop("scaffale",-28.2,.06,-5,90).prop("scaffale",-28.2,.06,5,90).prop("muletto",-20.5,.06,-8.6,90,1,["#e0a020","#2b2b30"]).prop("cassa",-17.4,.06,-11.4).prop("cassa",-18.7,.06,-11.5).prop("cassa",-18,1.26,-11.4,0,.9).prop("cassa",-17,.06,9.2,0,1.1).prop("bidone",-22.6,.06,9.4,0,1,["#2f6f8f"]).prop("bidone",-23.3,.06,9,0,1,["#c8452f"]).prop("cassa",-27,3,9,0,1).prop("cassa",-27.4,3,-11,0,1).prop("pallet",-21,.06,7).light(-20,5.6,-7,[1,.85,.6],120,.3).light(-20,5.6,6,[1,.85,.6],120,.3).light(-26,2.4,-2,[1,.85,.6],40,.2);let e=(l,c,h,d,u)=>n.prop("container",l,c,h,d,1,[u]),[i,s,r,a,o]=["#b8402c","#2b6384","#3f7d62","#d99a2b","#d8d2c4"];e(-6,0,-9,0,i),e(-5,2.6,-9.05,0,s),e(4.6,0,-7,90,r),e(11.5,0,-13.5,0,a),e(9.8,0,2.6,90,s),e(9.8,2.6,3.4,90,i),e(-4,0,5.6,0,a),e(-9.6,0,14,90,o),e(1.6,0,13.6,0,i),e(1,2.6,13.6,0,r),e(18.8,0,-7,0,o),e(20,2.6,-7,0,a),e(4.6,0,-.6,90,o),n.ramp(-12.8,0,-9.9,-9.05,2.6,-8.1,"+x","asse").ramp(12.3,0,-8.1,15.75,2.6,-6.3,"+x","asse").box(-7.6,2.45,-.9-2.2,-6,2.6,4.4,"asse",{solid:!0}).ramp(-.95,0,5,3,2.6,6.6,"-x","asse").box(-8.2,2.45,-7.78,-6.6,2.6,-3.1,"asse").box(5.82,2.45,-2,8.58,2.6,-.4,"asse").ramp(8.6,0,5.7,11,2.6,9.6,"-z","asse").ramp(-8.35,0,12.8,-4.6,2.6,14.4,"-x","asse"),n.prop("gru",12.6,0,17.2,0,1,["#d9862b","#3a3f46"],!1);for(let[l,c]of[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]])n.clip(12.6+l-.22,0,17.2+c-.22,12.6+l+.22,7,17.2+c+.22);n.house(19,4,29,16,3.2,[{w:[["d",10],["w",6.4],["w",13.6]],n:[["d",24]],s:[["w",22],["w",26]]},{w:[["d",10],["w",6.4],["w",13.6]],n:[["w",22],["w",26]],s:[["d",24]]}],"celeste","crema",{floor:"piastrelle"}).slab(19.3,4.3,28.7,15.7,3.2,.22,"legno",[27.1,5.2,28.7,10.4]).ramp(27.1,.06,5.2,28.7,3.2,10.4,"+z","legno",{stairs:1}).rail("z",27.05,5.2,10.3,3.2).slab(19.3,4.3,28.7,15.7,6.4,.22,"crema").gable(19,4,29,16,6.4,2.2,"z","tegole"),n.box(17.2,2.98,7.4,19,3.2,12.6,"crema").rail("z",17.3,7.4,12.6,3.2,"crema").rail("x",7.48,17.3,19,3.2,"crema").rail("x",12.52,17.3,19,3.2,"crema").box(22,2.98,16,26,3.2,18,"crema").rail("x",17.9,22,26,3.2,"crema").rail("z",22.08,16,17.9,3.2,"crema").ramp(26,0,16.2,30,3.2,17.9,"-x","pietra",{stairs:1}),n.prop("tavolo",23,.06,12.6).prop("scaffale",20,.06,5,0).prop("tavolo",22,3.2,6.6).prop("scaffale",28.2,3.2,13.8,90).prop("cassa",20.4,3.2,14.8,0,.9).light(24,2.6,10,[1,.85,.6],60).light(24,5.8,10,[1,.85,.6],60),n.box(18,0,-28,30,1.2,-17,"pietra").prop("faro",24.5,1.2,-23,0,1,["#f0ece2","#b8402c"]).ramp(18.8,0,-17,21.4,1.2,-14.6,"-z","pietra",{stairs:1}).box(18,1.2,-28,18.4,2.1,-17,"pietra").box(22,1.2,-17.4,30,2.1,-17,"pietra").prop("cassa",28.4,1.2,-18.6).prop("roccia",19.6,1.2,-26.4,0,.9).box(14,0,-30,18,4.5,-26,"pietra").ramp(14,0,-26,18,1.2,-23.4,"-z","pietra").box(14,0,-28,18,1.2,-26,"pietra");for(let l of[[-30.8,-30.8,-30,22],[30,-30.8,30.8,22],[14,-30.8,30,-30]])n.box(l[0],-1.6,l[1],l[2],3.4,l[3],"pietra").deco(l[0]-.08,3.4,l[1]-.08,l[2]+.08,3.56,l[3]+.08,"cemento");return[[15.6,0,-18.4],[-13.2,0,-16.6],[28.2,0,1],[28,0,-11.6],[-12.4,0,19]].forEach(([l,c,h],d)=>n.prop("palma",l,c,h,d*70,1+d%2*.15)),[[-2,0,-15.8,1],[.2,0,-13,1],[15.4,0,8.6,1],[14,0,-2.6,1.1],[-12.6,0,1.6,1],[22.6,0,-1.4,1],[22.6,1.2,-1.4,.85],[6.4,0,18.6,1],[-1.6,0,-.6,1.1]].forEach(([l,c,h,d])=>n.prop("cassa",l,c,h,0,d)),[[-12.8,-5],[-12.9,-4.2],[15,1.6],[6.9,9.6],[-3.2,18.8],[24.6,-3.4],[25.3,-3.2]].forEach(([l,c],h)=>n.prop("bidone",l,0,c,0,1,[[s,i,a][h%3]])),n.prop("pallet",-12.4,0,12).prop("pallet",19,0,19.6).prop("muletto",-6.4,0,18.4,60,1,["#e0a020","#2b2b30"]).prop("vaso",17.6,0,6.4).prop("vaso",17.6,0,13.7).prop("ombrellone",27.4,0,-6.6,0,1.1,["#d99a2b","#f3ead8"]).prop("panchina",27.4,0,-8.4),[[-48,-52,1.8],[-10,-62,2.2],[30,-56,2],[62,-34,1.7],[66,2,1.6],[-64,-20,1.9],[-66,14,1.5]].forEach(([l,c,h],d)=>n.prop("collina",l*1.8,-3,c*1.8,d*60,h*1.15,null,!1)),[[-36,-12,1,"rosa"],[-37,2,0],[36,-22,1],[37,-6,0],[37,10,2]].forEach(([l,c,h],d)=>n.prop("casetta",l,0,c,l<0?90:270,1.3,[["#e8a07e","#ecc071","#8fb9c0"][h],"#b5573f","sole"],!1)),n.prop("vela",-4,-.9,62,40,1.4,["#f3ead8","#7a3b2a"],!1).prop("vela",34,-.9,78,100,1.6,["#d9862b","#2b2b30"],!1).prop("vela",-46,-.9,70,10,1.5,["#c8452f","#f0e6d2"],!1),[[-22,.06,-10],[-26.5,3,-7],[-20,.06,8],[-28,0,15],[-20,.6,24.4],[-14,0,-18.5],[-22,0,-24],[0,0,-23],[10,3.5,-22],[-20,3.5,-22],[9,0,-18.2],[25,0,-13],[28.4,1.2,-26.6],[16,.6,24.4],[23,.06,8],[24,3.2,13],[27.5,0,20],[-1,0,18],[1,0,-3.6],[14.6,0,11.6]].forEach(l=>n.spawn(...l)),[[-26.5,3,5],[-8.6,2.6,-9],[22,3.2,10],[-9,3.5,-23.4],[-9.6,2.6,14],[27,1.2,-20],[0,0,1.6],[-20,0,18]].forEach(l=>n.medkit(...l)),n}var Rp={borgo:Sy,porto:wy};var Ql=class n{constructor(t){this.map=t,this.half=t.half,this.n=Math.ceil((t.half*2+8)/3),this.o=-t.half-4,this.s=[];for(let e of t.boxes)e.solid&&this.s.push({a:e.a,b:e.b,dir:null,ice:e.ice,mat:e.mat,k:0});for(let e of t.ramps)e.solid&&this.s.push({a:e.a,b:e.b,dir:e.dir,mat:e.mat,k:0});this.g=Array.from({length:this.n*this.n},()=>[]),this.stamp=1;for(let e of this.s){let[i,s,r,a]=this.range(e.a[0],e.b[0],e.a[2],e.b[2]);for(let o=i;o<=s;o++)for(let l=r;l<=a;l++)this.g[o*this.n+l].push(e)}this.buf=[]}ix(t){return Math.max(0,Math.min(this.n-1,Math.floor((t-this.o)/3)))}range(t,e,i,s){return[this.ix(t),this.ix(e),this.ix(i),this.ix(s)]}near(t,e,i){let[s,r,a,o]=this.range(t-i,t+i,e-i,e+i),l=this.buf;l.length=0;let c=++this.stamp;for(let h=s;h<=r;h++)for(let d=a;d<=o;d++)for(let u of this.g[h*this.n+d])u.k!==c&&(u.k=c,u.a[0]<t+i&&u.b[0]>t-i&&u.a[2]<e+i&&u.b[2]>e-i&&l.push(u));return l}static top(t,e,i){if(!t.dir)return t.b[1];let s=t.dir[1]==="x"?0:2,a=Math.max(0,Math.min(1,((s?i:e)-t.a[s])/(t.b[s]-t.a[s])));return t.dir[0]==="-"&&(a=1-a),t.a[1]+a*(t.b[1]-t.a[1])}ground(t,e,i,s){let r=-20,a=null;for(let o of this.near(t,e,i)){let l=n.top(o,Math.max(o.a[0],Math.min(o.b[0],t)),Math.max(o.a[2],Math.min(o.b[2],e)));l<=s&&l>r&&(r=l,a=o)}return this.hit=a,r}blocked(t,e,i,s,r,a=.5){for(let o of this.near(t,i,s)){let l=Math.max(o.a[0],Math.min(o.b[0],t)),c=Math.max(o.a[2],Math.min(o.b[2],i));if(!((l-t)**2+(c-i)**2>=s*s)&&n.top(o,l,c)>e+a&&o.a[1]<e+r)return!0}return!1}move(t,e){let i=Math.max(1,Math.ceil(Math.hypot(t.vx,t.vy,t.vz)*e/.22));e/=i;for(let s=0;s<i;s++){let r=t.ground?.5:.28;t.x+=t.vx*e,t.z+=t.vz*e;for(let c=0;c<3;c++){let h=!1;for(let d of this.near(t.x,t.z,t.r)){if(d.a[1]>=t.y+t.h||d.b[1]<=t.y+r)continue;let u=Math.max(d.a[0],Math.min(d.b[0],t.x)),f=Math.max(d.a[2],Math.min(d.b[2],t.z));if(d.dir&&n.top(d,u,f)<=t.y+r)continue;let p=t.x-u,v=t.z-f,g=p*p+v*v;if(g>=t.r*t.r)continue;if(g>1e-9){let y=Math.sqrt(g),w=t.r-y;p/=y,v/=y,t.x+=p*w,t.z+=v*w}else{let y=[t.x-d.a[0],d.b[0]-t.x,t.z-d.a[2],d.b[2]-t.z],w=y.indexOf(Math.min(...y));p=[-1,1,0,0][w],v=[0,0,-1,1][w],t.x+=p*(y[w]+t.r),t.z+=v*(y[w]+t.r)}let m=t.vx*p+t.vz*v;m<0&&(t.vx-=m*p,t.vz-=m*v),h=!0}if(!h)break}let a=t.y;t.y+=t.vy*e;let o=this.ground(t.x,t.z,t.r*.8,a+r),l=this.hit;if(t.vy<=0&&(t.y<=o||t.ground&&t.y-o<.35)?(t.y=o,t.vy=0,t.ground=!0,t.ice=!!(l&&l.ice),t.mat=l&&l.mat):(t.ground=!1,t.ice=!1),t.vy>0)for(let c of this.near(t.x,t.z,t.r*.8))c.a[1]>=a+t.h-.05&&c.a[1]<t.y+t.h&&(t.y=c.a[1]-t.h,t.vy=0)}}ray(t,e,i,s,r,a,o){let l=o;this.nx=0,this.ny=1,this.nz=0,this.rs=null;let c=++this.stamp,h=this.n,d=Math.floor((t-this.o)/3),u=Math.floor((i-this.o)/3),f=s>0?1:-1,p=a>0?1:-1,v=Math.abs(3/(s||1e-9)),g=Math.abs(3/(a||1e-9)),m=((s>0?d+1:d)*3+this.o-t)/(s||1e-9),y=((a>0?u+1:u)*3+this.o-i)/(a||1e-9),w=0;for(;w<l&&d>=0&&u>=0&&d<h&&u<h;){for(let S of this.g[d*h+u]){if(S.k===c)continue;S.k=c;let A=0,T=l,x=-1,E=0,N=!0;for(let L=0;L<3;L++){let k=L===0?t:L===1?e:i,W=L===0?s:L===1?r:a;if(Math.abs(W)<1e-9){if(k<S.a[L]||k>S.b[L]){N=!1;break}continue}let J=(S.a[L]-k)/W,P=(S.b[L]-k)/W,F=-1;if(J>P){let O=J;J=P,P=O,F=1}if(J>A&&(A=J,x=L,E=F),P<T&&(T=P),A>T){N=!1;break}}if(!N)continue;let R=x===0?E:0,U=x===1?E:0,B=x===2?E:0;if(S.dir){let L=S.dir[1]==="x"?0:2,k=(S.b[1]-S.a[1])/(S.b[L]-S.a[L])*(S.dir[0]==="+"?1:-1),W=S.dir[0]==="+"?S.a[1]:S.b[1],J=L?i:t,P=L?a:s,F=e-W-k*(J-S.a[L]),O=r-k*P;if(Math.abs(O)<1e-9){if(F>0)continue}else{let $=-F/O;if(O<0){if($>A){A=$;let ot=Math.hypot(1,k);R=L?0:-k/ot,U=1/ot,B=L?-k/ot:0,x=3}}else $<T&&(T=$);if(A>T)continue}}x<0||A>=l||(l=A,this.nx=R,this.ny=U,this.nz=B,this.rs=S)}m<y?(w=m,m+=v,d+=f):(w=y,y+=g,u+=p)}return l}los(t,e){let i=e.x-t.x,s=e.y-t.y,r=e.z-t.z,a=Math.hypot(i,s,r)||1e-6;return this.ray(t.x,t.y,t.z,i/a,s/a,r/a,a)>=a-.02}};var tc=class{constructor(t){this.w=t;let e=t.half,i=this.n=Math.floor(e*2/.8);this.o=-e+(e*2-i*.8)/2+.8/2,this.x=[],this.y=[],this.z=[];let s=this.cells=Array.from({length:i*i},()=>[]);for(let c=0;c<i;c++)for(let h=0;h<i;h++){let d=this.o+c*.8,u=this.o+h*.8,f=new Set;for(let p of t.near(d,u,.05).slice()){let v=t.constructor.top(p,d,u);v>-.6&&v<7&&f.add(Math.round(v*100)/100)}for(let p of f)t.ground(d,u,.02,p+.45)>p+.02||(p=Math.max(p,t.ground(d,u,.28,p+.45)),!t.blocked(d,p,u,.3,1.75,.5)&&(s[c*i+h].push(this.x.length),this.x.push(d),this.y.push(p),this.z.push(u)))}let r=this.N=this.x.length;this.adj=Array.from({length:r},()=>[]);for(let c=0;c<i;c++)for(let h=0;h<i;h++)for(let d of s[c*i+h])for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){if(!u&&!f)continue;let p=c+u,v=h+f;if(!(p<0||v<0||p>=i||v>=i))for(let g of s[p*i+v]){let m=this.y[g]-this.y[d],y=Math.hypot(u,f)*.8,w=(this.x[d]+this.x[g])/2,S=(this.z[d]+this.z[g])/2;if(m>1.22||m<-7)continue;let A=t.ground(w,S,.05,Math.max(this.y[d],this.y[g])+.3),T=Math.abs(m)<=.45||Math.abs(m)<1&&Math.abs(A-(this.y[d]+this.y[g])/2)<.16,x=Math.max(this.y[d],this.y[g]);t.blocked(w,T?Math.min(this.y[d],this.y[g])+Math.abs(m)*.5:x,S,.3,1.7,T?.55:.1)||!T&&u&&f||this.adj[d].push([g,y+(T?Math.abs(m):m>0?2.2:1.2),T?0:m>0?1:2])}}this.g=new Float32Array(r),this.from=new Int32Array(r),this.kind=new Uint8Array(r),this.st=new Int32Array(r),this.cl=new Int32Array(r),this.run=0,this.comp=new Int32Array(r).fill(-1);let a=0,o=0,l=[];for(let c=0;c<r;c++)if(this.comp[c]<0){let h=0,d=[c];for(this.comp[c]=o;d.length;){let u=d.pop();h++;for(let[f]of this.adj[u])this.comp[f]<0&&(this.comp[f]=o,d.push(f))}l.push(h),h>l[a]&&(a=o),o++}this.main=a,this.size=l[a]}nearest(t,e,i){let s=Math.round((t-this.o)/.8),r=Math.round((i-this.o)/.8),a=-1,o=1e9;for(let l=0;l<5;l++){for(let c=s-l;c<=s+l;c++)for(let h=r-l;h<=r+l;h++)if(!(c<0||h<0||c>=this.n||h>=this.n||Math.max(Math.abs(c-s),Math.abs(h-r))!==l))for(let d of this.cells[c*this.n+h]){let u=this.y[d]-e,f=Math.hypot(this.x[d]-t,this.z[d]-i)+Math.abs(u)*(u>.6?4:1);f<o&&(o=f,a=d)}if(a>=0&&o<l*.8+1)break}return a}path(t,e,i=0){if(t<0||e<0)return null;let{g:s,from:r,st:a,cl:o,x:l,y:c,z:h,kind:d}=this,u=++this.run,f=[],p=y=>Math.hypot(l[y]-l[e],h[y]-h[e])+Math.abs(c[y]-c[e])*.5,v=(y,w)=>{let S=f.length;for(f.push([w,y]);S;){let A=S-1>>1;if(f[A][0]<=w)break;f[S]=f[A],S=A}f[S]=[w,y]},g=()=>{let y=f[0],w=f.pop();if(f.length){let S=0;for(;;){let A=2*S+1;if(A>=f.length||(A+1<f.length&&f[A+1][0]<f[A][0]&&A++,f[A][0]>=w[0]))break;f[S]=f[A],S=A}f[S]=w}return y[1]};s[t]=0,a[t]=u,r[t]=-1,v(t,p(t));let m=0;for(;f.length&&m++<9e3;){let y=g();if(y===e){let w=[];for(let S=e;S>=0;S=r[S])w.push({x:l[S],y:c[S],z:h[S],k:r[S]>=0?d[S]:0});return w.reverse()}if(o[y]!==u){o[y]=u;for(let[w,S,A]of this.adj[y]){let T=s[y]+S*(i?1+i*((w*7919+u*31)%17)/17:1);(a[w]!==u||T<s[w])&&(a[w]=u,s[w]=T,r[w]=y,d[w]=A,v(w,T+p(w)))}}}return null}};var Ci={value:0},wi={opaco:["Opaco",.82,0,0],lucido:["Lucido",.22,0,0],metallo:["Metallo",.3,.95,0],cromo:["Cromo",.06,1,0],velluto:["Velluto",1,0,0,200],neon:["Neon",.6,0,.85],iride:["Iridescente",.2,.35,0,100]},Wn=["Tinta unita","Mimetico","Righe","Diagonali","Scacchi","Pois","Esagoni","Tigre","Leopardo","Digitale","Galassia","Fiocchi","Sfumato","Fiamme","Tartan","Circuiti","Lava","Onde","Scaglie","Cristallo"],_u=["Nessuno","Guerriero","Mezza faccia","Banda","Stelle","Lacrime","Clown","Tricolore","Graffi","Lentiggini"],Ty=`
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
}`;function Er(n={}){let t=new ua({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:.9,...n});return t.u={uTime:Ci,uPS:{value:1},uFlash:{value:0},uFlashC:{value:new Tt(1,1,1)},uIce:{value:0},uGone:{value:0},uTint:{value:new Tt(1,1,1)}},t.onBeforeCompile=e=>{Object.assign(e.uniforms,t.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aAux; attribute vec3 aCol2; varying vec3 vBind; varying vec4 vAux; varying vec3 vCol2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBind=aBind; vAux=aAux; vCol2=aCol2;`).replace("attribute vec4 aAux;","attribute vec4 aAux; attribute vec3 aBind;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Ty).replace("#include <color_fragment>",`#include <color_fragment>
        if(uGone>0.){ float g=n3(vBind*22.); if(g<uGone) discard; if(g<uGone+.09) diffuseColor.rgb=uFlashC*3.; }
        float em=vAux.z, sp=floor(vAux.w/100.+.001), id=floor(vAux.w-sp*100.+.5);
        if(id>29.5) diffuseColor.rgb=mix(diffuseColor.rgb,vCol2,paint(id-29.,vBind)); else if(id>.5){ vec4 k=pat(id,vBind,diffuseColor.rgb,vCol2,em); diffuseColor.rgb=mix(diffuseColor.rgb,k.rgb,k.a); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vAux.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vAux.y;").replace("#include <emissivemap_fragment>",`float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
        if(sp>.5&&sp<1.5){ vec3 ir=.5+.5*cos(6.2831*(fr*1.2+vBind.y*1.5+vec3(0.,.33,.67))); diffuseColor.rgb=mix(diffuseColor.rgb,ir,.25+.6*fr); } else if(sp>1.5) diffuseColor.rgb+=diffuseColor.rgb*fr*1.4;
        totalEmissiveRadiance+=diffuseColor.rgb*em+uFlashC*uFlash; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.82,1.),uIce*.75);`).replace("#include <opaque_fragment>",`outgoingLight=(outgoingLight-totalEmissiveRadiance)*uTint+totalEmissiveRadiance+diffuseColor.rgb*fr*.22*uTint;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"look",t}var ec=new Tt,ti=n=>(ec.set(n),[ec.r,ec.g,ec.b]),Cp={DARK:["#16181c",.55,.1,0],METAL:["#9aa3ad",.32,.9,0],EYE:["#f4f1ea",.18,0,.03],PUPIL:["#08080a",.1,0,0],WHITE:["#f6f4ee",.8,0,0],GOLD:["#e0a63a",.28,.9,0]};function Ey(n,t,e){let i=wi[t.fin]||wi.opaco,s=(i[4]||0)+(t.pat||0);switch(n){case"A":return[ti(t.a),i[1],i[2],i[3],s,ti(t.p||t.b)];case"B":return[ti(t.b),i[1],i[2],i[3],i[4]||0];case"C":return[ti(t.c),Math.min(i[1],.5),Math.max(i[2],.2),0,0];case"D":{let r=ti(t.a),a=ti(t.b);return[r.map((o,l)=>o*.28+a[l]*.35),i[1],i[2],0,i[4]||0]}case"GEM":return[ti(t.g||"#5ff2ff").map((a,o)=>a*.85+ti(t.a)[o]*.15),.08,.15,.42,100];case"ORN":return[ti(t.c),.24,.75,.06,0];case"GLOW":return[ti(t.g||"#5ff2ff"),.4,0,1.6,0];case"SKIN":return[ti(e.skin),...Ay(e),ti(e.paintCol||"#c22")];case"SKIN2":return[ti(e.skin2||"#f0e2d0"),.75,0,0,0];case"HAIR":{let r=wi[e.hairFin]||wi.opaco;return[ti(e.hair),Math.min(r[1],.62),r[2],r[3],(r[4]||0)+(e.hairPat||0),ti(e.hair2||e.hair)]}case"IRIS":return[ti(e.iris),.12,0,.22,0];case"LIP":return[ti(e.lip),.45,0,0,0];case"BROW":return[ti(e.brow||e.hair),.8,0,0,0];default:{let r=Cp[n]||Cp.DARK;return[ti(r[0]),r[1],r[2],r[3],0]}}}function Ay(n){let t=wi[n.skinFin]||wi.opaco;return[t===wi.opaco?.62:t[1],t[2],t[3],t[4]||0]}function ic(n,t,e,i,s,r,a=0){let o={};for(let l=0;l<e.n;l++){let c=e.zone[l],h=o[c]||=Ey(i[c],s,r),d=.34+.66*e.ao[l]/255,u=t+l,f=h[3]>1?1:d;n.col[u*3]=h[0][0]*f,n.col[u*3+1]=h[0][1]*f,n.col[u*3+2]=h[0][2]*f;let p=h[5]||h[0];n.col2[u*3]=p[0]*f,n.col2[u*3+1]=p[1]*f,n.col2[u*3+2]=p[2]*f,n.aux[u*4]=h[1],n.aux[u*4+1]=h[2],n.aux[u*4+2]=h[3],n.aux[u*4+3]=h[4]+(i[c]==="SKIN"?a:0)}}var Mu={},Ry={notte:["#0b1534","#24345c","#5a4a78"],tramonto:["#3f7fb8","#9cc3cf","#ffc48a"]};async function Ip(n,t){if(Mu[n])return Mu[n];let e=Rp[n](),[i,s]=await Promise.all([Na(n),vu(`assets/${n}.webp`)]),r=[...new Set(i.arch.groups.map(P=>yu[P[0]].t))],a={};await Promise.all(r.map(async P=>{let F=a[P]=await vu(`assets/tex/${P}.jpg`);F.wrapS=F.wrapT=or,F.anisotropy=4})),s.channel=1,s.flipY=!0,s.generateMipmaps=!1,s.minFilter=si,s.needsUpdate=!0;let o=new ze,l=i.buf,c=i.arch,h=new ke,d=e.env,u=d.sky==="notte",f=u?1.55:1;h.setAttribute("position",new Se(new Float32Array(l,c.pos,c.n*3),3)),h.setAttribute("uv",new Se(new Float32Array(l,c.uv,c.n*2),2)),h.setAttribute("uv1",new Se(new Uint16Array(l,c.uv2,c.n*2),2,!0)),h.setIndex(new Se(new Uint32Array(l,c.idx,c.i),1));let p=c.groups.map(([P,F,O],$)=>{h.addGroup(F,O,$);let ot=yu[P],_t=new mi({map:a[ot.t],lightMap:s,lightMapIntensity:i.range*Math.PI*f*1.12,color:new Tt().setRGB(...ot.c,ni)});return _t.onBeforeCompile=Nt=>{Nt.fragmentShader=Nt.fragmentShader.replace("lightMapTexel.rgb * lightMapIntensity",`(lightMapTexel.rgb + ${u?"vec3(.022,.026,.040)":"vec3(.050,.046,.046)"}) * lightMapIntensity`)},_t});h.computeBoundingSphere(),o.add(new re(h,p));let v=i.props,g=new Se(new Int16Array(l,v.pos,v.n*3),3),m=new Se(new Uint8Array(l,v.col,v.n*4),4,!0),y=new Se(new Uint32Array(l,v.idx,v.i),1),w=new mi({vertexColors:!0});w.onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <color_fragment>",`vec3 pc=vColor.rgb*vColor.rgb; diffuseColor.rgb*=pc*(1.+${u?"1.5":".9"}*exp(-dot(pc,vec3(9.))))*${(i.prange*f).toFixed(3)};`)};for(let[P,F,O,$,ot,_t]of v.chunks){let Nt=new ke;Nt.setAttribute("position",g),Nt.setAttribute("color",m),Nt.setIndex(y),Nt.setDrawRange(P,F),Nt.boundingSphere=new pi(new H(O*v.ps,$*v.ps,ot*v.ps),_t*v.ps);let Z=new re(Nt,w);Z.scale.setScalar(1/v.ps),Z.matrixAutoUpdate=!1,Z.updateMatrix(),o.add(Z)}let[S,A,T]=Ry[d.sky],x=new H(...d.sun.dir).normalize(),E=new re(new Rs(400,32,16),new Je({side:Ke,depthWrite:!1,uniforms:{uTime:Ci,a:{value:new Tt(S)},b:{value:new Tt(A)},c:{value:new Tt(T)},s:{value:x},n:{value:u?1:0}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`varying vec3 d; uniform vec3 a,b,c,s; uniform float n,uTime; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ return ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+7.)*.15+ns(p*8.9)*.08; }
      void main(){ vec3 r=normalize(d); float y=max(r.y,0.); vec3 k=mix(c,b,smoothstep(0.,.16,y)); k=mix(k,a,smoothstep(.12,.65,y)); float sd=max(dot(r,s),0.); vec2 q=r.xz/(y+.12);
      if(n>.5){ vec3 g=floor(r*170.); float st=step(.9965,h(g.xy+g.z*7.)); k+=st*smoothstep(.02,.25,y)*(.5+.5*sin(uTime*2.+g.x)); k+=vec3(.95,.97,1.)*smoothstep(.9988,.9991,sd)*(.8+.2*ns(r.xy*40.)); k+=vec3(.25,.32,.5)*pow(sd,40.)*.6; float au=fb(vec2(q.x*1.1+uTime*.02,q.y*.25)); float w=smoothstep(.45,.8,au)*smoothstep(.06,.25,y)*smoothstep(.75,.3,y)*smoothstep(.2,-.5,r.z); k+=mix(vec3(.1,.8,.5),vec3(.4,.25,.9),smoothstep(.15,.5,y))*w*.6; }
      else { k+=vec3(1.,.75,.4)*(pow(sd,900.)*4.+pow(sd,12.)*.35); float cl=smoothstep(.45,.85,fb(q*.55+vec2(uTime*.006,0.)))*smoothstep(.03,.25,y); k=mix(k,mix(vec3(1.,.82,.70),vec3(1.,.95,.88),y),cl*.75); }
      gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));E.renderOrder=-1,E.frustumCulled=!1,o.add(E);let N;if(d.sea!==void 0&&(N=new re(new Di(700,700).rotateX(-Math.PI/2),new Je({fog:!1,uniforms:{uTime:Ci,s:{value:x},f:{value:new Tt(d.fog[0])}},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform float uTime; uniform vec3 s,f; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),q=fract(p); q=q*q*(3.-2.*q); return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y); } float H(vec2 p){ return n(p*.55+uTime*.35)+.5*n(p*1.3-uTime*.5)+.22*n(p*3.1+uTime); }
      void main(){ vec3 v=normalize(cameraPosition-w); float D=length(cameraPosition-w),e=.12+D*.004; vec2 p=w.xz; float a=H(p); vec3 N=normalize(vec3((a-H(p+vec2(e,0.)))*.55,e*2.2,(a-H(p+vec2(0.,e)))*.55)); float fr=.03+.97*pow(1.-max(dot(N,v),0.),4.); vec3 k=mix(vec3(.03,.20,.25),vec3(.07,.40,.42),a*.55); k=mix(k,vec3(.95,.66,.46),fr*.8); k+=vec3(1.,.75,.45)*pow(max(dot(reflect(-v,N),s),0.),90.)*1.6; k+=vec3(.9)*smoothstep(1.32,1.5,a)*.35; k=mix(k,f,1.-exp(-pow(D*.0062,2.))); gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),N.position.y=d.sea,o.add(N)),d.apron){let P=d.apron,F=a[P.t].clone();F.repeat.set(1,1);let O=new mi({map:F,color:P.c}),$=d.sea??0;for(let[ot,_t,Nt,Z]of P.rects){let it=-.02-$,lt=it>.1?new ns(Nt-ot,it,Z-_t):new Di(Nt-ot,Z-_t).rotateX(-Math.PI/2),ft=lt.attributes.position,at=lt.attributes.uv,Ft=(ot+Nt)/2,ne=(_t+Z)/2;for(let ee=0;ee<ft.count;ee++)at.setXY(ee,(ft.getX(ee)+Ft)/P.s,(ft.getZ(ee)+ne+ft.getY(ee))/P.s);let Lt=new re(lt,O);Lt.position.set(Ft,it>.1?$+it/2:-.02,ne),o.add(Lt)}}let R;if(d.weather==="neve"){let F=new Float32Array(2700);for(let $=0;$<900*3;$++)F[$]=Math.random();let O=new ke;O.setAttribute("position",new Se(F,3)),R=new aa(O,new Je({transparent:!0,depthWrite:!1,uniforms:{uTime:Ci,uH:{value:800}},vertexShader:"uniform float uTime,uH; varying float o; void main(){ vec3 S=vec3(34.,18.,34.); vec3 p=position*S; p.y-=uTime*(1.1+position.x*.9); p.x+=sin(uTime*.7+position.z*20.)*.7+uTime*.4; p=mod(p-cameraPosition+S*.5,S)-S*.5+cameraPosition; vec4 e=viewMatrix*vec4(p,1.); o=smoothstep(.6,2.,-e.z); gl_PointSize=min(12.,uH*.034*(.5+position.z)/max(.3,-e.z)); gl_Position=projectionMatrix*e; }",fragmentShader:"varying float o; void main(){ float r=length(gl_PointCoord-.5); gl_FragColor=vec4(.92,.96,1.,smoothstep(.5,.1,r)*.75*o); }"}))}else{R=new ze;let P=new ke;P.setAttribute("position",new Se(new Float32Array([0,0,.25,0,0,-.25,1.1,.1,-.1,0,0,.25,-1.1,.1,-.1,0,0,-.25]),3));let F=new Je({side:Ti,uniforms:{uTime:Ci},vertexShader:"uniform float uTime; varying float k; void main(){ vec3 p=position; p.y+=abs(p.x)*(.15+.5*sin(uTime*5.+modelMatrix[3].x)); k=1.-abs(p.x)*.4; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying float k; void main(){ gl_FragColor=vec4(vec3(.95,.93,.9)*k,1.); }"});for(let O=0;O<9;O++){let $=new re(P,F);$.userData={r:14+O*4,s:(.1+O*.013)*(O%2?1:-1),y:15+O*5%9,o:O*2},R.add($)}R.update=()=>R.children.forEach(O=>{let $=O.userData,ot=Ci.value*$.s+$.o;O.position.set(Math.cos(ot)*$.r,$.y+Math.sin(ot*3)*1.5,Math.sin(ot)*$.r+10),O.rotation.y=-ot+($.s>0?Math.PI:0)})}R.frustumCulled=!1,o.add(R);let U=new rn;U.add(new re(E.geometry,E.material));let B=new re(new ss(300,24).rotateX(-Math.PI/2),new mi({color:u?"#3a4a78":"#a88f72"}));if(B.position.y=-20,U.add(B),u)for(let P=0;P<8;P++){let F=new re(new Rs(9,8,6),new mi({color:new Tt(5,2.8,1.2)}));F.position.set(Math.cos(P*.785)*90,10+P%3*14,Math.sin(P*.785)*90),U.add(F)}else{let P=new re(new Rs(28,12,8),new mi({color:new Tt(9,6,3)}));P.position.copy(x).multiplyScalar(260),U.add(P)}let L=new Sr(t),k=L.fromScene(U,.03,1,900).texture;L.dispose();let W=new Ql(e),J=new tc(W);return Mu[n]={id:n,map:e,group:o,env:k,world:W,nav:J,night:u,sun:x,sky:E,wx:R,fog:new ta(d.fog[0],u?26:40,u?120:190),lights:e.lights}}function Ar(n,t,e,i,s){let r=n.night,a=n.world,o=n.sun,l=r?.52:.6,c=r?.6:.63,h=r?.86:.7;a.ray(t,e,i,o.x,o.y,o.z,60)>=59&&(r?(l+=.22,c+=.28,h+=.4):(l+=.85,c+=.66,h+=.44));for(let d of n.lights){let u=d.p[0]-t,f=d.p[1]-e,p=d.p[2]-i,v=u*u+f*f+p*p;if(v>80)continue;let g=d.w*.055/(v+2.5);if(g<.05)continue;let m=Math.sqrt(v);a.ray(t,e,i,u/m,f/m,p/m,m)<m-.5||(l+=d.c[0]*g,c+=d.c[1]*g,h+=d.c[2]*g)}return s.setRGB(Math.min(1.9,l),Math.min(1.8,c),Math.min(1.7,h))}var nc=900,Pp=60,Rr=new Tt,Cr=new Wt,Da=new H,Ua=new ii,bu=new H,Lp=new H(0,0,1),Np=new H,Dp=(n,t,e={},i=cs)=>new Je({transparent:!0,depthWrite:!1,blending:i,uniforms:{uTime:Ci,...e},vertexShader:t,fragmentShader:n,side:Ti}),sc=class{constructor(t){this.p=[];let e=new va,i=new Di(1,1);e.index=i.index,e.setAttribute("position",i.attributes.position),this.A=new kn(new Float32Array(nc*4),4),this.B=new kn(new Float32Array(nc*4),4),this.K=new kn(new Float32Array(nc*2),2),e.setAttribute("iA",this.A),e.setAttribute("iB",this.B),e.setAttribute("iK",this.K),e.instanceCount=0,this.g=e,this.mesh=new re(e,Dp("varying vec2 vU; varying vec4 vC; varying float vT; void main(){ float r=length(vU), k; if(vT<.5) k=smoothstep(.5,.0,r); else if(vT<1.5) k=smoothstep(.5,.15,r)*.75; else if(vT<2.5) k=1.; else if(vT<3.5){ float an=atan(vU.x,vU.y); k=step(r,.5*(.4+.6*abs(cos(an*3.)))); } else { k=smoothstep(.5,.44,r)*smoothstep(.30,.40,r); } if(k*vC.a<.01) discard; gl_FragColor=vec4(vC.rgb,vC.a*k); }","attribute vec4 iA; attribute vec4 iB; attribute vec2 iK; varying vec2 vU; varying vec4 vC; varying float vT; void main(){ vU=position.xy; vC=iB; vT=iK.x; float co=cos(iK.y), si=sin(iK.y); vec2 o=mat2(co,si,-si,co)*position.xy*iA.w; if(iK.x>1.5&&iK.x<2.5) o.x*=.3+.7*abs(cos(iK.y*1.7)); vec4 e=viewMatrix*vec4(iA.xyz,1.); e.xy+=o; gl_Position=projectionMatrix*e; }")),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh);let s=new Di(1,1).translate(0,0,0);this.tr=[],this.tm=new As(new ha(1,1,1,5,1,!0).rotateX(Math.PI/2).translate(0,0,.5),new mi({transparent:!0,blending:Is,depthWrite:!1,toneMapped:!1}),Pp),s.dispose(),this.tm.frustumCulled=!1,this.tm.count=0,this.tm.setColorAt(0,Rr),t.add(this.tm),this.dm=new As(new ss(.055,7),new mi({color:"#15120f",transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),90),this.dm.frustumCulled=!1,this.dm.count=0,this.di=0,t.add(this.dm),this.sh=new As(new ss(1,18).rotateX(-Math.PI/2),Dp("varying vec2 vU; uniform float uTime; void main(){ float k=smoothstep(1.,.15,length(vU)); gl_FragColor=vec4(0.,0.,.02,k*.5); }","varying vec2 vU; void main(){ vU=position.xz; gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }"),16),this.sh.frustumCulled=!1,this.sh.count=0,this.sh.renderOrder=1,t.add(this.sh),this.lights=[0,1].map(()=>{let r=new ga(16755285,0,9,1.8);return t.add(r),r}),this.li=0}add(t,e,i,s,r,a,o,l,c,h={}){this.p.length>=nc&&this.p.shift(),Rr.set(c);let d=h.glow??1;this.p.push({x:t,y:e,z:i,vx:s,vy:r,vz:a,size:o,life:l,t:0,r:Rr.r*d,g:Rr.g*d,b:Rr.b*d,a:h.a??1,k:h.t??0,gr:h.grav??0,dr:h.drag??0,grow:h.grow??0,rot:Math.random()*6,vr:h.spin??0,floor:h.floor??-99})}burst(t,e,i,s,r={}){for(let a=0;a<e;a++){let o=Math.random()*6.283,l=Math.random()*2-1,c=Math.sqrt(1-l*l),h=s*(.35+Math.random()*.65);this.add(t.x,t.y,t.z,Math.cos(o)*c*h+(r.vx||0),l*h+(r.up||0),Math.sin(o)*c*h+(r.vz||0),(r.size||.1)*(.6+Math.random()*.8),(r.life||.5)*(.6+Math.random()*.7),Array.isArray(i)?i[Math.floor(Math.random()*i.length)]:i,r)}}tracer(t,e,i,s,r,a,o="#ffd9a0",l=.014,c=.07){this.tr.length>=Pp&&this.tr.shift(),this.tr.push({x:t,y:e,z:i,ex:s,ey:r,ez:a,c:new Tt(o),w:l,life:c,t:0})}impact(t,e,i){let s=i==="neve"?"#ffffff":/legno|asse/.test(i)?"#b98a5a":/lamiera/.test(i)||!i?"#ffd59a":"#b9b0a4";this.burst(t,5,s,2.2,{vx:e.x*1.8,up:e.y*1.8+.8,vz:e.z*1.8,size:.05,life:.35,grav:9}),this.add(t.x+e.x*.05,t.y+e.y*.05,t.z+e.z*.05,e.x*.5,e.y*.5+.3,e.z*.5,.22,.4,s,{t:1,a:.45,grow:.7}),Ua.setFromUnitVectors(Lp,Np.set(e.x,e.y,e.z)),Cr.compose(Da.set(t.x+e.x*.012,t.y+e.y*.012,t.z+e.z*.012),Ua,bu.set(1,1,1)),this.dm.setMatrixAt(this.di,Cr),this.di=(this.di+1)%90,this.dm.count=Math.min(90,this.dm.count+1),this.dm.instanceMatrix.needsUpdate=!0}flash(t,e,i=30,s=9,r=.12){let a=this.lights[this.li=1-this.li];a.position.set(t.x,t.y,t.z),a.color.set(e),a.distance=s,a.p0=i,a.t=a.t0=r}boom(t,e,i=["#ffcf70","#ff8a2b","#ff5a1f"]){this.flash(t,i[1],160,e*4,.35),this.burst(t,22,i,e*2.4,{size:e*.26,life:.38,drag:4,glow:2.2}),this.burst(t,14,"#4a4440",e*1.1,{t:1,size:e*.35,life:1.1,a:.5,drag:2.5,grow:e*.5,up:1}),this.burst(t,18,"#ffd59a",e*3.4,{size:.07,life:.7,grav:12,glow:2}),this.add(t.x,t.y+.1,t.z,0,0,0,e*.5,.32,i[0],{t:4,grow:e*6,glow:1.6})}kill(t,e,i){let s={x:e.x,y:e.y+1,z:e.z};if(t==="fiocchi")this.burst(s,46,["#ffffff","#bfe6ff","#8fd0ff"],4,{t:3,size:.17,life:1.4,grav:2.5,drag:1.6,spin:3,up:1.6}),this.add(s.x,s.y,s.z,0,0,0,.4,.45,"#cfeeff",{t:4,grow:9});else if(t==="fiamme")this.burst(s,40,["#ffcf4a","#ff8a2b","#ff4a1f"],3,{size:.34,life:.8,grav:-6,drag:2,glow:2}),this.flash(s,"#ff7a2b",90,9,.5);else if(t==="fulmine"){let r=s.x,a=s.z,o=s.y+9;for(let l=0;l<9;l++){let c=s.x+(Math.random()-.5)*1.4*(l<8),h=s.z+(Math.random()-.5)*1.4*(l<8),d=o-1.1;this.tracer(r,o,a,c,d,h,"#bfe0ff",.05,.28),r=c,o=d,a=h}this.burst(s,26,["#ffffff","#9fd0ff"],7,{size:.08,life:.5,grav:8,glow:2}),this.flash(s,"#9fd0ff",220,16,.4)}else if(t==="regali")this.burst(s,40,["#c8303a","#2e8f5b","#ffb627","#f6f1e7","#2f77c4"],5.5,{t:2,size:.22,life:1.6,grav:9,drag:.6,spin:6,up:4,floor:e.y+.05});else if(t==="buconero"){for(let r=0;r<46;r++){let a=r/46*6.28*3,o=1.8+Math.random();this.add(s.x+Math.cos(a)*o,s.y+(Math.random()-.5)*.5,s.z+Math.sin(a)*o,-Math.cos(a)*o*1.7+Math.sin(a)*3,0,-Math.sin(a)*o*1.7-Math.cos(a)*3,.14,.6,r%2?"#b48bff":"#5a2ea6",{glow:2})}this.add(s.x,s.y,s.z,0,0,0,1.3,.7,"#05020a",{t:1,a:1,grow:-1.7}),this.flash(s,"#8a5cff",90,9,.6)}else this.burst(s,60,["#c8303a","#ffb627","#3fd6a8","#5fc9e8","#ff7ad1","#f6f1e7",i],5,{t:2,size:.1,life:1.7,grav:5,drag:1.4,spin:9,up:3,floor:e.y+.03})}update(t){let e=0,i=this.A.array,s=this.B.array,r=this.K.array,a=this.p;for(let l=0;l<a.length;l++){let c=a[l];if(c.t+=t,c.t>=c.life)continue;let h=Math.exp(-c.dr*t);c.vx*=h,c.vz*=h,c.vy=c.vy*h-c.gr*t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.y<c.floor&&(c.y=c.floor,c.vx=c.vz=c.vy=0,c.vr=0),c.size=Math.max(.001,c.size+c.grow*t),c.rot+=c.vr*t;let d=1-c.t/c.life,u=e*4;i[u]=c.x,i[u+1]=c.y,i[u+2]=c.z,i[u+3]=c.size,s[u]=c.r,s[u+1]=c.g,s[u+2]=c.b,s[u+3]=c.a*Math.min(1,d*2.2),r[e*2]=c.k,r[e*2+1]=c.rot,a[e++]=c}a.length=e,this.g.instanceCount=e,this.A.needsUpdate=this.B.needsUpdate=this.K.needsUpdate=!0;let o=0;for(let l of this.tr){if(l.t+=t,l.t>=l.life)continue;let c=1-l.t/l.life;Da.set(l.ex-l.x,l.ey-l.y,l.ez-l.z);let h=Da.length()||.01;Ua.setFromUnitVectors(Lp,Da.multiplyScalar(1/h)),Cr.compose(Np.set(l.x,l.y,l.z),Ua,bu.set(l.w*c,l.w*c,h)),this.tm.setMatrixAt(o,Cr),this.tm.setColorAt(o,Rr.copy(l.c).multiplyScalar(c*1.6)),this.tr[o++]=l}this.tr.length=o,this.tm.count=o,this.tm.instanceMatrix.needsUpdate=!0,this.tm.instanceColor&&(this.tm.instanceColor.needsUpdate=!0);for(let l of this.lights)l.t>0?(l.t-=t,l.intensity=l.p0*Math.max(0,l.t/l.t0)):l.intensity=0}shadows(t,e){let i=0;for(let s of t){if(i>=16)break;let r=e.ground(s.x,s.z,.1,s.y+.3),a=s.y-r;if(a>5)continue;let o=.46*(1+a*.15);Cr.compose(Da.set(s.x,r+.025,s.z),Ua.identity(),bu.set(o,1,o)),this.sh.setMatrixAt(i++,Cr)}this.sh.count=i,this.sh.instanceMatrix.needsUpdate=!0}clear(){this.p.length=0,this.tr.length=0,this.dm.count=0,this.di=0,this.sh.count=0}};var Ie=n=>({auto:!0,pellets:1,head:1.6,zoom:1.25,mob:1,ads:.16,fall:[22,55,.6],recoil:.5,snd:"rifle",...n}),Yt={falco:Ie({name:"Falco",kind:"Fucile d'assalto",slot:0,price:900,dmg:21,rpm:620,mag:30,reload:1.9,spread:[2,.35],recoil:.42,boxMag:[0,-.108,.155],d:"Equilibrato e affidabile a ogni distanza."}),vespa:Ie({name:"Vespa",kind:"Mitraglietta",slot:0,price:800,dmg:14,rpm:960,mag:34,reload:1.55,spread:[2.4,.9],recoil:.3,mob:1.08,fall:[11,32,.5],snd:"smg",boxMag:[0,-.2,-.03],d:"Raffica velocissima, letale da vicino."}),tuono:Ie({name:"Tuono",kind:"Fucile a pompa",slot:0,price:1100,dmg:12.5,pellets:9,rpm:78,mag:6,reload:2.5,spread:[4.2,3.2],recoil:3.2,auto:!1,head:1.25,fall:[6,20,.22],snd:"shotgun",d:"Nove pallettoni: un colpo a bruciapelo e via."}),tridente:Ie({name:"Tridente",kind:"Fucile a raffica",slot:0,price:1500,dmg:24,rpm:780,burst:3,burstGap:.3,mag:27,reload:2,spread:[1.8,.18],recoil:.4,zoom:1.45,d:"Tre colpi precisi per ogni pressione."}),dardo:Ie({name:"Dardo",kind:"Balestra esplosiva",slot:0,price:1900,dmg:62,rpm:70,mag:1,reload:1.05,spread:[.9,.1],recoil:1.2,auto:!1,zoom:1.5,proj:{speed:58,grav:7,r:2.2,splash:48,model:"dardo_mag",off:[0,-.103,-.3]},snd:"bow",d:"Dardi che esplodono poco dopo l\u2019impatto."}),lince:Ie({name:"Lince",kind:"Fucile di precisione",slot:0,price:2200,dmg:98,rpm:46,mag:5,reload:2.7,spread:[5.5,0],recoil:3.4,auto:!1,head:2.1,zoom:4,mob:.94,ads:.26,fall:[200,300,1],snd:"sniper",d:"Colpo alla testa: eliminazione immediata."}),colosso:Ie({name:"Colosso",kind:"Mitragliatrice",slot:0,price:2100,dmg:20,rpm:760,mag:90,reload:3.8,spread:[3,.8],recoil:.46,mob:.87,ads:.26,snd:"heavy",d:"Novanta colpi senza respirare. Pesa."}),nova:Ie({name:"Nova",kind:"Raggio al plasma",slot:0,price:2900,dmg:9.5,rpm:1200,mag:70,reload:2.2,spread:[.5,.1],recoil:.05,head:1.3,beam:!0,fall:[18,34,.4],snd:"beam",d:"Raggio continuo: tienilo sul bersaglio."}),meteora:Ie({name:"Meteora",kind:"Lanciarazzi",slot:0,price:3600,dmg:40,rpm:60,mag:2,reload:2.9,spread:[.6,.2],recoil:2.6,auto:!1,mob:.9,proj:{speed:34,grav:0,r:4.2,splash:95,model:"razzo",smoke:1},snd:"rocket",d:"Razzi ad area. S\xEC, puoi usarli per saltare."}),spillo:Ie({name:"Spillo",kind:"Pistola",slot:1,price:350,dmg:25,rpm:380,mag:14,reload:1.25,spread:[1.4,.3],recoil:.8,auto:!1,mob:1.08,fall:[16,40,.55],snd:"pistol",boxMag:[0,-.088,-.03],d:"Leggera e precisa, non tradisce mai."}),raffica:Ie({name:"Raffica",kind:"Pistola mitragliatrice",slot:1,price:700,dmg:12,rpm:1080,mag:22,reload:1.4,spread:[2.9,1.3],recoil:.42,mob:1.08,fall:[9,26,.45],snd:"smg",boxMag:[0,-.175,-.045],d:"Svuota il caricatore in un attimo."}),sceriffo:Ie({name:"Sceriffo",kind:"Revolver",slot:1,price:1e3,dmg:56,rpm:135,mag:6,reload:2.1,spread:[1.7,.12],recoil:2.2,auto:!1,head:1.9,zoom:1.4,mob:1.05,fall:[24,55,.65],snd:"revolver",d:"Sei colpi, tutti memorabili."}),bengala:Ie({name:"Bengala",kind:"Pistola lanciarazzi",slot:1,price:1200,dmg:30,rpm:60,mag:1,reload:1.35,spread:[.8,.2],recoil:1.4,auto:!1,mob:1.05,proj:{speed:42,grav:9,r:1.8,splash:20,burn:5,flare:1},snd:"flare",d:"Chi viene colpito prende fuoco."}),scintilla:Ie({name:"Scintilla",kind:"Pistola elettrica",slot:1,price:1700,dmg:34,rpm:190,mag:9,reload:1.6,spread:[.9,.1],recoil:.7,auto:!1,mob:1.06,chain:1,slow:.7,snd:"zap",d:"La scarica rallenta e salta sui vicini."}),pugnale:Ie({name:"Pugnale",kind:"Lama corta",slot:2,price:250,dmg:52,rpm:125,mob:1.16,reach:2.3,back:2.4,snd:"swish",d:"Alle spalle \xE8 micidiale. Corri pi\xF9 veloce."}),padella:Ie({name:"Padella",kind:"Utensile contundente",slot:2,price:600,dmg:60,rpm:92,mob:1.12,reach:2.5,knock:9,snd:"swish",hit:"pan",d:"DONG. Spinge via chiunque."}),caramella:Ie({name:"Bastoncino",kind:"Zucchero filante",slot:2,price:850,dmg:48,rpm:108,mob:1.14,reach:2.8,heal:22,snd:"swish",d:"Ogni colpo a segno ti rid\xE0 salute."}),katana:Ie({name:"Katana",kind:"Lama lunga",slot:2,price:1500,dmg:62,rpm:105,mob:1.14,reach:3.1,lunge:9,snd:"swish",d:"Ogni fendente ti lancia in avanti."}),martello:Ie({name:"Martellone",kind:"Arma pesante",slot:2,price:1900,dmg:105,rpm:56,mob:1,reach:3,knock:13,aoe:2.4,snd:"swishh",d:"Lento, ma fa volare tutti."}),granata:Ie({name:"Granata",kind:"Esplosiva",slot:3,price:300,dmg:0,cd:11,thr:{fuse:1.7,r:5,splash:105,bounce:.42},d:"Un classico. Rimbalza, poi botto."}),palladineve:Ie({name:"Palla di neve",kind:"Congelante",slot:3,price:550,dmg:0,cd:12,thr:{impact:1,r:4.2,splash:22,ice:2.6},d:"Congela e rallenta chi sta nell\u2019area."}),molotov:Ie({name:"Molotov",kind:"Incendiaria",slot:3,price:700,dmg:0,cd:15,thr:{impact:1,r:3.2,splash:14,fire:6},d:"Lascia a terra una pozza di fuoco."}),fumogeno:Ie({name:"Fumogeno",kind:"Copertura",slot:3,price:400,dmg:0,cd:16,thr:{fuse:.9,r:4.6,smoke:9,bounce:.3},d:"I nemici nel fumo non ti vedono."}),medikit:Ie({name:"Medikit",kind:"Cura",slot:3,price:650,dmg:0,cd:18,self:{heal:75,time:.9},d:"Ti cura subito di 75 punti."})},rc=["Primaria","Secondaria","Corpo a corpo","Utilit\xE0"],qn=[{n:"Comune",c:"#b9c0c4",m:1,b:0},{n:"Rara",c:"#4fb3e8",m:1.55,b:.02},{n:"Epica",c:"#c078e8",m:2.4,b:.04},{n:"Leggendaria",c:"#ffb627",m:4,b:.06},{n:"Mitica",c:"#ff5a4d",m:7,b:.08}],fs={sight:{n:"Mirino",o:{puntorosso:["Punto rosso",150,{zoom:1.35}],olografico:["Olografico",220,{zoom:1.5}],ottica2:["Ottica 2,5\xD7",380,{zoom:2.5,ads:1.15}],ottica6:["Ottica 5\xD7",600,{zoom:5,ads:1.35}]}},barrel:{n:"Canna",o:{silenziatore:["Silenziatore",350,{silent:1,range:.9}],compensatore:["Compensatore",300,{recoil:.7}],cannalunga:["Canna lunga",420,{range:1.35,spread:.85}]}},under:{n:"Sotto canna",o:{impugnatura:["Impugnatura",280,{recoil:.85,ads:.85}],laser:["Laser",320,{hip:.62}]}},mag:{n:"Caricatore",o:{esteso:["Esteso",450,{mag:1.4,reload:1.12}],rapido:["Rapido",380,{reload:.72}]}}},ac=(n,t)=>Yt[n].slot>1?!1:t==="sight"?!["meteora","bengala"].includes(n):t==="barrel"?!["dardo","meteora","nova","bengala","scintilla"].includes(n):t==="under"?["falco","vespa","lince","tridente","colosso","dardo","nova","spillo","raffica"].includes(n):!["dardo","bengala"].includes(n);function ps(n){let t=Yt[n.w],e=qn[n.q||0].b,i={...t,id:n.w,dmg:t.dmg*(1+e+(n.roll||0)),reload:(t.reload||0)*(1-e),spread:[...t.spread||[0,0]],fall:[...t.fall],hip:1};n.w==="lince"&&(i.zoom=5);for(let s in n.att||{}){let r=n.att[s]&&fs[s].o[n.att[s]];if(!r)continue;let a=r[2];a.zoom&&(i.zoom=a.zoom),a.ads&&(i.ads*=a.ads),a.silent&&(i.silent=1),a.range&&(i.fall[0]*=a.range,i.fall[1]*=a.range),a.recoil&&(i.recoil*=a.recoil),a.spread&&(i.spread[0]*=a.spread,i.spread[1]*=a.spread),a.hip&&(i.spread[0]*=a.hip),a.mag&&(i.mag=Math.round(i.mag*a.mag)),a.reload&&(i.reload*=a.reload)}return i.scoped=i.zoom>=2.4,i}var Ir=[{n:"Officina",a:"#4a5560",b:"#23272c",c:"#e0a63a",g:"#6fe3ff",p:"#2d343b",pat:0,fin:"opaco"},{n:"Bosco",a:"#5c6b43",b:"#33291f",c:"#c98f3c",g:"#d7ff7a",p:"#2f3a22",pat:1,fin:"opaco"},{n:"Vernice rossa",a:"#c8303a",b:"#22252a",c:"#f3ead8",g:"#ffd166",p:"#7a1620",pat:0,fin:"lucido"},{n:"Deserto",a:"#c9a36a",b:"#5a4632",c:"#7a2e22",g:"#ff9d5c",p:"#8a6a3e",pat:9,fin:"opaco"},{n:"Artico",a:"#e8eef2",b:"#5b7486",c:"#2f8fc4",g:"#9be8ff",p:"#8fb4c9",pat:11,fin:"lucido"},{n:"Tigrata",a:"#ef8b2c",b:"#1c1a18",c:"#f7f0df",g:"#ffe08a",p:"#17120d",pat:7,fin:"lucido"},{n:"Oceano",a:"#1c6f8c",b:"#0e2c3a",c:"#f2c14e",g:"#5ff2ff",p:"#5fc9c0",pat:17,fin:"metallo"},{n:"Circuito",a:"#1a1f2b",b:"#0d0f14",c:"#43e08c",g:"#43e08c",p:"#43e08c",pat:15,fin:"opaco"},{n:"Leopardo",a:"#e2b45c",b:"#3a2415",c:"#2a1a10",g:"#ffcf70",p:"#8a5524",pat:8,fin:"velluto"},{n:"Oro zecchino",a:"#f0b63e",b:"#3a2a12",c:"#fff1c4",g:"#fff1a8",p:"#c98a1e",pat:0,fin:"metallo"},{n:"Magma",a:"#1b1412",b:"#0f0b0a",c:"#ff6a2b",g:"#ff8a3c",p:"#ff5a1f",pat:16,fin:"opaco"},{n:"Nebulosa",a:"#5a2ea6",b:"#150f2a",c:"#ff7ad1",g:"#b48bff",p:"#38d6ff",pat:10,fin:"lucido"},{n:"Aurora",a:"#3fd6a8",b:"#122a33",c:"#b48bff",g:"#8dffde",p:"#7a5cff",pat:12,fin:"iride"},{n:"Drago",a:"#8e1420",b:"#140a0a",c:"#f0b63e",g:"#ff5a1f",p:"#ffb32e",pat:13,fin:"cromo"}],Cy=[[0,1,2,3],[2,3,4,5,6],[5,6,7,8],[9,10,11],[11,12,13]],Pe=(n,t,e,i,s=t,r=0,a="lucido")=>({a:n,b:t,c:e,g:i,p:s,pat:r,fin:a}),Iy={falco:Pe("#3f4d63","#1c2028","#e9eef4","#43e4ff"),vespa:Pe("#ffc31a","#1b191e","#fff2a8","#2fe0ff"),spillo:Pe("#dfe5ec","#22262e","#43e4ff","#43e4ff"),pugnale:Pe("#2f9be0","#23272f","#e9eef4","#8fe6ff"),padella:Pe("#3b4048","#8a4a28","#c98f3c","#ffd166"),granata:Pe("#55813c","#1f2620","#ffc53a","#ff5a3c"),fumogeno:Pe("#8d99a6","#262b33","#ff8a2b","#ffd166"),tuono:Pe("#2348c4","#15182b","#ffcb2e","#fff27a"),raffica:Pe("#f0356f","#1d1826","#ffd9e4","#5ff0ff"),bengala:Pe("#e8481f","#2a1512","#ffc44d","#ffa52e","#7a1410",18),molotov:Pe("#2f7d4a","#f1e2c0","#ffbe2e","#ff8a2b"),palladineve:Pe("#dff2ff","#5fa8d8","#ffffff","#86dcff"),medikit:Pe("#e22a3a","#f3f4f6","#c9d2da","#ff3d4d"),caramella:Pe("#e0182a","#fff8f2","#18a048","#ffd76a"),tridente:Pe("#6420d0","#1b1033","#ffa6ec","#ff86f2","#1c0850",10),dardo:Pe("#a4e012","#15170f","#d6ff3a","#e4ff5a","#25420a",18),lince:Pe("#4a6bff","#242a78","#ffc4f8","#7fe0ff","#d58cff",19,"iride"),colosso:Pe("#6d18cf","#1a0d2c","#ffb92a","#ffe27a"),sceriffo:Pe("#8f1cff","#260a4c","#ff8af6","#ff52f0","#ff6bff",10),scintilla:Pe("#1f9dbd","#0f2a3c","#d2f5ff","#4ff8ff"),nova:Pe("#8126f0","#1b1028","#ff62e4","#66e2ff","#ff5cf0",10),meteora:Pe("#a80f1a","#15111c","#e6a336","#ff2f48","#2a0408",16),katana:Pe("#5a35b4","#17102a","#d0a4ff","#ff62f6","#9f7bff",19),martello:Pe("#8a18ee","#1b1028","#ff8af0","#ff4cf2","#ff6bff",10)},ms=n=>({...Iy[n],n:"Originale"}),Up=(n,t,e=Math.random)=>{let i=Cy[t],s=e();if(s<.6)return ms(n);let{n:r,...a}=Ir[i[Math.floor((s-.6)/.4*i.length)]];return{...a,n:r}},Fp=n=>{let t=n&&Ir.find(e=>e.n===n.n);return!!t&&Object.keys(t).every(e=>t[e]===n[e])},ds={head:{n:"Testa",o:[["umano","Umano",0],["robot","Robot",0],["teschio","Teschio",0],["volpe","Volpe",0],["rettile","Rettile",0],["pupazzo","Pupazzo di neve",0]]},ears:{n:"Orecchie",o:[["no","Nessuna",0],["umane","Tonde",0],["elfo","Elfiche",0],["gatto","Gatto",0],["coniglio","Coniglio",0],["alce","Palchi di renna",0]]},eyes:{n:"Occhi",o:[["normali","Normali",0],["decisi","Decisi",0],["assonnati","Assonnati",0],["spalancati","Spalancati",0],["felini","Felini",0],["laser","Laser",0],["demone","Demone",0]]},brows:{n:"Sopracciglia",o:[["no","Nessuna",0],["naturali","Naturali",0],["folte","Folte",0],["arrabbiate","Arrabbiate",0],["sottili","Sottili",0],["triste","Tristi",0]]},mouth:{n:"Bocca",o:[["neutra","Neutra",0],["sorriso","Sorriso",0],["ghigno","Ghigno",0],["denti","A tutti denti",0],["zanne","Vampiro",0]]},beard:{n:"Barba",o:[["no","Nessuna",0],["corta","Corta",0],["lunga","Lunga",0],["baffi","Baffi",0],["manubrio","Manubrio",0],["pizzetto","Pizzetto",0],["natale","Babbo Natale",0]]},hair:{n:"Capelli",o:[["no","Calvo",0],["rasati","Rasati",0],["corti","Corti",0],["ciuffo","Ciuffo",0],["sfumatura","Sfumatura",0],["mohawk","Cresta",0],["spettinati","Punte",0],["caschetto","Caschetto",0],["lunghi","Lunghi",0],["onde","Onde",0],["frangia","Lunghi con frangia",0],["coda","Coda alta",0],["chignon","Chignon",0],["ricci","Ricci",0],["trecce","Trecce",0],["dread","Dread",0],["fiamma","Fiamma",0]]},hat:{n:"Copricapo",o:[["no","Nessuno",0],["natale","Babbo Natale",0],["berretto","Berretto",0],["lana","Pompon",0],["elfo","Elfo",0],["cuffie","Cuffie",0],["cowboy","Cowboy",0],["elmetto","Elmetto",0],["cilindro","Cilindro",0],["strega","Strega",0],["ninja","Ninja",0],["corna","Corna",0],["futuro","Casco spaziale",0],["corona","Corona",0],["aureola","Aureola",0]]},face:{n:"Viso",o:[["no","Niente",0],["occhiali","Occhiali scuri",0],["tondi","Occhiali tondi",0],["naso","Naso luminoso",0],["benda","Benda",0],["ninja","Bandana",0],["visore","Visore",0],["hockey","Hockey",0],["gas","Antigas",0],["oni","Oni",0]]},torso:{n:"Busto",o:[["maglietta","Maglietta",0],["canotta","Canotta",0],["felpa","Felpa",0],["maglione","Maglione",0],["tattica","Tattica",0],["kimono","Kimono",0],["completo","Completo",0],["cappotto","Cappotto",0],["tuta","Tuta spaziale",0],["armatura","Armatura",0]]},legs:{n:"Gambe",o:[["jeans","Jeans",0],["corti","Pantaloncini",0],["jogger","Jogger",0],["cargo","Cargo",0],["leggings","Leggings",0],["eleganti","Eleganti",0],["kilt","Kilt",0],["armatura","Armatura",0]]},shoes:{n:"Scarpe",o:[["no","Scalzo",0],["sneakers","Sneakers",0],["stivali","Stivali",0],["elfo","Elfo",0],["corazzati","Corazzati",0],["hover","Hover",0]]},gloves:{n:"Mani",o:[["no","Nude",0],["mezzedita","Mezze dita",0],["pelle","Pelle",0],["corazza","Corazza",0],["artigli","Artigli",0]]},shoulders:{n:"Spalle",o:[["no","Niente",0],["spalline","Spalline",0],["pelliccia","Pelliccia",0],["placche","Placche",0],["spuntoni","Spuntoni",0],["sfere","Reattori",0]]},back:{n:"Schiena",o:[["no","Niente",0],["zaino","Zaino",0],["mantello","Mantello",0],["sacco","Sacco dei doni",0],["scudo","Scudo",0],["katane","Katane",0],["jetpack","Jetpack",0],["ali_drago","Ali di drago",0],["ali_meccaniche","Ali meccaniche",0],["ali_angelo","Ali d\u2019angelo",0]]},tail:{n:"Coda",o:[["no","Nessuna",0],["gatto","Gatto",0],["volpe","Volpe",0],["robot","Robot",0],["drago","Drago",0]]}},oc=[["height","Altezza",.84,1.16],["build","Corporatura",.78,1.45],["head","Testa",.85,1.7],["neck","Collo",.6,1.7],["shoulders","Spalle",.75,1.45],["chest","Petto",.8,1.5],["waist","Vita",.72,1.4],["belly","Pancia",1,2.1],["hips","Fianchi",.8,1.4],["torso","Busto",.85,1.2],["arms","Muscoli braccia",.7,1.8],["armLen","Lunghezza braccia",.88,1.18],["hands","Mani",.8,1.7],["legs","Lunghezza gambe",.78,1.22],["thighs","Muscoli gambe",.75,1.6],["feet","Piedi",.85,1.7],["hairVol","Volume capelli",.9,1.5],["hatSize","Misura cappello",.85,1.8],["faceSize","Misura maschera",.9,1.4],["wings","Ali",.6,1.6],["tail","Coda",.6,1.8]],Su=[["eye","Occhi"],["eyeGap","Distanza occhi"],["eyeY","Altezza occhi"],["brow","Altezza sopracciglia"],["mouth","Bocca"],["ears","Orecchie"]],Fa=[["coriandoli","Coriandoli",0],["fiocchi","Fiocchi di neve",0],["fiamme","Fiammata",0],["fulmine","Fulmine",0],["regali","Pioggia di regali",0],["buconero","Buco nero",0]],lc=[["no","Nessuna",0],["neve","Nevicata",0],["scintille","Scintille",0],["fuoco","Fuoco",0],["stelle","Stelle",0],["veleno","Tossica",0]],Oa=[["braccia","Braccia conserte",0],["saluto","Saluto",0],["vittoria","Esultanza",0],["ballo","Balletto",0],["muscoli","Muscoli",0],["inchino","Inchino",0],["robot","Robot",0],["twist","Twist",0],["touch","KATSEYE \xB7 Touch",0],["gnarly","KATSEYE \xB7 Gnarly",0],["gabriela","KATSEYE \xB7 Gabriela",0],["pinkyup","KATSEYE \xB7 Pinky Up",0]],Op=[[1,"Novellino"],[3,"Attaccabrighe"],[5,"Testa calda"],[8,"Terrore del borgo"],[12,"Mercante d\u2019armi"],[16,"Campione di quartiere"],[22,"Leggenda del porto"],[30,"Re dei Titani"]],Ii=(n,t,e,i="#5ff2ff",s=t,r=0,a="opaco")=>({a:n,b:t,c:e,g:i,p:s,pat:r,fin:a}),wu=["#fbe0cc","#f2c6a0","#e0a57a","#c4845a","#9c603c","#6e4028","#46281a","#8fd0a0","#7fb2e8","#c79be0","#e87a7a","#f2d35c","#b9c4cc","#3a4250"],wn=["#f6f1e7","#c9ced1","#7d868c","#3a4047","#15171a","#5c3b26","#a8713f","#e2c08d","#c8303a","#7a1620","#ef6a4c","#ef8b2c","#ffb627","#f7e06a","#9ccf4e","#2e8f5b","#1c4d3a","#3fd6a8","#5fc9e8","#2f77c4","#1f3264","#5a2ea6","#b06be0","#ff7ad1","#d8486a"];function Xn(){return{skin:"#e0a57a",skin2:"#f3e2cf",skinFin:"opaco",hair2:"#d8486a",hairPat:0,hairFin:"opaco",iris:"#3d8f6a",lip:"#4a2320",brow:"#2c1a10",paint:0,paintCol:"#c8303a",tattoo:0,head:"umano",ears:"no",eyes:"normali",brows:"naturali",mouth:"sorriso",beard:"no",hair:"ciuffo",hairCol:null,hat:"no",face:"no",torso:"felpa",legs:"cargo",shoes:"sneakers",gloves:"mezzedita",shoulders:"no",back:"no",tail:"no",body:{head:1.14},face3:{},killfx:"coriandoli",aura:"no",auraCol:"#ffd166",emote:"braccia",style:{torso:Ii("#c8303a","#f3ead8","#ffb627"),legs:Ii("#37414d","#232a33","#ffb627"),shoes:Ii("#f3ead8","#22252a","#c8303a"),gloves:Ii("#2a2d33","#c8303a","#ffb627"),hat:Ii("#c8303a","#f3ead8","#ffb627"),face:Ii("#22252a","#8a8f96","#c8303a"),shoulders:Ii("#5a6570","#33393f","#ffb627"),back:Ii("#3d4a38","#7a6a48","#c98f3c"),tail:Ii("#d9742c","#f6f1e7","#22252a"),hair:Ii("#3b2417","#d8486a","#ffb627","#ff8a2b"),ears:Ii("#6b4a30","#f2d9c4","#ffb627"),head:Ii("#c4c9cc","#7d868c","#ef8b2c"),eyes:Ii("#fff","#fff","#fff","#ff4a3d")}}}var cn=n=>({...n,hairPiece:n.hair,hair:n.hairCol||"#3b2417"}),xi=(n,t)=>n[Math.floor(t()*n.length)];function Pr(n=Math.random,t=null){let e=Xn(),i=[["#c8303a","#f3ead8","#ffb627"],["#1f3264","#ffb627","#ef6a4c"],["#1c4d3a","#e2c08d","#c8303a"],["#15171a","#ef8b2c","#f6f1e7"],["#5a2ea6","#ff7ad1","#5fc9e8"],["#f6f1e7","#2f77c4","#c8303a"],["#ef8b2c","#1f3264","#f7e06a"],["#3a4047","#3fd6a8","#f6f1e7"],["#7a1620","#15171a","#ffb627"],["#9ccf4e","#1c4d3a","#f7e06a"],["#5fc9e8","#f6f1e7","#d8486a"]],s=xi(i,n);for(let a in ds){let o=ds[a].o.filter(l=>!t||!l[2]||t.includes(a+":"+l[0]));e[a]=xi(o,n)[0],["hat","face","shoulders","back","tail","beard"].includes(a)&&n()<.52&&(e[a]="no")}n()<.62&&(e.head="umano"),n()<.7&&(e.ears="no"),e.skin=e.head==="umano"?xi(wu.slice(0,n()<.85?7:14),n):{robot:xi(["#c9ced1","#ffb627","#5fc9e8","#3a4047"],n),teschio:"#ece4d0",volpe:"#d9742c",rettile:xi(["#5fae5a","#3fa6a0","#b0504a"],n),pupazzo:"#f6f4ee"}[e.head],e.hairCol=xi(["#1b120c","#3b2417","#6b3f22","#a8713f","#e2c08d","#c04a22","#c9ced1","#d8486a","#5fc9e8","#5a2ea6","#9ccf4e"],n),e.brow=e.hairCol,e.iris=xi(["#3d8f6a","#3d7fc4","#6b4426","#8a97a0","#c98f2e","#7a4ac0"],n),e.hairPat=n()<.15?12:0,e.hair2=xi(wn,n);for(let a in e.style){let o=n()<.75?s:xi(i,n),l=n();e.style[a]={...Ii(...l<.6?o:[o[1],o[0],o[2]]),g:xi(["#5ff2ff","#ff8a2b","#8dff7a","#ff4a6a","#ffe08a"],n),p:xi([o[1],o[2],"#15171a"],n),pat:n()<.3?1+Math.floor(n()*(Py-1)):0,fin:xi(["opaco","opaco","opaco","lucido","metallo","velluto"],n)}}let r=(a,o)=>a+(o-a)*(n()+n())/2;return e.body={head:r(1.05,1.3),height:r(.92,1.08),build:r(.85,1.3),shoulders:r(.9,1.2),belly:n()<.2?r(1.2,2):1,arms:r(.85,1.4),legs:r(.92,1.08),hands:r(.95,1.25),feet:r(1,1.25)},e.face3={eye:r(-.5,.7),eyeGap:r(-.5,.6),eyeY:r(-.4,.4),mouth:r(-.4,.7)},e.paint=n()<.22?1+Math.floor(n()*9):0,e.paintCol=xi(s,n),e.tattoo=n()<.08?xi([2,15,7],n):0,e.killfx=xi(Fa,n)[0],e.aura="no",e.emote=xi(Oa,n)[0],e}var Py=18,hn=["Gigi_Tuono","NonnaLaser","xXPandoroXx","Torrone99","IlMaresciallo","Zampogna","MimmoMira","LaBefana","CapitanRag\xF9","Struffolo","BrunoBotta","GattoVolante","Pistacchia","DonCamper","ErPi\xF9Forte","Sbirulino77","MissPanettone","TizioACaso","Cotechino","LadyGrimilde","Furia_Rosa","Bombolone","ZioPeppe","Scamorza","Ghiacciolo","KekkoKO","Trottola","Mandarina","SorCesare","Pinolo"],cc=[["tutti","Tutti"],[1,"1v1"],[2,"2v2"],[3,"3v3"],[4,"4v4"],[5,"5v5"]],Fi={facile:{n:"Facile",react:.75,err:5.2,turn:3.6,burst:.45,m:.7,dmg:.6},normale:{n:"Normale",react:.46,err:3.1,turn:5.5,burst:.7,m:1,dmg:.8},difficile:{n:"Difficile",react:.28,err:1.9,turn:8,burst:.9,m:1.4,dmg:1},incubo:{n:"Incubo",react:.15,err:1,turn:12,burst:1,m:2,dmg:1.1}};var hc=[{v:4,date:"26 dicembre",title:"Mappe sistemate",items:["Nel Borgo di Natale le montagne non spuntano pi\xF9 dentro la mappa.","A Porto Vecchio c\u2019\xE8 un muro nuovo ai lati e dietro il faro: passando dietro le case non si vede pi\xF9 fuori."]},{v:3,date:"26 dicembre",title:"La bacheca delle novit\xE0",items:["Quando il gioco cambia, ora compare questo foglio che ti spiega cosa c\u2019\xE8 di nuovo.","Lo vuoi rileggere? Vai in Impostazioni e premi \u201CLeggi le novit\xE0\u201D."]},{v:2,date:"25 dicembre",title:"Gioca con i tuoi amici",items:["Con il pulsante Online crei il tuo account, aggiungi gli amici e giocate insieme nella stessa partita.","I personaggi hanno un aspetto nuovo: sembrano giocattoli fatti a blocchi.","Ci sono 4 balli nuovi ispirati alle KATSEYE.","Il gioco ha un nome nuovo: TITAN CLASH."]},{v:1,date:"24 dicembre",title:"Squadre e armi nuove",items:["Puoi giocare a squadre: da 1 contro 1 fino a 5 contro 5. I tuoi compagni non possono farti male.","Le 24 armi sono state ridisegnate e hanno nuovi colori.","Vestiti, capelli e accessori per il personaggio ora sono tutti gratis."]}],uc=hc[0].v;var Au="baruffa-v1",Tn=()=>Date.now(),Ly=0,Yn=(n,t=0,e=Math.random)=>({u:Tn().toString(36)+(Ly++).toString(36)+Math.floor(Math.random()*1e6).toString(36),w:n,q:t,roll:Math.round((e()*.06-.02)*1e3)/1e3,skin:Up(n,t,e),att:{},k:0});function zp(){let n=["falco","spillo","pugnale","granata"].map(t=>Yn(t));return n.forEach(t=>{t.roll=0,t.skin=ms(t.w)}),{v:1,art:3,name:"Giocatore",coins:1500,xp:0,inv:n,load:n.map(t=>t.u),look:{...Xn(),hairCol:"#3b2417"},presets:[null,null,null,null,null,null],owned:[],att:[],sales:[],impact:{},bought:[],stats:{k:0,d:0,win:0,games:0,best:0,earn:0},set:{sens:1,adsSens:.7,assist:!0,autofire:!1,vol:.8,music:.5,quality:"auto",btn:1,left:!1,fps:!1,invert:!1,fov:100,vib:!0},opt:{mode:"tutti",map:"borgo",diff:"normale",bots:7,time:5,goal:20},day:"",news:uc}}var X;try{X=JSON.parse(localStorage.getItem(Au))}catch{}if(!X||X.v!==1)X=zp();else{let n=zp();if(!X.art)for(let t of X.inv)Fp(t.skin)&&(t.skin=ms(t.w));X.news??=0;for(let t in n)X[t]===void 0&&(X[t]=n[t]);if(X.set={...n.set,...X.set},X.opt={...n.opt,...X.opt},X.look={...n.look,...X.look,style:{...n.look.style,...X.look.style}},X.art<3){for(let t of[X.look,...X.presets])t&&(t.ears==="umane"&&(t.ears="no"),t.lip==="#b8685a"&&(t.lip=n.look.lip));X.art=3}}var Eu,Kt=n=>{clearTimeout(Eu);let t=()=>{try{localStorage.setItem(Au,JSON.stringify(X))}catch{}};n?t():Eu=setTimeout(t,250)},kp=()=>{clearTimeout(Eu),localStorage.removeItem(Au),location.reload()},Ru=n=>X.inv.find(t=>t.u===n),Lr=()=>X.load.map((n,t)=>Ru(n)||X.inv.find(e=>Yt[e.w].slot===t)),fc=(n,t,e)=>!e||X.owned.includes(n+":"+t),za=n=>X.coins<n?!1:(X.coins-=Math.round(n),Kt(),!0),ka=(n=X.xp)=>{let t=1,e=300;for(;n>=e;)n-=e,t++,e=Math.round(e*1.13+40);return{l:t,cur:n,need:e}},dc=(n,t=0)=>{let e=2166136261^t;for(let i of String(n))e=Math.imul(e^i.charCodeAt(0),16777619);return e^=e>>>13,e=Math.imul(e,1274126177),((e^e>>>16)>>>0)/4294967296},Tu=(n,t)=>{let e=Math.floor(t),i=t-e,s=i*i*(3-2*i);return(dc(n,e)*(1-s)+dc(n,e+1)*s)*2-1};function Cu(n,t=Tn()){let e=t/6e4,i=X.impact[n],s=i&&t>=i[1]?i[0]*Math.exp(-(t-i[1])/18e5):0;return Math.max(.55,1+.2*Tu(n+"a",e/95)+.11*Tu(n+"b",e/23)+.05*Tu(n+"c",e/5)+s)}var Bp=(n,t=40,e=4)=>Array.from({length:t},(i,s)=>Cu(n,Tn()-(t-1-s)*e*6e4)),pc=(n,t)=>{let e=X.impact[n],i=e?e[0]*Math.exp(-(Tn()-e[1])/18e5):0;X.impact[n]=[Math.max(-.3,Math.min(.3,i+t)),Tn()]},Ny=n=>Object.entries(n.att||{}).reduce((t,[e,i])=>t+(i?fs[e].o[i][1]*.4:0),0),En=(n,t)=>Math.round((Yt[n.w].price*qn[n.q].m*(1+(n.roll||0)*4)+Ny(n)+Math.min(300,(n.k||0)*2))*Cu(n.w,t)/5)*5,Iu=n=>Math.round(Yt[n].price*Cu(n)/5)*5;function Hp(n){let t=Iu(n);if(!za(t))return null;let e=Yn(n,0);return e.skin=ms(n),X.inv.push(e),pc(n,.03),Kt(),e}var mc=n=>X.inv.filter(t=>Yt[t.w].slot===Yt[n.w].slot).length>1;function Vp(n){X.inv=X.inv.filter(e=>e.u!==n.u);let t=Yt[n.w].slot;X.load[t]===n.u&&(X.load[t]=X.inv.find(e=>Yt[e.w].slot===t)?.u)}var Pu=n=>Math.round(En(n)*.7/5)*5;function Gp(n){if(!mc(n))return 0;let t=Pu(n);return Vp(n),X.coins+=t,X.stats.earn+=t,pc(n.w,-.04),Kt(),t}function Lu(){let n=Math.floor(Tn()/48e4),t=[],e=Object.keys(Yt);for(let i=0;i<14;i++){let s=0,r=()=>dc("m"+i+"_"+s++,n),a=r(),o=a<.34?0:a<.66?1:a<.86?2:a<.965?3:4,l=e[Math.floor(r()*e.length)],c=Yn(l,o,r);if(c.u=`L${n}_${i}`,c.k=Math.floor(r()*60),X.bought.includes(c.u))continue;let h=r()<.22?.68+r()*.16:.92+r()*.42;t.push({item:c,seller:hn[Math.floor(r()*hn.length)],price:Math.round(En(c,n*48e4)*h/5)*5,val:En(c)})}return{list:t,next:(n+1)*48e4-Tn()}}function Wp(n){if(X.bought.includes(n.item.u)||!za(n.price))return null;X.bought=[...X.bought.slice(-60),n.item.u];let t={...n.item,u:Yn("falco").u};return X.inv.push(t),pc(t.w,.02),Kt(),t}function qp(n,t){if(n.tries>=3)return{t:"no"};n.tries=(n.tries||0)+1;let e=Math.max(n.price*(.82+dc(n.item.u,7)*.13),n.val*.6);if(t>=e)return n.price=t,{t:"ok"};let i=Math.round((n.price*.55+e*.45)/5)*5;return t<e*.7||n.tries>=3?(n.tries=3,{t:"no"}):(n.price=Math.max(i,t),{t:"contro",p:n.price})}function Xp(n,t){return!mc(n)||X.sales.length>=4?!1:(Vp(n),X.sales.push({item:n,price:t,t:Tn(),last:Tn(),offers:[],sold:0}),Kt(),!0)}function Yp(){let n=[],t=Tn();for(let e of X.sales){if(e.sold)continue;let i=Math.min(6*3600,(t-e.last)/1e3);if(e.last=t,i<=0)continue;let s=e.price/En(e.item),r=70*Math.exp(4.2*(s-.95));if(Math.random()<1-Math.exp(-i/r))e.sold=e.price,e.buyer=hn[Math.floor(Math.random()*hn.length)],n.push(e);else if(s<2.2&&e.offers.length<2&&Math.random()<1-Math.exp(-i/100)){let a=Math.round(Math.min(e.price*.95,En(e.item)*(.78+Math.random()*.24))/5)*5;e.offers.push({n:hn[Math.floor(Math.random()*hn.length)],p:a}),n.push({offer:a,item:e.item})}}return X.sales.length&&Kt(),n}function gc(n){X.sales=X.sales.filter(t=>t!==n),n.sold?(X.coins+=n.sold,X.stats.earn+=n.sold,pc(n.item.w,-.02)):X.inv.push(n.item),Kt()}function $p(n,t){n.sold=t.p,n.buyer=t.n,gc(n)}var Zp=(n,t)=>{n.offers=n.offers.filter(e=>e!==t),Kt()};var ht=(n=0,t=0,e=0)=>new H(n,t,e),Zn=()=>new ii,Os=(n,t,e)=>Math.min(e,Math.max(t,n)),Yi=(n,t,e)=>n+(t-n)*e,Uy=new Set(["head","ears","eyes","brows","mouth","beard"]),Fy=["head","ears","eyes","brows","mouth","beard","hair","hat","face","torso","legs","shoes","gloves","shoulders","back","tail"],$i=.70710678,Oy={legs:.82,torso:.92,head:1.06,neck:.42},zy=1.09;function ky(n){let t=Ri.chars.bones,e=t.length,i=[],s=[],r=d=>(n[d]??1)*(Oy[d]||1),a=r("build"),o=(d,u,f)=>[d,u,f];t.forEach(([d,u,f],p)=>{let v=d.replace(/[LR]$/,""),g;if(v==="hips"?g=o(a,1,a):v==="spine"?g=o(a,r("torso"),a):v==="chest"?g=o(a*.5+.5,r("torso"),a):v==="clav"?g=o(1,1,1):v==="neck"?g=o(.6+.4*a,r("neck"),.6+.4*a):v==="head"||v==="hairb"?g=o(r("head"),r("head"),r("head")):v==="uarm"||v==="farm"?g={t:a*r("arms"),l:r("armLen")}:v==="hand"?g=o(r("hands"),r("hands"),r("hands")):v==="uleg"||v==="lleg"?g=o(a*r("thighs"),r("legs"),a*r("thighs")):v==="foot"?g=o(r("feet"),r("feet"),r("feet")):v.startsWith("tail")?g=o(r("tail"),r("tail"),r("tail")):v==="wing"?g=o(r("wings"),r("wings"),r("wings")):g=o(1,r("legs"),1),i.push(g),u<0){s.push([f[0],0,f[2]]);return}let m=[f[0]-t[u][2][0],f[1]-t[u][2][1],f[2]-t[u][2][2]],y=Kp(i[u],m,d);v==="clav"&&(y[0]*=r("shoulders")),v==="uarm"&&(y[0]+=(r("shoulders")-1)*.13*Math.sign(y[0])+(a-1)*.05*Math.sign(y[0])),v==="uleg"&&(y[0]*=.6+.4*r("hips")),s.push([s[u][0]+y[0],s[u][1]+y[1],s[u][2]+y[2]])});let l=Math.abs(s[14][1]-s[13][1])+Math.abs(s[15][1]-s[14][1]),c=.085*r("feet"),h=c-s[15][1];return s.forEach(d=>d[1]+=h),{S:i,P:s,leg:l,foot:c}}function Kp(n,t,e){if(n.l===void 0)return[t[0]*n[0],t[1]*n[1],t[2]*n[2]];let i=/R$/.test(e)?-1:1,s=(t[0]*i-t[1])*$i,r=t[0]-s*$i*i,a=t[1]+s*$i;return[r*n.t+s*$i*i*n.l,a*n.t-s*$i*n.l,t[2]*n.t]}var Xi={eye:[.0467,1.69],mouth:[0,1.6264],ear:[.1186,1.689,-.005],z:-.0046};function By(n){let t=[["body","body"]],e=Ri.chars.pieces,i=(o,l)=>l&&l!=="no"&&e[o+"_"+l],s=e["head_"+n.head]||{},r=i("hat",n.hat)||{},a=i("face",n.face)||{};for(let o of Fy){let l=o==="hair"?n.hairPiece:n[o];i(o,l)&&((o==="eyes"||o==="brows")&&s.noeyes||(o==="mouth"||o==="beard")&&n.head!=="umano"||o==="brows"&&n.head!=="umano"||o==="ears"&&/umane|elfo/.test(l)&&(s.noears||s.noeyes||r.hideears)||r.hideface&&(o==="beard"||o==="mouth"||o==="face")||a.hidebeard&&(o==="beard"||o==="mouth")||o==="hair"&&s.noears&&n.head==="pupazzo"||t.push([o,o+"_"+l]))}return t}function Hy(n,t=!1){let e=Ri.chars,i=e.bones,{S:s,P:r,leg:a,foot:o}=ky(n.body||{}),l=By(n).filter(([F])=>!t||/body|torso|gloves|shoulders/.test(F)).map(([F,O])=>[F,Kl("chars",O)]),c=new Set,h=0,d=0;for(let[,F]of l){h+=F.n,d+=F.idx.length;for(let O of F.meta.covers||[])c.add(O)}let u=new Float32Array(h*3),f=new Float32Array(h*3),p=new Int8Array(h*3),v=new Uint8Array(h*4),g=new Uint8Array(h*4),m=new(h>65535?Uint32Array:Uint16Array)(d),y={col:new Float32Array(h*3),col2:new Float32Array(h*3),aux:new Float32Array(h*4)},w=n.body||{},S=F=>w[F]??1,A=S("waist"),T=S("hips"),x=S("chest"),E=S("belly")-1,N=n.hat&&n.hat!=="no"&&e.pieces["hat_"+n.hat],R=N&&N.squash?(N.squash-1.55)*1.14+1.55:9,U=i.findIndex(F=>F[0]==="head"),B=n.face3||{},L=new Set(i.map((F,O)=>/arm|hand/.test(F[0])?O:-1)),k=0,W=0;for(let[F,O]of l){let $=O.scale,ot=Uy.has(F),_t=F==="hair",Nt=/body|torso|legs/.test(F)||F==="back";for(let it=0;it<O.n;it++){let lt=O.pos[it*3]*$,ft=O.pos[it*3+1]*$,at=O.pos[it*3+2]*$,Ft=k+it,ne=Ft*3;if(f[ne]=lt,f[ne+1]=ft,f[ne+2]=at,F==="legs"&&ft>.935){let Ot=1-.07*Math.min(1,(ft-.935)/.012);lt*=Ot,at*=Ot}if(Nt&&ft>.7&&ft<1.5){let Ot=0;for(let Vt=0;Vt<4;Vt++)L.has(O.jo[it*4+Vt])&&(Ot+=O.we[it*4+Vt]);if(Ot=1-Ot/255,Ot>0){let Vt=(oe,de)=>Math.exp(-(((ft-oe)/de)**2)),xe=1+((A-1)*Vt(1.1,.1)+(T-1)*Vt(.93,.11)+(x-1)*.5*Vt(1.3,.1))*Ot;lt*=xe,at*=xe,at>0&&(at+=(E*.16*Vt(1.07,.11)+(x-1)*.07*Vt(1.32,.07)*Math.exp(-(((Math.abs(lt)-.075)/.07)**2)))*Ot*Math.min(1,at/.08))}}if(ot){let Ot=lt<0?-1:1,Vt=F==="eyes"||F==="brows"||F==="mouth",xe=Math.hypot(lt,at-Xi.z),oe=(de,Ne)=>{lt=de[0]*Ot+(lt-de[0]*Ot)*Ne,ft=de[1]+(ft-de[1])*Ne};if(F==="eyes"&&(B.eye&&oe(Xi.eye,1+B.eye*.35),ft+=(B.eyeY||0)*.012,lt+=Ot*(B.eyeGap||0)*.012),F==="brows"&&(ft+=(B.brow||0)*.012+(B.eyeY||0)*.012,lt+=Ot*(B.eyeGap||0)*.012),F==="mouth"&&B.mouth&&oe(Xi.mouth,1+B.mouth*.4),Vt){let de=xe/Math.hypot(lt,at-Xi.z);lt*=de,at=Xi.z+(at-Xi.z)*de}if(B.ears&&F==="ears"){let de=1+B.ears*.6;lt=Xi.ear[0]*Ot+(lt-Xi.ear[0]*Ot)*de,ft=Xi.ear[1]+(ft-Xi.ear[1])*de,at=Xi.ear[2]+(at-Xi.ear[2])*de}}if(_t){let Ot=w.hairVol??1;if(Ot!==1&&(lt*=Ot,at=(at+.02)*Ot-.02,ft=1.7+(ft-1.7)*Ot),ft>R-.03){let Vt=lt,xe=ft-1.712,oe=at+.018,de=Math.hypot(Vt/1,xe/1.1,oe/1.14),Ne=.115,yi=Os((ft-R+.03)/.03,0,1);if(de>Ne){let li=Yi(1,Ne/de,yi);lt=Vt*li,ft=1.712+xe*li,at=oe*li-.018}}}if(F==="hat"||F==="face"){let Ot=w[F==="hat"?"hatSize":"faceSize"]??1;if(Ot!==1){let Vt=F==="hat"?1.76:1.67,xe=F==="hat"?-.01:.05;lt*=Ot,ft=Vt+(ft-Vt)*Ot,at=xe+(at-xe)*Ot}}let Lt=0,ee=0,Me=0,Zt=0;for(let Ot=0;Ot<4;Ot++){let Vt=O.we[it*4+Ot];if(!Vt)continue;let xe=O.jo[it*4+Ot],oe=i[xe][2],de=Kp(s[xe],[lt-oe[0],ft-oe[1],at-oe[2]],i[xe][0]);Lt+=Vt*(r[xe][0]+de[0]),ee+=Vt*(r[xe][1]+de[1]),Me+=Vt*(r[xe][2]+de[2]),Zt+=Vt}u[ne]=Lt/Zt,u[ne+1]=ee/Zt,u[ne+2]=Me/Zt,p[ne]=O.nor[it*3],p[ne+1]=O.nor[it*3+1],p[ne+2]=O.nor[it*3+2]}v.set(O.jo,k*4),g.set(O.we,k*4);let Z=n.style[F]||{a:"#888",b:"#444",c:"#c93"};if(ic(y,k,O,e.zones,Z,n,F==="head"&&n.paint?29+n.paint:F==="body"&&n.tattoo||0),F==="body"&&n.tattoo)for(let it=0;it<O.n;it++)O.reg[it]===0&&(y.aux[(k+it)*4+3]=0);for(let it=0;it<O.idx.length;it+=3){let lt=O.idx[it],ft=O.idx[it+1],at=O.idx[it+2];if(!(F==="body"&&c.has(O.reg[lt])&&c.has(O.reg[ft])&&c.has(O.reg[at]))){if(t){let Ft=0;for(let ne=0;ne<4;ne++)L.has(O.jo[lt*4+ne])&&(Ft+=O.we[lt*4+ne]);if(Ft<150)continue}m[W++]=k+lt,m[W++]=k+ft,m[W++]=k+at}}k+=O.n}let J=new ke,P=(F,O,$,ot=!1)=>J.setAttribute(F,new Se(O,$,ot));return P("position",u,3),P("aBind",f,3),P("normal",p,3,!0),P("color",y.col,3),P("aCol2",y.col2,3),P("aAux",y.aux,4),P("skinIndex",v,4),P("skinWeight",g,4,!0),J.setIndex(new Se(m.subarray(0,W),1)),J.boundingSphere=new pi(ht(0,1,0),2),{g:J,P:r,leg:a,foot:o}}var Vy=ht(1,0,0),Gy=ht(0,1,0),bc=ht(0,0,1),Jp=new Wt,Oi=ht(),xc=ht(),vc=ht(),Du=ht(),Nu=ht(),ri=Zn(),$n=Zn(),yc=Zn();function Mc(n,t,e){return Nu.crossVectors(n,t).normalize(),Du.crossVectors(Nu,n).normalize(),Jp.makeBasis(n,Du,Nu),e.setFromRotationMatrix(Jp)}var Ba=(n,t)=>Mc(n.normalize(),t,Zn()).invert(),Uu=ht($i,-$i,0),Fu=ht(-$i,-$i,0),_c={L:Ba(Uu.clone(),Oi.crossVectors(Uu,bc).clone()),R:Ba(Fu.clone(),Oi.crossVectors(Fu,bc).clone())},Wy=Ba(ht(0,-1,0),Vy),qy={L:Ba(Uu.clone(),bc),R:Ba(Fu.clone(),bc)},Ue=new Ni(0,0,0,"YXZ"),Jn=class{constructor(t,e=!1){this.root=new ze,this.arms=e,this.mat=Er(),this.ph=Math.random()*6,this.sp={cape:0,capeV:0,tail:0,tailV:0,side:0},this.t=Math.random()*9,this.sw=0,this.air=0,this.sl=0,this.mv=ht(),this.set(t)}set(t){if(this.arms){let c=t.body||{},h=(d,u)=>(c[d]??1)*u;t={...t,body:{...c,build:1,shoulders:.55,arms:h("arms",.62),armLen:1.3,hands:h("hands",.74)}}}this.cfg=t;let e=Hy(t,this.arms),i=Ri.chars.bones;this.P=e.P.map(c=>ht(...c)),this.leg=e.leg,this.foot=e.foot,this.scale=this.arms?1:(t.body?.height??1)*zy,this.root.scale.setScalar(this.scale),this.mesh&&(this.root.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.skeleton.dispose());let s=this.bones=i.map(()=>new mr);i.forEach(([,c],h)=>{s[h].position.copy(this.P[h]),c>=0&&(s[c].add(s[h]),s[h].position.sub(this.P[c]))}),this.off=s.map(c=>c.position.clone()),this.par=i.map(c=>c[1]),this.id={},i.forEach((c,h)=>this.id[c[0]]=h),this.wq=s.map(Zn),this.wp=s.map(()=>ht());let r=this.P.map(c=>new Wt().makeTranslation(-c.x,-c.y,-c.z)),a=this.mesh=new sa(e.g,this.mat);a.frustumCulled=!this.arms,a.add(s[0]),a.bind(new ra(s,r),new Wt),a.boundingSphere=new pi(ht(0,1,0),2.2),this.root.add(a);let o=this.id,l=(c,h)=>this.P[o[c]].distanceTo(this.P[o[h]]);this.L={ua:l("uarmL","farmL"),fa:l("farmL","handL"),ul:l("ulegL","llegL"),ll:l("llegL","footL")},this.hand=t.body?.hands??1,this.hipY=this.P[o.hips].y,this.up=this.P[o.uarmL].y/1.415,this.wide=Math.max(1,this.P[o.uarmL].x/.235)}w(t,e){let i=this.id[t];this.wq[i].copy(e),this.place(i)}place(t){let e=this.par[t];e>=0&&this.wp[t].copy(this.off[t]).applyQuaternion(this.wq[e]).add(this.wp[e])}rel(t,e){let i=this.id[t],s=this.par[i];this.wq[i].copy(this.wq[s]).multiply(e),this.place(i)}limb(t,e,i,s,r,a,o,l){let c=this.wp[this.id[t]];Oi.subVectors(s,c);let h=Oi.length(),d=(a+o)*.999;h=Os(h,Math.abs(a-o)+.02,d),Oi.normalize(),xc.copy(r).addScaledVector(Oi,-r.dot(Oi)).normalize();let u=(a*a+h*h-o*o)/(2*a*h),f=Math.sqrt(Math.max(0,1-u*u));vc.crossVectors(xc,Oi).normalize();let p=ht().copy(Oi).multiplyScalar(u).addScaledVector(xc,f),v=ht().copy(c).addScaledVector(p,a),g=ht().copy(c).addScaledVector(Oi,h),m=g.clone().sub(v).normalize(),y=vc.clone();this.w(t,Mc(p,y,ri).multiply(l)),this.w(e,Mc(m,y,ri).multiply(l)),this.place(this.id[i])}grip(t,e,i,s){let r=t==="L",a=Oi.copy(i).normalize(),o=xc.copy(s);Mc(a,o,$n).multiply(qy[t]);let l=$n.clone(),c=ht(r?-$i:$i,-$i,0).applyQuaternion(l),h=ht().copy(e).addScaledVector(a.clone(),-.088*this.hand).addScaledVector(c,-.036*this.hand),d=ht(r?.55:-.55,-.8,-.35);this.pole&&d.applyQuaternion(this.pole),this.limb("uarm"+t,"farm"+t,"hand"+t,h,d,this.L.ua,this.L.fa,_c[t]),this.w("hand"+t,l)}holdWeapon(t,e,i,s=1){let r=ht(0,0,1).applyQuaternion(e),a=ht(0,1,0).applyQuaternion(e),o=ht(1,0,0).applyQuaternion(e);if(i.melee||i.util?this.grip("R",t,o.clone().multiplyScalar(.75).addScaledVector(r,.65),a):this.grip("R",t,r.clone().addScaledVector(o,.12),a.clone().addScaledVector(r,-.18)),i.fore&&s>.5){let l=ht(...i.fore).applyQuaternion(e).add(t);return i.pistol?this.grip("L",l.addScaledVector(o,.012),r.clone().addScaledVector(o,-.55),a):this.grip("L",l,o.clone().multiplyScalar(-1).addScaledVector(r,.45).addScaledVector(a,i.vert?0:.1),i.vert?a:r.clone().addScaledVector(a,.1)),!0}return!1}hang(t,e=.22,i=.1,s=.35){let r=t==="L"?1:-1,a=this.wq[this.id.chest],o=this.wp[this.id["uarm"+t]],l=this.L.ua+this.L.fa,c=ht(r*Math.sin(e)*l,-Math.cos(e)*l*(1-s*.12),i*l+s*.1).applyQuaternion(a).add(o);this.limb("uarm"+t,"farm"+t,"hand"+t,c,vc.set(r*.5,0,-1).applyQuaternion(a).clone(),this.L.ua,this.L.fa,_c[t]),this.wq[this.id["hand"+t]].copy(this.wq[this.id["farm"+t]])}flush(){for(let t=0;t<this.bones.length;t++){let e=this.par[t],i=this.bones[t];e<0?(i.position.copy(this.wp[t]),i.quaternion.copy(this.wq[t])):i.quaternion.copy(ri.copy(this.wq[e]).invert().multiply(this.wq[t]))}}update(t,e){this.t+=e;let i=this.id,s=this.t,r=Math.hypot(t.vx||0,t.vz||0)/this.scale,a=1-Math.exp(-e*12);this.sw=Yi(this.sw,Math.min(1,r/5),a),this.air=Yi(this.air,t.ground===!1?1:0,1-Math.exp(-e*14)),this.sl=Yi(this.sl,t.slide?1:0,1-Math.exp(-e*14)),r>.3&&this.mv.lerp(Oi.set((t.vx||0)/r/this.scale,0,(t.vz||0)/r/this.scale),a);let o=this.sw,l=Math.min(.46,.1+r*.055)*(this.leg/.845),c=t.dead||0;this.ph+=Math.min(r*Math.PI/(2*l+.02),19)*e*(r>.3?1:0);let h=t.emote?Xy[t.emote](s,this):null,d=Math.sin(s*1.9)*.006,u=this.hipY,f=this.mv.z<-.3?-1:1,p=u-.055*o-.012+Math.abs(Math.sin(this.ph))*.05*o+d*(1-o)-this.sl*(u-.36)+this.air*.02,v=Math.sin(s*.8)*.008*(1-o),g=Math.atan2(this.mv.x*f,Math.max(.25,Math.abs(this.mv.z)))*.55*o,m=Zn().setFromEuler(Ue.set(.1*o*this.mv.z-.55*this.sl,g+Math.sin(this.ph)*.1*o,-this.mv.x*.05*o));this.wp[0].set(v,p,this.P[0].z-.05*this.sl),h?.hip&&(this.wp[0].add(h.hip),h.hr&&m.multiply($n.setFromEuler(Ue.set(...h.hr))));let y=c?0:h?.spin||0;if(c){let P=1-(1-c)**2;this.wp[0].y=Yi(p,.14,P),this.wp[0].z-=.35*P,m.multiply($n.setFromEuler(Ue.set(-1.45*P,.3*P,.15*P)))}this.wq[0].copy(m);let w=(t.pitch||0)*(1-c),S=h?0:1,A=-g*.95+(t.weapon&&!t.W?.melee&&S?-.18:0),T=h?.sp||[0,0,0];this.rel("spine",ri.setFromEuler(Ue.set(-w*.28+.05*o+.3*this.sl+T[0]*.5,A*.5-Math.sin(this.ph)*.1*o+T[1]*.5,T[2]*.5))),this.rel("chest",ri.setFromEuler(Ue.set(-w*.34+.28*this.sl+Math.sin(s*1.9)*.012+T[0]*.5,A*.5-Math.sin(this.ph)*.06*o+T[1]*.5,T[2]*.5)));let x=h?.hd||[0,0,0],E=t.look||[0,0];yc.setFromEuler(Ue.set(-w*.85+x[0]-E[1]-(c?1.3*c:0),x[1]+E[0],x[2])),c&&yc.premultiply(m),this.rel("neck",Zn()),this.wq[i.neck].slerp(yc,.5),this.place(i.head),this.w("head",yc),this.rel("clavL",ri.identity()),this.rel("clavR",ri.identity()),this.place(i.uarmL),this.place(i.uarmR);for(let P of["L","R"]){let F=P==="L"?1:-1;this.place(i["uleg"+P]);let O=this.wp[i["uleg"+P]],$=this.ph+(F>0?0:Math.PI),ot=Math.cos($)*l*o,_t=Math.max(0,Math.sin($)*-1),Nt=.5+.5*o,Z=0,it=ht(this.P[i["foot"+P]].x*(1.12-.12*o)+this.mv.x*ot,this.foot+_t*.2*o*Math.min(1,r/4),.02+this.mv.z*ot+(1-o)*F*.022);if(Z=(_t*.7*(f>0?1:.3)-Math.max(0,-Math.cos($))*.3)*o,this.air>.01){let lt=this.air,ft=t.vy>0?1:.6;it.lerp(ht(O.x+F*.03,O.y-this.leg*(F>0?.62:.82)*(1.1-.15*ft),F>0?.24:-.14),lt),Z=Yi(Z,F>0?.2:.7,lt)}this.sl>.01&&(it.lerp(F>0?ht(.14,this.foot+.05,.74):ht(-.2,this.foot,.22),this.sl),Z=Yi(Z,F>0?-.5:0,this.sl)),h?.feet&&it.add(h.feet[F>0?0:1]),c&&(it.lerp(ht(F*.2,.1,.55+F*.08),c),Z=Yi(Z,-.9,c)),this.limb("uleg"+P,"lleg"+P,"foot"+P,it,vc.set(F*.12,0,1).applyQuaternion(this.wq[0]).clone(),this.L.ul,this.L.ll,Wy),this.w("foot"+P,ri.setFromEuler(Ue.set(Z,(h?.toe??.12)*F+g*.4,0)))}this.pole=null;let N=t.W;if(h||!t.weapon||c>.15){t.weapon&&(t.weapon.visible=!1);for(let P of["L","R"]){let F=h?.[P];F&&!c?(this.limb("uarm"+P,"farm"+P,"hand"+P,F.p.clone().multiply(Du.set(this.wide,this.up,1)),F.pole||ht(P==="L"?.6:-.6,-.6,-.6),this.L.ua,this.L.fa,_c[P]),F.q?this.w("hand"+P,F.q):this.wq[i["hand"+P]].copy(this.wq[i["farm"+P]])):this.hang(P,c?.9:.2+.04*Math.sin(s*1.3),(P==="L"?-1:1)*Math.cos(this.ph)*.5*o,c?0:.5+o)}}else{let P=this.weaponPose(t);if(t.weapon.visible=!0,t.weapon.position.copy(P.p),t.weapon.quaternion.copy(P.q),!this.holdWeapon(P.p,P.q,N,t.reload?this.magHand(t):1)){if(t.reload&&N.mag)this.reloadHand(t,P);else if(N.melee||N.util){let F=ht(.2,.02,.3).applyQuaternion(P.a).add(this.wp[i.chest]);this.limb("uarmL","farmL","handL",F,ht(.7,-.6,-.3),this.L.ua,this.L.fa,_c.L),this.wq[i.handL].copy(this.wq[i.farmL])}}}let R=this.sp,U=Os((t.vz||0)*.13+Math.abs(t.vx||0)*.04-(t.vy||0)*.07+this.sl*.3,-.35,1.35);R.capeV+=((U-R.cape)*60-R.capeV*9)*e,R.cape+=R.capeV*e,R.side=Yi(R.side,Os(-(t.vx||0)*.05-(t.turn||0)*.06,-.6,.6),1-Math.exp(-e*6));let B=Math.sin(s*5+1)*.05*(.4+o),L=(P,F=0)=>ri.setFromEuler(Ue.set(P,0,F)),k=Math.max(-.04,R.cape);this.rel("cape0",L(k*.55+B*.4,R.side*.4)),this.rel("cape1",L(k*.3+Math.sin(s*4)*.05*(.4+o),R.side*.3)),this.rel("cape2",L(k*.2+Math.sin(s*4-1)*.08*(.4+o),R.side*.3)),this.rel("hairb",L(Os(k*.5,-.1,.7)+B*.5,R.side*.5));let W=Math.sin(s*2.1)*.22;this.rel("tail0",ri.setFromEuler(Ue.set(-R.cape*.3+.05,W*.6+R.side,0))),this.rel("tail1",ri.setFromEuler(Ue.set(-R.cape*.15,W+R.side,0))),this.rel("tail2",ri.setFromEuler(Ue.set(.05,W*1.2*Math.cos(s*2.1-.8)+R.side,0)));let J=this.air>.5?Math.sin(s*17)*.55:Math.sin(s*1.7)*.07-.05-.18*o;if(this.rel("wingL",ri.setFromEuler(Ue.set(0,.1+J*.45,J*.8))),this.rel("wingR",ri.setFromEuler(Ue.set(0,-.1-J*.45,-J*.8))),y){ri.setFromAxisAngle(Gy,y);for(let P=0;P<this.wq.length;P++)this.wq[P].premultiply(ri),this.wp[P].applyQuaternion(ri)}this.flush()}magHand(t){return t.reload<.12||t.reload>.88?1:0}reloadHand(t,e){let i=t.reload,s=t.W,r=ht(...s.mag).applyQuaternion(e.q).add(e.p),a=ht(.18,-.22,.1).applyQuaternion(e.a||e.q).add(this.arms?e.p:this.wp[this.id.chest]),o=i<.3?(i-.12)/.18:i<.5?1-(i-.3)/.2:i<.75?(i-.5)/.25:1,l=i<.3?1:0,c=a.lerp(r,l?1-Os((i-.22)/.1,0,1):Os((i-.5)/.22,0,1));this.grip("L",c,ht(-1,.3,.2).applyQuaternion(e.q),ht(0,0,1).applyQuaternion(e.q))}weaponPose(t){let e=t.W,i=Zn().setFromEuler(Ue.set(-(t.pitch||0),0,0)),s=this.wp[this.id.chest],r=this.wp[this.id.uarmR],a=t.kick||0,o=this.sw,l,c=Zn(),h=1-(t.raise??1),d=(this.L.ua+this.L.fa)/.53;if(e.melee){l=ht(-.25,.02,.3);let f=t.swing||0;c.setFromEuler(Ue.set(.45,.1,.15)),f>0&&Ou(e,f,l,c)}else if(e.util){l=ht(-.22,.06,.3);let f=t.swing||0;f>0&&(l.y+=Math.sin(f*3.1)*.28,l.z+=f<.5?-.35*f*2:(f-.5)*1.1-.35)}else e.pistol?l=ht(-.055,.13,.47):e.shoulder?l=ht(-.185,.11,.2):l=ht(-.125,.085,.335+(e.short?.05:0));if(t.menu&&(e.melee?c.setFromEuler(Ue.set(.25,0,.2)):e.util||(l=ht(-.16,-.12,.25),c.setFromEuler(Ue.set(e.pistol?.7:.42,.85,-.25)),e.pistol&&l.set(-.15,-.12,.24),e.shoulder&&(l.set(-.17,.1,.2),c.setFromEuler(Ue.set(-.35,.1,0))))),l.multiplyScalar(d),l.y+=Math.sin(this.ph*2)*.01*o,l.z-=a*.06,h>0&&(l.y-=h*.25,c.multiply($n.setFromEuler(Ue.set(h*.9,0,0)))),t.reload){let f=Math.sin(Math.min(1,t.reload*1.02)*Math.PI);c.multiply($n.setFromEuler(Ue.set(-.35*f,.15*f,.45*f)))}return c.multiply($n.setFromEuler(Ue.set(-a*.1,0,0))),{p:l.clone().applyQuaternion(i).add(Oi.set(0,r.y-.1,s.z)),q:i.clone().multiply(c),a:i}}dispose(){this.mesh.geometry.dispose(),this.mesh.skeleton.dispose(),this.mat.dispose()}};function Ou(n,t,e,i,s=0){let r=h=>h*h*(3-2*h),a=t<.25?r(t/.25):1,o=t<.25?0:t<.55?r((t-.25)/.3):1,l=t<.55?0:r((t-.55)/.45),c=(h,d,u)=>Yi(Yi(Yi(0,h,a),d,o),0,l)+u*0;n.stab?(e.z+=c(-.12,.38,0),e.x+=c(-.04,.14,0),i.multiply($n.setFromEuler(Ue.set(c(.2,1.25,0),0,c(0,.15,0))))):(e.x+=c(-.12,.3,0),e.y+=c(.24,-.18,0),e.z+=c(-.08,.16,0),i.multiply($n.setFromEuler(Ue.set(c(-.8,1.35,0),c(-.3,.9,0),c(-.5,.8,0)))))}var _e=(n,t,e,i)=>({p:ht(n,t,e),pole:i}),Xy={saluto:n=>({R:_e(-.42+Math.sin(n*9)*.09,1.78,.16,ht(-1,-.4,-.1)),sp:[0,0,.06],hd:[0,0,-.1]}),ballo:n=>{let t=Math.sin(n*6.4),e=Math.sin(n*12.8);return{hip:ht(t*.08,-.05+Math.abs(e)*-.035,0),hr:[0,t*.25,t*.08],sp:[0,-t*.5,-t*.12],hd:[e*.06,t*.15,0],L:_e(.3-t*.22,1.18+t*.3,.3),R:_e(-.3-t*.22,1.18-t*.3,.3),feet:[ht(0,Math.max(0,t)*.09,0),ht(0,Math.max(0,-t)*.09,0)]}},muscoli:n=>{let t=.5+.5*Math.sin(n*3);return{L:_e(.4,1.66+t*.03,.02+t*.05,ht(1,.1,-.1)),R:_e(-.4,1.66+t*.03,.02+t*.05,ht(-1,.1,-.1)),sp:[-.1,Math.sin(n*1.5)*.25,0],hd:[-.05,Math.sin(n*1.5)*.3,0],hip:ht(0,-.03*t,0)}},inchino:n=>{let t=Math.max(0,Math.sin(n*1.6));return{sp:[t*1.1,0,0],hd:[t*.9,0,0],hip:ht(0,-.03*t,-.1*t),R:_e(-.02-.3*(1-t),1.12-.06*t,.24+.22*t),L:_e(.5,1.05+.12*t,-.2*t)}},robot:n=>{let t=Math.floor(n*3.2),e=[[.35,1.35,.3],[.4,1,.25],[.3,1.62,.15],[.48,1.28,.1]],i=e[t%4],s=e[(t+2)%4],r=[-.3,.3,0,.2][t%4];return{L:_e(...i),R:_e(-s[0],s[1],s[2]),sp:[0,r,0],hd:[0,-r*1.8,[.15,0,-.15,0][t%4]],hip:ht(0,-.03,0)}},vittoria:n=>{let t=Math.abs(Math.sin(n*5));return{hip:ht(0,t*.16-.06,0),feet:[ht(0,t*.13,0),ht(0,t*.13,0)],L:_e(.34,1.98+t*.1,.05,ht(1,0,-.3)),R:_e(-.34,1.98+t*.1,.05,ht(-1,0,-.3)),hd:[-.2,0,0]}},braccia:n=>({L:_e(-.12,1.26,.27,ht(.8,-.7,.1)),R:_e(.12,1.22,.24,ht(-.8,-.7,.1)),sp:[-.06,0,0],hd:[0,Math.sin(n*.7)*.15,0],hip:ht(.03,0,0)}),twist:n=>{let t=Math.sin(n*7);return{hip:ht(0,-.12+Math.sin(n*3.5)*.05,0),hr:[0,t*.55,0],sp:[.12,-t*.9,0],L:_e(.28+t*.1,1.15,.28-t*.16),R:_e(-.28+t*.1,1.15,.28+t*.16),toe:.1+t*.5,hd:[0,t*.2,0]}},touch:n=>{let t=n*4.4,e=Math.sin(t),i=Math.floor(t/Math.PI)%8,s=Math.abs(Math.sin(t)),r=Math.sin(t/2),a=i<4,o=a&&i%2===0,l=a&&i%2===1;return{hip:ht(r*.07,-.03-s*.025,0),hr:[0,r*.18,r*.1],sp:[0,-r*.22,-r*.14],hd:[.05,r*.25,-r*.16],L:a?o?_e(-.2,1.33+s*.05,.27,ht(.8,-.5,.3)):_e(.4,1.1,.22):_e(.2+e*.1,1.5-(i-4)*.12,.36,ht(.9,-.3,0)),R:a?l?_e(.2,1.33+s*.05,.27,ht(-.8,-.5,.3)):_e(-.4,1.1,.22):_e(-.2+e*.1,1.5-(i-4)*.12,.36,ht(-.9,-.3,0)),feet:[ht(0,Math.max(0,r)*.05,0),ht(0,Math.max(0,-r)*.05,0)]}},gnarly:n=>{let t=n*3.6,e=Math.floor(t),i=Math.min(1,(t-e)*4.5),s=i*i*(3-2*i),r=[[.44,1.62,.1,.2,-.22],[.18,1.02,.42,-.45,.1],[.48,1.18,.05,.5,.24],[.22,1.72,.22,-.15,-.12]],a=r[(e+3)%4],o=r[e%4],l=f=>a[f]+(o[f]-a[f])*s,c=r[(e+1)%4],h=r[(e+2)%4],d=f=>c[f]+(h[f]-c[f])*s,u=Math.max(0,Math.sin((t-e)*Math.PI));return{hip:ht(l(4)*.35,-.13+u*.05,0),hr:[.06,l(3)*.5,l(4)*.5],sp:[.2-u*.22,-l(3)*.7,-l(4)],hd:[-.12+u*.25,l(3)*.6,l(4)*.8],L:_e(l(0),l(1),l(2)),R:_e(-d(0),d(1),d(2)),feet:[ht(.07,e%2?0:u*.16,.02),ht(-.07,e%2?u*.16:0,.02)],toe:.35}},gabriela:n=>{let t=n*5.2,e=Math.sin(t),i=Math.cos(t),s=n%6/6,r=Math.min(1,Math.max(0,Math.sin(s*6.283)*2.2+.5)),a=Math.sin(n*3.1);return{hip:ht(e*.1,-.05-Math.abs(i)*.02,i*.02),hr:[0,i*.28,e*.17],sp:[-.08,-i*.3,-e*.24],hd:[-.1,.3*(r*2-1),.1*e],L:_e(.42-r*.3,1.02+r*.92,.2-r*.12+a*.04,ht(1,.1,-.2)),R:_e(-.12-r*.3,1.94-r*.92,.08+r*.12-a*.04,ht(-1,.1,-.2)),feet:[ht(0,Math.max(0,e)*.05,-.03*i),ht(0,Math.max(0,-e)*.05,.03*i)],toe:.22+.1*i}},pinkyup:n=>{let t=n%4.2,e=n*7.5,i=Math.abs(Math.sin(e/2)),s=t>2.8?(t-2.8)/1.4:0,r=s*s*(3-2*s)*Math.PI*2,a=Math.sin(e/2);return{spin:r,hip:ht(a*.04,-.07+i*.07,0),hr:[0,0,a*.06],sp:[.02,s?0:.22*a,-.08*a],hd:[-.1,s?0:-.25,.12],R:_e(-.3,1.8+i*.06,.16,ht(-1,-.1,0)),L:s?_e(.3,1.8,.1,ht(1,0,-.2)):_e(.3,1.08+i*.05,.1,ht(1,0,-.6)),feet:[ht(0,Math.max(0,a)*.12,0),ht(0,Math.max(0,-a)*.12,0)]}}};function gs(n,t=0){let e=n.map(p=>[Kl("weapons",p.name),p]).filter(p=>p[0]),i=0,s=0;for(let[p]of e)i+=p.n,s+=p.idx.length;if(!i)return null;let r=new Float32Array(i*3),a=new Int8Array(i*3),o=new Uint16Array(s),l={col:new Float32Array(i*3),col2:new Float32Array(i*3),aux:new Float32Array(i*4)},c=t&&new Int8Array(i*3),h=0,d=0;for(let[p,v]of e){let[g,m,y]=v.p||[0,0,0];for(let w=0;w<p.n;w++)r[(h+w)*3]=p.pos[w*3]*p.scale+g,r[(h+w)*3+1]=p.pos[w*3+1]*p.scale+m,r[(h+w)*3+2]=p.pos[w*3+2]*p.scale+y;a.set(p.nor,h*3),c&&p.sn&&c.set(p.sn,h*3),ic(l,h,p,Ri.weapons.zones,v.st,{});for(let w of p.idx)o[d++]=h+w;h+=p.n}let u=new ke,f=(p,v,g,m=!1)=>u.setAttribute(p,new Se(v,g,m));return f("position",r,3),f("aBind",r,3),f("normal",a,3,!0),f("color",l.col,3),f("aCol2",l.col2,3),f("aAux",l.aux,4),c&&f("aSn",c,3,!0),u.setIndex(new Se(o,1)),u.computeBoundingSphere(),u}var zu={},Yy=n=>{if(zu[n])return zu[n];let t=zu[n]=new mi({color:"#07060c",side:Ke});return t.onBeforeCompile=e=>{e.uniforms.uInk={value:n},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aSn; uniform float uInk;`).replace("#include <begin_vertex>","vec3 transformed=position+aSn*min(.004,-(modelViewMatrix*vec4(position,1.)).z*uInk/projectionMatrix[1][1]);")},t.customProgramCacheKey=()=>"ink",t};function xs(n,t=0){let e=Yt[n.w],i=Ri.weapons.pieces[n.w],s=n.skin,r=n.att||{},a=new ze,o=Er(),l=t&&Yy(t);o.u.uPS.value=2.6;let c=[{name:n.w,st:s}],h=[...i.muzzle||[0,0,.1]],d=i.sight?i.sight[0]+.022:.1,u=i.sight?i.sight[1]:0,f=i.scope&&!r.sight?i.scope:r.sight&&"acc_"+r.sight;f&&i.sight&&(c.push({name:f,st:s,p:[0,i.sight[0]-.006,i.sight[1]]}),d=i.sight[0]-.006+Ri.weapons.pieces[f].sy);let p=r.barrel&&"acc_"+r.barrel;p&&i.muzzle&&(c.push({name:p,st:s,p:h}),h[2]+=Ri.weapons.pieces[p].len),r.under&&i.under?.[1]&&c.push({name:"acc_"+r.under,st:s,p:[0,i.under[0],i.under[1]]});let v=w=>{let S=gs(w,t);if(!S)return null;let A=new re(S,o);return l&&A.add(new re(S,l)),a.add(A),A};a.main=v(c),a.mag=v([{name:n.w+"_mag",st:s},...r.mag==="esteso"&&i.mag?.[1]!==void 0&&e.boxMag?[{name:"acc_caricatore",st:s,p:e.boxMag}]:[]]),a.mov=v([{name:n.w+"_mov",st:s}]),r.mag==="esteso"&&!Ri.weapons.pieces[n.w+"_mag"]&&a.mag&&(a.mag.visible=!1);let g=Ri.weapons.pieces[n.w+"_fx"];if(a.fold=0,g){let w=v([{name:n.w+"_fx",st:s}]);a.updateMatrixWorld=function(S){let A=Ci.value,T=Math.max(.001,1-this.fold);w.position.set(g.fx[0],g.fx[1]+Math.sin(A*2.1)*g.bob,g.fx[2]-(1-T)*.06),w.rotation[g.ax]=A*g.sp,w.scale.setScalar(T),ze.prototype.updateMatrixWorld.call(this,S)}}let m=i.fore,y=r.under==="impugnatura"&&i.under?.[1];return y&&(m=[0,i.under[0]-.045,i.under[1]]),a.W={melee:!!i.melee,util:!!i.util,stab:n.w==="pugnale",pistol:e.slot===1,shoulder:n.w==="meteora",short:n.w==="vespa",fore:m,vert:y,mag:i.mag,muzzle:h,sight:d,sz:u,scope:f},a.mat=o,a.dispose=()=>{a.children.forEach(w=>w.geometry.dispose()),o.dispose()},a}var Le=Math.random,Sc=n=>{for(;n>Math.PI;)n-=6.28319;for(;n<-Math.PI;)n+=6.28319;return n},Ha=class{constructor(t,e,i){this.f=t,this.g=e,this.D=Fi[i],this.sk=.8+Le()*.4,this.i={mx:0,mz:0,jump:!1,slide:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1},this.reset(),this.agg=Le()}reset(){this.t=null,this.see=0,this.path=null,this.pi=0,this.th=Le()*.2,this.mem=null,this.ex=this.ey=0,this.tx=this.ty=0,this.st=1,this.stT=0,this.stuck=0,this.lx=0,this.lz=0,this.goalT=0,this.wait=0,this.sw=0,this.burstT=0}visible(t){let e=this.f,i=this.g,s=t.x-e.x,r=t.z-e.z,a=Math.hypot(s,r);if(a>60||Math.abs(Sc(Math.atan2(s,r)-e.yaw))>1.15&&a>4&&e.lastHurt?.by!==t||i.smoked(e,t))return 0;let l={x:e.x,y:e.y+e.eye,z:e.z};return i.world.los(l,{x:t.x,y:t.y+t.eye,z:t.z})?2:i.world.los(l,{x:t.x,y:t.y+.9,z:t.z})?1:0}pick(){let t=this.f,e=null,i=1e9;for(let s of this.g.fighters){if(!this.g.foe(t,s)||!s.alive||s.protect>0||!this.visible(s))continue;let a=Math.hypot(s.x-t.x,s.z-t.z);s===this.t&&(a*=.65),t.lastHurt&&t.lastHurt.by===s&&this.g.time-t.lastHurt.t<3&&(a*=.5),s.hp<60&&(a*=.8),a<i&&(i=a,e=s)}e!==this.t&&(this.see=0,this.t&&!e&&(this.mem={x:this.t.x,y:this.t.y,z:this.t.z,t:this.g.time,v:this.t}),this.t=e,e&&(this.ex=(Le()-.5)*2,this.ey=(Le()-.5)*1.4))}goto(t,e,i){let s=this.g.nav,r=this.f,a=s.path(s.nearest(r.x,r.y,r.z),s.nearest(t,e,i),.7);a?(this.path=a,this.pi=Math.min(1,a.length-1)):this.path=null,this.goalT=this.g.time}goal(){let t=this.f,e=this.g;if(t.hp<65){let s=null,r=1e9;for(let a of e.medkits)if(a.on){let o=Math.hypot(a.x-t.x,a.z-t.z)+Math.abs(a.y-t.y)*3;o<r&&(r=o,s=a)}if(s&&r<40)return this.goto(s.x,s.y,s.z)}if(this.mem&&e.time-this.mem.t<6){let s=this.mem;return this.mem=null,this.goto(s.x,s.y,s.z)}if(Le()<.62){let s=e.fighters.filter(a=>e.foe(t,a)&&a.alive),r=s[Math.floor(Le()*s.length)];if(r)return this.goto(r.x,r.y,r.z)}let i=e.map.spawns[Math.floor(Le()*e.map.spawns.length)];this.goto(...i)}think(){let t=this.f,e=this.i,i=this.g;this.pick();let s=this.t,r=t.items;if(s){let a=Math.hypot(s.x-t.x,s.z-t.z),o=r[0],l=r[1],c=t.cur,h=u=>r[u].ammo>0||r[u].s.slot===2,d=o.s.fall[1]<24?a<13?0:1:o.s.scoped||o.s.id==="lince"?a>9?0:1:0;c=h(d)?d:h(1-d)?1-d:t.cur,(a<2.9&&(!h(t.cur)||Le()<.22*this.agg)||t.cur===2&&a<3.4&&Le()<.8)&&(c=2),c!==t.cur&&this.sw<=0&&(e.slot=c,this.sw=.9),this.stT<=0&&(this.st=Le()<.5?-1:1,Le()<.18&&(this.st=0),this.stT=.35+Le()*.8,Le()<.16*this.D.burst+.04&&t.ground&&(e.jump=!0),Le()<.16*this.D.burst&&a<16&&(e.slide=!0)),t.utilCd<=0&&!t.throwT&&(r[3].s.self?t.hp<75:a>6&&a<20&&Le()<.05+.05*this.D.burst)&&(e.util=!0)}else if(t.items[3].s.self&&t.hp<90&&t.utilCd<=0)e.util=!0;else{let a=r[t.cur];a.s.slot<2&&a.ammo<a.s.mag*.5&&!t.reloadT?e.reload=!0:t.cur===1&&r[0].ammo>0&&this.sw<=0&&(e.slot=0,this.sw=1)}if(!s&&(!this.path||i.time-this.goalT>14)&&this.goal(),s&&(!this.path||i.time-this.goalT>1.6)){let a=Math.hypot(s.x-t.x,s.z-t.z),o=r[t.cur].s,l=o.slot===2?0:o.fall[1]<24?5:o.scoped?26:13;a>l*1.25||this.visible(s)<2||Math.abs(s.y-t.y)>2?this.goto(s.x,s.y,s.z):this.path=null}}update(t){let e=this.f,i=this.g,s=this.i,r=this.D;s.jump=s.slide=s.reload=s.util=!1,s.slot=-1,this.stT-=t,this.sw-=t,this.th-=t,this.th<=0&&(this.think(),this.th=.13+Le()*.1);let a=0,o=0,l=e.yaw,c=0,h=this.t&&this.t.alive?this.t:null;if(this.path){let m=this.path[this.pi];if(m&&Math.hypot(m.x-e.x,m.z-e.z)<.55&&Math.abs(m.y-e.y)<1.3&&(this.pi++,m=this.path[this.pi]),!m)this.path=null;else{let y=m.x-e.x,w=m.z-e.z;if(m.k===2&&e.y>m.y+.8){let T=this.path[this.pi-1]||m,x=m.x-T.x,E=m.z-T.z,N=Math.hypot(x,E);N<.1&&(x=this.dx||1,E=this.dz||0,N=1),y+=x/N*.9,w+=E/N*.9,this.dx=x/N,this.dz=E/N}let S=Math.hypot(y,w)||1;a=y/S,o=w/S,m.k===1&&e.ground&&m.y>e.y+.45&&S<1.15&&(s.jump=!0);let A=this.path[Math.min(this.path.length-1,this.pi+3)];l=Math.atan2(A.x-e.x,A.z-e.z),Math.hypot(A.x-e.x,A.z-e.z)<.4&&(l=e.yaw),c=Math.max(-.4,Math.min(.4,(A.y-e.y)*.12)),!h&&e.ground&&Le()<t*.35&&this.path.length-this.pi>8&&(s.slide=!0),!h&&e.ground&&Le()<t*.2&&(s.jump=!0)}this.stuck=Math.hypot(e.x-this.lx,e.z-this.lz)<1.4*t?this.stuck+t:Math.max(0,this.stuck-t*2),this.stuck>.45&&(s.jump=!0,this.stuck>1.1&&(this.path=null,this.stuck=0,this.goal()))}if(this.lx=e.x,this.lz=e.z,h){this.see+=t;let m=e.items[e.cur].s,y=Math.hypot(h.x-e.x,h.z-e.z),w=r.err*this.sk,S=m.proj?y/m.proj.speed:.03;this.tx+=(this.ex-this.tx)*t*2.2,this.ty+=(this.ey-this.ty)*t*2.2,Le()<t*1.5&&(this.ex=(Le()+Le()-1)*1.5,this.ey=Le()+Le()-1);let A=1+1.4*Math.exp(-this.see*1.6)+Math.min(1,Math.hypot(h.vx,h.vz)*.05),T=h.x+h.vx*S-e.x,x=h.z+h.vz*S-e.z,E=h.y+(m.proj?.r>3?.3:r.err<2&&this.sk<1?h.eye-.02:1.15)-e.y-e.eye+(m.proj?.grav?m.proj.grav*S*S*.5:0);l=Math.atan2(T,x)+this.tx*w*A*.0175,c=Math.atan2(E,y)+this.ty*w*A*.0175;let N=Math.abs(Sc(Math.atan2(T,x)-e.yaw)),R=Math.max(.05,Math.atan2(m.slot===2?1.2:.55,y)),U=this.see>r.react*this.sk&&N<R&&!i.smoked(e,h);if(this.burstT-=t,this.burstT<-(.5+r.burst*1.2)&&(this.burstT=.1+(1-r.burst)*.5),s.fire=m.slot===2?y<m.reach+.3&&N<.6:U&&(this.burstT<=0||y<7),s.ads=m.slot<2&&y>12,m.scoped&&e.ads<.85&&(s.fire=!1),e.items[e.cur].ammo<=0&&m.slot<2&&(s.reload=!0),m.slot===2){let B=y||1;a=(h.x-e.x)/B,o=(h.z-e.z)/B}else if(this.path)a+=Math.cos(e.yaw)*this.st*.5,o-=Math.sin(e.yaw)*this.st*.5;else{let B=Math.cos(e.yaw)*this.st,L=-Math.sin(e.yaw)*this.st,k=y<5&&m.fall[1]>24?-.7:y<9&&this.agg<.4?-.35:.12;a=B+Math.sin(e.yaw)*k,o=L+Math.cos(e.yaw)*k,i.world.ground(e.x+a*.9,e.z+o*.9,.2,e.y+.5)<e.y-1.4&&(a=-a,o=-o,this.st*=-1)}}else if(s.fire=!1,s.ads=!1,e.lastHurt&&i.time-e.lastHurt.t<.8&&e.lastHurt.by!==e&&e.lastHurt.by){let m=e.lastHurt.by;l=Math.atan2(m.x-e.x,m.z-e.z)}let d=Math.min(1,t*r.turn*(h?1.25:.9)),u=Sc(l-e.yaw),f=r.turn*1.1*t;e.yaw=Sc(e.yaw+Math.max(-f,Math.min(f,u*d*1.6))),e.pitch+=(c-e.pitch)*d;let p=Math.hypot(a,o);p>1&&(a/=p,o/=p);let v=Math.sin(e.yaw),g=Math.cos(e.yaw);return s.mz=a*v+o*g,s.mx=-a*g+o*v,s}};var Hu={};Cm(Hu,{ear:()=>Bu,init:()=>Va,music:()=>Ga,play:()=>ut,setVol:()=>Ac,vol:()=>zs});var ge,Tc,Ec,ku,Nr={x:0,z:0,yaw:0},zs={sfx:.8,mus:.5};function Va(){if(ge){ge.state!=="running"&&ge.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ge=new n;let t=ge.createDynamicsCompressor();t.threshold.value=-14,t.connect(ge.destination),Tc=ge.createGain(),Tc.connect(t),Ec=ge.createGain(),Ec.connect(t),ku=ge.createBuffer(1,ge.sampleRate*2,ge.sampleRate);let e=ku.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;Ac()}function Ac(n=zs.sfx,t=zs.mus){zs.sfx=n,zs.mus=t,ge&&(Tc.gain.value=n,Ec.gain.value=t*.5)}var Bu=(n,t,e)=>{Nr.x=n,Nr.z=t,Nr.yaw=e};function $y(n,t=1){let e=ge.createGain(),i=e;if(n){let s=n.x-Nr.x,r=n.z-Nr.z,a=Math.hypot(s,r),o=t/(1+(a/9)**1.5);if(e.gain.value=o,o<.012)return null;if(ge.createStereoPanner){let l=ge.createStereoPanner(),c=Math.atan2(s,r)-Nr.yaw;l.pan.value=a<1?0:-Math.sin(c)*.75*Math.min(1,a/6),e.connect(l),i=l}if(a>14){let l=ge.createBiquadFilter();l.type="lowpass",l.frequency.value=Math.max(700,9e3-a*170),i.connect(l),i=l}}else e.gain.value=t;return i.connect(Tc),e}function ie(n,t,e,i,s,r,a="lowpass",o=.8){let l=ge.createBufferSource();l.buffer=ku;let c=ge.createBiquadFilter(),h=ge.createGain();c.type=a,c.Q.value=o,c.frequency.setValueAtTime(i,t),c.frequency.exponentialRampToValueAtTime(Math.max(30,s),t+e),h.gain.setValueAtTime(r,t),h.gain.exponentialRampToValueAtTime(8e-4,t+e),l.connect(c).connect(h).connect(n),l.start(t,Math.random()*1.5),l.stop(t+e+.02)}function Gt(n,t,e,i,s,r,a="sine"){let o=ge.createOscillator(),l=ge.createGain();o.type=a,o.frequency.setValueAtTime(i,t),o.frequency.exponentialRampToValueAtTime(Math.max(20,s),t+e),l.gain.setValueAtTime(r,t),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l).connect(n),o.start(t),o.stop(t+e+.02)}var jp={rifle:(n,t)=>{ie(n,t,.13,5200,500,.75),Gt(n,t,.09,190,55,.8,"triangle"),ie(n,t,.03,7e3,5e3,.4,"highpass")},smg:(n,t)=>{ie(n,t,.08,5600,900,.55),Gt(n,t,.05,250,90,.5,"triangle")},heavy:(n,t)=>{ie(n,t,.17,3600,300,.85),Gt(n,t,.13,140,42,1,"triangle")},pistol:(n,t)=>{ie(n,t,.1,6200,800,.6),Gt(n,t,.07,260,80,.6,"triangle")},revolver:(n,t)=>{ie(n,t,.26,4600,240,.95),Gt(n,t,.16,170,40,1,"triangle")},shotgun:(n,t)=>{ie(n,t,.32,3900,180,1.1),Gt(n,t,.2,120,34,1.2,"triangle"),ie(n,t+.34,.05,2600,1800,.3,"bandpass"),ie(n,t+.46,.06,1900,1300,.3,"bandpass")},sniper:(n,t)=>{ie(n,t,.55,5200,140,1.1),Gt(n,t,.3,150,30,1.2,"triangle"),ie(n,t+.5,.05,2400,1800,.22,"bandpass"),ie(n,t+.66,.06,1800,1200,.22,"bandpass")},silent:(n,t)=>{ie(n,t,.07,1700,420,.4),Gt(n,t,.04,160,70,.25)},bow:(n,t)=>{Gt(n,t,.22,320,90,.5,"sawtooth"),ie(n,t,.16,2400,500,.4,"bandpass")},beam:(n,t)=>{Gt(n,t,.085,940+Math.random()*60,720,.16,"sawtooth"),Gt(n,t,.085,236,200,.22,"square")},rocket:(n,t)=>{ie(n,t,.6,1500,200,.9),Gt(n,t,.25,130,40,.9,"triangle")},flare:(n,t)=>{ie(n,t,.5,3800,700,.5,"bandpass"),Gt(n,t,.3,700,1500,.16)},zap:(n,t)=>{Gt(n,t,.16,1900,240,.32,"sawtooth"),ie(n,t,.12,7e3,3e3,.3,"highpass")},swish:(n,t)=>ie(n,t,.2,700,2600,.45,"bandpass",1.4),swishh:(n,t)=>ie(n,t,.34,320,1500,.7,"bandpass",1.2),melee:(n,t)=>{ie(n,t,.1,2200,300,.8),Gt(n,t,.12,200,60,.8,"triangle")},pan:(n,t)=>{for(let e of[523,871,1310,1790])Gt(n,t,.8,e,e*.99,.26);ie(n,t,.05,5e3,2e3,.5)},boom:(n,t)=>{ie(n,t,.9,1900,60,1.5),Gt(n,t,.55,95,22,1.6,"triangle"),ie(n,t+.05,.4,5e3,600,.3)},ice:(n,t)=>{for(let e=0;e<6;e++)Gt(n,t+e*.025,.25,2100+Math.random()*2400,1500,.13);ie(n,t,.3,6e3,2500,.5,"highpass")},fire:(n,t)=>ie(n,t,.7,900,2600,.7,"bandpass",.5),smoke:(n,t)=>ie(n,t,1.1,2600,500,.4,"bandpass",.4),bounce:(n,t)=>{Gt(n,t,.05,620,380,.3,"triangle"),ie(n,t,.03,3200,1800,.25)},hit:(n,t)=>{Gt(n,t,.05,1150,900,.22,"square")},crit:(n,t)=>{Gt(n,t,.09,1700,1500,.26,"square"),Gt(n,t+.035,.13,2550,2400,.2)},kill:(n,t)=>{[660,880,1320].forEach((e,i)=>Gt(n,t+i*.055,.18,e,e,.26,"triangle"))},hurt:(n,t)=>{ie(n,t,.12,900,200,.7),Gt(n,t,.12,150,70,.6,"triangle")},die:(n,t)=>{Gt(n,t,.6,330,60,.5,"sawtooth"),ie(n,t,.4,1200,150,.5)},reload1:(n,t)=>{ie(n,t,.04,2600,1500,.35,"bandpass"),Gt(n,t,.03,340,200,.2,"square")},reload2:(n,t)=>{ie(n,t,.05,3400,1700,.45,"bandpass"),Gt(n,t,.04,460,260,.22,"square")},empty:(n,t)=>Gt(n,t,.03,900,700,.16,"square"),swap:(n,t)=>ie(n,t,.09,1500,3200,.22,"bandpass"),step:(n,t)=>{ie(n,t,.07,850,250,.3)},snow:(n,t)=>{ie(n,t,.1,2600,900,.22,"bandpass",.7)},wood:(n,t)=>{Gt(n,t,.06,170,100,.25,"triangle"),ie(n,t,.05,900,300,.22)},jump:(n,t)=>ie(n,t,.12,500,1300,.2,"bandpass"),land:(n,t)=>{ie(n,t,.1,700,150,.45),Gt(n,t,.08,110,50,.4)},slide:(n,t)=>ie(n,t,.5,1700,500,.35,"bandpass",.5),heal:(n,t)=>{[523,659,784,1047].forEach((e,i)=>Gt(n,t+i*.06,.25,e,e,.18,"sine"))},spawn:(n,t)=>{Gt(n,t,.3,300,900,.2,"triangle")},ui:(n,t)=>Gt(n,t,.045,720,880,.16,"triangle"),back:(n,t)=>Gt(n,t,.06,620,430,.16,"triangle"),buy:(n,t)=>{[988,1319].forEach((e,i)=>Gt(n,t+i*.07,.28,e,e,.2,"square"))},sell:(n,t)=>{[1319,1568,2093].forEach((e,i)=>Gt(n,t+i*.05,.2,e,e,.16,"square"))},no:(n,t)=>{Gt(n,t,.12,210,160,.3,"square")},tick:(n,t)=>Gt(n,t,.1,660,660,.28,"square"),go:(n,t)=>{Gt(n,t,.45,990,990,.32,"square"),Gt(n,t,.45,1485,1485,.16,"square")},win:(n,t)=>{[523,659,784,1047,784,1047].forEach((e,i)=>Gt(n,t+i*.13,.4,e,e,.25,"triangle"))},lose:(n,t)=>{[440,415,370,330].forEach((e,i)=>Gt(n,t+i*.18,.4,e,e*.98,.25,"triangle"))}};function ut(n,t=null,e=1){if(!ge||ge.state!=="running"||!zs.sfx||!jp[n])return;let i=$y(t,e);i&&jp[n](i,ge.currentTime+.002)}var wc=null,An=0,Rn=0,Zy=[[0,4,7,11,14],[9,12,16,19,21],[5,9,12,16,19],[7,11,14,17,19]],Jy=[16,null,14,12,11,null,7,null,9,null,12,null,16,14,null,null,17,null,16,12,9,null,5,null,7,9,11,null,14,null,null,null];function Ga(n){if(!n){clearInterval(wc),wc=null;return}wc||!ge||(Rn=ge.currentTime+.1,An=0,wc=setInterval(()=>{if(!ge||ge.state!=="running"||!zs.mus){Rn=ge?ge.currentTime+.1:0;return}for(;Rn<ge.currentTime+.35;){let t=Zy[Math.floor(An/8)%4],e=r=>261.6*2**(r/12),i=Ec;Gt(i,Rn,1.1,e(t[[0,2,1,3,2,4,3,1][An%8]]+12),e(t[[0,2,1,3,2,4,3,1][An%8]]+12),.1,"sine"),An%8===0&&Gt(i,Rn,1.9,e(t[0]-24),e(t[0]-24),.3,"triangle"),An%8===4&&Gt(i,Rn,.9,e(t[2]-24),e(t[2]-24),.2,"triangle");let s=Jy[An%32];s!==null&&Math.floor(An/32)%3!==0&&(Gt(i,Rn,1.3,e(s+12),e(s+12),.17,"triangle"),Gt(i,Rn,.7,e(s+24),e(s+24),.05)),An%2===0&&ie(i,Rn,.04,9e3,7e3,.05,"highpass"),An++,Rn+=.205}},120))}var he=Math.random,ks=(n,t,e)=>Math.min(e,Math.max(t,n)),Bs=150,Ky=20.5,Qp=1.62,Vu=new H,V2=new Tt,Wa=class{constructor(t,e){Object.assign(this,{game:t,name:e.name,me:!!e.me,look:e.look,items:e.items.map(i=>({it:i,s:ps(i),ammo:ps(i).mag||0})),life:0,stepD:0,kills:0,deaths:0,heads:0,dmgDone:0,streak:0,best:0,yaw:0,pitch:0,r:.34,h:1.72,eye:Qp}),this.x=this.y=this.z=this.vx=this.vy=this.vz=0,this.wm=[],this.revive(),this.alive=!1,this.tint=new Tt(1,1,1),this.tt=he()}revive(){Object.assign(this,{hp:Bs,alive:!0,cur:0,prev:0,raise:0,reloadT:0,next:0,burst:0,ads:0,kick:0,swing:0,slideT:0,slideCd:0,crouch:0,jb:0,coy:0,freeze:0,slow:0,burn:0,burnBy:null,protect:1.6,throwT:0,utilCd:this.utilCd>0?this.utilCd:0,regen:0,dead:0,gone:0,flash:0,lastHurt:null,vx:0,vy:0,vz:0,ground:!1,bloom:0,stepD:0,fireLock:!1,hitters:new Map});for(let t of this.items)t.ammo=t.s.mag||0}get w(){return this.items[this.cur]}dir(t,e=0){let i=this.yaw,s=this.pitch;if(e){let a=he()*6.283,o=Math.sqrt(he())*e*.01745;i+=Math.cos(a)*o/Math.max(.3,Math.cos(s)),s+=Math.sin(a)*o}let r=Math.cos(s);return t.set(Math.sin(i)*r,Math.sin(s),Math.cos(i)*r)}rightOff(t,e,i,s){let r=Math.sin(this.yaw),a=Math.cos(this.yaw);return s.set(this.x-a*t+r*i*Math.cos(this.pitch),this.y+this.eye+e+Math.sin(this.pitch)*i,this.z+r*t+a*i*Math.cos(this.pitch))}};function Gu(){return[0,1,2,3].map(n=>{let t=Object.keys(Yt).filter(r=>Yt[r].slot===n),e=t[Math.floor(he()*t.length)],i=[0,0,0,1,1,2,3][Math.floor(he()*7)],s=Yn(e==="meteora"&&he()<.6?"falco":e,i);return n===0&&he()<.5&&e!=="lince"&&e!=="tuono"&&!Yt[e].proj&&(s.att.sight=he()<.5?"puntorosso":"olografico"),s})}var Rc=class{constructor(t){Object.assign(this,t),this.world=t.M.world,this.nav=t.M.nav,this.map=t.M.map,this.time=0,this.left=t.opt.time*60,this.phase="conto",this.cd=3.2,this.proj=[],this.zones=[],this.root=new ze,t.scene.add(this.root),this.feed=[],this.fighters=[],this.bots=[],this.first=!0,this.size=typeof t.opt.mode=="number"?t.opt.mode:0,this.teams=this.size>0,this.winner=-1,this.net?this.netRoster():this.soloRoster(t),this.medkits=this.map.medkits.map(([s,r,a])=>({x:s,y:r,z:a,on:!0,t:0}));let e=gs([{name:"medikit",st:{a:"#e5383b",b:"#ffffff",c:"#fff",g:"#fff",pat:0,fin:"lucido"}}]),i=Er();i.emissive.set("#5a1012");for(let s of this.medkits)s.o=new re(e,i),s.o.scale.setScalar(2.6),s.o.position.set(s.x,s.y+.7,s.z),this.root.add(s.o);this.own=[e,i]}soloRoster(t){this.me=new Wa(this,{name:t.name,me:!0,look:t.look,items:t.items}),this.fighters.push(this.me);let e=[...hn].sort(()=>he()-.5),i=this.teams?this.size*2-1:t.opt.bots;this.me.team=0;for(let s=0;s<i;s++){let r=new Wa(this,{name:e[s],look:cn(Pr()),items:Gu()});r.isBot=!0,r.team=s<this.size-1?0:1,r.bot=new Ha(r,this,t.opt.diff),this.fighters.push(r),this.bots.push(r)}}netRoster(){for(let t of this.net.roster){let e=t.owner===this.net.myName,i=e&&!t.isBot,s=new Wa(this,{name:t.name,me:i,look:i?this.look:t.look,items:i?this.items:t.items});Object.assign(s,{nid:t.nid,owner:t.owner,team:t.team,isBot:t.isBot,remote:!e}),i&&(this.me=s),t.isBot&&e&&(s.bot=new Ha(s,this,this.opt.diff),this.bots.push(s)),this.fighters.push(s)}}foe(t,e){return t!==e&&(!this.teams||t.team!==e.team)}score(t){return this.fighters.reduce((e,i)=>e+(i.team===t?i.kills:0),0)}*build(){for(let t of this.fighters)t.rig=new Jn(t.look),this.root.add(t.rig.root),t.rig.root.visible=!1,t.wm=t.items.map(e=>{let i=xs(e.it);return i.visible=!1,t.rig.root.add(i),i}),t.rig.mat.u.uFlashC.value.set("#ffffff"),yield;for(let t of this.fighters)t.remote||this.spawn(t,this.net?.spawnPoint(t,this.map.spawns))}smoked(t,e){for(let i of this.zones)if(i.k==="fumo"&&i.t>.5){let s=i.x-t.x,r=i.z-t.z,a=e.x-t.x,o=e.z-t.z,l=a*a+o*o||1,c=ks((s*a+r*o)/l,0,1),h=t.x+a*c-i.x,d=t.z+o*c-i.z;if(h*h+d*d<(i.r*.85)**2&&Math.abs(t.y-i.y)<5)return!0}return!1}spawn(t,e){let i=e,s=-1e9;if(!i)for(let r of this.map.spawns){let a=he()*6;for(let o of this.fighters)if(o!==t&&o.alive){let l=Math.hypot(o.x-r[0],o.z-r[2])+Math.abs(o.y-r[1]);if(!this.foe(t,o)){a-=Math.min(l,40)*.3+(l<2?40:0);continue}a+=Math.min(l,26)*.35-(l<9?40:0)-(l<32&&this.world.los({x:r[0],y:r[1]+1.5,z:r[2]},{x:o.x,y:o.y+1.5,z:o.z})?9:0)}a>s&&(s=a,i=r)}t.revive(),t.life++,t.x=i[0],t.z=i[2],t.y=this.world.ground(t.x,t.z,.3,i[1]+.6),t.yaw=Math.atan2(-t.x,-t.z),t.pitch=0,t.ground=!0,t.bot&&t.bot.reset(),t.rig&&(t.rig.root.visible=!t.me,t.rig.mat.u.uGone.value=0),this.first||(ut("spawn",t.me?null:t,.5),this.fx.burst({x:t.x,y:t.y+1,z:t.z},12,"#9be8ff",3,{size:.12,life:.5,glow:1.5}))}rayFighters(t,e,i,s,r,a,o=0){let l=r,c=null,h=!1;for(let d of this.fighters){if(d===a||!d.alive||a&&!this.foe(a,d))continue;let u=d.eye+.03,f=.19+o,p=d.x-t,v=d.z-i,g=d.y+u-e,m=p*s.x+g*s.y+v*s.z,y=p*p+g*g+v*v-m*m;if(y<f*f&&m>0){let S=m-Math.sqrt(f*f-y);S<l&&(l=Math.max(0,S),c=d,h=!0)}let w=s.x*s.x+s.z*s.z;if(w>1e-6){let S=p*s.x+v*s.z,A=.33+o,T=S*S-w*(p*p+v*v-A*A);if(T>0){let x=Math.max(0,(S-Math.sqrt(T))/w),E=e+s.y*x;S>0&&x<l&&E>d.y-.05&&E<d.y+u-.14&&(l=x,c=d,h=!1)}}}return this.hd=h,this.ht=l,c}shoot(t,e){let i=e.s,s=new H,r={x:t.x,y:t.y+t.eye,z:t.z},a=Math.hypot(t.vx,t.vz),o=i.spread[0]+(i.spread[1]-i.spread[0])*t.ads,l=o+t.bloom*(1-t.ads*.6)+(1-t.ads*.7)*(a*.09+(t.ground?0:1.2));t.bloom=Math.min(2.2,t.bloom+i.recoil*.22),t.kick=1,t.protect=0,e.ammo--;let c=t.rightOff(t.ads>.6&&t.me?0:.16,-.13,.75,new H);if(ut(i.silent?"silent":i.snd,t.me?null:t,t.me?.55:.75),i.beam||(this.fx.add(c.x,c.y,c.z,t.vx,0,t.vz,i.silent?.1:.3,.05,"#ffd27a",{glow:3}),i.silent||this.fx.flash(c,"#ffb45a",14,7,.06)),i.proj){t.dir(s,l),this.launch(t,i,c,s);return}let h=e.it.skin.g||"#6fe3ff",d=new Map,u=[];for(let f=0;f<i.pellets;f++){t.dir(s,l);let p=this.world.ray(r.x,r.y,r.z,s.x,s.y,s.z,140),v=this.world.nx,g=this.world.ny,m=this.world.nz,y=this.world.rs,w=this.rayFighters(r.x,r.y,r.z,s,p,t,t.me&&this.assist?.05:0),S=w?this.ht:p,A={x:r.x+s.x*S,y:r.y+s.y*S,z:r.z+s.z*S};if(i.beam&&S<2||this.fx.tracer(c.x,c.y,c.z,A.x,A.y,A.z,i.beam||i.chain?h:"#ffd9a0",i.beam?.032:i.scoped?.025:.012,i.beam?.06:i.scoped?.22:.06),u.push([A.x,A.y,A.z,w?1:y?2:0]),w){let T=S<=i.fall[0]?1:S>=i.fall[1]?i.fall[2]:1+(i.fall[2]-1)*(S-i.fall[0])/(i.fall[1]-i.fall[0]),x=d.get(w)||{d:0,head:!1,p:A};x.d+=i.dmg*T*(this.hd?i.head:1),x.head||=this.hd,d.set(w,x),this.fx.burst(A,i.pellets>1?2:4,this.hd?"#ffe27a":"#ff8f7a",2.4,{size:.06,life:.3,grav:6})}else y&&(i.beam?this.fx.burst(A,1,h,1.5,{size:.1,life:.2,glow:2}):this.fx.impact(A,{x:v,y:g,z:m},y.mat))}this.net?.shot(t,t.cur,u);for(let[f,p]of d)if(this.hurt(f,p.d,t,{head:p.head,w:e.it.w,p:p.p}),i.chain){this.affect(f,t,{slow:i.slow});let v=this.fighters.filter(g=>g!==f&&this.foe(t,g)&&g.alive&&Math.hypot(g.x-f.x,g.z-f.z)<5.5&&Math.abs(g.y-f.y)<3)[0];v&&(this.fx.tracer(f.x,f.y+1.1,f.z,v.x,v.y+1.1,v.z,h,.03,.18),this.hurt(v,p.d*.5,t,{w:e.it.w}),this.affect(v,t,{slow:i.slow}))}}launch(t,e,i,s){let r=e.proj,a=this.world.ray(t.x,t.y+t.eye,t.z,s.x,s.y,s.z,90),o=this.rayFighters(t.x,t.y+t.eye,t.z,s,a,t,.1),l=Math.max(3,o?this.ht:a),c=t.x+s.x*l-i.x,h=t.y+t.eye+s.y*l-i.y,d=t.z+s.z*l-i.z,u=Math.hypot(c,h,d),f={x:i.x,y:i.y,z:i.z,vx:c/u*r.speed,vy:h/u*r.speed+(r.grav?l/r.speed*r.grav*.5:0),vz:d/u*r.speed,g:r.grav,by:t,s:e,q:r,life:4,id:e.id};if(r.model){let p=t.items[t.cur],v=gs([{name:r.model,st:p.it.skin,p:r.off||[0,0,0]}]);f.o=new re(v,t.wm[t.cur].mat),this.root.add(f.o)}this.proj.push(f),this.net?.proj(t,t.cur,f)}toss(t){let e=t.items[3],i=e.s,s=i.thr,r=t.dir(new H),a=t.rightOff(.2,-.05,.4,new H),o=15.5;this.world.blocked(a.x,a.y-.1,a.z,.08,.2,0)&&a.set(t.x,t.y+t.eye,t.z);let l={x:a.x,y:a.y,z:a.z,vx:r.x*o+t.vx*.4,vy:r.y*o+3.6,vz:r.z*o+t.vz*.4,g:17,by:t,s:i,q:s,life:s.fuse||5,fuse:!!s.fuse,bounce:s.bounce,id:e.it.w,spin:9};l.o=new re(gs([{name:e.it.w,st:e.it.skin}]),t.wm[3].mat),l.o.scale.setScalar(1.5),this.root.add(l.o),this.proj.push(l),this.net?.proj(t,3,l),ut("swish",t.me?null:t,.5)}burstAt(t,e){let{q:i,by:s,s:r}=t,a={x:t.x,y:t.y,z:t.z};if(i.smoke>1){ut("smoke",a),this.zones.push({k:"fumo",x:t.x,y:t.y,z:t.z,r:i.r,life:i.smoke,t:0,by:s,e:0,ghost:t.ghost});return}if(i.ice)ut("ice",a,.9),this.fx.burst(a,34,["#ffffff","#bfe6ff","#8fd0ff"],7,{t:3,size:.22,life:.9,grav:6,drag:2,spin:4}),this.fx.add(t.x,t.y+.2,t.z,0,0,0,.6,.4,"#cfeeff",{t:4,grow:i.r*5}),this.fx.flash(a,"#8fd0ff",60,10,.3);else if(i.fire)ut("fire",a),ut("ice",a,.3),this.zones.push({k:"fuoco",x:t.x,y:this.world.ground(t.x,t.z,.1,t.y+.5),z:t.z,r:i.r,life:i.fire,t:0,by:s,e:0,w:t.id,ghost:t.ghost}),this.fx.flash(a,"#ff8a2b",90,10,.4);else if(i.flare)ut("fire",a,.7),this.fx.burst(a,20,["#ffd27a","#ff6a2b"],5,{size:.16,life:.5,grav:6,glow:2}),this.fx.flash(a,"#ff7a2b",60,8,.3);else if(ut("boom",a,i.r>3?1:.6),this.fx.boom(a,i.r),this.on.shake){let o=Math.hypot(this.me.x-t.x,this.me.y-t.y,this.me.z-t.z);this.on.shake(ks(1.3-o/(i.r*3.2),0,1))}if(!t.ghost)for(let o of this.fighters){if(!o.alive||o.protect>0&&o!==s||o!==s&&!this.foe(s,o))continue;let l=o.x-t.x,c=o.y+.9-t.y,h=o.z-t.z,d=Math.max(0,Math.hypot(l,c,h)-.35);if(d>i.r||o===e||!this.world.los({x:t.x,y:t.y+.1,z:t.z},{x:o.x,y:o.y+1,z:o.z})&&!this.world.los({x:t.x,y:t.y+.1,z:t.z},{x:o.x,y:o.y+1.6,z:o.z}))continue;let u=1-(d/i.r)**1.4,f=Math.hypot(l,c,h)||1,p={w:t.id};if(i.ice&&(p.freeze=i.ice*(.5+.5*u)),i.splash>40){let v=(o===s?13:8)*u;Object.assign(p,{vx:l/f*v,vz:h/f*v,vy:(c/f*.6+.5)*v,keep:.3})}i.burn&&o!==s&&(p.burn=i.burn),(i.ice||i.splash>40||p.burn)&&this.affect(o,s,p),this.hurt(o,i.splash*u*(o===s?.35:1),s,{w:t.id})}}melee(t,e){let i=e.s,s=t.dir(new H),r={x:t.x,y:t.y+t.eye-.2,z:t.z},a=!1,o=this.fighters.filter(l=>this.foe(t,l)&&l.alive).map(l=>({t:l,dx:l.x-t.x,dy:l.y+1-r.y,dz:l.z-t.z})).map(l=>({...l,l:Math.hypot(l.dx,l.dy,l.dz)})).filter(l=>l.l<i.reach+.35&&(l.dx*s.x+l.dy*s.y+l.dz*s.z)/l.l>.55).sort((l,c)=>l.l-c.l);for(let l of i.aoe?o:o.slice(0,1)){let c=l.t;if(!this.world.los(r,{x:c.x,y:c.y+1,z:c.z}))continue;a=!0;let h=i.back&&Math.cos(c.yaw-t.yaw)>.5?i.back:1;i.knock&&this.affect(c,t,{vx:l.dx/l.l*i.knock,vz:l.dz/l.l*i.knock,vy:i.knock*.42}),i.heal&&(t.hp=Math.min(Bs,t.hp+i.heal));let d={x:c.x-l.dx/l.l*.3,y:c.y+1.2,z:c.z-l.dz/l.l*.3};this.fx.burst(d,9,h>1?"#ffe27a":"#ff8f7a",4,{size:.08,life:.35,grav:7}),this.hurt(c,i.dmg*h,t,{w:e.it.w,head:h>1,p:d})}if(a)ut(i.hit||"melee",t.me?null:t,.9),t.me&&this.on.shake?.(.18);else{let l=this.world.ray(r.x,r.y,r.z,s.x,s.y,s.z,i.reach);l<i.reach&&(ut("bounce",t.me?null:t,.7),this.fx.impact({x:r.x+s.x*l,y:r.y+s.y*l,z:r.z+s.z*l},{x:this.world.nx,y:this.world.ny,z:this.world.nz},this.world.rs?.mat))}}affect(t,e,i){t.remote?this.net.affect(t,e,i):this.apply(t,e,i)}apply(t,e,i){i.vy!==void 0&&(t.vx+=i.vx,t.vz+=i.vz,t.vy=Math.max(t.vy,t.vy*(i.keep||0)+i.vy),t.ground=!1),i.freeze&&(t.freeze=Math.max(t.freeze,i.freeze)),i.slow&&(t.slow=Math.max(t.slow,i.slow)),i.burn&&(t.burn=i.burn,t.burnBy=e,t.burnW=i.w)}hurt(t,e,i,s={}){if(!(!t.alive||t.protect>0&&i!==t||this.phase!=="gioco")&&!(i&&i!==t&&!this.foe(i,t))){if(i?.isBot&&!s.scaled&&(e*=t.isBot?.72:Fi[this.opt.diff].dmg),e=Math.max(1,Math.round(e)),t.remote){this.net.hit(t,i,e,s),i?.me&&(this.on.hit?.(e,s.head,t,s.p,!1),ut(s.head?"crit":"hit",null,.7));return}t.hp-=e,t.regen=0,t.flash=1,i&&i!==t&&(t.lastHurt={by:i,t:this.time},i.dmgDone+=Math.min(e,e+t.hp),this.net?.dmg(t,i,Math.min(e,e+t.hp)),t.hitters.set(i,this.time)),i?.me&&t!==i&&(this.on.hit?.(e,s.head,t,s.p,t.hp<=0),ut(s.head?"crit":"hit",null,.7)),t.me&&(this.on.hurt?.(e,i),ut("hurt",null,.6)),t.hp<=0&&this.kill(t,i,s)}}kill(t,e,i){t.remote||this.net?.die(t,e,i),t.alive=!1,t.deaths++,t.dead=.001,t.gone=0,t.streak=0,t.respawn=t.me?3.2:2.6+he()*1.4,t.killer=e&&e!==t?e:null;let s=t.killer&&t.killer.look.killfx||"coriandoli";if(this.fx.kill(s,t,t.look.style.torso.a),ut("die",t.me?null:t,.6),t.killer){let r=t.killer;if(r.kills++,r.streak++,r.best=Math.max(r.best,r.streak),i.head&&r.heads++,r.me&&(ut("kill",null,.8),i.w)){let a=r.items.find(o=>o.it.w===i.w);a&&(a.k=(a.k||0)+1)}}else t.kills=Math.max(0,t.kills-1);this.feed.push({a:t.killer?.name,b:t.name,w:i.w,h:i.head,me:t.me||!!t.killer?.me,t:this.time}),this.on.kill?.(t,t.killer,i),t.rig&&(t.rig.root.visible=!0,t.me&&this.place(t)),t.killer&&(this.teams?this.score(t.killer.team):t.killer.kills)>=this.opt.goal&&(!this.net||this.net.isHost)&&this.end()}end(){if(this.phase!=="fine"){if(this.phase="fine",this.net?.end(),this.teams){let t=this.score(0),e=this.score(1);this.winner=t>e?0:e>t?1:-1}this.rank=this.ranking(),this.on.end?.(this.rank)}}ranking(){return[...this.fighters].sort((t,e)=>e.kills-t.kills||t.deaths-e.deaths||e.dmgDone-t.dmgDone)}control(t,e,i){let s=t.w,r=s.s,a=t.throwT>0;t.freeze=Math.max(0,t.freeze-i),t.slow=Math.max(0,t.slow-i),t.protect=Math.max(0,t.protect-i),t.utilCd=Math.max(0,t.utilCd-i),t.slideCd-=i,t.kick=Math.max(0,t.kick-i*9),t.flash=Math.max(0,t.flash-i*7),t.bloom=Math.max(0,t.bloom-i*5),t.next-=i;let o=Math.sin(t.yaw),l=Math.cos(t.yaw),c=o*e.mz-l*e.mx,h=l*e.mz+o*e.mx,d=Math.hypot(c,h);d>1&&(c/=d,h/=d,d=1);let u=Math.hypot(t.vx,t.vz),f=6.9*r.mob*(1-t.ads*.38)*(t.freeze>0?.42:t.slow>0?.62:1);this.phase!=="gioco"&&(f=0),e.jump?t.jb=.13:t.jb-=i,t.coy=t.ground?.1:t.coy-i;let p=e.slide||t.slideT>0&&e.slideHold;if(e.slide&&t.slideT<=0&&t.slideCd<=0&&t.ground&&u>3&&this.phase==="gioco"){t.slideT=.85;let w=Math.max(u,10.8*(t.freeze>0?.5:1)),S=d>.1?[c/d,h/d]:[t.vx/u,t.vz/u];t.vx=S[0]*w,t.vz=S[1]*w,ut("slide",t.me?null:t,.5)}if(t.slideT>0){if(t.slideT-=i,t.ground){let w=Math.exp(-i*(t.ice?.5:1.7));t.vx=t.vx*w+c*i*5,t.vz=t.vz*w+h*i*5}(t.slideT<=0||Math.hypot(t.vx,t.vz)<3.4)&&(t.slideT=0,t.slideCd=.3)}else if(t.ground){let w=1-Math.exp(-i*(t.ice?1.6:13));t.vx+=(c*f-t.vx)*w,t.vz+=(h*f-t.vz)*w}else if(d>.05){let w=26*i;t.vx+=c*w,t.vz+=h*w;let S=Math.hypot(t.vx,t.vz),A=Math.max(f,u);S>A&&(t.vx*=A/S,t.vz*=A/S)}if(t.jb>0&&t.coy>0&&this.phase==="gioco"){if(t.vy=7.7,t.ground=!1,t.jb=0,t.coy=0,t.slideT>0){t.slideT=0,t.slideCd=.12;let w=Math.hypot(t.vx,t.vz);w>12&&(t.vx*=12/w,t.vz*=12/w)}ut("jump",t.me?null:t,.5)}t.vy-=Ky*i;let v=!t.ground,g=t.vy,m=t.slideT>0||e.crouch&&t.ground;if(t.crouch+=((m||t.crouch>.3&&this.world.blocked(t.x,t.y,t.z,t.r*.9,1.72,.5)?1:0)-t.crouch)*(1-Math.exp(-i*16)),t.h=1.72-.6*t.crouch,t.eye=Qp-.68*t.crouch,this.world.move(t,i),t.ground&&v&&g<-4&&(ut("land",t.me?null:t,ks(-g/16,.2,.9)),t.dip=ks(-g/20,.1,.7)),t.y<-4){t.hp=0,this.kill(t,t.lastHurt&&this.time-t.lastHurt.t<6?t.lastHurt.by:null,{});return}if(u=Math.hypot(t.vx,t.vz),t.ground&&t.slideT<=0&&u>2&&(t.stepD+=u*i,t.stepD>2.5&&(t.stepD=0,(t.me||Math.hypot(t.x-this.me.x,t.z-this.me.z)<22)&&ut(t.mat==="neve"?"snow":/legno|asse/.test(t.mat||"")?"wood":"step",t.me?null:t,t.me?.28:.75))),t.regen+=i,t.regen>5&&t.hp<Bs&&(t.hp=Math.min(Bs,t.hp+i*22)),t.burn>0){if(t.burn-=i,t.bt=(t.bt||0)+i,t.bt>.5&&(t.bt=0,this.hurt(t,5,t.burnBy,{w:t.burnW}),!t.alive))return;he()<i*26&&this.fx.add(t.x+(he()-.5)*.5,t.y+he()*1.5,t.z+(he()-.5)*.5,0,1.6,0,.24,.4,he()<.5?"#ffb347":"#ff6a2b",{glow:2})}if(e.slot>=0&&e.slot<3&&e.slot!==t.cur&&!a){t.prev=t.cur,t.cur=e.slot,t.raise=0,t.reloadT=0,t.swing=0,t.burst=0,t.next=.12,t.ads=0,ut("swap",t.me?null:t,.5);return}if(t.raise=Math.min(1,t.raise+i*5.5),this.phase!=="gioco")return;if(e.util&&t.utilCd<=0&&!a&&(t.throwT=.001,t.thrown=!1,t.reloadT=0,t.swing=0,t.ads=0),t.throwT>0){let w=t.items[3].s,S=w.self?w.self.time:.46;t.throwT+=i/S,!t.thrown&&t.throwT>(w.self?.85:.52)&&(t.thrown=!0,t.utilCd=w.cd,t.protect=0,w.self?(t.hp=Math.min(Bs,t.hp+w.self.heal),ut("heal",t.me?null:t,.7),this.fx.burst({x:t.x,y:t.y+1,z:t.z},12,"#7dffa0",2,{size:.12,life:.7,grav:-3})):this.toss(t)),t.throwT>=1&&(t.throwT=0,t.raise=0);return}let y=e.ads&&r.slot<2&&!t.reloadT?1:0;if(t.ads=ks(t.ads+(y?1:-1)*i/Math.max(.05,r.ads||.16),0,1),r.slot===2){t.swing>0?(t.swing+=i*r.rpm/60,!t.swung&&t.swing>.36&&(t.swung=!0,this.melee(t,s)),t.swing>=1&&(t.swing=0)):e.fire&&t.raise>.5&&(t.swing=.001,t.swung=!1,t.protect=0,ut(r.snd,t.me?null:t,.6),r.lunge&&d>.1&&(t.vx+=o*r.lunge*.7,t.vz+=l*r.lunge*.7));return}if(t.reloadT>0){let w=t.reloadT;t.reloadT+=i/r.reload,w<.3&&t.reloadT>=.3&&ut("reload1",t.me?null:t,.5),w<.74&&t.reloadT>=.74&&ut("reload2",t.me?null:t,.5),t.reloadT>=1&&(t.reloadT=0,s.ammo=r.mag);return}if(e.reload&&s.ammo<r.mag||s.ammo<=0&&t.next<=0){t.reloadT=.001,t.burst=0;return}t.raise<.7||(t.burst>0&&t.next<=0?(this.shoot(t,s),t.burst--,t.next=t.burst&&s.ammo>0?60/r.rpm:r.burstGap,s.ammo<=0&&(t.burst=0),t.me&&this.on.recoil?.(r)):e.fire&&t.next<=0&&(this.shoot(t,s),t.next=r.burst?60/r.rpm:60/r.rpm*(r.auto?1:1.04),r.burst&&(t.burst=r.burst-1),t.me&&this.on.recoil?.(r)))}tick(t,e){if(this.time+=t,this.phase==="conto"){if(!this.net||this.net.go){let s=Math.ceil(this.cd);this.cd-=t,Math.ceil(this.cd)!==s&&this.cd>0&&ut("tick",null,.5),this.cd<=0&&(this.phase="gioco",this.first=!1,ut("go",null,.5),this.on.go?.())}}else this.phase==="gioco"&&(this.left-=t,this.left<=0&&(this.left=0,(!this.net||this.net.isHost)&&this.end()));for(let s of this.fighters)s.remote?this.net.move(s,t):s.alive?this.control(s,s.bot?s.bot.update(t):e,t):this.phase==="gioco"&&s.respawn>0&&(s.respawn-=t,s.respawn<=0&&this.spawn(s));let i=this.fighters;for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++){let a=i[s],o=i[r];if(!a.alive||!o.alive||Math.abs(a.y-o.y)>1.6)continue;let l=o.x-a.x,c=o.z-a.z,h=Math.hypot(l,c);if(h<.62&&h>.001){let d=(.62-h)*6/h;a.vx-=l*d,a.vz-=c*d,o.vx+=l*d,o.vz+=c*d}}for(let s of this.medkits)if(s.on){s.o.rotation.y=this.time*1.6,s.o.position.y=s.y+.72+Math.sin(this.time*2.4+s.x)*.08;for(let r of i)if(!r.remote&&r.alive&&r.hp<Bs-1&&Math.hypot(r.x-s.x,r.z-s.z)<.95&&Math.abs(r.y-s.y)<1.4){s.on=!1,s.t=16,s.o.visible=!1,r.hp=Math.min(Bs,r.hp+70),r.burn=0,this.net?.med(this.medkits.indexOf(s)),ut("heal",r.me?null:r,.7),r.me&&this.on.heal?.();break}}else(s.t-=t)<=0&&(s.on=!0,s.o.visible=!0);this.projectiles(t),this.areas(t),this.net?.update(t)}projectiles(t){let e=[];for(let i of this.proj){i.life-=t,i.vy-=i.g*t;let s=Math.hypot(i.vx,i.vy,i.vz)||.001,r=Vu.set(i.vx/s,i.vy/s,i.vz/s),a=s*t,o=!1,l=this.world.ray(i.x,i.y,i.z,r.x,r.y,r.z,a+.05),c=this.world.nx,h=this.world.ny,d=this.world.nz,u=this.rayFighters(i.x,i.y,i.z,r,Math.min(l,a),i.by,.12);if(u&&!i.fuse){let f=this.hd;i.x+=r.x*this.ht,i.y+=r.y*this.ht,i.z+=r.z*this.ht,i.ghost||(i.s.dmg&&this.hurt(u,i.s.dmg*(f?i.s.head:1),i.by,{w:i.id,head:f}),i.q.burn&&this.affect(u,i.by,{burn:i.q.burn,w:i.id})),this.burstAt(i),o=!0}else if(l<a+.04)if(i.x+=r.x*(l-.04),i.y+=r.y*(l-.04),i.z+=r.z*(l-.04),i.bounce){let f=i.vx*c+i.vy*h+i.vz*d,p=i.bounce;i.vx=(i.vx-2*f*c)*(h>.5?.7:p+.2),i.vz=(i.vz-2*f*d)*(h>.5?.7:p+.2),i.vy=(i.vy-2*f*h)*p,i.spin*=.6,Math.abs(f)>2&&ut("bounce",i,.7)}else this.burstAt(i),o=!0;else i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;if(!o&&i.life<=0&&(this.burstAt(i),o=!0),i.y<-3&&(o=!0),i.q.smoke===1||i.q.flare)for(let f=0;f<2;f++)this.fx.add(i.x,i.y,i.z,he()-.5,he()-.5,he()-.5,i.q.flare?.22:.2,i.q.flare?.3:.55,i.q.flare?"#ff9a4a":f?"#ffb45a":"#8a8580",{t:i.q.flare||f?0:1,grow:.6,glow:i.q.flare||f?2:1,a:.7});(i.id==="molotov"||i.id==="palladineve")&&this.fx.add(i.x,i.y,i.z,0,.4,0,.14,.3,i.id==="molotov"?"#ff9a4a":"#dff2ff",{glow:1.5}),i.o&&(i.o.position.set(i.x,i.y,i.z),i.spin?(i.o.rotation.x+=i.spin*t,i.o.rotation.z+=i.spin*.6*t):i.o.lookAt(i.x+i.vx,i.y+i.vy,i.z+i.vz)),o?i.o&&(this.root.remove(i.o),i.o.geometry.dispose()):e.push(i)}this.proj=e}areas(t){this.zones=this.zones.filter(e=>{e.t+=t,e.e-=t;let i=Math.hypot(e.x-this.me.x,e.z-this.me.z)<45;if(e.k==="fumo"){if(e.e<=0&&i){e.e=.045;let s=he()*6.28,r=Math.sqrt(he())*e.r*Math.min(1,e.t*1.6),a=he();this.fx.add(e.x+Math.cos(s)*r,e.y+.3+a*2.6,e.z+Math.sin(s)*r,0,.15,0,2.4,1.7,a>.5?"#d3d7da":"#aeb5ba",{t:1,a:.9,grow:.5})}}else{if(e.e<=0&&(e.e=.03,i)){let s=he()*6.28,r=Math.sqrt(he())*e.r;this.fx.add(e.x+Math.cos(s)*r,e.y+.15,e.z+Math.sin(s)*r,0,1.8+he(),0,.34,.55,["#ffcf4a","#ff8a2b","#ff5a1f"][Math.floor(he()*3)],{glow:2,grow:-.3})}if(e.d=(e.d||0)+t,e.d>.4&&(e.d=0,he()<.4&&ut("fire",e,.35),!e.ghost))for(let s of this.fighters)s.alive&&Math.hypot(s.x-e.x,s.z-e.z)<e.r+.2&&Math.abs(s.y-e.y)<1.4&&this.hurt(s,s===e.by?5:13,e.by,{w:e.w})}return e.t<e.life})}place(t){t.rig.root.position.set(t.x,t.y,t.z),t.rig.root.rotation.y=t.yaw}animate(t,e,i){this.fr=(this.fr||0)+1;let s=[];this.fighters.forEach((r,a)=>{if(!r.rig)return;let o=r.rig.mat.u;if(!r.alive){r.dead>0&&r.dead<1&&(r.dead=Math.min(1,r.dead+t*2.4)),r.gone+=t,r.flash=Math.max(0,r.flash-t*7),r.freeze=0;let y=ks((r.gone-.75)/.8,0,1);o.uGone.value=y,y>=1&&(r.rig.root.visible=!1)}if(r.me&&r.alive){r.rig.root.visible=!1;return}if(!r.rig.root.visible)return;let l=r.rig.root.position;this.place(r),r.alive&&s.push(r);let c=Math.hypot(r.x-e.x,r.z-e.z);Vu.set(r.x,r.y+1,r.z);let h=!i||i.intersectsSphere({center:Vu,radius:1.6});if(!h&&(this.fr+a)%6)return;r.adt=0;let d=Math.sin(r.yaw),u=Math.cos(r.yaw),f=r.throwT>0?3:r.cur;r.wm.forEach((y,w)=>{w!==f&&(y.visible=!1)});let p=r.wm[f],v=r.throwT>0?r.throwT:r.swing,g=(r.yaw-(r.ly??r.yaw))/Math.max(t,.001);r.ly=r.yaw,r.rig.update({vx:r.vx*u-r.vz*d,vz:r.vx*d+r.vz*u,vy:r.vy,ground:r.ground,slide:r.crouch>.5,pitch:r.pitch,W:p.W,weapon:p,kick:r.kick,swing:v,reload:r.reloadT,raise:r.raise,dead:r.dead,turn:ks(g,-6,6),emote:this.phase==="fine"&&r.alive&&(this.teams?r.team===this.winner:r===this.rank?.[0])?"vittoria":null},h?t:t*6),p.mag&&p.W.mag&&(p.mag.visible=!(r.reloadT>.28&&r.reloadT<.72)),r.tt-=t,r.tt<=0&&(r.tt=.22+he()*.1,Ar(this.M,r.x,r.y+1.1,r.z,r.tint)),o.uTint.value.lerp(r.tint,1-Math.exp(-t*7)),p.mat.u.uTint.value.copy(o.uTint.value),o.uFlash.value=r.flash*.5+(r.protect>0&&r.alive?.18+.12*Math.sin(this.time*14):0),o.uIce.value=r.freeze>0?Math.min(1,r.freeze*2):0,p.mat.u.uGone.value=o.uGone.value;let m=r.look.aura;r.alive&&m&&m!=="no"&&c<28&&Wu(this.fx,m,r,r.look.auraCol,t)}),this.fx.shadows([...s,...this.medkits.filter(r=>r.on&&Math.hypot(r.x-e.x,r.z-e.z)<25)],this.world)}dispose(){this.fighters.forEach(t=>{t.rig?.dispose(),t.wm.forEach(e=>e.dispose())}),this.proj.forEach(t=>t.o?.geometry.dispose()),this.own.forEach(t=>t.dispose()),this.scene.remove(this.root)}};function Wu(n,t,e,i,s){if(he()>s*20)return;let r=he()*6.28,a=.35+he()*.25,o=e.x+Math.cos(r)*a,l=e.z+Math.sin(r)*a,c=e.y;t==="neve"?n.add(o,c+1.9,l,0,-.7,0,.08,1.6,"#ffffff",{t:3,spin:2}):t==="scintille"?n.add(o,c+.1+he()*1.7,l,0,.5,0,.07,.6,i,{glow:3}):t==="fuoco"?n.add(o,c+.1,l,0,1.9,0,.22,.6,he()<.5?"#ffb347":"#ff5a1f",{glow:2,grow:-.25}):t==="stelle"?n.add(o,c+he()*1.8,l,0,.2,0,.13,.9,i,{t:3,spin:3,glow:1.6}):n.add(o,c+.1,l,0,.8,0,.26,1,"#8dff4a",{t:1,a:.35,grow:.2})}var Be=(n,t,e)=>new H(n,t,e),Hs=new Ni(0,0,0,"YXZ"),Cc=new ii,qa=(n,t,e)=>n+(t-n)*e,qu=n=>n*n*(3-2*n),Xa=class{constructor(t,e){this.scene=new rn,this.cam=new Xe(56,1,.02,6),this.rig=new Jn(t,!0);let i=new Hn("#dfe8ff","#6a5a50",1.6),s=new Vn("#fff2dc",2);s.position.set(.6,1,.5),this.scene.add(i,s),this.root=new ze,this.root.rotation.y=Math.PI,this.scene.add(this.root),this.root.add(this.rig.root),this.w=e.map(r=>{let a=xs(r.it,.0045);return a.visible=!1,this.root.add(a),a}),this.sx=this.sy=0,this.ph=0,this.k=0,this.kr=0,this.dip=0,this.idx=0,this.fl=new re(new Di(1,1),new Je({transparent:!0,depthWrite:!1,blending:Is,uniforms:{a:{value:0},r:{value:0},c:{value:new Tt("#ffc46a")}},vertexShader:"varying vec2 u; void main(){ u=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float a,r; uniform vec3 c; void main(){ float l=length(u)*2., t=atan(u.x,u.y); float k=smoothstep(1.,0.,l/(.45+.55*pow(abs(cos(t*2.5+r)),3.))); gl_FragColor=vec4(mix(c,vec3(1.),k*k)*k*2.,k*a); }"})),this.fl.renderOrder=9,this.root.add(this.fl),this.fl.rotation.y=Math.PI}update(t,e,i,s){let r=t.throwT>0?3:t.cur,a=this.w[r],o=a.W,l=this.rig,c=l.id;this.w.forEach((R,U)=>R.visible=U===r),this.t=(this.t||0)+e;let h=Math.hypot(t.vx,t.vz),d=t.ground&&t.slideT<=0?Math.min(1,h/6):0,u=qu(t.ads),f=t.crouch;this.ph+=h*e*1.55,this.sx=qa(this.sx,Us.clamp(i.x*1.3,-.09,.09),1-Math.exp(-e*11)),this.sy=qa(this.sy,Us.clamp(i.y*1.3,-.07,.07),1-Math.exp(-e*11)),this.mvs=qa(this.mvs||0,d,1-Math.exp(-e*9)),this.air=qa(this.air||0,t.ground?0:Us.clamp(-t.vy*.012,-.06,.06),1-Math.exp(-e*8)),t.dip&&(this.dip=t.dip,t.dip=0),this.dip*=Math.exp(-e*9),t.kick>=.99&&(this.kr=jy()*.6-.3),this.k=qa(this.k,t.kick,1-Math.exp(-e*40));let p=this.k*Math.min(1.4,.35+(t.w.s.recoil||0)*.35),v=1-u*.85,g,m=new ii;if(o.melee){g=Be(-.19,-.17,.36),Hs.set(.5,.12,.1),m.setFromEuler(Hs);let R=t.swing;if(R>0){let U=Be(0,0,0);Ou(o,R,U,m),g.add(U.multiply(Be(1.15,.75,.7)))}}else if(o.util){g=Be(-.18,-.16,.36);let R=t.throwT;t.items[3].s.self?g.lerp(Be(-.02,-.12,.3),qu(Math.min(1,R*2.5))):(g.y+=Math.sin(Math.min(1,R*1.1)*3.1)*.14,g.z+=R<.5?-.22*R:(R-.5)*.7,m.setFromEuler(Hs.set(R<.5?-R:R,0,0)),t.thrown&&(a.visible=!1))}else{let R=o.pistol?Be(-.115,-.165,.48):o.shoulder?Be(-.19,-.22,.36):o.short?Be(-.13,-.185,.46):Be(-.145,-.195,.45),U=o.pistol?.34:o.scope?.17+-o.sz+.1:.3;g=R.lerp(Be(0,-o.sight,U),u),m.setFromEuler(Hs.set(0,.035*(1-u),0))}let y=this.mvs*v;g.x+=Math.sin(this.ph)*.011*y+this.sx*.35*v,g.y+=-Math.abs(Math.cos(this.ph))*.011*y+Math.sin(this.t*1.6)*.0025*v-this.sy*.3*v+this.air*v-this.dip*.1*v,g.z-=p*.055*(1-u*.4),g.y+=p*.004,m.multiply(Cc.setFromEuler(Hs.set(-p*.075*(1-u*.7)+this.sy*v,this.sx*v+this.kr*p*.03,Math.sin(this.ph)*.012*y+this.sx*.8*v+f*-.16*v))),f&&(g.x+=.02*f*v,g.y+=.015*f*v);let w=1-qu(t.throwT>0?Math.min(1,t.throwT*6):t.raise);if(w>0&&(g.y-=w*.24,m.multiply(Cc.setFromEuler(Hs.set(w*.8,0,w*.3)))),t.reloadT>0){let R=Math.sin(Math.min(1,Math.max(0,t.reloadT))*Math.PI),U=Math.min(1,R*2);g.add(Be(.02*U,-.012*U,-.02*U)),m.multiply(Cc.setFromEuler(Hs.set(-.3*U,.1*U,.42*U))),t.reloadT>.7&&t.reloadT<.82&&(g.y+=.012*Math.sin((t.reloadT-.7)/.12*3.14))}if(a.position.copy(g),a.quaternion.copy(m),a.fold=o.melee||o.util?0:u,a.mag&&(a.mag.visible=!(t.reloadT>.28&&t.reloadT<.55)&&!(a.W.mag&&/dardo|meteora|bengala/.test(t.w.it.w)&&t.w.ammo<=0)),a.mov){let R=t.w.it.w;a.mov.position.z=R==="spillo"?-Math.max(0,t.kick)*.045:R==="tuono"?-.1*Math.max(0,Math.sin(Us.clamp((.62-t.next)/.4,0,1)*3.14))*(t.next>0?1:0):R==="lince"?-.07*Math.max(0,Math.sin(Us.clamp((1-t.next)/.6,0,1)*3.14))*(t.next>0?1:0):0}let S=Be(0,-.38-.08*u,.2-.08*u),A=l.P,T=A[c.chest];for(let R=0;R<l.bones.length;R++)l.wq[R].identity(),l.wp[R].copy(A[R]).sub(T).add(S);l.place(c.uarmL),l.place(c.uarmR);let x=t.reloadT>0&&o.mag&&!o.melee,E={W:o,reload:t.reloadT};l.holdWeapon(g,m,o,x?l.magHand(E):1)||(x?l.reloadHand(E,{p:g,q:m,a:Cc.identity().clone()}):o.melee?(l.limb("uarmL","farmL","handL",Be(.24,-.3+Math.sin(this.ph)*.02*y,.26),Be(.6,-.8,-.2),l.L.ua,l.L.fa,tm(l)),l.wq[c.handL].copy(l.wq[c.farmL])):(l.limb("uarmL","farmL","handL",Be(.25,-.55,.1),Be(.6,-.8,-.2),l.L.ua,l.L.fa,tm(l)),l.wq[c.handL].copy(l.wq[c.farmL]))),l.flush(),l.mat.u.uTint.value.lerp(s,1-Math.exp(-e*7)),a.mat.u.uTint.value.copy(l.mat.u.uTint.value),l.mat.u.uIce.value=t.freeze>0?.8:0;let N=t.kick>.72&&!o.melee&&!o.util&&!t.w.s.beam&&!t.w.s.silent;if(this.fl.visible=N,N){let R=Be(...o.muzzle).applyQuaternion(m).add(g),U=(o.pistol?.15:.2)*(t.w.s.pellets>1?1.6:1)*(1-u*.35);this.fl.position.copy(R),this.fl.scale.setScalar(U),this.fl.material.uniforms.a.value=1,this.fl.material.uniforms.r.value=this.kr*20}}dispose(){this.rig.dispose(),this.w.forEach(t=>t.dispose())}},jy=Math.random,Xu;function tm(){if(!Xu){let n=Be(.7071,-.7071,0),t=Be(0,0,0).crossVectors(n,Be(0,0,1)),e=Be(0,0,0).crossVectors(n,t).normalize(),i=Be(0,0,0).crossVectors(e,n).normalize();Xu=new ii().setFromRotationMatrix(new Wt().makeBasis(n,i,e)).invert()}return Xu}var Ic=n=>document.querySelector(n),Pc=class{constructor(t){this.i={mx:0,mz:0,jump:!1,slide:!1,slideHold:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1,crouch:!1},this.look={x:0,y:0},this.on=!1,this.touch=matchMedia("(pointer:coarse)").matches,this.k={},this.P=new Map,this.adsT=!1,this.mf=!1,this.tf=0,this.jo=null,this.cv=t,this.onPause=()=>{},this.onTab=()=>{};let e=Ic("#hud");e.addEventListener("pointerdown",i=>this.down(i)),addEventListener("pointermove",i=>this.move(i));for(let i of["pointerup","pointercancel"])addEventListener(i,s=>this.up(s));e.addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("keydown",i=>{if(!this.on||i.repeat)return;let s=i.code;this.k[s]=!0,s==="Space"&&(this.i.jump=!0,i.preventDefault()),(s==="ShiftLeft"||s==="KeyC"||s==="ControlLeft")&&(this.i.slide=!0),s==="KeyR"&&(this.i.reload=!0),(s==="KeyG"||s==="KeyQ"||s==="Digit4")&&(this.i.util=!0),/^Digit[123]$/.test(s)&&(this.i.slot=+s[5]-1),s==="KeyF"&&(this.i.slot=2),s==="Tab"&&(i.preventDefault(),this.onTab(!0)),(s==="Escape"||s==="KeyP")&&this.onPause()}),addEventListener("keyup",i=>{this.k[i.code]=!1,i.code==="Tab"&&this.onTab(!1)}),addEventListener("blur",()=>{this.k={}}),addEventListener("wheel",i=>{this.on&&document.pointerLockElement&&(this.whl=Math.sign(i.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.on&&!this.touch&&this.onPause()}),document.addEventListener("mousemove",i=>{this.on&&document.pointerLockElement&&(this.look.x+=i.movementX*.0022,this.look.y+=i.movementY*.0022)}),document.addEventListener("mousedown",i=>{!this.on||!document.pointerLockElement||(i.button===0&&(this.mf=!0),i.button===2&&(this.mads=!0))}),document.addEventListener("mouseup",i=>{i.button===0&&(this.mf=!1),i.button===2&&(this.mads=!1)})}lock(){if(!this.touch)try{document.body.requestPointerLock()?.catch?.(()=>{})}catch{}}start(){this.on=!0,this.clear(),this.lock()}stop(){this.on=!1,this.clear(),document.pointerLockElement&&document.exitPointerLock()}clear(){this.P.clear(),this.k={},this.tf=0,this.mf=this.mads=this.adsT=!1,this.slH=!1,this.joy(null),this.look.x=this.look.y=0,Object.assign(this.i,{mx:0,mz:0,jump:!1,slide:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1}),document.querySelectorAll(".tb.on").forEach(t=>t.classList.remove("on"))}joy(t){this.jo=t;let e=Ic("#joy");e.classList.toggle("act",!!t),t?(e.style.left=t.ox+"px",e.style.top=t.oy+"px"):(e.style.left=e.style.top="",Ic("#knob").style.transform="")}down(t){if(!this.on)return;if(t.pointerType==="mouse"){if(!document.pointerLockElement&&!this.touch&&!t.target.closest("[data-hud]")&&this.lock(),!this.touch)return}else this.touch||(this.touch=!0,document.body.classList.add("touch"));t.preventDefault();let e=t.target.closest("[data-b]"),i={x:t.clientX,y:t.clientY,k:"look"};if(e){let s=e.dataset.b;i.b=e,e.classList.add("on"),s==="fire"?(i.k="fire",this.tf++):s==="ads"?(this.adsT=!this.adsT,i.k="look"):s==="jump"?this.i.jump=!0:s==="slide"?(this.i.slide=!0,this.slH=!0,i.k="slide"):s==="reload"?this.i.reload=!0:s==="util"?this.i.util=!0:s[0]==="s"&&(this.i.slot=+s[1]),X.set.vib&&navigator.vibrate?.(8)}else if((X.set.left?t.clientX>innerWidth*.58:t.clientX<innerWidth*.42)&&!this.jo){i.k="joy";let r=62*X.set.btn;i.ox=Math.max(r,Math.min(innerWidth-r,t.clientX)),i.oy=Math.max(r,Math.min(innerHeight-r,t.clientY)),this.joy(i)}this.P.set(t.pointerId,i)}move(t){let e=this.P.get(t.pointerId);if(!e)return;let i=t.clientX-e.x,s=t.clientY-e.y;if(e.k==="joy"){let r=52*X.set.btn,a=t.clientX-e.ox,o=t.clientY-e.oy,l=Math.hypot(a,o);l>r*1.5&&(e.ox+=a*(1-r*1.5/l),e.oy+=o*(1-r*1.5/l),this.joy(e),a=t.clientX-e.ox,o=t.clientY-e.oy,l=Math.hypot(a,o));let c=l<7?0:Math.min(1,l/(r*.72))/(l||1);this.i.mx=a*c,this.i.mz=-o*c;let h=Math.min(1,r/(l||1));Ic("#knob").style.transform=`translate(${a*h}px,${o*h}px)`}else{let r=1.9/Math.min(innerHeight,520),a=Math.hypot(i,s),o=1+Math.min(.7,a*.014);this.look.x+=i*r*o,this.look.y+=s*r*o*.85}e.x=t.clientX,e.y=t.clientY}up(t){let e=this.P.get(t.pointerId);e&&(this.P.delete(t.pointerId),e.b?.classList.remove("on"),e.k==="joy"&&(this.joy(null),this.i.mx=this.i.mz=0),e.k==="fire"&&(this.tf=Math.max(0,this.tf-1)),e.k==="slide"&&(this.slH=!1))}poll(t){let e=this.i,i=this.k;if(!this.touch||i.KeyW||i.KeyA||i.KeyS||i.KeyD){let s=(i.KeyD||i.ArrowRight?1:0)-(i.KeyA||i.ArrowLeft?1:0),r=(i.KeyW||i.ArrowUp?1:0)-(i.KeyS||i.ArrowDown?1:0),a=Math.hypot(s,r)||1;this.jo||(e.mx=s/a,e.mz=r/a)}return e.fire=this.mf||this.tf>0,e.ads=this.mads||this.adsT,e.slideHold=this.slH||i.ShiftLeft||i.KeyC||i.ControlLeft||!1,e.crouch=!!e.slideHold,this.whl&&(e.slot=(t.cur+this.whl+3)%3,this.whl=0),t.reloadT>0&&this.touch&&this.adsT,e}done(){let t=this.i;t.jump=t.slide=t.reload=t.util=!1,t.slot=-1}};var He=(n=0,t=0,e=0)=>new H(n,t,e),Yu=(n,t,e)=>n+(t-n)*e,Dr={borgo:{p:[0,0,8],yaw:0},porto:{p:[-20,3.5,-22.4],yaw:4.712}};function Zu(n,t){let e=r=>t.wp[t.id[r]],i=e("head"),s=t.S?.[t.id.head]?.[0]||1;switch(n){case"head":case"ears":case"eyes":case"brows":case"mouth":case"beard":case"face":case"volto":return[He(0,i.y+.135*s,i.z),.56*s,n==="ears"?.6:.3];case"hair":return[He(0,i.y+.165*s,i.z),.8*s,.55];case"hat":return[He(0,i.y+.21*s,i.z),.86*s,.4];case"torso":return[He(0,e("chest").y,0),1,.35];case"shoulders":return[He(0,e("chest").y+.1,0),.95,.4];case"legs":return[He(0,e("hips").y*.56,0),1.18,.35];case"shoes":return[He(0,.12,.04),.56,.6];case"gloves":return[e("handL").clone().add(He(0,-.05,0)),.42,.7];case"back":return[He(0,e("chest").y,-.1),1.5,2.6];case"tail":return[He(0,e("hips").y-.1,-.2),1.25,2.4];default:return[He(0,i.y*.585,0),i.y*1.62,.25]}}var Lc=class{constructor(t){this.app=t,this.root=new ze,this.spin=.25,this.ts=.25,this.cT=He(0,.9,0),this.cS=2.3,this.slot="",this.mode="char",this.off=0,this.emT=0}look(t=X.look){let e=cn(t);this.rig?this.rig.set(e):(this.rig=new Jn(e),this.root.add(this.rig.root)),this.L=t}hold(t=!0){this.w&&(this.rig.root.remove(this.w),this.w.dispose(),this.w=null),t&&(this.w=xs(Lr()[0],.003),this.rig.root.add(this.w))}weapon(t){if(this.g&&(this.root.remove(this.gp),this.g.dispose(),this.g=null),!t){this.mode="char";return}this.mode="gun",this.g=xs(t,.0045);let e=new Si().setFromObject(this.g),i=e.getCenter(He()),s=e.getSize(He());this.g.position.copy(i).negate(),this.gp=new ze,this.gp.add(this.g),this.root.add(this.gp),this.tall=s.y>s.z*1.6,this.len=this.tall?s.y*.85:s.z,this.gs=Math.max(this.tall?s.y:s.z,(this.tall?s.z:s.y)*1.6,.3)*.8,this.tall&&(this.g.parent.rotation.order="YXZ")}focus(t){if(this.slot=t,this.rig){let e=Zu(t,this.rig);this.ts=this.spin+Math.atan2(Math.sin(e[2]-this.spin),Math.cos(e[2]-this.spin))}}emote(t){this.em=t,this.emT=4.5}update(t,e,i,s){let r=Dr[i.id],a=this.rig;if(this.root.position.set(...r.p),this.root.rotation.y=r.yaw,this.spin=Yu(this.spin,this.ts,1-Math.exp(-t*9)),this.emT-=t,a.root.visible=this.mode==="char",this.gp&&(this.gp.visible=this.mode==="gun"),this.tn||=new Tt(1,1,1),(this.lt=(this.lt||0)-t)<0){this.lt=1,Ar(i,r.p[0],r.p[1]+1.2,r.p[2],this.tn);let g=Math.max(this.tn.r,this.tn.g,this.tn.b);this.tn.multiplyScalar((i.night?2.1:1.9)/g).lerp(new Tt(1.9,1.75,1.6),.5)}let o,l;if(this.mode==="gun")this.gt=(this.gt||0)+t,this.gp.position.y=1.4+Math.sin(this.gt*1.3)*.012,this.gp.rotation.set(0,-Math.PI/2+this.spin-.25+Math.sin(this.gt*.5)*.16,0),this.tall&&(this.gp.rotation.x=1),this.g.mat.u.uTint.value.copy(this.tn),o=He(0,1.4,0),l=Math.max(this.gs*1.5,this.len/(s*Math.max(.3,1-2*Math.abs(this.off))));else{a.root.rotation.y=this.spin;let g=this.w&&this.slot==="";this.w&&(this.w.visible=g&&this.emT<=0);let m=this.emT>0?this.em:g||this.slot?null:X.look.emote;a.update({vx:0,vz:0,vy:0,ground:!0,menu:!0,pitch:0,raise:1,emote:m,look:[Math.sin(a.t*.4)*.12,0],...g&&this.emT<=0?{weapon:this.w,W:this.w.W,kick:0,swing:0,reload:0}:{}},t),a.mat.u.uTint.value.copy(this.tn),this.w&&this.w.mat.u.uTint.value.copy(this.tn);let y=Zu(this.slot,a);o=y[0],l=y[1]*(this.slot&&this.slot!=="full"?1.3:1),(X.look.aura!=="no"||this.L.aura!=="no")&&this.L.aura!=="no"&&Wu(this.app.fx,this.L.aura,{x:r.p[0],y:r.p[1],z:r.p[2]},this.L.auraCol,t)}let c=1-Math.exp(-t*7);this.cT.lerp(o,c),this.cS=Yu(this.cS,l,c),this.offC=Yu(this.offC??this.off,this.off,c);let h=26,d=this.cS/2/Math.tan(h*Math.PI/360)*1.08,u=He(0,.05,1).applyAxisAngle(He(0,1,0),r.yaw).normalize(),f=this.cT.clone().applyAxisAngle(He(0,1,0),r.yaw).add(this.root.position);e.position.copy(f).addScaledVector(u,d),e.lookAt(f),e.fov=h,e.aspect=s;let p=1e3,v=1e3/s;e.setViewOffset(p,v,this.offC*p,0,p,v),e.updateProjectionMatrix()}},$u=new Uint8Array(256).map((n,t)=>{let e=t/255*1.12;return e=Math.min(1,e),Math.round(255*(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055))}),Nc=class{constructor(t){this.app=t,this.c=new Map,this.q=[],this.s=new rn,this.s.add(new Hn("#ffffff","#8a7a70",2.2));let e=new Vn("#fff4e0",2.6);e.position.set(.8,1.2,1),this.s.add(e),this.cam=new Xe(22,1,.05,30),this.rt=[[192,192],[288,144]].map(([i,s])=>new bi(i,s,{samples:4}))}get(t,e){let i=document.createElement("canvas");i.className="th";let s=this.c.get(t);return[i.width,i.height]=e.w?[288,144]:[192,192],s?(i.getContext("2d").drawImage(s,0,0),i):(this.q.push({key:t,job:e,c:i}),i)}weapon(t,e=""){return this.get("w"+t.w+JSON.stringify(t.skin)+JSON.stringify(t.att||{})+e,{w:t})}piece(t,e,i){let s={...t,[e]:i};return(e==="hair"||e==="ears")&&(s.hat="no"),["eyes","brows","mouth","beard","head"].includes(e)&&(s.face="no"),(e==="eyes"||e==="mouth"||e==="brows"||e==="beard")&&(s.head="umano"),e==="torso"&&(s.shoulders="no",s.back="no"),e==="hat"&&(s.back="no"),this.get(e+i+JSON.stringify([s.style[e],s.skin,s.hairCol,s.head,s.hair,s.torso,s.legs,s.body,e==="face"||e==="hat"?s.ears:0]),{L:s,slot:e})}full(t){return this.get("f"+JSON.stringify(t),{L:t,slot:"full"})}clear(){this.q.length=0}tick(t=7){let e=performance.now();for(;this.q.length&&performance.now()-e<t;){let i=this.q.shift();if(!i.c.isConnected&&this.q.length<80&&!i.keep){if(!i.try&&(i.try=1,this.q.push(i),this.q.every(r=>r.try)))break;continue}let s=this.c.get(i.key);if(s){i.c.getContext("2d").drawImage(s,0,0);continue}this.draw(i),this.c.size>260&&this.c.delete(this.c.keys().next().value)}}draw(t){let e=this.app.renderer,i=this.rt[t.job.w?1:0],s=this.cam;this.s.environment=this.app.M?.env||null;let r;if(t.job.w){r=xs(t.job.w,.014),this.s.add(r);let v=new Si().setFromObject(r).getSize(He());v.y>v.z*1.6&&(r.rotation.x=Math.PI/2),r.updateMatrixWorld(!0);let g=new Si().setFromObject(r),m=g.getCenter(He()),y=g.getSize(He()),w=Math.max(y.y*1.12,y.z*.56*1.02,.12),S=w/2/Math.tan(11*Math.PI/180)+y.x/2;s.position.set(m.x-S*.96,m.y+S*.16,m.z+S*.22),s.lookAt(m),s.aspect=2}else{this.rig?this.rig.set(cn(t.job.L)):this.rig=new Jn(cn(t.job.L)),r=this.rig.root,this.s.add(r),this.rig.update({vx:0,vz:0,ground:!0,menu:!0,pitch:0,raise:1},.016);let v=Zu(t.job.slot,this.rig),g=v[1]/2/Math.tan(11*Math.PI/180);r.rotation.y=v[2];let m=v[0].applyAxisAngle(He(0,1,0),v[2]);s.position.set(m.x,m.y+g*.08,m.z+g),s.lookAt(m),s.aspect=1}s.updateProjectionMatrix();let a=e.getClearColor(new Tt),o=e.getClearAlpha();e.setRenderTarget(i),e.setClearColor(0,0),e.clear(),e.render(this.s,s);let l=i.width,c=i.height,h=new Uint8Array(l*c*4);e.readRenderTargetPixels(i,0,0,l,c,h),e.setRenderTarget(null),e.setClearColor(a,o),this.s.remove(r),t.job.w&&r.dispose();let d=t.c.getContext("2d"),u=d.createImageData(l,c),f=u.data;for(let v=0;v<c;v++)for(let g=0;g<l;g++){let m=((c-1-v)*l+g)*4,y=(v*l+g)*4,w=h[m+3];if(!w)continue;let S=255/w;f[y]=$u[Math.min(255,h[m]*S|0)],f[y+1]=$u[Math.min(255,h[m+1]*S|0)],f[y+2]=$u[Math.min(255,h[m+2]*S|0)],f[y+3]=w}d.putImageData(u,0,0);let p=document.createElement("canvas");p.width=l,p.height=c,p.getContext("2d").drawImage(t.c,0,0),this.c.set(t.key,p)}};function _(n,t,...e){let[i,...s]=n.split("."),[r,a]=i.split("#"),o=document.createElement(r||"div");a&&(o.id=a),s.length&&(o.className=s.join(" ")),t!=null&&(typeof t!="object"||t instanceof Node||Array.isArray(t))&&(e.unshift(t),t=null);for(let l in t||{}){let c=t[l];if(!(c==null||c===!1))if(l.startsWith("on"))o.addEventListener(l.slice(2),c);else if(l==="style")for(let h in c)h.startsWith("--")?o.style.setProperty(h,c[h]):o.style[h]=c[h];else l==="html"?o.innerHTML=c:l==="value"||l==="checked"?o[l]=c:o.setAttribute(l,c===!0?"":c)}for(let l of e.flat(3))l!=null&&l!==!1&&o.append(l);return o}var Qy={coin:'<circle cx="12" cy="12" r="9.5" fill="#ffb627" stroke="#8a5a00" stroke-width="1.6"/><path d="M8 8h8M12 8v9" fill="none" stroke="#8a5a00" stroke-width="1.8" stroke-linejoin="round"/>',back:'<path d="M14.5 5 7.5 12l7 7"/>',friends:'<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 5.300a3.300 3.300 0 0 1 0 6.400M18 14.500c2.200.8 3.300 2.700 3.600 5.500"/>',play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.6 3.6-7 8-7s7.400 2.400 8 7"/>',gun:'<path d="M2.500 7.500h18v4h-7.500l-1 3H9.500L8 20H4l1.700-8.500H2.500z"/>',shop:'<path d="M4 9.500V20h16V9.500M3 4h18l1 5.500H2zM9.500 20v-6h5v6"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',x:'<path d="M5 5l14 14M19 5 5 19"/>',check:'<path d="m4.500 12.500 5 5 10-11"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.700" cy="8.700" r="1.200" fill="currentColor"/><circle cx="15.300" cy="15.300" r="1.200" fill="currentColor"/><circle cx="12" cy="12" r="1.200" fill="currentColor"/>',lock:'<rect x="5" y="11" width="14" height="9.500" rx="1.500"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>',aim:'<circle cx="12" cy="12" r="7"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>',jump:'<path d="M12 20V5M5.500 11 12 4.500 18.500 11"/>',slide:'<path d="M12 4v13M5.500 11.500 12 18l6.500-6.500M5 21h14"/>',reload:'<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M20 3v5h-5"/>',fire:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="3.500" fill="currentColor"/>',heart:'<path d="M12 20.500S3.500 15 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6-8.500 11.500-8.500 11.500z" fill="currentColor"/>',head:'<circle cx="12" cy="11" r="7"/><path d="M12 1v5M12 16v6M2 11h5M17 11h5"/>',up:'<path d="m5 16 5-5 3 3 6-7M14 7h5v5"/>',down:'<path d="m5 7 5 5 3-3 6 7M14 16h5v-5"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.300 3 4 3s3-1 4-3M9 9.500v.1M15 9.500v.1"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',save:'<path d="M6 3.500h12V21l-6-4.500L6 21z"/>',share:'<path d="M12 15V3.500M7.500 8 12 3.500 16.500 8M5 13v7.500h14V13"/>'},ai=(n,t="")=>{let e=document.createElement("span");return e.className="ic "+t,e.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Qy[n]||""}</svg>`,e},we=n=>Math.round(n).toLocaleString("it-IT"),Zi=n=>_("span.coins",ai("coin"),_("b",we(n)));var t_=n=>document.querySelector(n),Cn=new H,e_=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),Dc=class{constructor(t){this.app=t;let e=(i,s,r="")=>_("button.tb."+i+r,{"data-b":i,"data-hud":1,"aria-label":{fire:"Spara",ads:"Mira",jump:"Salta",slide:"Scivola",reload:"Ricarica",util:"Utilit\xE0"}[i]},ai(s));this.r=t_("#hud"),this.r.append(this.vig=_("div.vig"),this.scope=_("div.scope",_("i"),_("i")),this.dirs=_("div.dirs"),this.cross=_("div.cross",_("i"),_("i"),_("i"),_("i"),_("b")),this.hm=_("div.hm",_("i"),_("i"),_("i"),_("i")),this.nm=_("div.nm"),this.nums=_("div.nums"),this.tags=_("div.tags"),_("div.top",this.lead=_("div.lead"),_("div.clock",this.clk=_("b"),this.goal=_("span")),_("div.feedw",this.feed=_("div.feed"))),this.pbtn=_("button.pbtn",{"data-hud":1,"aria-label":"Pausa",onclick:()=>t.pause(!0)},ai("pause")),this.ban=_("div.ban"),this.big=_("div.big"),this.death=_("div.death"),_("div#joy",_("div#knob")),_("div.btns",this.fire=e("fire","fire"),e("ads","aim"),e("jump","jump"),e("slide","slide"),e("reload","reload"),this.util=e("util","fire")),_("button.tb.fire2",{"data-b":"fire","data-hud":1,"aria-label":"Spara"},ai("fire")),_("div.bot",_("div.hp",ai("heart"),_("div.bar",this.hg=_("u"),this.hb=_("i")),this.hn=_("b")),this.slots=_("div.slots")),this.am=_("div.ammo",this.amn=_("b"),this.amt=_("span")),this.fps=_("div.fps"),this.tab=_("div.tab")),this.dn=[],this.stop()}start(t){this.G=t,document.body.classList.add("ingame"),document.body.classList.toggle("lefty",X.set.left),this.r.style.setProperty("--k",X.set.btn),this.feed.replaceChildren(),this.nums.replaceChildren(),this.dirs.replaceChildren(),this.dn=[],this.ban.className="ban",this.death.classList.remove("on"),this.big.className="big",this.last={},this.hd=1,this.shown=0,this.slots.replaceChildren(...t.me.items.slice(0,3).map((e,i)=>_("button",{"data-b":"s"+i,"data-hud":1,"aria-label":e.s.name},this.app.thumbs.weapon(e.it),_("em",String(i+1))))),this.util.replaceChildren(this.app.thumbs.weapon(t.me.items[3].it),this.ucd=_("u"),_("em","4")),this.app.thumbs.q.forEach(e=>{e.keep=!0}),this.app.thumbs.tick(400),this.goal.textContent="a "+t.opt.goal,this.r.classList.toggle("teams",t.teams),this.marks=t.teams?t.fighters.filter(e=>e!==t.me).map(e=>({f:e,e:_("span"+(e.team?".foe":""),e.team?null:_("b",e.name),_("i"))})):[],this.tags.replaceChildren(...this.marks.map(e=>e.e))}stop(){document.body.classList.remove("ingame"),this.tab.classList.remove("on"),this.G=null}set(t,e,i){this.last[t]!==e&&(this.last[t]=e,i(e))}re(t,e){t.className=t.className.replace(/ ?\bgo\b/,""),t.offsetWidth,t.className+=" go"+(e?" "+e:"")}hit(t,e,i,s,r){this.hm.className="hm"+(r?" dead":e?" crit":""),this.re(this.hm);let a=this.G.time,o=this.dn.find(l=>l.t===i&&a-l.at<.45&&l.n<400);o||(o={t:i,n:0,e:_("span"),at:a,dx:(Math.random()-.5)*36},o.w=new H(i.x,i.y+i.eye+.35,i.z),this.nums.append(o.e),this.dn.push(o)),o.n+=t,o.at=a,o.w.set(i.x,i.y+i.eye+.35,i.z),o.e.textContent=o.n,o.e.className=e?"c":""}hurt(t,e,i){if(!e||e===i.me)return;let s=_("i");s.f=e,s.a=1,this.dirs.append(s),this.dirs.children.length>5&&this.dirs.firstChild.remove()}kill(t,e,i,s){let r=i.w&&Yt[i.w],a=l=>s.teams?l.team?".foe":".ally":"";for(this.feed.prepend(_("div"+(t.me||e?.me?".me":""),e?_("b"+a(e),e.name):null,_("span",e?r?r.name:"botto":"fuori gioco"),i.head?ai("head"):null,_("b"+a(t),t.name)));this.feed.children.length>4;)this.feed.lastChild.remove();let o=this.feed.firstChild;if(setTimeout(()=>o.remove(),5200),e?.me&&!t.me){let l=e.streak,c=l>=7?"INARRESTABILE":l===5?"CINQUE DI FILA":l===3?"TRE DI FILA":i.head?"IN TESTA!":["STESO","SISTEMATO","A NANNA","BUONANOTTE"][Math.floor(Math.random()*4)];this.ban.replaceChildren(_("b",c),_("span",t.name)),this.ban.className="ban"+(i.head?" c":""),this.re(this.ban)}t.me&&(this.death.replaceChildren(_("b",e?"STESO":"AHIA"),e?_("span","da ",_("strong",e.name),r?" con "+r.name:"",` \xB7 gli restano ${Math.max(0,Math.round(e.hp))}`):_("span",r?"Ti sei colpito con "+r.name:"Sei caduto"),this.dt=_("em")),this.death.classList.add("on"))}toast(t,e=""){this.ban.replaceChildren(_("b",t)),this.ban.className="ban small "+e,this.re(this.ban)}go(){this.big.textContent="TITAN CLASH!",this.big.className="big",this.re(this.big,"last")}end(t,e){this.big.textContent=e?{win:"VITTORIA!",lose:"SCONFITTA",draw:"PAREGGIO"}[e]:t===1?"HAI VINTO!":"FINE",this.tags.replaceChildren(),this.marks=[],this.big.className="big stay",this.death.classList.remove("on")}board(t){let e=this.G;e&&(this.tab.classList.toggle("on",t),t&&this.tab.replaceChildren(Ju(e.ranking())))}update(t,e,i){let s=e.me,r=s.w,a=this.last;this.set("clk",e_(Math.ceil(e.left)),u=>{this.clk.textContent=u,this.clk.classList.toggle("low",e.left<31)});let o=Math.max(0,Math.ceil(s.hp));this.hd+=(o/150-this.hd)*Math.min(1,t*4),this.set("hp",o,u=>{this.hn.textContent=u,this.hb.style.transform=`scaleX(${u/150})`,this.hb.parentNode.parentNode.classList.toggle("low",u<50),this.vig.style.opacity=s.alive?Math.max(0,1-u/70):0}),this.hg.style.transform=`scaleX(${this.hd})`,this.set("am",r.s.slot===2?"":r.ammo+(s.reloadT>0?"r":""),()=>{this.am.style.visibility=r.s.slot===2?"hidden":"",this.amn.textContent=s.reloadT>0?"\xB7\xB7\xB7":r.ammo,this.amt.textContent="/"+r.s.mag,this.am.classList.toggle("low",r.ammo<=r.s.mag*.25)}),this.set("cur",s.cur,u=>[...this.slots.children].forEach((f,p)=>f.classList.toggle("on",p===u)));let l=Math.ceil(s.utilCd*10)/10;this.set("cd",l,u=>{this.ucd.textContent=u>0?Math.ceil(u):"",this.util.classList.toggle("cd",u>0)});let c=r.s,h=s.alive&&c.scoped&&s.ads>.82;this.set("sc",h,u=>this.scope.classList.toggle("on",u));let d=Math.max(3,(c.spread?.[0]||1)*(1-s.ads*.8)*5+s.bloom*7+Math.hypot(s.vx,s.vz)*.5*(1-s.ads)+(s.ground?0:5));if(this.cross.style.setProperty("--g",d.toFixed(1)+"px"),this.set("cr",!s.alive||h?0:s.ads>.75&&c.slot<2?3:c.slot===2?2:1,u=>{this.cross.className="cross c"+u}),this.set("tg",s.alive&&s.onT?s.onT.name:"",u=>{this.nm.textContent=u,this.cross.classList.toggle("en",!!u)}),this.cross.classList.toggle("en",!!s.onT),this.shown-=t,this.shown<=0){this.shown=.35;let u=e.ranking(),f=u.indexOf(s),p=u.slice(0,3);f>2&&p.push(s),this.lead.replaceChildren(...e.teams?["La tua squadra","Avversari"].map((v,g)=>_("div.side"+(g?".foe":".ally"),_("span",v),_("b",e.score(g)))):p.map(v=>_("div"+(v.me?".me":""),_("i",u.indexOf(v)+1+"\xB0"),_("span",v.name),_("b",v.kills)))),X.set.fps?this.fps.textContent=Math.round(this.app.fps||0)+" fps":this.fps.textContent="",this.tab.classList.contains("on")&&this.board(!0)}e.phase==="conto"&&this.set("cnt",Math.ceil(e.cd),u=>{u>0&&u<4&&(this.big.textContent=u,this.big.className="big",this.re(this.big))}),this.set("al",s.alive,u=>{u&&this.death.classList.remove("on"),this.r.classList.toggle("dead",!u)}),!s.alive&&this.dt&&this.set("rt",Math.ceil(s.respawn),u=>{this.dt.textContent=u>0?"Rientri tra "+u:""});for(let{f:u,e:f}of this.marks){let p=u.alive;p&&(Cn.set(u.x,u.y+u.eye+.42,u.z).project(i),p=Cn.z<1&&Math.abs(Cn.x)<1.05&&Math.abs(Cn.y)<1.1&&(!u.team||!e.smoked(i.position,u)&&e.world.los(i.position,{x:u.x,y:u.y+u.eye,z:u.z}))),f.style.display=p?"":"none",p&&(f.style.transform=`translate(${((Cn.x+1)/2*innerWidth).toFixed(1)}px,${((1-Cn.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-100%)`)}for(let u of[...this.dirs.children]){if(u.a-=t*.8,u.a<=0){u.remove();continue}let f=Math.atan2(u.f.x-s.x,u.f.z-s.z)-s.yaw;u.style.transform=`rotate(${-f}rad)`,u.style.opacity=Math.min(1,u.a*1.6)}this.dn=this.dn.filter(u=>{let f=e.time-u.at;return f>.8?(u.e.remove(),!1):(Cn.copy(u.w).project(i),u.e.style.display=Cn.z>1?"none":"",u.e.style.transform=`translate(${((Cn.x+1)/2*innerWidth+u.dx).toFixed(1)}px,${((1-Cn.y)/2*innerHeight-f*46).toFixed(1)}px) translate(-50%,-100%)`,u.e.style.opacity=f>.5?1-(f-.5)/.3:1,!0)})}},Ju=n=>{let t=n[0]?.game.teams;return t&&(n=[...n].sort((e,i)=>e.team-i.team)),_("table.rank",_("thead",_("tr",_("th",""),_("th.l","Giocatore"),_("th","Stesi"),_("th","Morti"),_("th","Danni"))),_("tbody",n.map((e,i)=>_("tr"+(e.me?".me":"")+(t?e.team?".foe":".ally":""),_("td",(t?n.filter(s=>s.team===e.team).indexOf(e):i)+1+"\xB0"),_("td.l",e.name),_("td",_("b",e.kills)),_("td",e.deaths),_("td",we(e.dmgDone))))))};var Ur=null,Ku=()=>{},ju=matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Ur=n,ju=!1,Ku()});addEventListener("appinstalled",()=>{Ur=null,ju=!0,Ku()});var em=n=>{Ku=n},Qu=()=>!ju&&(!!Ur||matchMedia("(pointer:coarse)").matches),im=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;async function nm(){if(!Ur)return!1;let n=Ur;Ur=null;try{await n.prompt()}catch{return!1}return!0}var sm=n=>document.querySelector(n),n_=n=>Op.filter(t=>t[0]<=n).pop()[1],s_=n=>JSON.parse(JSON.stringify(n)),am=/^#[0-9a-f]{6}$/i,rm={borgo:["Borgo di Natale","Neve, mercatini, tetti ghiacciati"],porto:["Porto Vecchio","Container, gru e tramonto"]};function Uc(n){let t=Xn();if(!n||typeof n!="object")return null;let e=(r,a)=>r.some(o=>o[0]===a),i=r=>typeof r=="string"&&am.test(r),s=(r,a,o)=>typeof r=="number"&&isFinite(r)?Math.min(o,Math.max(a,r)):null;for(let r in ds){let a=ds[r].o.find(o=>o[0]===n[r]);a&&(t[r]=a[0])}for(let r of["skin","skin2","hair2","iris","lip","brow","paintCol","hairCol","auraCol"])i(n[r])&&(t[r]=n[r]);t.hairCol||="#3b2417";for(let r of["skinFin","hairFin"])Object.hasOwn(wi,n[r])&&(t[r]=n[r]);for(let[r,a]of[["hairPat",Wn.length],["tattoo",Wn.length],["paint",_u.length]]){let o=s(n[r],0,a-1);o!==null&&(t[r]=Math.floor(o))}e(Fa,n.killfx)&&(t.killfx=n.killfx),e(lc,n.aura)&&(t.aura=n.aura),e(Oa,n.emote)&&(t.emote=n.emote),t.body={};for(let[r,,a,o]of oc){let l=s(n.body?.[r],a,o);l!==null&&(t.body[r]=l)}t.face3={};for(let[r]of Su){let a=s(n.face3?.[r],-1,1);a!==null&&(t.face3[r]=a)}for(let r in t.style){let a=n.style?.[r];if(!a)continue;for(let l of"abcgp")i(a[l])&&(t.style[r][l]=a[l]);let o=s(a.pat,0,Wn.length-1);o!==null&&(t.style[r].pat=Math.floor(o)),Object.hasOwn(wi,a.fin)&&(t.style[r].fin=a.fin)}return t}var td=(n,t)=>(n==="killfx"?Fa:n==="aura"?lc:n==="emote"?Oa:ds[n].o).find(e=>e[0]===t)?.[2]||0,r_=[["corpo","Corpo"],["volto","Volto"],["hair","Capelli"],["hat","Copricapo"],["face","Maschera"],["torso","Busto"],["legs","Gambe"],["shoes","Scarpe"],["gloves","Mani"],["shoulders","Spalle"],["back","Schiena"],["tail","Coda"],["effetti","Effetti"],["salvati","Look salvati"]],Fc=class{constructor(t){this.app=t,this.r=sm("#ui"),this.scr="",this.cat="torso",this.sub="head",this.w=0,this.sel=null,this.mk="negozio",em(()=>{this.scr==="home"&&!this.r.querySelector(".dlgw")&&this.home()})}off(){return{char:.22,arma:.28,result:.22,home:-.05}[this.scr]||0}show(t,...e){this.scr=t,this.r.className="s-"+t,this.r.replaceChildren(...e),this.r.hidden=!1}hide(){this.scr="",this.r.hidden=!0,this.r.replaceChildren(),this.app.thumbs.clear()}loading(t,e){this.scr!=="load"&&this.show("load",_("div.logo","TITAN CLASH"),_("div.lbar",this.lb=_("i")),this.lt=_("p")),t&&(this.lt.textContent=t),this.lb.style.transform=`scaleX(${Math.min(1,e)})`}fail(t){this.show("load",_("div.logo","TITAN CLASH"),_("p",t),_("button.btn.red",{onclick:()=>location.reload()},"Ricarica"))}btn(t,e,i,s="ui"){return _("button.btn"+(t?"."+t:""),{onclick:r=>{ut(s),i(r)}},e)}bar(t,e=()=>this.home()){return _("header.bar",_("button.ib",{"aria-label":"Indietro",onclick:()=>{ut("back"),e()}},ai("back")),_("h1",t),_("span.sp"),this.cn=_("div.cn",Zi(X.coins)))}money(){this.cn?.replaceChildren(Zi(X.coins))}toast(t,e=""){let i=_("div.toast"+(e?"."+e:""),t);sm("#toasts").append(i),setTimeout(()=>i.classList.add("out"),2300),setTimeout(()=>i.remove(),2700)}dialog(...t){let e=_("div.dlgw",{onclick:i=>{i.target===e&&e.remove()}},_("div.dlg",...t));return this.r.append(e),e}ask(t,e,i,s){let r=this.dialog(_("h2",t),e?_("p",e):null,_("div.row",this.btn("","Annulla",()=>r.remove(),"back"),this.btn("red",i,()=>{r.remove(),s()})))}tick(t){for(let e of t)e.sold?(ut("sell"),this.toast(`${e.buyer} ha comprato ${Yt[e.item.w].name}: ${we(e.sold)} monete da ritirare`,"ok")):this.toast(`Offerta per ${Yt[e.item.w].name}: ${we(e.offer)} monete`);if(this.scr==="home"&&this.dot(),t.length&&this.scr==="mercato"&&this.mk==="vendite"&&this.market(),this.scr==="mercato"&&this.mk==="annunci"&&this.nx){let e=Lu(),i=Math.floor(e.next/1e3);this.nx.textContent=`Nuovi annunci tra ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,e.next>478e3&&!this.r.querySelector(".dlgw")&&this.market()}}dot(){let t=X.sales.filter(e=>e.sold||e.offers.length).length;this.dt?.classList.toggle("on",t>0)}home(){let t=this.app,e=t.stage;e.weapon(null),e.focus(""),e.look(),e.hold();let i=ka(),s=(a,o,l,c)=>_("button.nav",{onclick:()=>{ut("ui"),l()}},ai(a),_("span",o),c);this.dt=_("u.dot");let r=Fi[X.opt.diff];this.show("home",_("div.hl",_("div.logo","TITAN CLASH"),s("friends","Online",()=>this.app.online.open(),this.odot=_("u.dot")),s("user","Personaggio",()=>this.char()),s("gun","Arsenale",()=>this.arms()),s("shop","Mercato",()=>this.market(),this.dt),s("gear","Impostazioni",()=>this.settings())),_("div.ht",_("button.me",{onclick:()=>this.rename()},_("b",X.name),_("span",`Liv. ${i.l} \xB7 ${n_(i.l)}`),_("i.xp",_("u",{style:{transform:`scaleX(${i.cur/i.need})`}}))),_("div.cn",Zi(X.coins)),Qu()?this.btn("red.inst","Installa",()=>this.install()):null),_("div.hr",_("button.mapc.m-"+X.opt.map,{onclick:()=>{ut("ui"),this.match()}},_("b",rm[X.opt.map][0]),_("span",X.opt.mode==="tutti"?`Tutti contro tutti \xB7 ${X.opt.bots} bot \xB7 ${r.n}`:`Squadre ${X.opt.mode} contro ${X.opt.mode} \xB7 ${r.n}`),_("em","Cambia")),_("button.playb",{onclick:()=>{ut("buy"),t.play()}},"GIOCA"))),this.dot(),this.onlineDot(),t.online?.sync()}onlineDot(){this.odot?.classList.toggle("on",(this.app.net?.pending||0)>0)}install(){nm().then(t=>{t||this.howInstall()})}howInstall(){let t=im()?["Apri il gioco in Safari.","Tocca il pulsante Condividi (il quadrato con la freccia in su).","Scegli \u201CAggiungi alla schermata Home\u201D e conferma."]:["Apri il gioco in Chrome.","Tocca il menu \u22EE in alto a destra.","Scegli \u201CInstalla app\u201D o \u201CAggiungi a schermata Home\u201D."],e=this.dialog(_("h2","Come installare"),_("ol.steps",t.map(i=>_("li",i))),_("div.row",this.btn("red","Ho capito",()=>e.remove())))}whatsNew(t){let e=hc.filter(i=>i.v>X.news);X.news=uc,Kt(!0),e.length?this.news(e,t):t?.()}news(t=hc,e){let i=this.dialog(_("h2","Novit\xE0 nel gioco!"),_("div.body",t.map(s=>this.sec(s.title,_("p.hint",s.date),_("ul.steps",s.items.map(r=>_("li",r)))))),_("div.row",this.btn("red","Ho capito",()=>{i.remove(),e?.()})));i.firstChild.classList.add("news")}offerInstall(){if(X.askedInstall||!Qu())return;X.askedInstall=!0,Kt();let t=this.dialog(_("h2","Installa TITAN CLASH"),_("p","Mettila sulla schermata Home: si apre a tutto schermo, come un\u2019app."),_("div.row",this.btn("","Pi\xF9 tardi",()=>t.remove(),"back"),this.btn("red","Installa",()=>{t.remove(),this.install()})))}rename(){let t,e=()=>{let i=t.value.trim().slice(0,14);i&&(X.name=i,Kt()),this.home()};this.dialog(_("h2","Come ti chiami?"),t=_("input.txt",{maxlength:14,value:X.name,onkeydown:i=>{i.key==="Enter"&&e()}}),_("div.stats",[["Stesi",X.stats.k],["Partite",X.stats.games],["Vittorie",X.stats.win],["Serie migliore",X.stats.best]].map(([i,s])=>_("div",_("b",we(s)),_("span",i)))),_("div.row",this.btn("red","Salva",e)))}seg(t,e,i){let s=_("div.seg",t.map(([r,a])=>_("button"+(r===e?".on":""),{onclick:o=>{ut("ui"),[...s.children].forEach(l=>l.classList.toggle("on",l===o.currentTarget)),i(r)}},a)));return s}match(){let t=X.opt,e=()=>t.mode!=="tutti",i=()=>[10,20,30,50].map(o=>[o,o+" stesi"]),s,r,a=this.dialog(_("div.dh",_("h2","Partita"),_("div.row",this.btn("","Fatto",()=>this.home()),this.btn("red","Gioca",()=>this.app.play()))),_("div.maps",Object.entries(rm).map(([o,[l,c]])=>_("button.mapc.m-"+o+(t.map===o?".on":""),{onclick:async h=>{ut("ui"),t.map=o,Kt(),a.querySelectorAll(".mapc").forEach(d=>d.classList.toggle("on",d===h.currentTarget));try{await this.app.setMap(o)}catch{this.toast("Mappa non disponibile, riprova","no")}}},_("b",l),_("span",c)))),_("div.f",_("span","Modalit\xE0"),this.seg(cc,t.mode,o=>{t.mode=o,Kt(),s.hidden=e(),r.textContent=e()?"Di squadra":"Obiettivo"})),_("div.f",_("span","Bot"),this.seg(Object.entries(Fi).map(([o,l])=>[o,l.n]),t.diff,o=>{t.diff=o,Kt()})),s=_("div.f",_("span","Avversari"),this.seg([3,5,7,9,11].map(o=>[o,o]),t.bots,o=>{t.bots=o,Kt()})),_("div.f",_("span","Durata"),this.seg([3,5,8,12].map(o=>[o,o+" min"]),t.time,o=>{t.time=o,Kt()})),_("div.f",r=_("span",e()?"Di squadra":"Obiettivo"),this.seg(i(),t.goal,o=>{t.goal=o,Kt()})),_("p.hint",`Pi\xF9 i bot sono forti, pi\xF9 monete guadagni: \xD7${Object.values(Fi).map(o=>String(o.m).replace(".",",")).join(", \xD7")}.`));s.hidden=e(),a.firstChild.classList.add("wide")}char(t=this.cat){this.cat=t;let e=this.app.stage;e.weapon(null),this.tr||={},this.tr={},this.show("char",this.bar("Personaggio",()=>{e.look(),this.home()}),_("div.rot",{onpointerdown:i=>this.drag(i)}),_("div.under",this.ib("dice","A caso",()=>{X.look={...Pr(Math.random,X.owned)},Kt(),this.tr={},this.refresh(!0)}),this.ib("smile","Mossa",()=>{this.app.stage.focus("full"),this.app.stage.emote(X.look.emote==="braccia"?"saluto":X.look.emote)})),this.buy=_("div.buy"),_("div.panel",this.tabs=_("nav.tabs",r_.map(([i,s])=>_("button"+(i===t?".on":""),{onclick:r=>{ut("ui"),this.cat=i,this.tr={},[...this.tabs.children].forEach(a=>a.classList.toggle("on",a===r.currentTarget)),this.refresh(!0)}},s))),this.body=_("div.body"))),this.refresh(!0),this.tabs.querySelector(".on")?.scrollIntoView({inline:"center",block:"nearest"})}ib(t,e,i){return _("button.sb",{onclick:()=>{ut("ui"),i()}},ai(t),e)}drag(t){let e=this.app.stage,i=t.clientX,s=a=>{e.ts+=(a.clientX-i)*.012,e.spin=e.ts,i=a.clientX},r=()=>{removeEventListener("pointermove",s),removeEventListener("pointerup",r),removeEventListener("pointercancel",r)};addEventListener("pointermove",s),addEventListener("pointerup",r),addEventListener("pointercancel",r)}cur(){return{...X.look,...this.tr}}apply(){clearTimeout(this.at),this.at=setTimeout(()=>this.app.stage.look(this.cur()),25),Kt()}refresh(t){let e=this.cat,i=t?0:this.body.scrollTop;this.app.thumbs.clear(),this.app.stage.look(this.cur());let s=e==="volto"?"volto":e==="corpo"||e==="effetti"||e==="salvati"?"full":e;t&&this.app.stage.focus(s),this.body.replaceChildren(...e==="corpo"?this.pCorpo():e==="volto"?this.pVolto():e==="effetti"?this.pFx():e==="salvati"?this.pSave():this.pSlot(e)),this.body.scrollTop=i,this.buyBar()}buyBar(){let t=Object.entries(this.tr),e=t.reduce((i,[s,r])=>i+td(s,r),0);this.buy.classList.toggle("on",e>0),e&&this.buy.replaceChildren(this.btn("","Togli",()=>{this.tr={},this.refresh()},"back"),_("button.btn.red",{onclick:()=>{if(!za(e))return ut("no"),this.toast("Monete insufficienti: vinci partite o vendi un\u2019arma","no");ut("buy");for(let[i,s]of t)X.owned.push(i+":"+s),X.look[i]=s;this.tr={},Kt(),this.money(),this.refresh()}},"Compra ",Zi(e)))}choose(t,e){if(fc(t,e,td(t,e))?(ut("ui"),X.look[t]=e,delete this.tr[t]):(ut("swap"),this.tr[t]=e),Kt(),this.refresh(),t==="emote"&&(this.app.stage.focus("full"),this.app.stage.emote(e)),t==="killfx"){let i=this.app.stage.root.position;ut("kill"),this.app.fx.kill(e,{x:i.x,y:i.y,z:i.z},X.look.style.torso.a)}}tile(t,[e,i,s],r){let a=this.cur(),o=fc(t,e,s);return _("button.tile"+(a[t]===e?".on":"")+(r?"":".t"),{onclick:()=>this.choose(t,e)},r,_("span",i),o?null:_("i.pr",ai("coin"),we(s)))}grid(t){let e=this.cur();return _("div.grid",ds[t].o.map(i=>this.tile(t,i,this.app.thumbs.piece(e,t,i[0]))))}sec(t,...e){return _("section",t?_("h3",t):null,...e)}sw(t,e,i,s="Colore"){let r=o=>{i(o),a.querySelectorAll("button").forEach(l=>l.classList.toggle("on",l.dataset.c===o))},a=_("div.sw",t.map(o=>_("button"+(o.toLowerCase()===String(e).toLowerCase()?".on":""),{"data-c":o,"aria-label":s+" "+o,style:{background:o},onclick:()=>{ut("ui"),r(o)}})),_("label.cust",{"aria-label":"Colore personalizzato"},_("input",{type:"color",value:am.test(e)?e:"#ffffff",oninput:o=>r(o.target.value),onchange:()=>this.refresh()})));return a}chips(t,e,i){let s=_("div.chips",t.map(([r,a])=>_("button"+(r===e?".on":""),{onclick:o=>{ut("ui"),[...s.children].forEach(l=>l.classList.toggle("on",l===o.currentTarget)),i(r)}},a)));return s}sl(t,e,i,s,r,a){let o=_("output",a?a(e):"");return _("label.sl",_("span",t),_("input",{type:"range",min:i,max:s,step:(s-i)/100,value:e,oninput:l=>{let c=+l.target.value;a&&(o.textContent=a(c)),r(c)}}),a?o:null)}style(t,e,i,s){let r="a",a=_("div"),o=()=>a.replaceChildren(this.sw(wn,t[r],c=>{t[r]=c,i()}));o();let l=[["a",e[0]],["b",e[1]],["c",e[2]],["p","Fantasia"],...s?[["g","Luci"]]:[]];return[this.sec("Colori",this.chips(l,"a",c=>{r=c,o()}),a),this.sec("Fantasia",this.chips(Wn.map((c,h)=>[h,c]),t.pat,c=>{t.pat=c,i()})),this.sec("Finitura",this.chips(Object.entries(wi).map(([c,h])=>[c,h[0]]),t.fin,c=>{t.fin=c,i()}))]}pSlot(t){let e=X.look;if(t==="hair")return[this.sec("",this.grid("hair")),this.sec("Colore",this.sw(["#1b120c","#3b2417","#6b3f22","#a8713f","#e2c08d","#f6f1e7","#c9ced1","#c04a22",...wn.slice(8)],e.hairCol,r=>{e.hairCol=r,this.apply()})),this.sec("M\xE8ches",this.chips(Wn.map((r,a)=>[a,r]),e.hairPat,r=>{e.hairPat=r,this.apply()}),this.sw(wn,e.hair2,r=>{e.hair2=r,this.apply()})),this.sec("Finitura",this.chips(Object.entries(wi).map(([r,a])=>[r,a[0]]),e.hairFin,r=>{e.hairFin=r,this.apply()})),this.sec("",this.sl("Volume",e.body.hairVol??1,.9,1.5,r=>{e.body.hairVol=r,this.apply()}))];let i={hat:"hatSize",face:"faceSize",back:"wings",tail:"tail"}[t],s=i&&oc.find(r=>r[0]===i);return[this.sec("",this.grid(t)),s?this.sec("",this.sl(s[1],e.body[i]??1,s[2],s[3],r=>{e.body[i]=r,this.apply()})):null,...this.style(e.style[t],["Principale","Secondario","Dettagli"],()=>this.apply(),!0)].filter(Boolean)}pCorpo(){let t=X.look;return[this.sec("Pelle",this.sw(wu,t.skin,e=>{t.skin=e,this.apply()})),this.sec("Finitura della pelle",this.chips(Object.entries(wi).map(([e,i])=>[e,i[0]]),t.skinFin,e=>{t.skinFin=e,this.apply()})),this.sec("Proporzioni",_("div.sls",oc.slice(0,16).map(([e,i,s,r])=>this.sl(i,t.body[e]??1,s,r,a=>{t.body[e]=a,this.apply()}))),_("div.row",this.btn("","Azzera",()=>{t.body={},Kt(),this.refresh()}))),this.sec("Tatuaggi",this.chips(Wn.map((e,i)=>[i,i?e:"Nessuno"]),t.tattoo,e=>{t.tattoo=e,e&&(t.paint=0),this.apply()}),_("p.hint","Il colore \xE8 lo stesso della pittura sul viso."),this.sw(wn,t.paintCol,e=>{t.paintCol=e,this.apply()}))]}pVolto(){let t=X.look,e=this.sub,i=[["head","Testa"],["eyes","Occhi"],["brows","Sopracciglia"],["mouth","Bocca"],["beard","Barba"],["ears","Orecchie"],["forma","Forma"],["pittura","Pittura"]],s=[_("div.stick",this.chips(i,e,a=>{this.sub=a,this.refresh()}))],r=(a,o,l=wn)=>this.sec(a,this.sw(l,t[o],c=>{t[o]=c,this.apply()}));return e==="forma"?s.push(this.sec("",_("div.sls",Su.map(([a,o])=>this.sl(o,t.face3[a]??0,-1,1,l=>{t.face3[a]=l,this.apply()}))),_("div.row",this.btn("","Azzera",()=>{t.face3={},Kt(),this.refresh()})))):e==="pittura"?s.push(this.sec("Disegno",this.chips(_u.map((a,o)=>[o,a]),t.paint,a=>{t.paint=a,a&&(t.tattoo=0),this.apply()})),r("Colore","paintCol")):(s.push(this.sec("",this.grid(e))),e==="eyes"&&s.push(r("Iride","iris"),this.sec("Luce (laser e demone)",this.sw(wn,t.style.eyes.g,a=>{t.style.eyes.g=a,this.apply()}))),e==="brows"&&s.push(r("Colore","brow")),e==="mouth"&&s.push(r("Labbra","lip")),e==="beard"&&s.push(this.sec("Colore dei capelli e della barba",this.sw(wn,t.hairCol,a=>{t.hairCol=a,this.apply()}))),(e==="ears"||e==="head")&&s.push(...this.style(t.style[e],["Principale","Secondario","Dettagli"],()=>this.apply(),!0)),e==="head"&&s.push(r("Secondo colore della pelle","skin2"))),s}pFx(){let t=X.look;return[this.sec("Aura",_("div.grid.txtg",lc.map(e=>this.tile("aura",e))),this.sw(wn,t.auraCol,e=>{t.auraCol=e,this.apply()})),this.sec("Quando stendi qualcuno",_("div.grid.txtg",Fa.map(e=>this.tile("killfx",e)))),this.sec("Mossa",_("div.grid.txtg",Oa.map(e=>this.tile("emote",e))))]}pSave(){let t=this.app.thumbs;return[this.sec("I tuoi look",_("div.grid",X.presets.map((e,i)=>_("div.tile.pre",e?t.full(e):_("div.empty","Vuoto"),_("div.row",e?this.btn("red","Usa",()=>{X.look=Uc(e),Kt(),this.refresh(!0)}):null,this.btn("",e?"Sovrascrivi":"Salva qui",()=>{let s=()=>{X.presets[i]=s_(X.look),Kt(),this.refresh(),this.toast("Look salvato","ok")};e?this.ask("Sovrascrivere questo look?","Quello salvato qui andr\xE0 perso.","Sovrascrivi",s):s()})))))),this.sec("Codice da condividere",_("p.hint","Mandalo a un amico: potr\xE0 copiare il tuo look."),_("div.row",this.btn("","Copia il mio codice",async()=>{let e="BAR1"+btoa(JSON.stringify(X.look));try{await navigator.clipboard.writeText(e),this.toast("Codice copiato","ok")}catch{this.dialog(_("h2","Il tuo codice"),_("textarea.txt",{readonly:!0,value:e}))}}),this.btn("","Inserisci un codice",()=>{let e,i=this.dialog(_("h2","Incolla il codice"),e=_("textarea.txt",{placeholder:"BAR1\u2026"}),_("div.row",this.btn("red","Applica",()=>{let s=null;try{s=Uc(JSON.parse(atob(e.value.trim().replace(/^BAR1/,""))))}catch{}if(!s)return ut("no"),this.toast("Codice non valido","no");let r=Xn(),a=0;for(let o of[...Object.keys(ds),"aura","killfx","emote"])fc(o,s[o],td(o,s[o]))||(this.tr[o]=s[o],s[o]=X.look[o]??r[o],a++);X.look=s,Kt(),i.remove(),this.refresh(!0),this.toast(a?`Look applicato. Ti mancano ${a} pezzi: puoi comprarli`:"Look applicato","ok")})))})),_("div.row",this.btn("","Torna al look iniziale",()=>this.ask("Tornare al look iniziale?","Se vuoi tenere quello attuale, salvalo prima.","Torna",()=>{X.look={...Xn(),hairCol:"#3b2417"},Kt(),this.refresh(!0)}))))]}arms(t=this.w,e){this.w=t;let i=this.app.stage,s=X.inv.filter(o=>Yt[o.w].slot===t).sort((o,l)=>l.q-o.q||Yt[l.w].price-Yt[o.w].price),r=this.sel=s.find(o=>o.u===e)||Ru(X.load[t])||s[0];i.weapon(r),i.ts=i.spin=.25,this.app.thumbs.clear();let a=this.scr==="arma"&&this.lastU===r.u&&this.body?.scrollTop||0;this.lastU=r.u,this.show("arma",this.bar("Arsenale",()=>{i.weapon(null),this.home()}),_("div.rot",{onpointerdown:o=>this.drag(o)}),_("div.panel",_("nav.tabs",rc.map((o,l)=>_("button"+(l===t?".on":""),{onclick:()=>{ut("ui"),this.arms(l)}},o))),this.body=_("div.body",_("div.grid.wg",s.map(o=>this.wt(o,o===r,()=>{ut("ui"),this.arms(t,o.u)},X.load[t]===o.u?"In uso":""))),this.detail(r)))),this.body.scrollTop=a}wt(t,e,i,s,r){let a=Yt[t.w],o=qn[t.q];return _("button.wt"+(e?".on":""),{style:{"--q":o.c},onclick:i},this.app.thumbs.weapon(t),_("span",a.name),s?_("i.tg",s):null,r)}statRows(t){let e=ps(t),i=Yt[t.w],s=[],r=(o,l,c,h)=>s.push(_("div.st",_("span",o),_("i",_("u",{style:{transform:`scaleX(${Math.max(.03,Math.min(1,l/c))})`}})),_("b",h))),a=(o,l=0)=>o.toLocaleString("it-IT",{maximumFractionDigits:l});if(i.slot<2){let o=(e.dmg+(e.proj?.splash||0))*e.pellets;r("Danno",o,135,e.pellets>1?`${a(e.dmg)}\xD7${e.pellets}`:a(o)),r("Cadenza",e.rpm,1200,a(e.rpm)),r("Caricatore",e.mag,90,a(e.mag)),r("Ricarica",4.5-e.reload,4,a(e.reload,1)+" s"),r("Precisione",6-e.spread[0],6,a(Math.max(0,100-e.spread[0]*15))+"%"),e.proj||r("Gittata",e.fall[1],90,a(Math.min(200,e.fall[1]))+" m")}else i.slot===2?(r("Danno",e.dmg,110,a(e.dmg)),r("Velocit\xE0",e.rpm,130,a(e.rpm)),r("Portata",e.reach,3.4,a(e.reach,1)+" m"),r("Agilit\xE0",e.mob-.85,.35,"+"+a((e.mob-1)*100)+"%")):(e.thr?.splash&&r("Danno",e.thr.splash,110,a(e.thr.splash)),e.thr&&r("Raggio",e.thr.r,5.5,a(e.thr.r,1)+" m"),e.self&&r("Cura",e.self.heal,100,a(e.self.heal)),r("Attesa",20-e.cd,18,e.cd+" s"));return _("div.sts",s)}detail(t){let e=Yt[t.w],i=qn[t.q],s=X.load[e.slot]===t.u,r=En(t);t.ao||=[],t.att||={};let a=()=>this.arms(this.w,t.u);return _("div.det",_("div.dh",_("div",_("h2",e.name),_("p.q",{style:{"--q":i.c}},`${i.n} \xB7 ${e.kind}`+(t.k?` \xB7 ${we(t.k)} stesi`:""))),_("div.row",s?_("span.used",ai("check"),"In uso"):this.btn("red","Equipaggia",()=>{X.load[e.slot]=t.u,Kt(),a()},"swap"),this.btn("","Vendi",()=>this.sell(t)))),_("p.hint",e.d+` Vale ${we(r)} monete.`),this.statRows(t),e.slot<2?Object.entries(fs).filter(([o])=>ac(t.w,o)).map(([o,l])=>this.sec(l.n,_("div.chips",_("button"+(t.att[o]?"":".on"),{onclick:()=>{ut("swap"),delete t.att[o],Kt(),a()}},"Nessuno"),Object.entries(l.o).map(([c,[h,d]])=>{let u=t.ao.includes(c);return _("button"+(t.att[o]===c?".on":""),{onclick:()=>{if(u)ut("swap");else{if(!za(d))return ut("no"),this.toast(`Servono ${we(d)} monete`,"no");t.ao.push(c),ut("buy")}t.att[o]=c,Kt(),a()}},h,u?null:_("i.pr",ai("coin"),we(d)))})))):null,this.sec("Livrea",this.chips([["o","Originale"],...Ir.map((o,l)=>[l,o.n])],t.skin.n==="Originale"?"o":Ir.findIndex(o=>o.n===t.skin.n),o=>{t.skin=o==="o"?ms(t.w):{...Ir[o]},Kt(),a()})),...this.style(t.skin,["Corpo","Struttura","Dettagli"],()=>{t.skin.n="Su misura",Kt(),clearTimeout(this.at),this.at=setTimeout(()=>this.app.stage.weapon(t),40)},!0))}sell(t){if(!mc(t))return ut("no"),this.toast(`\xC8 la tua unica arma per lo slot ${rc[Yt[t.w].slot].toLowerCase()}: compra un\u2019altra prima di venderla`,"no");let e=En(t),i=Pu(t),s=Math.round(e*1.05/5)*5,r=_("b.bp"),a=_("p.hint"),o=()=>{r.replaceChildren(Zi(s));let c=s/e;a.textContent=c<.85?"Affare: andr\xE0 via in un attimo.":c<1.05?"Prezzo giusto: un paio di minuti.":c<1.3?"Un po\u2019 alto: serve pazienza.":"Caro: potresti aspettare parecchio."};o();let l=this.dialog(_("h2","Vendi "+Yt[t.w].name),_("p",`Valore di mercato: ${we(e)} monete`),_("div.sellrow",_("div",_("h3","Metti in vendita"),r,_("input",{type:"range",min:.5,max:2,step:.01,value:1.05,oninput:c=>{s=Math.round(e*c.target.value/5)*5,o()}}),a,this.btn("red","Pubblica annuncio",()=>{if(X.sales.length>=4)return ut("no"),this.toast("Hai gi\xE0 4 annunci: ritirane uno","no");Xp(t,s),l.remove(),this.toast("Annuncio pubblicato: gli acquirenti arrivano anche mentre giochi","ok"),this.scr==="arma"?this.arms(this.w):this.market()},"buy")),_("div",_("h3","Subito al mercante"),_("b.bp",Zi(i)),_("p.hint","Paga il 70% del valore, all\u2019istante."),this.btn("","Vendi subito",()=>{let c=Gp(t);ut("sell"),l.remove(),this.toast(`+${we(c)} monete`,"ok"),this.scr==="arma"?this.arms(this.w):this.market()}))));l.firstChild.classList.add("wide")}market(t=this.mk){this.mk=t;let e=this.app.thumbs,i=this.mkT===t&&this.scr==="mercato"?this.body.scrollTop:0;this.mkT=t,e.clear(),this.app.stage.weapon(null),this.app.stage.focus("");let s=X.sales.filter(o=>o.sold||o.offers.length).length;this.nx=null;let r,a=(o,l,c)=>_("div.mr",{style:{"--q":qn[o.q].c}},e.weapon(o),_("div.mi",_("b",Yt[o.w].name),...l),_("div.me2",...c));if(t==="negozio")r=rc.map((o,l)=>this.sec(o,_("div.ml",Object.keys(Yt).filter(c=>Yt[c].slot===l).map(c=>{let h=Iu(c),d=Bp(c),u=d[39]-d[19],f=X.inv.filter(v=>v.w===c).length,p={w:c,q:0,skin:ms(c),att:{}};return a(p,[_("span",Yt[c].kind+(f?` \xB7 ne hai ${f}`:"")),_("div.tr"+(u>0?".up":".dn"),a_(d),ai(u>0?"up":"down"),`${u>0?"+":"\u2212"}${Math.abs(u*100).toFixed(0)}%`)],[_("button.btn.red",{onclick:()=>this.inspect(p,h,()=>Hp(c))},Zi(h))])}))));else if(t==="annunci"){let l=(this.ls&&Math.floor(Date.now()/48e4)===this.lsT?this.ls:(this.lsT=Math.floor(Date.now()/48e4),this.ls=Lu().list)).filter(c=>!X.bought.includes(c.item.u));r=[this.nx=_("p.hint",""),_("div.ml",l.map(c=>{let h=c.price/c.val-1;return a(c.item,[_("span",_("em",{style:{color:"var(--qt)"}},qn[c.item.q].n),` \xB7 da ${c.seller}`),_("span.dv"+(h<-.03?".g":h>.08?".b":""),Math.abs(h)<.03?"Prezzo giusto":`${Math.abs(h*100).toFixed(0)}% ${h<0?"sotto":"sopra"} il valore`)],[_("button.btn.red",{onclick:()=>this.inspect(c.item,c.price,()=>Wp(c),c)},Zi(c.price))])})),l.length?null:_("p","Hai svuotato la bacheca: torna tra qualche minuto.")]}else r=[X.sales.length?_("div.ml",X.sales.map(o=>a(o.item,[_("span",o.sold?`Venduta a ${o.buyer}`:`In vendita a ${we(o.price)} (vale ${we(En(o.item))})`),...o.offers.map(l=>o.sold?null:_("div.of",`${l.n} offre ${we(l.p)}`,this.btn("mini","Accetta",()=>{$p(o,l),this.market()},"sell"),this.btn("mini","No",()=>{Zp(o,l),this.market()},"back")))],[o.sold?this.btn("red",["Ritira ",Zi(o.sold)],()=>{gc(o),this.market()},"sell"):this.btn("","Ritira annuncio",()=>{gc(o),this.market()},"back")]))):_("p","Nessun annuncio attivo. Scegli un\u2019arma qui sotto e decidi il prezzo."),this.sec("Le tue armi",_("div.grid.wg.six",X.inv.map(o=>this.wt(o,!1,()=>{ut("ui"),this.sell(o)},we(En(o))))))];this.show("mercato",this.bar("Mercato"),_("nav.tabs",[["negozio","Mercante"],["annunci","Annunci"],["vendite","Le mie vendite"+(s?` (${s})`:"")]].map(([o,l])=>_("button"+(o===t?".on":""),{onclick:()=>{ut("ui"),this.market(o)}},l))),this.body=_("div.body.mk",...r)),this.body.scrollTop=i}inspect(t,e,i,s){ut("ui");let r=Yt[t.w],a=qn[t.q],o=_("span"),l=()=>o.replaceChildren("Compra ",Zi(s?s.price:e));l();let c=_("p.say",s?`${s.seller}: \u201C${["\xC8 come nuova, giuro.","Mi serve spazio in cantina.","L\u2019ho usata solo la domenica.","Prezzo da amici."][t.u.length%4]}\u201D`:r.d),h=s?Math.round(s.price*.88/5)*5:0,d=_("b",we(h)),u=this.dialog(_("div.ins",_("div",this.app.thumbs.weapon(t),_("h2",r.name),_("p.q",{style:{"--q":a.c}},`${a.n} \xB7 ${r.kind}`),c),_("div",this.statRows(t),s?_("div.hag",_("button.ib",{"aria-label":"Offri meno",onclick:()=>{h=Math.max(5,h-Math.max(5,Math.round(s.price*.03/5)*5)),d.textContent=we(h),ut("ui")}},"\u2212"),d,_("button.ib",{"aria-label":"Offri di pi\xF9",onclick:()=>{h=Math.min(s.price,h+Math.max(5,Math.round(s.price*.03/5)*5)),d.textContent=we(h),ut("ui")}},"+"),this.btn("","Offri",()=>{let f=qp(s,h);c.textContent=f.t==="ok"?`${s.seller}: \u201CAffare fatto a ${we(h)}!\u201D`:f.t==="contro"?`${s.seller}: \u201CFacciamo ${we(f.p)} e non se ne parla pi\xF9.\u201D`:`${s.seller}: \u201CBasta trattare. ${we(s.price)}, prendere o lasciare.\u201D`,f.t==="no"&&ut("no"),l()})):null,_("div.row",this.btn("","Chiudi",()=>{u.remove(),s&&this.market()},"back"),_("button.btn.red",{onclick:()=>{let f=i();if(!f)return ut("no"),this.toast("Monete insufficienti","no");ut("buy"),u.remove(),this.market(),this.got(f)}},o)))));u.firstChild.classList.add("wide")}got(t){let e=Yt[t.w],i=this.dialog(_("div.gotw",this.app.thumbs.weapon(t),_("h2",e.name+" \xE8 tua"),_("div.row",this.btn("","Pi\xF9 tardi",()=>i.remove(),"back"),this.btn("red","Equipaggia ora",()=>{X.load[e.slot]=t.u,Kt(),i.remove(),this.toast("Equipaggiata","ok")},"swap"))))}setBody(){let t=X.set,e=()=>{Kt(),this.app.applyAudio(),this.app.size()},i=(r,a,o)=>_("label.tg",_("span",a,o?_("small",o):null),_("input",{type:"checkbox",checked:t[r],onchange:l=>{ut("ui"),t[r]=l.target.checked,e()}})),s=r=>Math.round(r*100)+"%";return[this.sec("Comandi",_("div.sls",this.sl("Sensibilit\xE0",t.sens,.3,2.5,r=>{t.sens=r,e()},s),this.sl("Sensibilit\xE0 in mira",t.adsSens,.3,1.5,r=>{t.adsSens=r,e()},s),this.sl("Grandezza pulsanti",t.btn,.8,1.3,r=>{t.btn=r,e()},s),this.sl("Campo visivo",t.fov,80,120,r=>{t.fov=r,e()},r=>Math.round(r)+"\xB0")),i("assist","Aiuto alla mira","Solo con il touch"),i("autofire","Fuoco automatico","Spara da solo quando inquadri un nemico"),i("left","Comandi per mancini"),i("invert","Inverti asse verticale"),i("vib","Vibrazione")),this.sec("Audio e video",_("div.sls",this.sl("Effetti",t.vol,0,1,r=>{t.vol=r,e()},s),this.sl("Musica",t.music,0,1,r=>{t.music=r,e()},s)),_("label.f",_("span","Qualit\xE0"),this.seg([["auto","Auto"],["bassa","Bassa"],["media","Media"],["alta","Alta"]],t.quality,r=>{t.quality=r,e()})),i("fps","Mostra fotogrammi al secondo")),_("p.hint","Con tastiera: WASD muovi, mouse mira, Spazio salta, Maiusc scivola, R ricarica, 1-2-3 armi, G utilit\xE0, Tab classifica.")]}secret(){let t,e=()=>{let i=t.value.trim().toLowerCase();if(i){if(i!=="agatapietro!")return ut("no"),this.toast("Codice non valido","no");X.coins+=1e4,Kt(!0),t.value="",ut("sell"),this.money(),this.toast(`+${we(1e4)} monete`,"ok")}};return this.sec("Codice segreto",t=_("input.txt",{type:"text","aria-label":"Codice segreto",autocapitalize:"none",autocomplete:"off",spellcheck:"false",onkeydown:i=>{i.key==="Enter"&&e()}}),_("div.row",this.btn("","Riscatta",e)))}settings(){this.show("set",this.bar("Impostazioni"),_("div.body",...this.setBody(),this.secret(),this.sec("Novit\xE0",_("div.row",this.btn("","Leggi le novit\xE0",()=>this.news()))),this.sec("Salvataggio",_("p.hint","Monete, armi e look restano solo su questo dispositivo."),this.btn("","Cancella tutto e ricomincia",()=>this.ask("Ricominciare da zero?","Perderai monete, armi, look e livello. Non si pu\xF2 annullare.","Cancella tutto",()=>kp())))))}pause(){let t=!!this.app.G?.net;this.show("pausa",_("div.dlg.wide",_("div.dh",_("h2",t?"Menu":"Pausa"),_("div.row",this.btn("","Abbandona",()=>this.ask("Abbandonare la partita?",t?"Uscirai anche dalla stanza e non riceverai la ricompensa.":"Non riceverai la ricompensa.","Abbandona",()=>this.app.menu()),"back"),this.btn("red","Riprendi",()=>{this.app.full(),this.app.pause(!1)}))),_("div.body",t?_("p.hint","Online la partita va avanti anche mentre sei qui."):null,...this.setBody())))}result(t,e){this.show("result",_("div.panel.res",_("h1",t.outcome?`${{win:"Vittoria!",lose:"Sconfitta",draw:"Pareggio"}[t.outcome]} ${t.score[0]} \u2013 ${t.score[1]}`:t.pos===1?"Hai vinto!":`${t.pos}\xB0 posto`),_("div.gain",_("div",Zi(t.coins),_("span","monete")),_("div",_("b","+"+we(t.xp)),_("span","esperienza")),t.lvl?_("div.lv",_("b","Livello "+t.l1.l),_("span",`premio ${we(t.lvl)} monete`)):null),_("div.body",Ju(t.rank)),_("div.row",...t.online?[this.btn("","Esci dalla stanza",()=>{this.app.net.send({t:"lobby.leave"}),this.app.menu()},"back"),this.btn("red","Torna alla stanza",async()=>{await this.app.menu(),this.app.online.open()})]:[this.btn("","Menu",()=>this.app.menu(),"back"),this.btn("red","Rigioca",()=>this.app.play())])))}};function a_(n){let t=Math.min(...n),e=Math.max(...n),i=e-t||1,s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 80 22"),s.setAttribute("class","spk");let r=document.createElementNS("http://www.w3.org/2000/svg","polyline");return r.setAttribute("points",n.map((a,o)=>`${(o/(n.length-1)*78+1).toFixed(1)},${(20-(a-t)/i*18).toFixed(1)}`).join(" ")),s.append(r),s}var om="wss://baruffa.titanclashnatale.workers.dev";var id="baruffa-sessione",Ya=()=>location.protocol==="file:"||location.hostname.endsWith(".github.io")?om:(location.protocol==="https:"?"wss://":"ws://")+location.host+"/ws",o_=()=>{try{return localStorage.getItem(id)}catch{return null}},ed=n=>{try{n?localStorage.setItem(id,n):localStorage.removeItem(id)}catch{}},Oc=class{constructor(){this.ws=null,this.opening=null,this.handlers={},this.waiting=new Map,this.rid=0,this.delay=1e3,this.retry=null,this.token=o_(),this.clear(),setInterval(()=>this.send({t:"ping"}),2e4)}clear(){this.name=null,this.friends=[],this.incoming=[],this.outgoing=[],this.lobby=null,this.invites=[]}on(t,e){return(this.handlers[t]||=new Set).add(e),()=>this.handlers[t].delete(e)}emit(t,e){for(let i of this.handlers[t]||[])i(e)}get pending(){return this.incoming.length+this.invites.length}get connecting(){return!this.name&&!!this.token&&!!Ya()&&(!!this.opening||!!this.retry||this.resuming)}start(){this.token&&Ya()&&this.resume()}open(){return this.ws?.readyState===1?Promise.resolve():this.opening||=new Promise((t,e)=>{let i=Ya();if(!i)return e(new Error("Il server online non \xE8 configurato"));let s=new WebSocket(i),r=()=>{clearTimeout(a),this.opening=null,e(new Error("Il server non risponde"))},a=setTimeout(()=>s.close(),8e3);s.onopen=()=>{clearTimeout(a),this.ws=s,this.opening=null,this.delay=1e3,t()},s.onmessage=o=>this.receive(o.data),s.onclose=()=>{this.ws===s?this.lost():r()}})}lost(){let t=this.lobby?.state==="match",e=this.name;this.ws=null;for(let i of this.waiting.values())i.ko(new Error("Collegamento perso"));this.waiting.clear(),this.clear(),t?this.emit("abort","Collegamento perso: sei uscito dalla partita"):e&&this.emit("notice","Collegamento perso, riprovo\u2026"),this.schedule(),this.emit("change")}schedule(){!this.token||this.retry||(this.retry=setTimeout(()=>{this.retry=null,this.resume()},this.delay),this.delay=Math.min(15e3,this.delay*2))}async resume(){this.resuming=!0;try{await this.auth("resume",{token:this.token})}catch(t){/Sessione scaduta/.test(t.message)?(this.token=null,ed(null)):this.schedule()}this.resuming=!1,this.emit("change")}send(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}request(t,e={}){return new Promise((i,s)=>{if(this.ws?.readyState!==1)return s(new Error("Non sei collegato al server"));let r=++this.rid,a=setTimeout(()=>{this.waiting.delete(r),s(new Error("Il server non risponde"))},15e3);this.waiting.set(r,{ok:o=>{clearTimeout(a),i(o)},ko:o=>{clearTimeout(a),s(o)}}),this.send({...e,t,rid:r})})}async auth(t,e){clearTimeout(this.retry),this.retry=null,await this.open();let i=await this.request(t,e);this.name=i.name,this.token=i.token,ed(i.token),this.emit("login",i.name),this.emit("change")}register(t,e){return this.auth("register",{name:t,pass:e})}login(t,e){return this.auth("login",{name:t,pass:e})}async logout(){await this.request("logout").catch(()=>{}),this.token=null,ed(null),this.clear(),this.emit("change")}receive(t){let e;try{e=JSON.parse(t)}catch{return}if(e.t==="ok"||e.t==="err"){let i=this.waiting.get(e.rid);return i?(this.waiting.delete(e.rid),e.t==="ok"?i.ok(e):i.ko(new Error(e.msg))):void 0}if(e.t==="g")return this.emit("g",e);if(e.t==="friends")this.friends=e.friends,this.incoming=e.incoming,this.outgoing=e.outgoing;else if(e.t==="lobby")this.lobby=e.lobby,e.lobby&&(this.invites=this.invites.filter(i=>i.id!==e.lobby.id));else if(e.t==="invite")this.invites=[...this.invites.filter(i=>i.from!==e.from),e],this.emit("invite",e);else if(e.t==="kicked"){let i=this.ws,s=this.lobby?.state==="match";this.ws=null,i.close(),this.token=null,this.clear(),s?this.emit("abort","Sei entrato da un altro dispositivo"):this.emit("notice","Sei entrato da un altro dispositivo")}else{if(e.t==="notice")return this.emit("notice",e.msg);if(e.t==="match")return this.emit("match",e);if(e.t==="abort")return this.emit("abort",e.msg);if(e.t==="left")return this.emit("left",e.name)}this.emit("change")}};var l_=1/20,c_=["falco","spillo","pugnale","granata"],h_=/^#[0-9a-f]{6}$/i,u_=Math.random,$t=(n,t,e,i=0)=>typeof n=="number"&&isFinite(n)?Math.min(e,Math.max(t,n)):i,Ge=n=>Math.round(n*100)/100,lm=n=>Math.atan2(Math.sin(n),Math.cos(n)),d_=n=>[...String(n)].reduce((t,e)=>Math.imul(t,31)+e.charCodeAt(0)>>>0,7);function cm(n){return c_.map((t,e)=>{let i=Array.isArray(n)?n[e]:null;if(!i||!Object.hasOwn(Yt,i.w)||Yt[i.w].slot!==e)return Yn(t);let s=Yn(i.w,Math.floor($t(i.q,0,4)));s.roll=$t(i.roll,-.02,.04);for(let r of"abcgp")h_.test(i.skin?.[r])&&(s.skin[r]=i.skin[r]);s.skin.pat=Math.floor($t(i.skin?.pat,0,Wn.length-1,s.skin.pat)),Object.hasOwn(wi,i.skin?.fin)&&(s.skin.fin=i.skin.fin);for(let r in fs)ac(i.w,r)&&Object.hasOwn(fs[r].o,i.att?.[r])&&(s.att[r]=i.att[r]);return s})}var hm=n=>Uc(n)||{...Xn(),hairCol:"#3b2417"},nd=(n,t)=>({look:n,items:t.map(({w:e,q:i,roll:s,skin:r,att:a})=>({w:e,q:i,roll:s,skin:r,att:a}))});function um(n,t){let e=n.mode==="tutti"?0:n.mode,i=new Set(t.map(a=>a.name.toLowerCase())),s=hn.filter(a=>!i.has(a.toLowerCase())).sort(()=>u_()-.5);return(e?[0,1].flatMap(a=>Array(Math.max(0,e-t.filter(o=>o.team===a).length)).fill(a)):Array(Math.max(0,Math.min(n.bots,12-t.length))).fill(0)).map((a,o)=>({name:s[o],team:a,look:Pr(),items:nd(null,Gu()).items}))}var zc=class{constructor(t,e){this.net=t,this.myName=t.name,this.match=e,this.host=e.host,this.isHost=e.host===t.name,this.opt=e.settings;let i=e.players.find(l=>l.name===t.name),s=e.settings.mode!=="tutti",r=l=>s&&l!==i.team?1:0,a=e.players.map(l=>({nid:"p:"+l.name,name:l.name,owner:l.name,abs:l.team,team:r(l.team),isBot:!1,look:cn(hm(l.profile?.look)),items:cm(l.profile?.items)})),o=e.bots.map((l,c)=>({nid:"b:"+c,name:String(l.name).slice(0,16),owner:e.host,abs:l.team===1?1:0,team:r(l.team===1?1:0),isBot:!0,look:cn(hm(l.look)),items:cm(l.items)}));this.order=[...a,...o],this.roster=[this.order.find(l=>l.owner===t.name&&!l.isBot),...this.order.filter(l=>l.isBot||l.owner!==t.name)],this.events=[],this.acc=0,this.ready=new Set,this.go=!1,this.wait=0,this.game=null,this.aborted=null,this.byId=new Map,this.off=[t.on("g",l=>this.receive(l.from,l.d)),t.on("left",l=>this.leftGame(l))]}dispose(){this.off.forEach(t=>t()),this.off=[]}attach(t){this.game=t;for(let e of t.fighters)this.byId.set(e.nid,e);for(let e of this.gone||[])this.leftGame(e);this.isHost||this.net.send({t:"g",d:{ready:1}})}spawnPoint(t,e){let i=d_(this.match.id),s=this.order.findIndex(a=>a.nid===t.nid);if(this.opt.mode!=="tutti"){let a=[...e].sort((c,h)=>c[0]+c[2]*.37-h[0]-h[2]*.37),o=this.order[s].abs,l=this.order.slice(0,s).filter(c=>c.abs===o).length;return a[o^i&1?a.length-1-l:l]}let r=[e[i%e.length]];for(;r.length<=s;)r.push(e.reduce((a,o)=>{let l=Math.min(...r.map(c=>Math.hypot(o[0]-c[0],o[2]-c[2])));return l>a[0]?[l,o]:a},[-1,e[0]])[1]);return r[s]}push(...t){this.events.push(t)}hit(t,e,i,s){e&&this.push("hit",t.nid,e.nid,i,s.head?1:0,s.w||null)}dmg(t,e,i){this.push("dmg",t.nid,e.nid,i)}affect(t,e,i){this.push("fx",e.nid,t.nid,i)}die(t,e,i){this.push("die",t.nid,e?.nid||null,i.w||null,i.head?1:0)}shot(t,e,i){this.push("shot",t.nid,e,i.map(s=>[Ge(s[0]),Ge(s[1]),Ge(s[2]),s[3]]))}proj(t,e,i){this.push("proj",t.nid,e,[i.x,i.y,i.z,i.vx,i.vy,i.vz].map(Ge))}med(t){this.push("med",t)}end(){this.isHost&&(this.push("end",this.game.fighters.map(t=>[t.nid,t.kills,t.deaths,t.heads,t.dmgDone,t.best])),this.flush())}state(t){return[t.nid,t.life,t.alive?1:0,Ge(t.x),Ge(t.y),Ge(t.z),Ge(t.vx),Ge(t.vy),Ge(t.vz),Ge(t.yaw),Ge(t.pitch),t.cur,t.ground?1:0,Ge(t.crouch),Ge(t.ads),Ge(t.throwT),Ge(t.swing),Ge(t.reloadT),Ge(t.raise),Ge(t.protect),Ge(t.freeze),Math.ceil(t.hp)]}flush(){let t=this.game,e={s:t.fighters.filter(i=>!i.remote).map(i=>this.state(i)),e:this.events};this.isHost&&(e.c=Ge(t.left)),this.events=[],this.acc=0,this.net.send({t:"g",d:e})}update(t){!this.go&&this.isHost&&(this.wait+=t,(this.match.players.every(e=>e.name===this.host||this.ready.has(e.name)||this.gone?.includes(e.name))||this.wait>20)&&(this.go=!0,this.net.send({t:"g",d:{go:1}}))),this.acc+=t,this.acc>=l_&&this.flush()}receive(t,e){if(e.ready)return void this.ready.add(t);if(e.go&&t===this.host)return void(this.go=!0);let i=this.game;if(i){t===this.host&&typeof e.c=="number"&&!this.isHost&&(i.left=$t(e.c,0,3600,i.left));for(let s of Array.isArray(e.e)?e.e:[])Array.isArray(s)&&this.event(t,s);for(let s of Array.isArray(e.s)?e.s:[])Array.isArray(s)&&this.snapshot(t,s)}}of(t,e){let i=this.byId.get(t);return i&&i.owner===e&&i.remote?i:null}snapshot(t,e){let i=this.of(e[0],t);if(!i)return;let[,s,r,a,o,l,c,h,d,u,f,p,v,g,m,y,w,S,A,T,x,E]=e,N={x:$t(a,-99,99),y:$t(o,-20,99),z:$t(l,-99,99),vx:$t(c,-60,60),vy:$t(h,-60,60),vz:$t(d,-60,60),yaw:$t(u,-7,7),pitch:$t(f,-1.6,1.6),age:0};if(s>i.life&&(i.life=s,r&&this.appear(i,N)),s!==i.life||(i.net=N,E<i.hp&&(i.flash=1),i.hp=$t(E,-999,150),!i.alive))return;let R=$t(w,0,1.2);R>0&&!(i.swing>0)&&i.items[i.cur].s.slot===2&&ut(i.items[i.cur].s.snd,i,.6),Object.assign(i,{cur:Math.floor($t(p,0,2)),ground:!!v,crouch:$t(g,0,1),ads:$t(m,0,1),throwT:$t(y,0,1.2),swing:R,reloadT:$t(S,0,1.2),raise:$t(A,0,1),protect:$t(T,0,2),freeze:$t(x,0,9)}),i.h=1.72-.6*i.crouch,i.eye=1.62-.68*i.crouch}appear(t,e){let i=this.game;t.revive(),Object.assign(t,{x:e.x,y:e.y,z:e.z,yaw:e.yaw,pitch:e.pitch,net:e}),t.rig&&(t.rig.root.visible=!0,t.rig.mat.u.uGone.value=0),i.first||(ut("spawn",t,.5),i.fx.burst({x:t.x,y:t.y+1,z:t.z},12,"#9be8ff",3,{size:.12,life:.5,glow:1.5}))}move(t,e){t.kick=Math.max(0,t.kick-e*9),t.flash=Math.max(0,t.flash-e*7),t.protect=Math.max(0,t.protect-e);let i=t.net;if(!i||!t.alive)return;i.age+=e;let s=Math.min(i.age,.2),r=i.x+i.vx*s,a=i.z+i.vz*s,o=i.y,l=1-Math.exp(-e*16);Math.hypot(r-t.x,o-t.y,a-t.z)>4?(t.x=r,t.y=o,t.z=a):(t.x+=(r-t.x)*l,t.y+=(o-t.y)*l,t.z+=(a-t.z)*l),t.yaw=lm(t.yaw+lm(i.yaw-t.yaw)*l),t.pitch+=(i.pitch-t.pitch)*l,t.vx=i.vx,t.vy=i.vy,t.vz=i.vz;let c=Math.hypot(t.vx,t.vz),h=this.game.me;t.ground&&t.crouch<.5&&c>2&&(t.stepD+=c*e,t.stepD>2.5&&(t.stepD=0,Math.hypot(t.x-h.x,t.z-h.z)<22&&ut("step",t,.75)))}event(t,[e,i,s,r,a,o]){let l=this.game;if(e==="die"){let c=this.of(i,t);c&&c.alive&&l.kill(c,this.byId.get(s)||null,{w:Object.hasOwn(Yt,r)?r:void 0,head:!!a})}else if(e==="hit"){let c=this.byId.get(i),h=this.of(s,t);c&&!c.remote&&h&&l.hurt(c,$t(r,1,400,1),h,{head:!!a,w:Object.hasOwn(Yt,o)?o:void 0,scaled:!0})}else if(e==="dmg"){let c=this.of(i,t),h=this.byId.get(s);c&&h&&(h.dmgDone+=$t(r,0,150))}else if(e==="fx"){let c=this.of(i,t),h=this.byId.get(s);c&&h&&!h.remote&&h.alive&&r&&l.apply(h,c,{vx:$t(r.vx,-30,30),vz:$t(r.vz,-30,30),vy:r.vy===void 0?void 0:$t(r.vy,-30,30),keep:$t(r.keep,0,1),freeze:$t(r.freeze,0,9),slow:$t(r.slow,0,9),burn:$t(r.burn,0,9),w:Object.hasOwn(Yt,r.w)?r.w:void 0})}else if(e==="shot"){let c=this.of(i,t);c&&c.alive&&Array.isArray(r)&&this.showShot(c,c.items[Math.floor($t(s,0,2))],r.slice(0,12))}else if(e==="proj"){let c=this.of(i,t);c&&Array.isArray(r)&&this.ghost(c,Math.floor($t(s,0,3)),r)}else if(e==="med"){let c=l.medkits[i];c&&(c.on=!1,c.t=16,c.o.visible=!1)}else if(e==="end"&&t===this.host&&!this.isHost&&Array.isArray(i)){for(let[c,h,d,u,f,p]of i){let v=this.byId.get(c);v&&Object.assign(v,{kills:$t(h,0,999),deaths:$t(d,0,999),heads:$t(u,0,999),dmgDone:$t(f,0,1e6),best:$t(p,0,999)})}l.end()}}showShot(t,e,i){let s=this.game,r=e.s,a=e.it.skin.g||"#6fe3ff";if(r.proj||r.slot===2)return;t.kick=1,t.protect=0;let o=t.rightOff(.16,-.13,.75,new H),l={x:t.x,y:t.y+t.eye,z:t.z};ut(r.silent?"silent":r.snd,t,.75),!r.beam&&!r.silent&&(s.fx.add(o.x,o.y,o.z,t.vx,0,t.vz,.3,.05,"#ffd27a",{glow:3}),s.fx.flash(o,"#ffb45a",14,7,.06));for(let c of i){if(!Array.isArray(c))continue;let h={x:$t(c[0],-200,200),y:$t(c[1],-50,200),z:$t(c[2],-200,200)};if(s.fx.tracer(o.x,o.y,o.z,h.x,h.y,h.z,r.beam||r.chain?a:"#ffd9a0",r.beam?.032:r.scoped?.025:.012,r.beam?.06:r.scoped?.22:.06),c[3]===1)s.fx.burst(h,3,"#ff8f7a",2.4,{size:.06,life:.3,grav:6});else if(c[3]===2){let d=h.x-l.x,u=h.y-l.y,f=h.z-l.z,p=Math.hypot(d,u,f)||1;s.world.ray(l.x,l.y,l.z,d/p,u/p,f/p,p+.2),s.world.rs&&s.fx.impact(h,{x:s.world.nx,y:s.world.ny,z:s.world.nz},s.world.rs.mat)}}}ghost(t,e,i){let s=this.game,r=t.items[e],a=r.s,o=e===3?a.thr:a.proj;if(!o)return;let[l,c,h,d,u,f]=i.map(v=>$t(v,-200,200)),p={x:l,y:c,z:h,vx:d,vy:u,vz:f,by:t,s:a,q:o,id:a.id,ghost:!0};e===3?(Object.assign(p,{g:17,life:o.fuse||5,fuse:!!o.fuse,bounce:o.bounce,spin:9}),p.o=new re(gs([{name:r.it.w,st:r.it.skin}]),t.wm[3].mat),p.o.scale.setScalar(1.5),ut("swish",t,.5)):(Object.assign(p,{g:o.grav,life:4}),o.model&&(p.o=new re(gs([{name:o.model,st:r.it.skin,p:o.off||[0,0,0]}]),t.wm[e].mat)),t.kick=1,ut(a.snd,t,.75)),p.o&&s.root.add(p.o),s.proj.push(p)}leftGame(t){this.gone||=[],this.gone.includes(t)||this.gone.push(t);let e=this.byId.get("p:"+t);e&&(e.left=!0,e.alive=!1,e.respawn=0,e.rig&&(e.rig.root.visible=!1))}};var sd={borgo:"Borgo di Natale",porto:"Porto Vecchio"},f_={online:"online",stanza:"in una stanza",partita:"in partita",offline:"non collegato"},dm=n=>n==="tutti"?"Tutti contro tutti":`Squadre ${n} contro ${n}`,kc=class{constructor(t){this.app=t,this.net=t.net,this.view="",this.net.on("change",()=>this.refresh()),this.net.on("login",e=>{X.name=e,Kt()}),this.net.on("invite",e=>this.invite(e)),this.net.on("notice",e=>this.say(e))}get ui(){return this.app.ui}get here(){return this.ui.scr==="online"}say(t,e=""){this.app.mode==="gioco"?this.app.hud.toast(t,"ok"):this.ui.toast(t,e)}async ask(t,e){try{return await this.net.request(t,e)}catch(i){return ut("no"),this.ui.toast(i.message,"no"),null}}mine(){return{profile:nd(X.look,Lr())}}sync(){this.net.lobby?.state==="wait"&&this.net.send({t:"lobby.profile",...this.mine()})}open(){let t=this.app;t.stage.weapon(null),t.stage.focus(""),this.view="",this.ui.show("online",this.ui.bar("Online"),this.body=_("div.body.onl")),!this.net.ws&&this.net.token&&this.net.resume(),this.sync(),this.refresh()}refresh(){if(!this.here){this.ui.scr==="home"&&this.ui.onlineDot();return}let t=Ya()?this.net.name?"main":this.net.connecting?"wait":"auth":"none";t!==this.view&&(this.view=t,t==="none"?this.body.replaceChildren(_("p.hint","Il server online non \xE8 ancora configurato per questo sito. Vedi \u201COnline\u201D nel README.")):t==="wait"?this.body.replaceChildren(_("p.hint","Collegamento al server\u2026")):t==="auth"?this.body.replaceChildren(this.authForm()):this.body.replaceChildren(_("div.col",this.roomBox=_("section")),_("div.col",this.addForm(),this.friendsBox=_("section")))),t==="main"&&(this.roomBox.replaceChildren(...this.room()),this.friendsBox.replaceChildren(...this.friends()))}authForm(){let t,e,i=!1,s=async a=>{if(!i){i=!0;try{await this.net[a](t.value.trim(),e.value),ut("buy")}catch(o){ut("no"),this.ui.toast(o.message,"no")}i=!1}},r=a=>{a.key==="Enter"&&s("login")};return _("div.auth",_("p.hint","Per giocare con gli amici serve un account: bastano un nome utente e una password. Non c\u2019\xE8 recupero password: segnatela."),_("label",_("span","Nome utente"),t=_("input.txt",{maxlength:14,autocomplete:"username",autocapitalize:"none",spellcheck:"false",onkeydown:r})),_("label",_("span","Password"),e=_("input.txt",{type:"password",maxlength:64,autocomplete:"current-password",onkeydown:r})),_("div.row",this.ui.btn("","Crea account",()=>s("register")),this.ui.btn("red","Accedi",()=>s("login"))))}addForm(){let t,e=async()=>{let i=t.value.trim();if(!i)return;let s=await this.ask("friend.add",{name:i});s&&(t.value="",this.ui.toast(s.accepted?"Ora siete amici":"Invito inviato","ok"))};return _("section",_("h3","Aggiungi un amico"),_("div.add",t=_("input.txt",{maxlength:14,placeholder:"Nome utente","aria-label":"Nome utente dell\u2019amico",autocapitalize:"none",autocomplete:"off",spellcheck:"false",onkeydown:i=>{i.key==="Enter"&&e()}}),this.ui.btn("red","Invita",e)))}row(t,e,i,...s){return _("div.pl"+(i?"."+i:""),_("div.who",_("b",t),e?_("span",e):null),_("div.row",...s))}friends(){let t=this.net,e=t.lobby,i=r=>e?.members.some(a=>a.name===r),s={online:0,stanza:1,partita:2,offline:3};return[t.incoming.length?_("section",_("h3","Ti hanno chiesto l\u2019amicizia"),t.incoming.map(r=>this.row(r,"","new",this.ui.btn("mini.red","Accetta",()=>this.ask("friend.accept",{name:r})),this.ui.btn("mini","No",()=>this.ask("friend.remove",{name:r}))))):null,_("section",_("h3","Amici"),t.friends.length?[...t.friends].sort((r,a)=>s[r.status]-s[a.status]||r.name.localeCompare(a.name)).map(r=>this.row(r.name,f_[r.status],r.status,e&&e.state==="wait"&&r.status!=="offline"&&!i(r.name)?this.ui.btn("mini.red","Invita in stanza",async()=>{await this.ask("lobby.invite",{name:r.name})&&this.ui.toast(`Invito mandato a ${r.name}`,"ok")}):null,_("button.x",{"aria-label":"Togli "+r.name,onclick:()=>this.ui.ask("Togliere dagli amici?",r.name,"Togli",()=>this.ask("friend.remove",{name:r.name}))},ai("x")))):_("p.hint","Nessun amico ancora. Scrivi il suo nome utente qui sopra.")),t.outgoing.length?_("section",_("h3","Inviti mandati"),t.outgoing.map(r=>this.row(r,"in attesa","",this.ui.btn("mini","Ritira",()=>this.ask("friend.remove",{name:r}))))):null,_("p.hint.acc",`Sei ${t.name}. `,_("button.link",{onclick:()=>this.ui.ask("Uscire dall\u2019account?","Monete e armi restano su questo dispositivo.","Esci",()=>t.logout())},"Esci"))].filter(Boolean)}room(){let t=this.net,e=t.lobby;if(!e)return[_("h3","Gioca con gli amici"),...t.invites.map(c=>this.row(c.from,"ti invita nella sua stanza","new",this.ui.btn("mini.red","Entra",()=>this.join(c)),this.ui.btn("mini","No",()=>this.refuse(c)))),_("p.hint","Crea una stanza e invita gli amici, oppure aspetta un loro invito."),_("div.row",this.ui.btn("red","Crea stanza",()=>{this.app.full(),this.ask("lobby.create",this.mine())},"buy"))];let i=e.host===t.name,s=e.settings,r=s.mode!=="tutti",a=e.members.find(c=>c.name===t.name),o=(c,h,d)=>_("div.f",_("span",c),this.ui.seg(d,s[h],u=>this.ask("lobby.settings",{settings:{[h]:u}}))),l=c=>c.map(h=>this.row(h.name,h.name===e.host?"capo stanza":"",h.name===t.name?"self":"",i&&h.name!==t.name&&e.state==="wait"?this.ui.btn("mini","Togli",()=>this.ask("lobby.kick",{name:h.name})):null));return[_("h3",i?"La tua stanza":`Stanza di ${e.host}`),r?_("div.teams2",[0,1].map(c=>_("div",_("h4",c?"Squadra Rossa":"Squadra Blu"),l(e.members.filter(h=>h.team===c)),a.team!==c&&e.state==="wait"?this.ui.btn("mini","Passa qui",()=>this.ask("lobby.team",{team:c})):null))):_("div",l(e.members)),i&&e.state==="wait"?_("div.opts",_("div.f",_("span","Mappa"),this.ui.seg(Object.entries(sd),s.map,c=>this.ask("lobby.settings",{settings:{map:c}}))),o("Modalit\xE0","mode",cc),r?null:o("Bot","bots",[0,3,5,7,9].map(c=>[c,c])),o("Forza bot","diff",Object.entries(Fi).map(([c,h])=>[c,h.n])),o("Durata","time",[3,5,8,12].map(c=>[c,c+" min"])),o("Obiettivo","goal",[10,20,30,50].map(c=>[c,c]))):_("p.hint",`${sd[s.map]} \xB7 ${dm(s.mode)}${r?"":` \xB7 ${s.bots} bot`} \xB7 bot ${Fi[s.diff].n.toLowerCase()} \xB7 ${s.time} minuti \xB7 a ${s.goal} stesi`),r?_("p.hint","I posti vuoti nelle squadre li prendono i bot."):null,e.state==="match"?_("p.hint","Partita in corso."):i?null:_("p.hint",`Aspetta che ${e.host} avvii la partita.`),_("div.row",this.ui.btn("","Esci dalla stanza",()=>this.ask("lobby.leave"),"back"),i&&e.state==="wait"?this.ui.btn("red","Avvia partita",()=>this.start(),"buy"):null)].filter(Boolean)}start(){let t=this.net.lobby;return this.app.audio.init(),this.app.full(),this.net.send({t:"lobby.profile",...this.mine()}),this.ask("lobby.start",{bots:um(t.settings,t.members)})}async join(t){this.app.audio.init(),this.app.full(),this.net.invites=this.net.invites.filter(e=>e!==t),await this.ask("lobby.join",{id:t.id,...this.mine()}),this.refresh()}refuse(t){this.net.invites=this.net.invites.filter(e=>e!==t),this.net.send({t:"lobby.decline",id:t.id}),this.refresh()}invite(t){if(ut("sell"),this.app.mode==="gioco")return this.say(`${t.from} ti invita: apri Online a fine partita`);if(this.here)return;let e=this.ui.dialog(_("h2",`${t.from} ti invita`),_("p",dm(t.settings.mode)+" \xB7 "+sd[t.settings.map]),_("div.row",this.ui.btn("","No",()=>{e.remove(),this.refuse(t)},"back"),this.ui.btn("red","Entra",async()=>{e.remove(),await this.app.leaveResults(),this.open(),this.join(t)})))}};var p_=n=>document.querySelector(n),cd=(n,t,e)=>Math.min(e,Math.max(t,n)),Bc=()=>new Promise(n=>{let t=setTimeout(n,60);requestAnimationFrame(()=>{clearTimeout(t),n()})}),K=window.__app={mode:"carico",S:X},ym=p_("#cv");matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch");var oi=K.renderer=new $l({canvas:ym,antialias:devicePixelRatio<2.5,powerPreference:"high-performance"});oi.toneMapping=_a;oi.toneMappingExposure=1.12;oi.autoClear=!1;oi.info.autoReset=!1;var zi=K.scene=new rn,ye=K.cam=new Xe(60,1,.06,900),od=new Hn("#ffffff","#8c8078",1.5),Wc=new Vn("#ffffff",1.9);zi.add(od,Wc,Wc.target);var In=K.fx=new sc(zi),Fe=K.input=new Pc(ym),Ji=K.stage=new Lc(K);K.thumbs=new Nc(K);zi.add(Ji.root);var vi=null,Pt=null,Kn=1,rd=1,Vs=1,oT=new Tt(1,1,1),fm=new yn,pm=new Wt;K.audio=Hu;K.STAGE=Dr;var m_={bassa:1,media:1.5,alta:2};function Or(){let n=innerWidth,t=innerHeight;Kn=n/t,rd=Math.min(devicePixelRatio,X.set.quality==="auto"?1.75:m_[X.set.quality])*(X.set.quality==="auto"?Vs:1),oi.setPixelRatio(rd),oi.setSize(n,t,!1),K.M?.wx.material?.uniforms?.uH&&(K.M.wx.material.uniforms.uH.value=t*rd)}addEventListener("resize",Or);K.size=Or;K.setMap=async n=>{let t=await Ip(n,oi);return K.M===t||(K.M&&zi.remove(K.M.group),K.M=t,zi.add(t.group),zi.fog=t.fog,zi.environment=t.env,zi.environmentIntensity=.55,od.color.set(t.night?"#c4d2ff":"#ffe9d2"),od.groundColor.set(t.night?"#7a6a72":"#94786a"),Wc.color.set(t.night?"#e4e6ff":"#ffd9a8"),Wc.position.copy(t.sun).multiplyScalar(40),Or()),t};K.applyAudio=()=>Ac(X.set.vol,X.set.music);K.full=()=>{let n=document.documentElement;Fe.touch&&!document.fullscreenElement&&n.requestFullscreen&&n.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})};var Za=0,qc=0,un=0,Vc=0,g_=9,ad=1,Gs={x:0,y:0},mm=n=>{X.set.vib&&navigator.userActivation?.hasBeenActive!==!1&&navigator.vibrate?.(n)},x_={hit:(n,t,e,i,s)=>{ki.hit(n,t,e,i,s),g_=0,mm(s?30:8)},hurt:(n,t)=>{ki.hurt(n,t,Pt),un=Math.min(1,un+.12+n*.006),mm(18)},kill:(n,t,e)=>{ki.kill(n,t,e,Pt),n.me&&(Vc=0,Fe.i.fire=!1,Fe.adsT=!1)},heal:()=>ki.toast("+70 salute","ok"),go:()=>ki.go(),shake:n=>{un=Math.min(1.2,un+n)},recoil:n=>{let t=n.recoil*(1-Pt.me.ads*.35)*(Pt.me.crouch>.5?.8:1);Za+=t*.0135,qc+=(Math.random()-.5)*t*.008,un=Math.min(1,un+n.recoil*.025)},end:n=>v_(n)},Pn=K.net=new Oc;K.play=async n=>{if(K.mode==="carico")return;Pt?.net?.dispose();let t=n?new zc(Pn,n):null,e=t?t.opt:X.opt;K.loading=t,!t&&Pn.lobby&&Pn.send({t:"lobby.leave"}),K.mode="carico",Va(),K.applyAudio(),K.full(),Ye.loading("Si prepara lo scontro\u2026",.1),await Bc();try{await K.setMap(e.map),Ye.loading("Si prepara lo scontro\u2026",.4),await Bc(),In.clear(),Ji.root.visible=!1,Pt&&Pt.dispose(),vi?.dispose();let i=cn(X.look),s=Lr();Pt=K.G=new Rc({M:K.M,scene:zi,fx:In,opt:{...e},look:i,items:s,name:X.name,on:x_,net:t}),Pt.assist=X.set.assist;let r=Pt.fighters.length,a=0;for(let o of Pt.build())Ye.loading("Arrivano gli sfidanti\u2026",.4+.5*++a/r),await Bc();vi=K.vm=new Xa(i,Pt.me.items),vi.scene.environment=K.M.env,vi.scene.environmentIntensity=.6,await Bc(),ki.start(Pt),Ye.hide(),Fe.start(),Ga(!1),Za=qc=un=0,K.mode="gioco",K.paused=!1;for(let o of Pt.fighters)o.rig.root.visible=!0;if(ye.clearViewOffset(),oi.compile(zi,ye),t){if(t.attach(Pt),t.aborted)return K.abort(t.aborted);t.go||ki.toast("In attesa degli altri\u2026")}}catch(i){console.error(i),t&&(t.dispose(),Pn.send({t:"lobby.leave"}),Pt?.net&&(Pt.net=null)),K.mode="menu",Ji.root.visible=!0,Ye.fail("La partita non \xE8 partita. Controlla la connessione e riprova.")}};function v_(n){Fe.stop(),Pt.net?.isHost&&Pn.request("lobby.end").catch(()=>{});let t=Pt.me,e=n.indexOf(t)+1,i=Fi[Pt.opt.diff],s=n.length,r=Pt.teams?Pt.winner===0?"win":Pt.winner===1?"lose":"draw":null,a=r?r==="win":e===1,o=r?{win:150,draw:80,lose:15}[r]:e===1?150:e===2?90:e===3?50:15,l=Math.min(1,(s-1)/5),c=Math.round((t.kills*18+t.heads*6+o*l)*i.m),h=Math.round((t.kills*18+o*l+30)*i.m),d=ka();X.coins+=c,X.xp+=h;let u=ka(),f=0;for(let v=d.l+1;v<=u.l;v++)f+=100+v*20;X.coins+=f;let p=X.stats;p.k+=t.kills,p.d+=t.deaths,p.games++,a&&p.win++,p.best=Math.max(p.best,t.best);for(let v of t.items)v.k&&(v.it.k=(v.it.k||0)+v.k);Kt(!0),ut((r?r!=="lose":e<=3)?"win":"lose",null,.7),K.res={online:!!Pt.net,rank:n,pos:e,outcome:r,score:r&&[Pt.score(0),Pt.score(1)],coins:c,xp:h,lvl:f,l0:d,l1:u,bonus:Math.round(o*l)},K.endT=1.6,ki.end(e,r)}K.rearm=(n,t)=>{let e=Pt.me;e.items[t]={it:n,s:ps(n),ammo:ps(n).mag||0},vi.dispose(),vi=K.vm=new Xa(e.look,e.items),vi.scene.environment=K.M.env,vi.scene.environmentIntensity=.6,e.cur=t<3?t:e.cur,e.raise=1,e.reloadT=0,e.next=0};K.podium=()=>{let n=Pt;K.mode="podio",ki.stop(),In.clear(),n.proj.forEach(s=>{s.o&&n.root.remove(s.o)}),n.proj=[],n.zones=[];let t=Dr[K.M.id],e=Math.sin(t.yaw),i=Math.cos(t.yaw);n.fighters.forEach(s=>{s.rig.root.visible=!1}),n.medkits.forEach(s=>s.o.visible=!1),K.pod=(n.teams&&n.winner>=0?n.rank.filter(s=>s.team===n.winner):n.rank).slice(0,3).map((s,r)=>{let a=[0,.98,-.98][r],o=[0,-.35,-.35][r];return s.rig.root.visible=!0,s.rig.mat.u.uGone.value=0,s.rig.mat.u.uFlash.value=0,s.rig.mat.u.uIce.value=0,s.rig.mat.u.uTint.value.setRGB(1.12,1.06,1),s.wm.forEach(l=>l.visible=!1),s.rig.root.position.set(t.p[0]+a*i+o*e,t.p[1],t.p[2]-a*e+o*i),s.rig.root.rotation.y=t.yaw-a*.12,s.dead=0,{f:s,e:r?[s.look.emote==="inchino"?"braccia":s.look.emote||"saluto","braccia"][0]:"vittoria"}}),Ye.result(K.res,n)};K.menu=async()=>{ki.stop(),Fe.stop(),K.mode="menu",K.paused=!1,Pt&&(Pt.net&&(Pt.phase!=="fine"&&Pn.send({t:"lobby.leave"}),Pt.net.dispose()),Pt.dispose(),Pt=K.G=null),vi?.dispose(),vi=null,In.clear(),Ji.root.visible=!0,Ji.look(),Ji.hold(),await K.setMap(X.opt.map),Ye.home(),Ga(!0)};K.pause=n=>{K.mode!=="gioco"||Pt.phase==="fine"||(K.paused=n,n?(Fe.stop(),Ye.pause()):(Ye.hide(),Fe.start()))};Fe.onPause=()=>{K.paused||K.pause(!0)};Fe.onTab=n=>ki.board(n);document.addEventListener("visibilitychange",()=>{document.hidden&&(K.mode==="gioco"&&K.pause(!0),Kt(!0))});var Gc=new H,Hc=new H,_m=n=>Math.atan2(Math.sin(n),Math.cos(n));function y_(n,t){let e=Pt.me;e.onT=null;let i=e.dir(Gc),s=Pt.world.ray(e.x,e.y+e.eye,e.z,i.x,i.y,i.z,90),r=Pt.rayFighters(e.x,e.y+e.eye,e.z,i,s,e,.06);if(r&&!Pt.smoked(e,r)&&(e.onT=r),!X.set.assist||!Fe.touch)return 1;let a=null,o=.13;for(let l of Pt.fighters){if(!Pt.foe(e,l)||!l.alive)continue;let c=l.x-e.x,h=l.z-e.z,d=Math.hypot(c,h);if(d>45||d<1)continue;let u=_m(Math.atan2(c,h)-e.yaw),f=Math.atan2(l.y+1.2-e.y-e.eye,d)-e.pitch,p=Math.hypot(u,f*.8),v=Math.min(o,.045+1.1/d);p<v&&Pt.world.los({x:e.x,y:e.y+e.eye,z:e.z},{x:l.x,y:l.y+1.2,z:l.z})&&!Pt.smoked(e,l)&&(o=p,a={a:u,ay:f,f:l,D:d})}if(!a)return 1;if(e.w.s.slot<2&&(t||Fe.i.fire||Math.hypot(e.vx,e.vz)>1)){let l=(Fe.i.fire?3.4:1.7)*n,c=Math.min(.04,.28/a.D);Math.abs(a.a)>c&&(e.yaw+=(a.a-Math.sign(a.a)*c)*l),Math.abs(a.ay)>.5/a.D&&(e.pitch+=(a.ay-Math.sign(a.ay)*.5/a.D)*l*.7)}return .62}function __(n){let t=Pt.me,e=t.w.s,i=Fe.poll(t);if(Gs.x=Gs.y=0,t.alive){let s=Fe.look.x||Fe.look.y,r=y_(n,s),a=1+(e.zoom-1)*t.ads;ad=X.set.sens*r*(1-t.ads*(1-X.set.adsSens))/Math.pow(a,.75),Gs.x=Fe.look.x*ad,Gs.y=Fe.look.y*ad*(X.set.invert?-1:1),t.yaw=_m(t.yaw-Gs.x),t.pitch=cd(t.pitch-Gs.y,-1.5,1.5);let o=1-Math.exp(-n*26);if(t.pitch=Math.min(1.5,t.pitch+Za*o),t.yaw+=qc*o,K.rb=(K.rb||0)+Za*o*.55,Za*=1-o,qc*=1-o,!i.fire){let l=Math.min(K.rb,K.rb*n*9+4e-4);t.pitch-=l,K.rb=Math.max(0,K.rb-l)}if(X.set.autofire&&!K.paused&&Fe.touch&&t.onT&&t.onT.protect<=0){let l=Math.hypot(t.onT.x-t.x,t.onT.z-t.z);(e.slot!==2||l<e.reach)&&(i.fire=!0)}}return Fe.look.x=Fe.look.y=0,Pt.tick(n,i),Fe.done(),i}function M_(n){let t=Pt.me;if(t.alive){let o=Gc.set(t.x,t.y+t.eye,t.z);K.cy=K.cy===void 0||Math.abs(K.cy-o.y)>1.2?o.y:K.cy+(o.y-K.cy)*(1-Math.exp(-n*(t.ground?22:60))),ye.position.set(o.x,K.cy,o.z),ye.rotation.order="YXZ";let l=Ci.value*38,c=un*un*.035;ye.rotation.set(t.pitch+Math.sin(l)*c,t.yaw+Math.PI+Math.cos(l*1.13)*c,t.crouch*-.035+Math.sin(l*.7)*c)}else{Vc+=n;let o=t.killer,l=o?Math.atan2(o.x-t.x,o.z-t.z):t.yaw,c=Math.min(3.4,1+Vc*3),h=Hc.set(-Math.sin(l),.62,-Math.cos(l)).normalize(),d=Math.min(c,Pt.world.ray(t.x,t.y+1,t.z,h.x,h.y,h.z,c+.3)-.3);Gc.set(t.x,t.y+1,t.z).addScaledVector(h,Math.max(.3,d)),ye.position.lerp(Gc,1-Math.exp(-n*8));let u=o&&o.alive&&Vc>.5?o:t;Hc.set(u.x,u.y+1,u.z),K.lt||=Hc.clone(),K.lt.lerp(Hc,1-Math.exp(-n*6)),ye.up.set(0,1,0),ye.lookAt(K.lt),K.cy=void 0}t.alive&&(K.lt=null),un=Math.max(0,un-n*2.6);let e=t.alive?t.ads*t.ads*(3-2*t.ads):0,i=1+(t.w.s.zoom-1||0)*e,s=2*Math.atan(Math.tan(X.set.fov*Math.PI/360)/Kn),r=cd(s,.8,1.35),a=t.slideT>0?1.05:1;K.sl=(K.sl||1)+(a-(K.sl||1))*(1-Math.exp(-n*8)),ye.fov=2*Math.atan(Math.tan(r/2)*K.sl/i)*180/Math.PI,ye.aspect=Kn,ye.updateProjectionMatrix(),ye.updateMatrixWorld()}var ld=performance.now(),vs=0,Fr=0,gm=0,xm=0,vm=new Tt(1,1,1);function Mm(n){requestAnimationFrame(Mm);let t=(n-ld)/1e3;ld=n;let e=Math.min(.05,t);!K.M||K.mode==="carico"||K.frame(e,t)}K.frame=(n,t=n)=>{if(innerWidth<innerHeight&&Fe.touch&&K.mode==="gioco"&&!K.paused&&K.pause(!0),Ci.value+=n,K.M.wx.update?.(),oi.info.reset(),K.mode==="gioco"){if((!K.paused||Pt.net)&&!bm(n))return;oi.clear(),oi.render(zi,ye);let e=Pt.me,i=e.alive&&e.w.s.scoped&&e.ads>.82;e.alive&&!i&&(vi.cam.aspect=Kn,vi.cam.fov=cd(56*1.6/Math.max(Kn,1.2),44,62),vi.cam.updateProjectionMatrix(),oi.clearDepth(),oi.render(vi.scene,vi.cam))}else if(K.mode==="podio"){for(let{f:e,e:i}of K.pod)e.rig.update({vx:0,vz:0,vy:0,ground:!0,menu:!0,pitch:0,raise:1,emote:i},n);if(Math.random()<n*14){let e=Dr[K.M.id].p;In.add(e[0]+(Math.random()-.5)*5,e[1]+3.6,e[2]+(Math.random()-.5)*3,0,-1.2,0,.1,3.2,["#ffb627","#e5383b","#5fc9e8","#fff3dc"][Math.floor(Math.random()*4)],{t:2,spin:5})}In.shadows(K.pod.map(e=>e.f.rig.root.position),K.M.world),In.update(n),b_(),oi.clear(),oi.render(zi,ye)}else if(Ji.off=Ye.off(),Ji.update(n,ye,K.M,Kn),In.shadows(Ji.mode==="char"?[Ji.root.position]:[],K.M.world),In.update(n),K.thumbs.tick(),oi.clear(),oi.render(zi,ye),(xm-=n)<0){xm=1;let e=Yp();Ye.tick(e)}if(X.set.quality==="auto"&&K.mode==="gioco"&&!K.paused&&t<.2){if(vs+=t,Fr++,vs>2.5){let e=Fr/vs;K.fps=e,vs=Fr=0,e<44&&Vs>.5?(Vs=Math.max(.5,Vs-.13),Or()):e>57&&Vs<1&&!K.hold&&(Vs=Math.min(1,Vs+.06),Or(),K.hold=!0,setTimeout(()=>K.hold=!1,15e3))}}else K.mode==="gioco"&&(vs+=t,Fr++,vs>1&&(K.fps=Fr/vs,vs=Fr=0))};function bm(n){let t=n>.026?2:1;for(let i=0;i<t;i++)__(n/t);M_(n),Bu(ye.position.x,ye.position.z,Pt.me.yaw),pm.multiplyMatrices(ye.projectionMatrix,ye.matrixWorldInverse),fm.setFromProjectionMatrix(pm),Pt.animate(n,ye.position,fm),In.update(n);let e=Pt.me;return(gm-=n)<0&&(gm=.18,Ar(K.M,e.x,e.y+1.3,e.z,vm)),e.alive&&vi.update(e,n,Gs,vm),ki.update(n,Pt,ye),Pt.phase==="fine"&&(K.endT-=n)<0?(K.podium(),!1):!0}var $a=null;document.addEventListener("visibilitychange",()=>{if(!document.hidden){$a?.terminate(),$a=null,ld=performance.now();return}if(!Pt?.net||$a)return;let n=performance.now();$a=new Worker(URL.createObjectURL(new Blob(["setInterval(() => postMessage(0), 50)"],{type:"text/javascript"}))),$a.onmessage=()=>{let t=performance.now(),e=Math.min(.25,(t-n)/1e3);if(n=t,K.mode==="gioco"&&Pt?.net)for(let i=e;i>0&&bm(Math.min(.05,i));i-=.05);}});function b_(){let n=Dr[K.M.id],t=6.6,e=Math.sin(n.yaw),i=Math.cos(n.yaw);ye.position.set(n.p[0]+e*t,n.p[1]+1.35,n.p[2]+i*t),ye.up.set(0,1,0),ye.lookAt(n.p[0],n.p[1]+1,n.p[2]),ye.fov=34,ye.aspect=Kn,ye.setViewOffset(1e3,1e3/Kn,Ye.off()*1e3,0,1e3,1e3/Kn),ye.updateProjectionMatrix()}var ki=K.hud=new Dc(K),Ye=K.ui=new Fc(K);K.online=new kc(K);K.leaveResults=async()=>{K.mode==="podio"&&await K.menu()};K.abort=async n=>{if(K.mode==="carico"){K.loading&&(K.loading.aborted=n);return}if(K.mode!=="gioco"||!Pt?.net||Pt.phase==="fine")return Ye.toast(n,"no");Pt.phase="fine",await K.menu(),K.online.open(),Ye.toast(n,"no")};Pn.on("match",n=>K.play(n));Pn.on("abort",n=>K.abort(n));Pn.on("left",n=>{K.mode==="gioco"&&ki.toast(n+" \xE8 uscito")});(async()=>{try{Or(),Ye.loading("Affilo i bastoncini di zucchero\u2026",.08);let n=.1,t=()=>Ye.loading(null,n+=.28);await Promise.all([Na("chars").then(t),Na("weapons").then(t),K.setMap(X.opt.map).then(t),document.fonts.ready]),Ji.look(),Ji.hold(),K.mode="menu",Ye.home(),Ye.whatsNew(()=>Ye.offerInstall()),Pn.start(),requestAnimationFrame(Mm);let e=()=>{Va(),K.applyAudio(),K.mode==="menu"&&Ga(!0)};addEventListener("pointerup",e,{once:!0}),addEventListener("keydown",e,{once:!0})}catch(n){console.error(n),Ye.fail("Caricamento non riuscito. Controlla la connessione e ricarica la pagina.")}})();addEventListener("pointerdown",()=>Va());
/*! For license information please see game.js.LEGAL.txt */
