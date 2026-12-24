var sm=Object.defineProperty;var rm=(n,t)=>{for(var e in t)sm(n,e,{get:t[e],enumerable:!0})};var Od=0,fh=1,zd=2;var ha=1,Bd=2,dr=3,Qn=0,$e=1,Mi=2,_s=0,ts=1,ys=2,ph=3,mh=4,kd=5;var Ms=100,Hd=101,Vd=102,Gd=103,Wd=104,qd=200,Xd=201,Yd=202,$d=203,gh=204,xh=205,Zd=206,Jd=207,Kd=208,jd=209,Qd=210,tf=211,ef=212,nf=213,sf=214,yo=0,Mo=1,bo=2,Ks=3,So=4,wo=5,To=6,Eo=7,vh=0,rf=1,af=2,fn=0,_h=1,yh=2,Mh=3,ua=4,bh=5,Sh=6,wh=7,nh="attached",of="detached",Th=300,Fn=301,es=302,da=303,fa=304,js=1e3,ln=1001,Ao=1002,Pe=1003,$o=1004;var Eh=1005;var ei=1006,lf=1007;var bs=1008;var bi=1009,Ah=1010,Rh=1011,fr=1012,Zo=1013,ji=1014,Si=1015,Qi=1016,Jo=1017,Ko=1018,Ss=1020,Ch=35902,Ih=35899,Ph=1021,Lh=1022,Bi=1023,hn=1026,pn=1027,jo=1028,Qo=1029,is=1030,tl=1031;var el=1033,pa=33776,ma=33777,ga=33778,xa=33779,il=35840,nl=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,hl=37489,va=37490,ul=37491,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,xl=37813,vl=37814,_l=37815,yl=37816,Ml=37817,bl=37818,Sl=37819,wl=37820,Tl=37821,El=36492,Al=36494,Rl=36495,Cl=36283,Il=36284,_a=36285,Pl=36286;var kr=2300,Ro=2301,xo=2302,sh=2303,rh=2400,ah=2401,oh=2402;var cf=3200;var Ll=0,hf=1,tn="",ti="srgb",Hr="srgb-linear",Vr="linear",me="srgb";var vo=7680;var uf=519,df=512,ff=513,pf=514,Dh=515,mf=516,gf=517,Nh=518,Uh=519,xf=35044;var Fh="300 es",Oi=2e3,Qs=2001;function am(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var om={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(om.Float16Array=Float16Array);function lm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vf(){let n=tr("canvas");return n.style.display="block",n}var td={},er=null;function Oh(...n){let t="THREE."+n.shift();er?er("log",t,...n):console.log(t,...n)}function _f(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ut(...n){n=_f(n);let t="THREE."+n.shift();if(er)er("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function zt(...n){n=_f(n);let t="THREE."+n.shift();if(er)er("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function cn(...n){let t=n.join(" ");t in td||(td[t]=!0,Ut(...n))}function yf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Mf={[yo]:yo,[bo]:To,[So]:So,[Ks]:wo,[Mo]:Mo,[To]:bo,[Eo]:Eo,[wo]:Ks},un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=1234567,zr=Math.PI/180,ir=180/Math.PI;function ws(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[e&63|128]+oi[e>>8&255]+"-"+oi[e>>16&255]+oi[e>>24&255]+oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function zh(n,t){return(n%t+t)%t}function cm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function hm(n,t,e){return n!==t?(e-n)/(t-n):0}function Br(n,t,e){return(1-e)*n+e*t}function um(n,t,e,i){return Br(n,t,1-Math.exp(-e*i))}function dm(n,t=1){return t-Math.abs(zh(n,t*2)-t)}function fm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function pm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function mm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function gm(n,t){return n+Math.random()*(t-n)}function xm(n){return n*(.5-Math.random())}function vm(n){n!==void 0&&(ed=n);let t=ed+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _m(n){return n*zr}function ym(n){return n*ir}function Mm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function bm(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ya(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Sm(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:Ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Sf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ts={DEG2RAD:zr,RAD2DEG:ir,generateUUID:ws,clamp:ne,euclideanModulo:zh,mapLinear:cm,inverseLerp:hm,lerp:Br,damp:um,pingpong:dm,smoothstep:fm,smootherstep:pm,randInt:mm,randFloat:gm,randFloatSpread:xm,seededRandom:vm,degToRad:_m,radToDeg:ym,isPowerOfTwo:Mm,ceilPowerOfTwo:bm,floorPowerOfTwo:ya,setQuaternionFromProperEuler:Sm,normalize:Sf,denormalize:bf},Kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==p){let g=l*u+c*f+h*p+d*v;g<0&&(u=-u,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);m=Math.sin(m*_)/S,o=Math.sin(o*_)/S,l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+p*o,d=d*m+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(id.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(id.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new k,id=new Qe,Wt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=s[0],g=s[3],m=s[6],_=s[1],S=s[4],b=s[7],A=s[2],w=s[5],x=s[8];return r[0]=a*v+o*_+l*A,r[3]=a*g+o*S+l*w,r[6]=a*m+o*b+l*x,r[1]=c*v+h*_+d*A,r[4]=c*g+h*S+d*w,r[7]=c*m+h*b+d*x,r[2]=u*v+f*_+p*A,r[5]=u*g+f*S+p*w,r[8]=u*m+f*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(t,e)),this}rotate(t){return cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-t)),this}translate(t,e){return cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new Wt,nd=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sd=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let n={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===tn?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hr]:{primaries:t,whitePoint:i,transfer:Vr,toXYZ:nd,fromXYZ:sd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:t,whitePoint:i,transfer:me,toXYZ:nd,fromXYZ:sd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),n}var re=wm();function In(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Us,Co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Us===void 0&&(Us=tr("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(In(e[i]/255)*255):e[i]=In(e[i]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tm=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uc(s[a].image)):r.push(Uc(s[a]))}else r=Uc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Uc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Co.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Em=0,Fc=new k,mi=class n extends un{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ln,s=ln,r=ei,a=bs,o=Bi,l=bi,c=n.DEFAULT_ANISOTROPY,h=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ws(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case ln:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case ln:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=Th;mi.DEFAULT_ANISOTROPY=1;var de=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,b=(f+1)/2,A=(m+1)/2,w=(h+u)/4,x=(d+v)/4,T=(p+g)/4;return S>b&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=x/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=T/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Io=class extends un{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new mi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends Io{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Gr=class extends mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Po=class extends mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,g)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),a=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,v=c*d;e[0]=u-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,v=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-v*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Am,t,Rm)}lookAt(t,e,i){let s=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),qn.crossVectors(i,Ri),qn.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),qn.crossVectors(i,Ri)),qn.normalize(),Ha.crossVectors(Ri,qn),s[0]=qn.x,s[4]=Ha.x,s[8]=Ri.x,s[1]=qn.y,s[5]=Ha.y,s[9]=Ri.y,s[2]=qn.z,s[6]=Ha.z,s[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],_=i[3],S=i[7],b=i[11],A=i[15],w=s[0],x=s[4],T=s[8],P=s[12],C=s[1],F=s[5],O=s[9],L=s[13],B=s[2],q=s[6],H=s[10],D=s[14],V=s[3],U=s[7],Z=s[11],lt=s[15];return r[0]=a*w+o*C+l*B+c*V,r[4]=a*x+o*F+l*q+c*U,r[8]=a*T+o*O+l*H+c*Z,r[12]=a*P+o*L+l*D+c*lt,r[1]=h*w+d*C+u*B+f*V,r[5]=h*x+d*F+u*q+f*U,r[9]=h*T+d*O+u*H+f*Z,r[13]=h*P+d*L+u*D+f*lt,r[2]=p*w+v*C+g*B+m*V,r[6]=p*x+v*F+g*q+m*U,r[10]=p*T+v*O+g*H+m*Z,r[14]=p*P+v*L+g*D+m*lt,r[3]=_*w+S*C+b*B+A*V,r[7]=_*x+S*F+b*q+A*U,r[11]=_*T+S*O+b*H+A*Z,r[15]=_*P+S*L+b*D+A*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*f-c*u,S=o*f-c*d,b=o*u-l*d,A=a*f-c*h,w=a*u-l*h,x=a*d-o*h;return e*(v*_-g*S+m*b)-i*(p*_-g*A+m*w)+s*(p*S-v*A+m*x)-r*(p*b-v*w+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=e*o-i*a,S=e*l-s*a,b=e*c-r*a,A=i*l-s*o,w=i*c-r*o,x=s*c-r*l,T=h*v-d*p,P=h*g-u*p,C=h*m-f*p,F=d*g-u*v,O=d*m-f*v,L=u*m-f*g,B=_*L-S*O+b*F+A*C-w*P+x*T;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/B;return t[0]=(o*L-l*O+c*F)*q,t[1]=(s*O-i*L-r*F)*q,t[2]=(v*x-g*w+m*A)*q,t[3]=(u*w-d*x-f*A)*q,t[4]=(l*C-a*L-c*P)*q,t[5]=(e*L-s*C+r*P)*q,t[6]=(g*b-p*x-m*S)*q,t[7]=(h*x-u*b+f*S)*q,t[8]=(a*O-o*C+c*T)*q,t[9]=(i*C-e*O-r*T)*q,t[10]=(p*w-v*b+m*_)*q,t[11]=(d*b-h*w-f*_)*q,t[12]=(o*P-a*F-l*T)*q,t[13]=(e*F-i*P+s*T)*q,t[14]=(v*S-p*A-g*_)*q,t[15]=(h*A-d*S+u*_)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,v=a*h,g=a*d,m=o*d,_=l*c,S=l*h,b=l*d,A=i.x,w=i.y,x=i.z;return s[0]=(1-(v+m))*A,s[1]=(f+b)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(u+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+S)*x,s[9]=(g-_)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let c=1/a,h=1/o,d=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=d,Xi.elements[9]*=d,Xi.elements[10]*=d,e.setFromRotationMatrix(Xi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Oi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Oi)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Qs)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Oi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),f=-(i+s)/(i-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Oi)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Qs)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Fs=new k,Xi=new Gt,Am=new k(0,0,0),Rm=new k(1,1,1),qn=new k,Ha=new k,Ri=new k,rd=new Gt,ad=new Qe,Ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ad.setFromEuler(this),this.setFromQuaternion(ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Cm=0,od=new k,Os=new Qe,Tn=new Gt,Va=new k,Ir=new k,Im=new k,Pm=new Qe,ld=new k(1,0,0),cd=new k(0,1,0),hd=new k(0,0,1),ud={type:"added"},Lm={type:"removed"},zs={type:"childadded",child:null},Oc={type:"childremoved",child:null},zc=!0,Bc=!0,ci=class n extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Ii,i=new Qe,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Wt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=zc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(ld,t)}rotateY(t){return this.rotateOnAxis(cd,t)}rotateZ(t){return this.rotateOnAxis(hd,t)}translateOnAxis(t,e){return od.copy(t).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ld,t)}translateY(t){return this.translateOnAxis(cd,t)}translateZ(t){return this.translateOnAxis(hd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Va.copy(t):Va.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Ir,Va,this.up):Tn.lookAt(Va,Ir,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(Tn),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ud),zs.child=t,this.dispatchEvent(zs),zs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lm),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ud),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,Im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Pm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){cn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){cn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=t}};ci.DEFAULT_UP=new k(0,1,0);var Ue=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dm={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ds={h:0,s:0,l:0};function kc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=zh(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=kc(a,r,t+1/3),this.g=kc(a,r,t),this.b=kc(a,r,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,e=ti){function i(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ti){let i=wf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ti){return re.workingToColorSpace(li.copy(this),t),Math.round(ne(li.r*255,0,255))*65536+Math.round(ne(li.g*255,0,255))*256+Math.round(ne(li.b*255,0,255))}getHexString(t=ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(li.copy(this),e);let i=li.r,s=li.g,r=li.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=ti){re.workingToColorSpace(li.copy(this),t);let e=li.r,i=li.g,s=li.b;return t!==ti?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(ds),Yi.s===0&&(Yi.h=ds.h),ds.s===0&&(ds.h=Yi.h);let i=Br(Yi.h,ds.h,e),s=Br(Yi.s,ds.s,e),r=Br(Yi.l,ds.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new wt;wt.NAMES=wf;var qr=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new wt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ki=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$i=new k,En=new k,Hc=new k,An=new k,Bs=new k,ks=new k,dd=new k,Vc=new k,Gc=new k,Wc=new k,qc=new de,Xc=new de,Yc=new de,Xr=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$i.subVectors(s,e),En.subVectors(i,e),Hc.subVectors(t,e);let a=$i.dot($i),o=$i.dot(En),l=$i.dot(Hc),c=En.dot(En),h=En.dot(Hc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return qc.setScalar(0),Xc.setScalar(0),Yc.setScalar(0),qc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,i),Yc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qc,r.x),a.addScaledVector(Xc,r.y),a.addScaledVector(Yc,r.z),a}static isFrontFacing(t,e,i,s){return $i.subVectors(i,e),En.subVectors(t,e),$i.cross(En).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),En.subVectors(this.a,this.b),$i.cross(En).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,i),ks.subVectors(r,i),Vc.subVectors(t,i);let l=Bs.dot(Vc),c=ks.dot(Vc);if(l<=0&&c<=0)return e.copy(i);Gc.subVectors(t,s);let h=Bs.dot(Gc),d=ks.dot(Gc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Bs,a);Wc.subVectors(t,r);let f=Bs.dot(Wc),p=ks.dot(Wc);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(ks,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return dd.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(dd,o);let m=1/(g+v+u);return a=v*m,o=u*m,e.copy(i).addScaledVector(Bs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zi):Zi.fromBufferAttribute(r,a),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pr),Wa.subVectors(this.max,Pr),Hs.subVectors(t.a,Pr),Vs.subVectors(t.b,Pr),Gs.subVectors(t.c,Pr),!$c(Nm,Hs,Vs,Gs,Wa)))return!1;Xn.subVectors(Vs,Hs),Yn.subVectors(Gs,Vs),fs.subVectors(Hs,Gs);let e=[0,-Xn.z,Xn.y,0,-Yn.z,Yn.y,0,-fs.z,fs.y,Xn.z,0,-Xn.x,Yn.z,0,-Yn.x,fs.z,0,-fs.x,-Xn.y,Xn.x,0,-Yn.y,Yn.x,0,-fs.y,fs.x,0];return $c(e,Hs,Vs,Gs,Wa)?(qa.crossVectors(Xn,Yn),e=[qa.x,qa.y,qa.z],$c(e,Hs,Vs,Gs,Wa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rn=[new k,new k,new k,new k,new k,new k,new k,new k],Zi=new k,Ga=new xi,Hs=new k,Vs=new k,Gs=new k,Xn=new k,Yn=new k,fs=new k,Pr=new k,Wa=new k,qa=new k,ps=new k,Nm=[1,0,0,0,1,0,0,0,1];function $c(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ps.fromArray(n,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=i.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ve=new k,Xa=new Kt,Um=0,ye=class extends un{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xf,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?Bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xa.fromBufferAttribute(this,e),Xa.applyMatrix3(t),this.setXY(e,Xa.x,Xa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sf(t,this.array)}};var Yr=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $r=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Be=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},Fm=new xi,Lr=new k,Zc=new k,hi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Fm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lr.subVectors(t,this.center);let e=Lr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lr.copy(t.center).add(Zc)),this.expandByPoint(Lr.copy(t.center).sub(Zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Om=0,Fi=new Gt,Jc=new ci,Ws=new k,Ci=new xi,Dr=new xi,an=new k,Ya=new k,$a=new k,Fe=class n extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(am(t)?$r:Yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fi.makeRotationFromQuaternion(t),this.applyMatrix4(Fi),this}rotateX(t){return Fi.makeRotationX(t),this.applyMatrix4(Fi),this}rotateY(t){return Fi.makeRotationY(t),this.applyMatrix4(Fi),this}rotateZ(t){return Fi.makeRotationZ(t),this.applyMatrix4(Fi),this}translate(t,e,i){return Fi.makeTranslation(t,e,i),this.applyMatrix4(Fi),this}scale(t,e,i){return Fi.makeScale(t,e,i),this.applyMatrix4(Fi),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Be(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Ya.addVectors(this.boundingBox.min,Ci.min),$a.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Ya),this.boundingBox.expandByPoint($a)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ya.addVectors(Ci.min,Dr.min),$a.addVectors(Ci.max,Dr.max),Ci.expandByPoint(Ya),Ci.expandByPoint($a)):(Ci.expandByPoint(Dr.min),Ci.expandByPoint(Dr.max))}Ci.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)an.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(an));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(t,c),an.add(Ws)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ye(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new k,l[P]=new k;let h=new k,d=new k,u=new k,f=new Kt,p=new Kt,v=new Kt,g=new k,m=new k;function _(P,C,F){c[P]=c[C]=c[F]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,F),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,F),d.sub(h),u.sub(h),p.sub(f),v.sub(f);let O=1/(p.x*v.y-v.x*p.y);isFinite(O)&&(g.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(O),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(O),o[P].add(g),o[C].add(g),o[F].add(g),l[P].add(m),l[C].add(m),l[F].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,C=S.length;P<C;++P){let F=S[P],O=F.start,L=F.count;for(let B=O,q=Math.min(t.count,O+L);B<q;B+=3)_(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new k,A=new k,w=new k,x=new k;function T(P){w.fromBufferAttribute(s,P),x.copy(w);let C=o[P];b.copy(C),b.sub(w.multiplyScalar(w.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),A.crossVectors(x,C);let O=A.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,O)}for(let P=0,C=i.count;P<C;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,d=new k;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[f++]}return new ye(u,h,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kc=new k,zm=new k,Bm=new Wt,Ji=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Kc.subVectors(i,e).cross(zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bm.getNormalMatrix(t),s=this.coplanarPoint(Kc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},km=0,Pn=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=ts,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=xh,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ji().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Cn=new k,jc=new k,Za=new k,Ja=new k,rr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jc.copy(t).add(e).multiplyScalar(.5),Za.copy(e).sub(t).normalize(),Ja.copy(this.origin).sub(jc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Za),o=Ja.dot(this.direction),l=-Ja.dot(Za),c=Ja.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jc).addScaledVector(Za,u),f}intersectSphere(t,e){if(t.radius<0)return null;Cn.subVectors(t.center,this.origin);let i=Cn.dot(this.direction),s=Cn.dot(Cn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,S=i.z-a.z,b=Math.abs(l),A=Math.abs(c),w=Math.abs(h),x,T,P,C,F,O,L,B,q,H,D,V;if(b>=A&&b>=w?(P=l,O=d,q=p,V=m,l>=0?(x=c,T=h,C=u,F=f,L=v,B=g,H=_,D=S):(x=h,T=c,C=f,F=u,L=g,B=v,H=S,D=_)):A>=w?(P=c,O=u,q=v,V=_,c>=0?(x=h,T=l,C=f,F=d,L=g,B=p,H=S,D=m):(x=l,T=h,C=d,F=f,L=p,B=g,H=m,D=S)):(P=h,O=f,q=g,V=S,h>=0?(x=l,T=c,C=d,F=u,L=p,B=v,H=m,D=_):(x=c,T=l,C=u,F=d,L=v,B=p,H=_,D=m)),P===0)return null;let U=x/P,Z=T/P,lt=1/P,bt=C-U*O,Pt=F-Z*O,J=L-U*q,it=B-Z*q,ot=H-U*V,ct=D-Z*V,nt=ot*it-ct*J,Bt=bt*ct-Pt*ot,oe=J*Pt-it*bt;if(s){if(nt<0||Bt<0||oe<0)return null}else if((nt<0||Bt<0||oe<0)&&(nt>0||Bt>0||oe>0))return null;let Nt=nt+Bt+oe;if(Nt===0)return null;let ue=lt*(nt*O+Bt*q+oe*V);return(Nt>0?ue<0:ue>0)?null:this.at(ue/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vi=class extends Pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fd=new Gt,ms=new rr,Ka=new hi,pd=new k,ja=new k,Qa=new k,to=new k,md=new k,gd=new k,xd=new k,eo=new Kt,io=new Kt,no=new Kt,Qc=new de,so=new de,vd=new k,ro=new k,le=class extends ci{constructor(t=new Fe,e=new vi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){so.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Qc.fromBufferAttribute(a[c],e),o?so.addScaledVector(Qc,d):so.addScaledVector(Qc.sub(i),d))}i.add(so)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Ka.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Ka,pd)===null||ms.origin.distanceToSquared(pd)>(t.far-t.near)**2))&&(fd.copy(r).invert(),ms.copy(t.ray).applyMatrix4(fd),!(i.boundingBox!==null&&ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,A=S;b<A;b+=3){let w=o.getX(b),x=o.getX(b+1),T=o.getX(b+2);s=ao(this,m,t,i,c,h,d,w,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),S=o.getX(g+1),b=o.getX(g+2);s=ao(this,a,t,i,c,h,d,_,S,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let g=u[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,A=S;b<A;b+=3){let w=b,x=b+1,T=b+2;s=ao(this,m,t,i,c,h,d,w,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=g,S=g+1,b=g+2;s=ao(this,a,t,i,c,h,d,_,S,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Hm(n,t,e,i,s,r,a,o){let l;if(t.side===$e?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Qn,o),l===null)return null;ro.copy(o),ro.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ro);return c<e.near||c>e.far?null:{distance:c,point:ro.clone(),object:n}}function ao(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ja),n.getVertexAttribute("position",l,Qa),n.getVertexAttribute("position",c,to);let h=Hm(n,t,e,i,ja,Qa,to,vd);if(h){let d=new k;Xr.getBarycoord(vd,ja,Qa,to,d),s&&(n.getVertexAttribute("uv",o,eo),n.getVertexAttribute("uv",l,io),n.getVertexAttribute("uv",c,no),h.uv=new Kt().addScaledVector(eo,d.x).addScaledVector(io,d.y).addScaledVector(no,d.z)),r&&(n.getVertexAttribute("uv1",o,eo),n.getVertexAttribute("uv1",l,io),n.getVertexAttribute("uv1",c,no),h.uv1=new Kt().addScaledVector(eo,d.x).addScaledVector(io,d.y).addScaledVector(no,d.z)),a&&(n.getVertexAttribute("normal",o,md),n.getVertexAttribute("normal",l,gd),n.getVertexAttribute("normal",c,xd),h.normal=new k().addScaledVector(md,d.x).addScaledVector(gd,d.y).addScaledVector(xd,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};Xr.getNormal(ja,Qa,to,u.normal),h.face=u,h.barycoord=d}return h}var Nr=new de,_d=new de,yd=new de,Md=new de,Ur=new de,oo=new k,th=new hi,bd=new Gt,eh=new rr,Zr=class extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nh,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,oo),this.boundingBox.expandByPoint(oo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,oo),this.boundingSphere.expandByPoint(oo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),th.copy(this.boundingSphere),th.applyMatrix4(s),t.ray.intersectsSphere(th)!==!1&&(bd.copy(s).invert(),eh.copy(t.ray).applyMatrix4(bd),!(this.boundingBox!==null&&eh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,eh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Ur.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Ur),i.x=Ur.x,i.y=Ur.y,i.z=Ur.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new de,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===of?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;_d.fromBufferAttribute(s.attributes.skinIndex,t),yd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Nr.copy(e),e.set(0,0,0,0)):(Nr.set(e.x,e.y,e.z,1),e.set(0,0,0)),Nr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=yd.getComponent(r);if(a!==0){let o=_d.getComponent(r);Md.copy(Nr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(Md,a)}}return e.isVector4&&(e.w=Nr.w),e.applyMatrix4(this.bindMatrixInverse)}},ar=class extends ci{constructor(){super(),this.isBone=!0,this.type="Bone"}},or=class extends mi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Pe,h=Pe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sd=new Gt,Vm=new Gt,Jr=class n{constructor(t=[],e=[]){this.uuid=ws(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Gt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Vm;Sd.multiplyMatrices(o,e[r]),Sd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new or(e,t,t,Bi,Si);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(Ut("Skeleton: No bone found with UUID:",r),a=new ar),this.bones.push(a),this.boneInverses.push(new Gt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Ln=class extends ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Gt,wd=new Gt,lo=[],Td=new xi,Gm=new Gt,Fr=new le,Or=new hi,xs=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ln(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Gm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Td.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qs),Or.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Fr.geometry=this.geometry,Fr.material=this.material,Fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(i),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),wd.multiplyMatrices(i,qs),Fr.matrixWorld=wd,Fr.raycast(t,lo);for(let a=0,o=lo.length;a<o;a++){let l=lo[a];l.instanceId=r,l.object=this,e.push(l)}lo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(s*this.count),s,this.count,jo,Si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new hi,Wm=new Kt(.5,.5),co=new k,dn=class{constructor(t=new Ji,e=new Ji,i=new Ji,s=new Ji,r=new Ji,a=new Ji){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],S=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,m-p,A-_).normalize(),s[1].setComponents(c+a,f+h,m+p,A+_).normalize(),s[2].setComponents(c+o,f+d,m+v,A+S).normalize(),s[3].setComponents(c-o,f-d,m-v,A-S).normalize(),i)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,f-u,m-g,A-b).normalize();else if(s[4].setComponents(c-l,f-u,m-g,A-b).normalize(),e===Oi)s[5].setComponents(c+l,f+u,m+g,A+b).normalize();else if(e===Qs)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Wm.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(co.x=s.normal.x>0?t.max.x:t.min.x,co.y=s.normal.y>0?t.max.y:t.min.y,co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ed=new Gt,Lo=class n{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new dn),i[s].setFromProjectionMatrix(Ed,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new dn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Do=class extends Pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ad=new Gt,lh=new rr,ho=new hi,uo=new k,Kr=class extends ci{constructor(t=new Fe,e=new Do){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ho.copy(i.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,t.ray.intersectsSphere(ho)===!1)return;Ad.copy(s).invert(),lh.copy(t.ray).applyMatrix4(Ad);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,v=f;p<v;p++){let g=c.getX(p);uo.fromBufferAttribute(d,g),Rd(uo,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,v=f;p<v;p++)uo.fromBufferAttribute(d,p),Rd(uo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rd(n,t,e,i,s,r,a){let o=lh.distanceSqToPoint(n);if(o<e){let l=new k;lh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var jr=class extends mi{constructor(t=[],e=Fn,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Dn=class extends mi{constructor(t,e,i=ji,s,r,a,o=Pe,l=Pe,c,h=hn,d=1){if(h!==hn&&h!==pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Qr=class extends Dn{constructor(t,e=ji,i=Fn,s,r,a=Pe,o=Pe,l,c=hn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ta=class extends mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},lr=class n extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(d,2));function p(v,g,m,_,S,b,A,w,x,T,P){let C=b/x,F=A/T,O=b/2,L=A/2,B=w/2,q=x+1,H=T+1,D=0,V=0,U=new k;for(let Z=0;Z<H;Z++){let lt=Z*F-L;for(let bt=0;bt<q;bt++){let Pt=bt*C-O;U[v]=Pt*_,U[g]=lt*S,U[m]=B,c.push(U.x,U.y,U.z),U[v]=0,U[g]=0,U[m]=w>0?1:-1,h.push(U.x,U.y,U.z),d.push(bt/x),d.push(1-Z/T),D+=1}}for(let Z=0;Z<T;Z++)for(let lt=0;lt<x;lt++){let bt=u+lt+q*Z,Pt=u+lt+q*(Z+1),J=u+(lt+1)+q*(Z+1),it=u+(lt+1)+q*Z;l.push(bt,Pt,it),l.push(Pt,J,it),V+=6}o.addGroup(f,V,P),f+=V,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zn=class n extends Fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new Kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ea=class n extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,v=[],g=i/2,m=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Be(d,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(f,2));function _(){let b=new k,A=new k,w=0,x=(e-t)/i;for(let T=0;T<=r;T++){let P=[],C=T/r,F=C*(e-t)+t;for(let O=0;O<=s;O++){let L=O/s,B=L*l+o,q=Math.sin(B),H=Math.cos(B);A.x=F*q,A.y=-C*i+g,A.z=F*H,d.push(A.x,A.y,A.z),b.set(q,x,H).normalize(),u.push(b.x,b.y,b.z),f.push(L,1-C),P.push(p++)}v.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let C=v[P][T],F=v[P+1][T],O=v[P+1][T+1],L=v[P][T+1];(t>0||P!==0)&&(h.push(C,F,L),w+=3),(e>0||P!==r-1)&&(h.push(F,O,L),w+=3)}c.addGroup(m,w,0),m+=w}function S(b){let A=p,w=new Kt,x=new k,T=0,P=b===!0?t:e,C=b===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*C,0),u.push(0,C,0),f.push(.5,.5),p++;let F=p;for(let O=0;O<=s;O++){let B=O/s*l+o,q=Math.cos(B),H=Math.sin(B);x.x=P*H,x.y=g*C,x.z=P*q,d.push(x.x,x.y,x.z),u.push(0,C,0),w.x=q*.5+.5,w.y=H*.5*C+.5,f.push(w.x,w.y),p++}for(let O=0;O<s;O++){let L=A+O,B=F+O;b===!0?h.push(B,B+1,L):h.push(B+1,B,L),T+=3}c.addGroup(m,T,b===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zi=class n extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*u-a;for(let S=0;S<c;S++){let b=S*d-r;p.push(b,-_,0),v.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let S=_+c*m,b=_+c*(m+1),A=_+1+c*(m+1),w=_+1+c*m;f.push(S,b,w),f.push(b,A,w)}this.setIndex(f),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var vs=class n extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new k,u=new k,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let _=[],S=m/i,b=a+S*o,A=t*Math.cos(b),w=Math.sqrt(t*t-A*A),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let P=T/e,C=s+P*r;d.x=-w*Math.cos(C),d.y=A,d.z=w*Math.sin(C),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(P+x,1-S),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let S=h[m][_+1],b=h[m][_],A=h[m+1][_],w=h[m+1][_+1];(m!==0||a>0)&&f.push(S,b,w),(m!==i-1||l<Math.PI)&&f.push(b,A,w)}this.setIndex(f),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Cd(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Cd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ui(n){let t={};for(let e=0;e<n.length;e++){let i=Es(n[e]);for(let s in i)t[s]=i[s]}return t}function Cd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function kh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var Tf={clone:Es,merge:ui},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends Pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=Ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new de().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},No=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ia=class extends Pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Uo=class extends Pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fo=class extends Pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function fo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Jn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Jn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ah:r=t,o=2*e-i;break;case oh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ah:a=t,l=2*i-e;break;case oh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),v=p*p,g=v*p,m=-u*g+2*u*v-u*p,_=(1+u)*g+(-1.5-2*u)*v+(-.5+u)*p+1,S=(-1-f)*g+(1.5+f)*v+.5*p,b=f*g-f*v;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+_*a[c+A]+S*a[l+A]+b*a[d+A];return r}},zo=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Bo=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ko=class extends Jn{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],g=a[l+p],m=f*u+p*2,_=d[m],S=d[m+1],b=t*u+p*2,A=h[b],w=h[b+1],x=Zm(i,e,_,A,s);r[p]=Ef(x,v,S,w,g)}return r}};function Ef(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $m(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Zm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ef(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=$m(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xs(e,this.TimeBufferType),this.values=Xs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xs(t.times,Array),values:Xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),fo(t.settings)&&(i.settings={inTangents:Xs(t.settings.inTangents,Array),outTangents:Xs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ro:e=this.InterpolantFactoryMethodLinear;break;case xo:e=this.InterpolantFactoryMethodSmooth;break;case sh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ut("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return xo;case this.InterpolantFactoryMethodBezier:return sh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;fo(this.settings)&&(Id(this.settings.inTangents,t),Id(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;fo(this.settings)&&(Pd(this.settings.inTangents,t),Pd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&lm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===xo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let v=e[d+p];if(v!==e[u+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Id(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Pd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Ro;var Kn=class extends Pi{constructor(t,e,i){super(t,e,i)}};Kn.prototype.ValueTypeName="bool";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=kr;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};Ho.prototype.ValueTypeName="color";var Vo=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};Vo.prototype.ValueTypeName="number";var Go=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Qe.slerpFlat(r,0,a,c-o,a,c,l);return r}},na=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends Pi{constructor(t,e,i){super(t,e,i)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=kr;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}};Wo.prototype.ValueTypeName="vector";var _o={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Ld(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Ld(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ld(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var qo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Af=new qo,cr=class{constructor(t){this.manager=t!==void 0?t:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,Xo=class extends cr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=_o.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ys.get(a);d===void 0&&(d=[],Ys.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=tr("img");function l(){h(),e&&e(this);let d=Ys.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Ys.delete(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),_o.remove(`image:${t}`);let u=Ys.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Ys.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_o.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var sa=class extends cr{constructor(t){super(t)}load(t,e,i,s){let r=new mi,a=new Xo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},hr=class extends ci{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Nn=class extends hr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ih=new Gt,Dd=new k,Nd=new k,ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dn,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dd),Nd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},po=new k,mo=new Qe,on=new k,aa=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(po,mo,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,on.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(po,mo,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,on.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$n=new k,Ud=new Kt,Fd=new Kt,Ge=class extends aa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ir*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,Ud,Fd),e.subVectors(Fd,Ud)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ch=class extends ra{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0}},oa=class extends hr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},la=class extends aa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hh=class extends ra{constructor(){super(new la(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Un=class extends hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new hh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ca=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var $s=-90,Zs=1,ur=class extends ci{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge($s,Zs,t,e);s.layers=this.layers,this.add(s);let r=new Ge($s,Zs,t,e);r.layers=this.layers,this.add(r);let a=new Ge($s,Zs,t,e);a.layers=this.layers,this.add(a);let o=new Ge($s,Zs,t,e);o.layers=this.layers,this.add(o);let l=new Ge($s,Zs,t,e);l.layers=this.layers,this.add(l);let c=new Ge($s,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Yo=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hh="\\[\\]\\.:\\/",Jm=new RegExp("["+Hh+"]","g"),Vh="[^"+Hh+"]",Km="[^"+Hh.replace("\\.","")+"]",jm=/((?:WC+[\/:])*)/.source.replace("WC",Vh),Qm=/(WCOD+)?/.source.replace("WCOD",Km),t0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),i0=new RegExp("^"+jm+Qm+t0+e0+"$"),n0=["material","materials","bones","map"],go=["__proto__","constructor","prototype"],uh=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(t){let e=i0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);n0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(go.includes(i)||go.includes(e.objectIndex)||go.includes(s)||go.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=uh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V1=new Float32Array(1);var dh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Gh(n,t,e,i){let s=s0(i);switch(e){case Ph:return n*t;case jo:return n*t/s.components*s.byteLength;case Qo:return n*t/s.components*s.byteLength;case is:return n*t*2/s.components*s.byteLength;case tl:return n*t*2/s.components*s.byteLength;case Lh:return n*t*3/s.components*s.byteLength;case Bi:return n*t*4/s.components*s.byteLength;case el:return n*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ga:case xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:case rl:return Math.max(n,16)*Math.max(t,8)/4;case il:case sl:return Math.max(n,8)*Math.max(t,8)/2;case al:case ol:case cl:case hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ll:case va:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case El:case Al:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Cl:case Il:return Math.ceil(n/4)*Math.ceil(t/4)*8;case _a:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s0(n){switch(n){case bi:case Ah:return{byteLength:1,components:1};case fr:case Rh:case Qi:return{byteLength:2,components:1};case Jo:case Ko:return{byteLength:2,components:4};case ji:case Zo:case Si:return{byteLength:4,components:1};case Ch:case Ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function a0(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let v=u[f],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,u[f]=g)}u.length=f+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var o0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,x0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,P0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j0=`#ifdef USE_ANISOTROPY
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,sg=`uniform sampler2D dfgLUT;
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
}`,rg=`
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ug=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,Jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform float backgroundBlurriness;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dx=`#include <common>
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
}`,fx=`#if DEPTH_PACKING == 3200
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
}`,bx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,wx=`#define MATCAP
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
}`,Tx=`#define MATCAP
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
}`,Ex=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Ix=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:o0,alphahash_pars_fragment:l0,alphamap_fragment:c0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:d0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:x0,beginnormal_vertex:v0,bsdfs:_0,iridescence_fragment:y0,bumpmap_pars_fragment:M0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:T0,color_fragment:E0,color_pars_fragment:A0,color_pars_vertex:R0,color_vertex:C0,common:I0,defaultnormal_vertex:P0,displacementmap_pars_vertex:L0,displacementmap_vertex:D0,emissivemap_fragment:N0,emissivemap_pars_fragment:U0,colorspace_fragment:F0,colorspace_pars_fragment:O0,envmap_fragment:z0,envmap_common_pars_fragment:B0,envmap_pars_fragment:k0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:j0,envmap_vertex:V0,fog_vertex:G0,fog_pars_vertex:W0,fog_fragment:q0,fog_pars_fragment:X0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:$0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:J0,lights_pars_begin:K0,lights_toon_fragment:Q0,lights_toon_pars_fragment:tg,lights_phong_fragment:eg,lights_phong_pars_fragment:ig,lights_physical_fragment:ng,lights_physical_pars_fragment:sg,lights_fragment_begin:rg,lights_fragment_maps:ag,lights_fragment_end:og,lightprobes_pars_fragment:lg,logdepthbuf_fragment:cg,logdepthbuf_pars_fragment:hg,logdepthbuf_pars_vertex:ug,logdepthbuf_vertex:dg,map_fragment:fg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:vg,morphinstance_vertex:_g,morphcolor_vertex:yg,morphnormal_vertex:Mg,morphtarget_pars_vertex:bg,morphtarget_vertex:Sg,normal_fragment_begin:wg,normal_fragment_maps:Tg,normal_pars_fragment:Eg,normal_pars_vertex:Ag,normal_vertex:Rg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Pg,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Dg,opaque_fragment:Ng,packing:Ug,premultiplied_alpha_fragment:Fg,project_vertex:Og,dithering_fragment:zg,dithering_pars_fragment:Bg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Wg,shadowmask_pars_fragment:qg,skinbase_vertex:Xg,skinning_pars_vertex:Yg,skinning_vertex:$g,skinnormal_vertex:Zg,specularmap_fragment:Jg,specularmap_pars_fragment:Kg,tonemapping_fragment:jg,tonemapping_pars_fragment:Qg,transmission_fragment:tx,transmission_pars_fragment:ex,uv_pars_fragment:ix,uv_pars_vertex:nx,uv_vertex:sx,worldpos_vertex:rx,background_vert:ax,background_frag:ox,backgroundCube_vert:lx,backgroundCube_frag:cx,cube_vert:hx,cube_frag:ux,depth_vert:dx,depth_frag:fx,distance_vert:px,distance_frag:mx,equirect_vert:gx,equirect_frag:xx,linedashed_vert:vx,linedashed_frag:_x,meshbasic_vert:yx,meshbasic_frag:Mx,meshlambert_vert:bx,meshlambert_frag:Sx,meshmatcap_vert:wx,meshmatcap_frag:Tx,meshnormal_vert:Ex,meshnormal_frag:Ax,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:Ix,meshphysical_frag:Px,meshtoon_vert:Lx,meshtoon_frag:Dx,points_vert:Nx,points_frag:Ux,shadow_vert:Fx,shadow_frag:Ox,sprite_vert:zx,sprite_frag:Bx},Sa=class extends gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lr(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:_s});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===bs&&(e.minFilter=ei),new ur(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ul=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ur(1,10,null),this._boxMesh=new le(new lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Fn||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fl(n,t,e){return new Sa(n,{minFilter:bs,generateMipmaps:t,type:Qi,colorSpace:Hr,depthBuffer:e})}function gr(n,t,e){return new Ye({name:n,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:$e,blending:_s,depthTest:!1,depthWrite:!1})}function Rf(n){return gr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cf(n){return gr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kx=256,If=256,Hx=512,Xh=class{constructor(t){this._cubeMapGenerator=new Ul(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ya(6/r),16),kx),o=Math.min(2*a,If),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Fl(a,!1,!1),i.texture.minFilter=ei);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Vx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fn||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ya(s),If),Hx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Vx(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},gn={basic:{uniforms:ui([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:ui([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:ui([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:ui([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:ui([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new wt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:ui([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:ui([yt.points,yt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:ui([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:ui([yt.common,yt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:ui([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:ui([yt.sprite,yt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:ui([yt.common,yt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:ui([yt.lights,yt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};gn.physical={uniforms:ui([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Dl={r:0,b:0,g:0},Gx=new Gt,Jf=new Wt;Jf.set(-1,0,0,0,1,0,0,0,1);function Wx(n,t,e,i,s,r){let a=new wt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function v(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Fn||x===es||x===da||x===fa)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(A):w=t.get(w)}return w}function g(A){let w=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let T=A.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==T){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Xh(n)),x.renderTarget=p.fromTexture(w,T,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function m(A){let w=!1,x=v(A);x===null?S(a,o):x&&x.isColor&&(S(x,1),w=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,w){let x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new le(new lr(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Es(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Gx.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jf),c.material.toneMapped=re.getTransfer(x.colorSpace)!==me,(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new le(new zi(2,2),new Ye({name:"BackgroundMaterial",uniforms:Es(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=re.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,w){A.getRGB(Dl,kh(n)),e.buffers.color.setClear(Dl.r,Dl.g,Dl.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:m,addToRenderList:_,dispose:b}}function qx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(F,O,L,B,q){let H=!1,D=d(F,B,L,O);r!==D&&(r=D,c(r.object)),H=f(F,B,L,q),H&&p(F,B,L,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,b(F,O,L,B),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function h(F){return n.deleteVertexArray(F)}function d(F,O,L,B){let q=B.wireframe===!0,H=i[O.id];H===void 0&&(H={},i[O.id]=H);let D=F.isInstancedMesh===!0?F.id:0,V=H[D];V===void 0&&(V={},H[D]=V);let U=V[L.id];U===void 0&&(U={},V[L.id]=U);let Z=U[q];return Z===void 0&&(Z=u(l()),U[q]=Z),Z}function u(F){let O=[],L=[],B=[];for(let q=0;q<e;q++)O[q]=0,L[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:B,object:F,attributes:{},index:null}}function f(F,O,L,B){let q=r.attributes,H=O.attributes,D=0,V=L.getAttributes();for(let U in V)if(V[U].location>=0){let lt=q[U],bt=H[U];if(bt===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(bt=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(bt=F.instanceColor)),lt===void 0||lt.attribute!==bt||bt&&lt.data!==bt.data)return!0;D++}return r.attributesNum!==D||r.index!==B}function p(F,O,L,B){let q={},H=O.attributes,D=0,V=L.getAttributes();for(let U in V)if(V[U].location>=0){let lt=H[U];lt===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(lt=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(lt=F.instanceColor));let bt={};bt.attribute=lt,lt&&lt.data&&(bt.data=lt.data),q[U]=bt,D++}r.attributes=q,r.attributesNum=D,r.index=B}function v(){let F=r.newAttributes;for(let O=0,L=F.length;O<L;O++)F[O]=0}function g(F){m(F,0)}function m(F,O){let L=r.newAttributes,B=r.enabledAttributes,q=r.attributeDivisors;L[F]=1,B[F]===0&&(n.enableVertexAttribArray(F),B[F]=1),q[F]!==O&&(n.vertexAttribDivisor(F,O),q[F]=O)}function _(){let F=r.newAttributes,O=r.enabledAttributes;for(let L=0,B=O.length;L<B;L++)O[L]!==F[L]&&(n.disableVertexAttribArray(L),O[L]=0)}function S(F,O,L,B,q,H,D){D===!0?n.vertexAttribIPointer(F,O,L,q,H):n.vertexAttribPointer(F,O,L,B,q,H)}function b(F,O,L,B){v();let q=B.attributes,H=L.getAttributes(),D=O.defaultAttributeValues;for(let V in H){let U=H[V];if(U.location>=0){let Z=q[V];if(Z===void 0&&(V==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),V==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor)),Z!==void 0){let lt=Z.normalized,bt=Z.itemSize,Pt=t.get(Z);if(Pt===void 0)continue;let J=Pt.buffer,it=Pt.type,ot=Pt.bytesPerElement,ct=it===n.INT||it===n.UNSIGNED_INT||Z.gpuType===Zo;if(Z.isInterleavedBufferAttribute){let nt=Z.data,Bt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,oe=Z.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let Nt=0;Nt<U.locationSize;Nt++)m(U.location+Nt,nt.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Nt=0;Nt<U.locationSize;Nt++)g(U.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Nt=0;Nt<U.locationSize;Nt++)S(U.location+Nt,bt/U.locationSize,it,lt,Bt*ot,(oe+bt/U.locationSize*Nt)*ot,ct)}else{if(Z.isInstancedBufferAttribute){for(let nt=0;nt<U.locationSize;nt++)m(U.location+nt,Z.meshPerAttribute);F.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let nt=0;nt<U.locationSize;nt++)g(U.location+nt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let nt=0;nt<U.locationSize;nt++)S(U.location+nt,bt/U.locationSize,it,lt,bt*ot,bt/U.locationSize*nt*ot,ct)}}else if(D!==void 0){let lt=D[V];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(U.location,lt);break;case 3:n.vertexAttrib3fv(U.location,lt);break;case 4:n.vertexAttrib4fv(U.location,lt);break;default:n.vertexAttrib1fv(U.location,lt)}}}}_()}function A(){P();for(let F in i){let O=i[F];for(let L in O){let B=O[L];for(let q in B){let H=B[q];for(let D in H)h(H[D].object),delete H[D];delete B[q]}}delete i[F]}}function w(F){if(i[F.id]===void 0)return;let O=i[F.id];for(let L in O){let B=O[L];for(let q in B){let H=B[q];for(let D in H)h(H[D].object),delete H[D];delete B[q]}}delete i[F.id]}function x(F){for(let O in i){let L=i[O];for(let B in L){let q=L[B];if(q[F.id]===void 0)continue;let H=q[F.id];for(let D in H)h(H[D].object),delete H[D];delete q[F.id]}}}function T(F){for(let O in i){let L=i[O],B=F.isInstancedMesh===!0?F.id:0,q=L[B];if(q!==void 0){for(let H in q){let D=q[H];for(let V in D)h(D[V].object),delete D[V];delete q[H]}delete L[B],Object.keys(L).length===0&&delete i[O]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Xx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Bi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===Qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==bi&&x!==Si&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ut("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:b,maxSamples:A,samples:w}}function $x(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Ji,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,S=_*4,b=m.clippingState||null;l.value=b,b=h(p,u,S,f);for(let A=0;A!==S;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,p!==!0||g===null){let m=f+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,b=f;S!==v;++S,b+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Pf=256,Zx=3,Jx=20,Kf=256,jf=16,Kx=3,jx=new k,Qx=new wt,mr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ul(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=jx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Qx));let g=new ur(i,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pf,ya(t))}_fromTexture(t,e){t.mapping===Fn||t.mapping===es?this._setSize(t.image.length===0?Pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Fl(t,!1,!1),i=Math.log2(t)-Zx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tv(),this._integrationMaterial=ev());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Kx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function tv(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function ev(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function iv(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jx}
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
	`)}function nv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===da||f===fa)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Sa(p.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===da||f===fa,v=f===Fn||f===es;if(p||v){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new mr(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new mr(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===da?u.mapping=Fn:f===fa&&(u.mapping=es),u}function l(u){let f=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function sv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&cn("WebGLRenderer: "+i+" extension not supported."),s}}}function rv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],n.ARRAY_BUFFER)}function d(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.count:g.count-1,S=g.count>=65535?$r:Yr,b=new S(Math.ceil(_/3)*6,1),A=b.array;if(v!==null){let x=v.array;m=v.version;for(let T=0,P=0;T<_;T+=3){let C=x[T+0],F=x[T+1],O=x[T+2];A[P++]=C,A[P++]=F,A[P++]=F,A[P++]=O,A[P++]=O,A[P++]=C}}else{m=g.version;for(let x=0,T=0;x<_;x+=3){let P=x+0,C=x+1,F=x+2;A[T++]=P,A[T++]=C,A[T++]=C,A[T++]=F,A[T++]=F,A[T++]=P}}b.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,b)}function u(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function av(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g];e.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ov(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function lv(n,t,e){let i=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),v===!0&&(S=3);let b=o.attributes.position.count*S,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*A*4*d),x=new Gr(w,b,A,d);x.type=Si,x.needsUpdate=!0;let T=S*4;for(let C=0;C<d;C++){let F=g[C],O=m[C],L=_[C],B=b*A*4*C;for(let q=0;q<F.count;q++){let H=q*T;f===!0&&(s.fromBufferAttribute(F,q),w[B+H+0]=s.x,w[B+H+1]=s.y,w[B+H+2]=s.z,w[B+H+3]=0),p===!0&&(s.fromBufferAttribute(O,q),w[B+H+4]=s.x,w[B+H+5]=s.y,w[B+H+6]=s.z,w[B+H+7]=0),v===!0&&(s.fromBufferAttribute(L,q),w[B+H+8]=s.x,w[B+H+9]=s.y,w[B+H+10]=s.z,w[B+H+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Kt(b,A)},i.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function cv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var hv={[_h]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[Mh]:"CINEON_TONE_MAPPING",[ua]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[wh]:"NEUTRAL_TONE_MAPPING",[bh]:"CUSTOM_TONE_MAPPING"};function uv(n,t,e,i,s,r){let a=new gi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Fe;h.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Be([0,2,0,0,2,0],2));let d=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new le(h,d),f=new la(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,S=[],b=!1,A=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let T=0;T<S.length;T++){let P=S[T];P.setSize&&P.setSize(w,x)}},this.setEffects=function(w){S=w,b=S.length>0&&S[0].isRenderPass===!0;let x=a.width,T=a.height;S.length>0&&o===null&&(o=new gi(x,T,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),l=new gi(x,T,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new Dn(x,T),r===!0&&(c.format=pn,c.type=Ss)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<S.length;C++){let F=S[C];F.setSize&&F.setSize(x,T),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===fn&&S.length===0)return!1;if(_=x,x!==null){let T=x.width,P=x.height;(a.width!==T||a.height!==P)&&this.setSize(T,P)}return b===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=fn,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=m,g=!0;let x=performance.now(),T=(x-A)/1e3;A=x;let P=a,C=o;for(let F=0;F<S.length;F++){let O=S[F];O.enabled!==!1&&(O.render(w,C,P,T),O.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,d.defines={},re.getTransfer(p)===me&&(d.defines.SRGB_TRANSFER="");let F=hv[v];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(_),w.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Qf=new mi,tp=new Dn(1,1),ep=new Qr(1),ip=new Gr,np=new Po,sp=new jr,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function zl(n,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function dv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Ff.set(i),n.uniformMatrix2fv(this.addr,!1,Ff),Je(e,i)}}function xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Uf.set(i),n.uniformMatrix3fv(this.addr,!1,Uf),Je(e,i)}}function vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;Nf.set(i),n.uniformMatrix4fv(this.addr,!1,Nf),Je(e,i)}}function _v(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function Mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function Sv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function Bl(n){return n.version===0&&(n.compareFunction=Uh,n.needsUpdate=!0),n}function Av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bl(tp):r=Qf,e.setTexture2D(t||r,s)}function Rv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||np,s)}function Cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bl(ep):r=sp,e.setTextureCube(t||r,s)}function Iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ip,s)}function Pv(n){switch(n){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return vv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return wv;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Lv(n,t){n.uniform1fv(this.addr,t)}function Dv(n,t){let e=xr(t,this.size,2);n.uniform2fv(this.addr,e)}function Nv(n,t){let e=xr(t,this.size,3);n.uniform3fv(this.addr,e)}function Uv(n,t){let e=xr(t,this.size,4);n.uniform4fv(this.addr,e)}function Fv(n,t){let e=xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ov(n,t){let e=xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zv(n,t){let e=xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Bv(n,t){n.uniform1iv(this.addr,t)}function kv(n,t){n.uniform2iv(this.addr,t)}function Hv(n,t){n.uniform3iv(this.addr,t)}function Vv(n,t){n.uniform4iv(this.addr,t)}function Gv(n,t){n.uniform1uiv(this.addr,t)}function Wv(n,t){n.uniform2uiv(this.addr,t)}function qv(n,t){n.uniform3uiv(this.addr,t)}function Xv(n,t){n.uniform4uiv(this.addr,t)}function Yv(n,t,e){let i=this.cache,s=t.length,r=zl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bl(tp):a=Qf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $v(n,t,e){let i=this.cache,s=t.length,r=zl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||np,r[a])}function Zv(n,t,e){let i=this.cache,s=t.length,r=zl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bl(ep):a=sp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Jv(n,t,e){let i=this.cache,s=t.length,r=zl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ip,r[a])}function Kv(n){switch(n){case 5126:return Lv;case 35664:return Dv;case 35665:return Nv;case 35666:return Uv;case 35674:return Fv;case 35675:return Ov;case 35676:return zv;case 5124:case 35670:return Bv;case 35667:case 35671:return kv;case 35668:case 35672:return Hv;case 35669:case 35673:return Vv;case 5125:return Gv;case 36294:return Wv;case 36295:return qv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return Jv}}var Yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pv(e.type)}},$h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kv(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function Of(n,t){n.seq.push(t),n.map[t.id]=t}function jv(n,t,e){let i=n.name,s=i.length;for(Wh.lastIndex=0;;){let r=Wh.exec(i),a=Wh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Of(e,c===void 0?new Yh(o,n,t):new $h(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new Zh(o),Of(e,d)),e=d}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function zf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Qv=37297,t_=0;function e_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Bf=new Wt;function i_(n){re._getMatrix(Bf,re.workingColorSpace,n);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case Vr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+e_(n.getShaderSource(t),o)}else return r}function n_(n,t){let e=i_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s_={[_h]:"Linear",[yh]:"Reinhard",[Mh]:"Cineon",[ua]:"ACESFilmic",[Sh]:"AgX",[wh]:"Neutral",[bh]:"Custom"};function r_(n,t){let e=s_[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new k;function a_(){re.getLuminanceCoefficients(Nl);let n=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function l_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ba(n){return n!==""}function Hf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(h_,u_)}function u_(n,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(n){return n.replace(d_,f_)}function f_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var p_={[ha]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function m_(n){return p_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g_={[es]:"ENVMAP_MODE_REFRACTION"};function x_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":g_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v_={[vh]:"ENVMAP_BLENDING_MULTIPLY",[rf]:"ENVMAP_BLENDING_MIX",[af]:"ENVMAP_BLENDING_ADD"};function __(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":v_[n.combine]||"ENVMAP_BLENDING_NONE"}function y_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=m_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x_(e),d=__(e),u=o_(e),f=l_(r),p=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ba).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ba).join(`
`),g.length>0&&(g+=`
`)):(v=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),g=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fn?"#define TONE_MAPPING":"",e.toneMapping!==fn?jt.tonemapping_pars_fragment:"",e.toneMapping!==fn?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),a_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),a=Jh(a),a=Hf(a,e),a=Vf(a,e),o=Jh(o),o=Hf(o,e),o=Vf(o,e),a=Gf(a),o=Gf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,S=m+g+o,b=zf(s,s.VERTEX_SHADER,_),A=zf(s,s.FRAGMENT_SHADER,S);s.attachShader(p,b),s.attachShader(p,A),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(C){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(b)||"",L=s.getShaderInfoLog(A)||"",B=F.trim(),q=O.trim(),H=L.trim(),D=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,A);else{let U=kf(s,b,"vertex"),Z=kf(s,A,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+U+`
`+Z)}else B!==""?Ut("WebGLProgram: Program Info Log:",B):(q===""||H==="")&&(V=!1);V&&(C.diagnostics={runnable:D,programLog:B,vertexShader:{log:q,prefix:v},fragmentShader:{log:H,prefix:g}})}s.deleteShader(b),s.deleteShader(A),x=new pr(s,p),T=c_(s,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Qv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=A,this}var M_=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jh(t),e.set(t,i)),i}},jh=class{constructor(t){this.id=M_++,this.code=t,this.usedTimes=0}};function b_(n){return n===is||n===va||n===_a}function S_(n,t,e,i,s,r){let a=new Wr,o=new Kh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,P,C,F,O){let L=C.fog,B=F.geometry,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=t.get(x.envMap||q,H),V=u[x.type],U=i.precision;x.precision!==null&&(U=i.getMaxPrecision(x.precision),U!==x.precision&&Ut("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));let Z=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,lt=Z!==void 0?Z.length:0,bt=0;B.morphAttributes.position!==void 0&&(bt=1),B.morphAttributes.normal!==void 0&&(bt=2),B.morphAttributes.color!==void 0&&(bt=3);let Pt,J,it,ot;if(V){let _t=gn[V];Pt=_t.vertexShader,J=_t.fragmentShader}else{Pt=x.vertexShader,J=x.fragmentShader;let _t=o.getVertexShaderStage(x),Jt=o.getFragmentShaderStage(x);o.update(x,_t,Jt),it=_t.id,ot=Jt.id}let ct=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),Bt=F.isInstancedMesh===!0,oe=F.isBatchedMesh===!0,Nt=!!x.map,ue=!!x.matcap,ve=!!D,$t=ve&&D.isPMREMTexture===!0,Lt=!!x.aoMap,kt=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,te=!!x.normalMap,Te=!!x.displacementMap,xe=!!x.emissiveMap,We=!!x.metalnessMap,ke=!!x.roughnessMap,si=x.anisotropy>0,z=x.clearcoat>0,Ui=x.diffuseRoughness>0,Ee=x.dispersion>0,Ae=x.retroreflectivity>0,ft=x.iridescence>0,qe=x.sheen>0,Ft=x.transmission>0,qt=si&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,y=z&&!!x.clearcoatNormalMap,G=z&&!!x.clearcoatRoughnessMap,st=Ui&&!!x.diffuseRoughnessMap,tt=ft&&!!x.iridescenceMap,ut=ft&&!!x.iridescenceThicknessMap,pt=qe&&!!x.sheenColorMap,j=qe&&!!x.sheenRoughnessMap,Q=!!x.specularMap,dt=!!x.specularColorMap,Tt=!!x.specularIntensityMap,I=Ft&&!!x.transmissionMap,K=Ft&&!!x.thicknessMap,rt=!!x.gradientMap,ht=!!x.alphaMap,xt=x.alphaTest>0,vt=!!x.alphaHash,Ot=!!x.extensions,at=fn;x.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(at=n.toneMapping);let Zt=$t?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,It={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Pt,fragmentShader:J,defines:x.defines,customVertexShaderID:it,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:oe,batchingColor:oe&&F._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&F.instanceColor!==null,instancingMorph:Bt&&F.morphTexture!==null,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Nt,matcap:ue,envMap:ve,envMapMode:ve&&D.mapping,envMapPMREM:$t,envMapMaxLod:$t?Zt.length-1:null,envMapSize:$t?Zt[0].width:null,aoMap:Lt,lightMap:kt,bumpMap:Xt,normalMap:te,displacementMap:Te,emissiveMap:xe,normalMapObjectSpace:te&&x.normalMapType===hf,normalMapTangentSpace:te&&x.normalMapType===Ll,packedNormalMap:te&&x.normalMapType===Ll&&b_(x.normalMap.format),metalnessMap:We,roughnessMap:ke,anisotropy:si,anisotropyMap:qt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Ui,diffuseRoughnessMap:st,dispersion:Ee,retroreflection:Ae,iridescence:ft,iridescenceMap:tt,iridescenceThicknessMap:ut,sheen:qe,sheenColorMap:pt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:dt,specularIntensityMap:Tt,transmission:Ft,transmissionMap:I,thicknessMap:K,gradientMap:rt,opaque:x.transparent===!1&&x.blending===ts&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:xt,alphaHash:vt,combine:x.combine,mapUv:Nt&&f(x.map.channel),aoMapUv:Lt&&f(x.aoMap.channel),lightMapUv:kt&&f(x.lightMap.channel),bumpMapUv:Xt&&f(x.bumpMap.channel),normalMapUv:te&&f(x.normalMap.channel),displacementMapUv:Te&&f(x.displacementMap.channel),emissiveMapUv:xe&&f(x.emissiveMap.channel),metalnessMapUv:We&&f(x.metalnessMap.channel),roughnessMapUv:ke&&f(x.roughnessMap.channel),anisotropyMapUv:qt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:Q&&f(x.specularMap.channel),specularColorMapUv:dt&&f(x.specularColorMap.channel),specularIntensityMapUv:Tt&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:K&&f(x.thicknessMap.channel),alphaMapUv:ht&&f(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(te||si),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(Nt||ht),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:nt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:bt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:Nt&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===me,decodeVideoTextureEmissive:xe&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Mi,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ot&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&x.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(T,x),m(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function m(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let T=u[x.type],P;if(T){let C=gn[T];P=Tf.clone(C.uniforms)}else P=x.uniforms;return P}function S(x,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new y_(n,T,x,s),c.push(P),h.set(T,P)),P}function b(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:w}}function w_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function T_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function qf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,g,m){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},n[t]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function l(u,f,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let S=o(u,f,p,v,g,m);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(u,f,p,v,g,m){let _=o(u,f,p,v,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,f){e.length>1&&e.sort(u||T_),i.length>1&&i.sort(f||qf),s.length>1&&s.sort(f||qf)}function d(){for(let u=t,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function E_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Xf,n.set(i,[a])):s>=r.length?(a=new Xf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function A_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new wt};break;case"SpotLight":e={position:new k,direction:new k,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function R_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var C_=0;function I_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function P_(n){let t=new A_,e=R_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Gt,a=new Gt;function o(c){let h=0,d=0,u=0,f=0,p=0,v=0,g=0,m=0,_=0,S=0,b=0,A=0,w=0,x=0,T=0,P=0;c.sort(I_);for(let F=0,O=c.length;F<O;F++){let L=c[F],B=L.color,q=L.intensity,H=L.distance,D=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===is?D=L.shadow.map.texture:D=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=B.r*q,d+=B.g*q,u+=B.b*q;else if(L.isSunLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,Z=e.get(L);Z.shadowIntensity=U.intensity,Z.shadowBias=U.bias,Z.shadowNormalBias=U.normalBias,Z.shadowRadius=U.radius,Z.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[p]=Z,i.sunShadowMap[p]=D;let lt=U.getViewportCount();for(let bt=0;bt<lt;bt++)i.sunShadowMatrix[v+bt]=U.getMatrix(bt),i.sunShadowCascade[v+bt]=U._cascadeData[bt];v+=lt,p++}i.sun[f]=V,f++}else if(L.isDirectionalLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,Z=e.get(L);Z.shadowIntensity=U.intensity,Z.shadowBias=U.bias,Z.shadowNormalBias=U.normalBias,Z.shadowRadius=U.radius,Z.shadowMapSize=U.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=D,i.directionalShadowMatrix[g]=L.shadow.matrix,A++}i.directional[g]=V,g++}else if(L.isSpotLight){let V=t.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(B).multiplyScalar(q),V.distance=H,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,i.spot[_]=V;let U=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,U.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[_]=U.matrix,L.castShadow){let Z=e.get(L);Z.shadowIntensity=U.intensity,Z.shadowBias=U.bias,Z.shadowNormalBias=U.normalBias,Z.shadowRadius=U.radius,Z.shadowMapSize=U.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=D,x++}_++}else if(L.isRectAreaLight){let V=t.get(L);V.color.copy(B).multiplyScalar(q),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),i.rectArea[S]=V,S++}else if(L.isPointLight){let V=t.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let U=L.shadow,Z=e.get(L);Z.shadowIntensity=U.intensity,Z.shadowBias=U.bias,Z.shadowNormalBias=U.normalBias,Z.shadowRadius=U.radius,Z.shadowMapSize=U.mapSize,Z.shadowCameraNear=U.camera.near,Z.shadowCameraFar=U.camera.far,i.pointShadow[m]=Z,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=L.shadow.matrix,w++}i.point[m]=V,m++}else if(L.isHemisphereLight){let V=t.get(L);V.skyColor.copy(L.color).multiplyScalar(q),V.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[b]=V,b++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==S||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==A||C.numPointShadows!==w||C.numSpotShadows!==x||C.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=S,i.point.length=m,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=g,C.pointLength=m,C.spotLength=_,C.rectAreaLength=S,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=A,C.numPointShadows=w,C.numSpotShadows=x,C.numSpotMaps=T,i.version=C_++)}function l(c,h){let d=0,u=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let b=c[_];if(b.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(b.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let A=i.rectArea[v];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Yf(n){let t=new P_(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function L_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yf(n),t.set(s,[o])):r>=a.length?(o=new Yf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`,U_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],F_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],$f=new Gt,Ma=new k,qh=new k;function O_(n,t,e){let i=new dn,s=new Kt,r=new Kt,a=new de,o=new Uo,l=new Fo,c={},h=e.maxTextureSize,d={[Qn]:$e,[$e]:Qn,[Mi]:Mi},u=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:D_,fragmentShader:N_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new le(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let m=this.type;this.render=function(w,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Bd&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ha);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),O=n.state;O.setBlending(_s),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(q=>q.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,q=w.length;B<q;B++){let H=w[B],D=H.shadow;if(D===void 0){Ut("WebGLShadowMap:",H,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let V=D.getFrameExtents();s.multiply(V),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,D.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=U,D.map===null||L===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===dr){if(H.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new gi(s.x,s.y,{format:is,type:Qi,minFilter:ei,magFilter:ei,generateMipmaps:!1}),D.map.texture.name=H.name+".shadowMap",D.map.depthTexture=new Dn(s.x,s.y,Si),D.map.depthTexture.name=H.name+".shadowMapDepth",D.map.depthTexture.format=hn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Pe,D.map.depthTexture.magFilter=Pe}else H.isPointLight?(D.map=new Sa(s.x),D.map.depthTexture=new Qr(s.x,ji)):(D.map=new gi(s.x,s.y),D.map.depthTexture=new Dn(s.x,s.y,ji)),D.map.depthTexture.name=H.name+".shadowMap",D.map.depthTexture.format=hn,this.type===ha?(D.map.depthTexture.compareFunction=U?Nh:Dh,D.map.depthTexture.minFilter=ei,D.map.depthTexture.magFilter=ei):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Pe,D.map.depthTexture.magFilter=Pe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let Z=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();H.isPointLight!==!0&&D.updateMatrices(H,T);let lt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:T.layers;for(let bt=0;bt<Z;bt++){let Pt=D.getCamera(bt);if(H.isPointLight){let J=D.camera,it=D.matrix,ot=H.distance||J.far;ot!==J.far&&(J.far=ot,J.updateProjectionMatrix()),Ma.setFromMatrixPosition(H.matrixWorld),J.position.copy(Ma),qh.copy(J.position),qh.add(U_[bt]),J.up.copy(F_[bt]),J.lookAt(qh),J.updateMatrixWorld(),it.makeTranslation(-Ma.x,-Ma.y,-Ma.z),$f.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),D._frustum.setFromProjectionMatrix($f,J.coordinateSystem,J.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(D.map),n.clear());let J=D.getViewport(bt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(a)}i=D.getFrustum(bt),b(x,T,Pt,H,lt,this.type)}D.isPointLightShadow!==!0&&this.type===dr&&_(D,T),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(P,C,F)};function _(w,x){let T=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new gi(s.x,s.y,{format:is,type:Qi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(x,null,T,u,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(x,null,T,f,v,null)}function S(w,x,T,P){let C=null,F=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)C=F;else if(C=T.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=C.uuid,L=x.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let q=B[L];q===void 0&&(q=C.clone(),B[L]=q,x.addEventListener("dispose",A)),C=q}if(C.visible=x.visible,C.wireframe=x.wireframe,P===dr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=n.properties.get(C);O.light=T}return C}function b(w,x,T,P,C,F){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===dr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let B=t.update(w),q=w.material;if(Array.isArray(q)){let H=B.groups;for(let D=0,V=H.length;D<V;D++){let U=H[D],Z=q[U.materialIndex];if(Z&&Z.visible){let lt=S(w,Z,P,F);w.onBeforeShadow(n,w,x,T,B,lt,U),n.renderBufferDirect(T,null,B,lt,w,U),w.onAfterShadow(n,w,x,T,B,lt,U)}}}else if(q.visible){let H=S(w,q,P,F);w.onBeforeShadow(n,w,x,T,B,H,null),n.renderBufferDirect(T,null,B,H,w,null),w.onAfterShadow(n,w,x,T,B,H,null)}}let L=w.children;for(let B=0,q=L.length;B<q;B++)b(L[B],x,T,P,C,F)}function A(w){w.target.removeEventListener("dispose",A);for(let T in c){let P=c[T],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function z_(n,t){function e(){let I=!1,K=new de,rt=null,ht=new de(0,0,0,0);return{setMask:function(xt){rt!==xt&&!I&&(n.colorMask(xt,xt,xt,xt),rt=xt)},setLocked:function(xt){I=xt},setClear:function(xt,vt,Ot,at,Zt){Zt===!0&&(xt*=at,vt*=at,Ot*=at),K.set(xt,vt,Ot,at),ht.equals(K)===!1&&(n.clearColor(xt,vt,Ot,at),ht.copy(K))},reset:function(){I=!1,rt=null,ht.set(-1,0,0,0)}}}function i(){let I=!1,K=!1,rt=null,ht=null,xt=null;return{setReversed:function(vt){if(K!==vt){let Ot=t.get("EXT_clip_control");vt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),K=vt;let at=xt;xt=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(vt){vt?nt(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(vt){rt!==vt&&!I&&(n.depthMask(vt),rt=vt)},setFunc:function(vt){if(K&&(vt=Mf[vt]),ht!==vt){switch(vt){case yo:n.depthFunc(n.NEVER);break;case Mo:n.depthFunc(n.ALWAYS);break;case bo:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case So:n.depthFunc(n.EQUAL);break;case wo:n.depthFunc(n.GEQUAL);break;case To:n.depthFunc(n.GREATER);break;case Eo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=vt}},setLocked:function(vt){I=vt},setClear:function(vt){xt!==vt&&(xt=vt,K&&(vt=1-vt),n.clearDepth(vt))},reset:function(){I=!1,rt=null,ht=null,xt=null,K=!1}}}function s(){let I=!1,K=null,rt=null,ht=null,xt=null,vt=null,Ot=null,at=null,Zt=null;return{setTest:function(It){I||(It?nt(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(It){K!==It&&!I&&(n.stencilMask(It),K=It)},setFunc:function(It,_t,Jt){(rt!==It||ht!==_t||xt!==Jt)&&(n.stencilFunc(It,_t,Jt),rt=It,ht=_t,xt=Jt)},setOp:function(It,_t,Jt){(vt!==It||Ot!==_t||at!==Jt)&&(n.stencilOp(It,_t,Jt),vt=It,Ot=_t,at=Jt)},setLocked:function(It){I=It},setClear:function(It){Zt!==It&&(n.clearStencil(It),Zt=It)},reset:function(){I=!1,K=null,rt=null,ht=null,xt=null,vt=null,Ot=null,at=null,Zt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,S=null,b=null,A=null,w=null,x=null,T=new wt(0,0,0),P=0,C=!1,F=null,O=null,L=null,B=null,q=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,V=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=V>=1):U.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=V>=2);let Z=null,lt={},bt=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),J=new de().fromArray(bt),it=new de().fromArray(Pt);function ot(I,K,rt,ht){let xt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(I,vt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<rt;Ot++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(K+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return vt}let ct={};ct[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),ct[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ct[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(n.DEPTH_TEST),a.setFunc(Ks),te(!1),Te(fh),nt(n.CULL_FACE),kt(_s);function nt(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Bt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function oe(I,K){return I===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===K&&u[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),u[n.DRAW_FRAMEBUFFER]=K,u[n.READ_FRAMEBUFFER]=K,!0):u[I]===K?!1:(n.bindFramebuffer(I,K),u[I]=K,!0)}function Nt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),u[I]||null}function ue(I,K){let rt=p,ht=!1;if(I){rt=f.get(K),rt===void 0&&(rt=[],f.set(K,rt));let xt=I.textures;if(rt.length!==xt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Ot=xt.length;vt<Ot;vt++)rt[vt]=n.COLOR_ATTACHMENT0+vt;rt.length=xt.length,ht=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,ht=!0);ht&&n.drawBuffers(rt)}function ve(I){return v!==I?(n.useProgram(I),v=I,!0):!1}let $t={[Ms]:n.FUNC_ADD,[Hd]:n.FUNC_SUBTRACT,[Vd]:n.FUNC_REVERSE_SUBTRACT};$t[Gd]=n.MIN,$t[Wd]=n.MAX;let Lt={[qd]:n.ZERO,[Xd]:n.ONE,[Yd]:n.SRC_COLOR,[gh]:n.SRC_ALPHA,[Qd]:n.SRC_ALPHA_SATURATE,[Kd]:n.DST_COLOR,[Zd]:n.DST_ALPHA,[$d]:n.ONE_MINUS_SRC_COLOR,[xh]:n.ONE_MINUS_SRC_ALPHA,[jd]:n.ONE_MINUS_DST_COLOR,[Jd]:n.ONE_MINUS_DST_ALPHA,[tf]:n.CONSTANT_COLOR,[ef]:n.ONE_MINUS_CONSTANT_COLOR,[nf]:n.CONSTANT_ALPHA,[sf]:n.ONE_MINUS_CONSTANT_ALPHA};function kt(I,K,rt,ht,xt,vt,Ot,at,Zt,It){if(I===_s){g===!0&&(Bt(n.BLEND),g=!1);return}if(g===!1&&(nt(n.BLEND),g=!0),I!==kd){if(I!==m||It!==C){if((_!==Ms||A!==Ms)&&(n.blendEquation(n.FUNC_ADD),_=Ms,A=Ms),It)switch(I){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ys:n.blendFunc(n.ONE,n.ONE);break;case ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",I);break}else switch(I){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ph:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mh:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",I);break}S=null,b=null,w=null,x=null,T.set(0,0,0),P=0,m=I,C=It}return}xt=xt||K,vt=vt||rt,Ot=Ot||ht,(K!==_||xt!==A)&&(n.blendEquationSeparate($t[K],$t[xt]),_=K,A=xt),(rt!==S||ht!==b||vt!==w||Ot!==x)&&(n.blendFuncSeparate(Lt[rt],Lt[ht],Lt[vt],Lt[Ot]),S=rt,b=ht,w=vt,x=Ot),(at.equals(T)===!1||Zt!==P)&&(n.blendColor(at.r,at.g,at.b,Zt),T.copy(at),P=Zt),m=I,C=!1}function Xt(I,K){I.side===Mi?Bt(n.CULL_FACE):nt(n.CULL_FACE);let rt=I.side===$e;K&&(rt=!rt),te(rt),I.blending===ts&&I.transparent===!1?kt(_s):kt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ht=I.stencilWrite;o.setTest(ht),ht&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),We(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(I){F!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),F=I)}function Te(I){I!==Od?(nt(n.CULL_FACE),I!==O&&(I===fh?n.cullFace(n.BACK):I===zd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),O=I}function xe(I){I!==L&&(D&&n.lineWidth(I),L=I)}function We(I,K,rt){I?(nt(n.POLYGON_OFFSET_FILL),(B!==K||q!==rt)&&(B=K,q=rt,a.getReversed()&&(K=-K,rt=-rt),n.polygonOffset(K,rt))):Bt(n.POLYGON_OFFSET_FILL)}function ke(I){I?nt(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function si(I){I===void 0&&(I=n.TEXTURE0+H-1),Z!==I&&(n.activeTexture(I),Z=I)}function z(I,K,rt){rt===void 0&&(Z===null?rt=n.TEXTURE0+H-1:rt=Z);let ht=lt[rt];ht===void 0&&(ht={type:void 0,texture:void 0},lt[rt]=ht),(ht.type!==I||ht.texture!==K)&&(Z!==rt&&(n.activeTexture(rt),Z=rt),n.bindTexture(I,K||ct[I]),ht.type=I,ht.texture=K)}function Ui(){let I=lt[Z];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ee(){try{n.compressedTexImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ae(){try{n.compressedTexImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function ft(){try{n.texSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function qe(){try{n.texSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function Ft(){try{n.compressedTexSubImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function R(){try{n.texStorage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function y(){try{n.texStorage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function G(){try{n.texImage2D(...arguments)}catch(I){zt("WebGLState:",I)}}function st(){try{n.texImage3D(...arguments)}catch(I){zt("WebGLState:",I)}}function tt(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function ut(I,K){d[I]!==K&&(n.pixelStorei(I,K),d[I]=K)}function pt(I){J.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function j(I){it.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),it.copy(I))}function Q(I,K){let rt=c.get(K);rt===void 0&&(rt=new WeakMap,c.set(K,rt));let ht=rt.get(I);ht===void 0&&(ht=n.getUniformBlockIndex(K,I.name),n.uniformBlockBinding(K,ht,ht),rt.set(I,ht))}function dt(I,K,rt){let xt=c.get(K).get(I);l[xt]!==rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,rt),l[xt]=rt)}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,lt={},u={},l={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,S=null,b=null,A=null,w=null,x=null,T=new wt(0,0,0),P=0,C=!1,F=null,O=null,L=null,B=null,q=null,J.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:Bt,bindFramebuffer:oe,getBoundFramebuffer:Nt,drawBuffers:ue,useProgram:ve,setBlending:kt,setMaterial:Xt,setFlipSided:te,setCullFace:Te,setLineWidth:xe,setPolygonOffset:We,setScissorTest:ke,activeTexture:si,bindTexture:z,unbindTexture:Ui,compressedTexImage2D:Ee,compressedTexImage3D:Ae,texImage2D:G,texImage3D:st,pixelStorei:ut,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:y,texSubImage2D:ft,texSubImage3D:qe,compressedTexSubImage2D:Ft,compressedTexSubImage3D:qt,scissor:pt,viewport:j,reset:Tt}}function B_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return g?new OffscreenCanvas(R,y):tr("canvas")}function _(R,y,G){let st=1,tt=qt(R);if((tt.width>G||tt.height>G)&&(st=G/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(st*tt.width),pt=Math.floor(st*tt.height);u===void 0&&(u=m(ut,pt));let j=y?m(ut,pt):u;return j.width=ut,j.height=pt,j.getContext("2d").drawImage(R,0,0,ut,pt),Ut("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ut+"x"+pt+")."),j}else return"data"in R&&Ut("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),R;return R}function S(R){return R.type===Si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(R,y,G,st,tt,ut=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;st&&(pt=t.get("EXT_texture_norm16"),pt||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8),G===n.UNSIGNED_SHORT&&pt&&(j=pt.R16_EXT),G===n.SHORT&&pt&&(j=pt.R16_SNORM_EXT)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),y===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8),G===n.UNSIGNED_SHORT&&pt&&(j=pt.RG16_EXT),G===n.SHORT&&pt&&(j=pt.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_SHORT&&pt&&(j=pt.RGB16_EXT),G===n.SHORT&&pt&&(j=pt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),y===n.RGBA){let Q=ut?Vr:re.getTransfer(tt);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=Q===me?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&pt&&(j=pt.RGBA16_EXT),G===n.SHORT&&pt&&(j=pt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(R,y){let G;return R?y===null||y===ji||y===Ss?G=n.DEPTH24_STENCIL8:y===Si?G=n.DEPTH32F_STENCIL8:y===fr&&(G=n.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ji||y===Ss?G=n.DEPTH_COMPONENT24:y===Si?G=n.DEPTH_COMPONENT32F:y===fr&&(G=n.DEPTH_COMPONENT16),G}function T(R,y){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pe&&R.minFilter!==ei?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function P(R){let y=new WeakRef(R);i.get(R).__ref=y,p.add(y),v.register(R,y,y)}function C(R){let y=i.get(R).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function F(R){L(R.target)}function O(R){B(R.target)}function L(R){R.removeEventListener("dispose",F),C(R),H(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function B(R){R.removeEventListener("dispose",O),C(R),V(R)}function q(){for(let R of p){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?B(y):L(y))}p.clear(),d.clear()}function H(R){let y=i.get(R);if(y.__webglInit===void 0)return;let G=R.source,st=f.get(G);if(st){let tt=st[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&D(R),Object.keys(st).length===0&&f.delete(G)}i.remove(R)}function D(R){let y=i.get(R);n.deleteTexture(y.__webglTexture);let G=R.source,st=f.get(G);delete st[y.__cacheKey],a.memory.textures--}function V(R){let y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&L(G),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let ut=0;ut<y.__webglFramebuffer[tt].length;ut++)n.deleteFramebuffer(y.__webglFramebuffer[tt][ut]);else n.deleteFramebuffer(y.__webglFramebuffer[tt]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)n.deleteFramebuffer(y.__webglFramebuffer[tt]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)y.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[tt]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let st=R.textures;for(let tt=0,ut=st.length;tt<ut;tt++){let pt=i.get(st[tt]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(st[tt])}i.remove(R)}let U=0;function Z(){U=0}function lt(){return U}function bt(R){U=R}function Pt(){let R=U;return R>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,R}function J(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function it(R,y){let G=i.get(R);if(R.isVideoTexture&&qe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let st=R.image;if(st===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(G,R,y);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function ot(R,y){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){kt(G,R,y);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function ct(R,y){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){kt(G,R,y);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function nt(R,y){let G=i.get(R);if(R.version>0&&G.__version!==R.version){Xt(G,R,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let Bt={[js]:n.REPEAT,[ln]:n.CLAMP_TO_EDGE,[Ao]:n.MIRRORED_REPEAT},oe={[Pe]:n.NEAREST,[$o]:n.NEAREST_MIPMAP_NEAREST,[Eh]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[lf]:n.LINEAR_MIPMAP_NEAREST,[bs]:n.LINEAR_MIPMAP_LINEAR},Nt={[df]:n.NEVER,[Uh]:n.ALWAYS,[ff]:n.LESS,[Dh]:n.LEQUAL,[pf]:n.EQUAL,[Nh]:n.GEQUAL,[mf]:n.GREATER,[gf]:n.NOTEQUAL};function ue(R,y){let G=y.magFilter,st=y.minFilter;if(y.type===Si&&y.format!==hn&&y.format!==pn&&t.has("OES_texture_float_linear")===!1&&((G!==Pe||st!==Pe&&st!==$o)&&cn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Pe,st=st!==Pe&&st!==ei&&y.mipmaps.length>0?$o:Pe),n.texParameteri(R,n.TEXTURE_WRAP_S,Bt[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Bt[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Bt[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,oe[G]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,oe[st]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Nt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Pe||y.minFilter!==Eh&&y.minFilter!==bs||y.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ve(R,y){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",F),P(y));let st=y.source,tt=f.get(st);tt===void 0&&(tt={},f.set(st,tt));let ut=J(y);if(ut!==R.__cacheKey){tt[ut]===void 0&&(tt[ut]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),tt[ut].usedTimes++;let pt=tt[R.__cacheKey];pt!==void 0&&(tt[R.__cacheKey].usedTimes--,pt.usedTimes===0&&D(y)),R.__cacheKey=ut,R.__webglTexture=tt[ut].texture}return G}function $t(R,y,G){return Math.floor(Math.floor(R/G)/y)}function Lt(R,y,G,st){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,st,y.data);else{ut.sort((Tt,I)=>Tt.start-I.start);let pt=0;for(let Tt=1;Tt<ut.length;Tt++){let I=ut[pt],K=ut[Tt],rt=I.start+I.count,ht=$t(K.start,y.width,4),xt=$t(I.start,y.width,4);K.start<=rt+1&&ht===xt&&$t(K.start+K.count-1,y.width,4)===ht?I.count=Math.max(I.count,K.start+K.count-I.start):(++pt,ut[pt]=K)}ut.length=pt+1;let j=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Tt=0,I=ut.length;Tt<I;Tt++){let K=ut[Tt],rt=Math.floor(K.start/4),ht=Math.ceil(K.count/4),xt=rt%y.width,vt=Math.floor(rt/y.width),Ot=ht,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(n.TEXTURE_2D,0,xt,vt,Ot,at,G,st,y.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,j),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function kt(R,y,G){let st=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(st=n.TEXTURE_3D);let tt=ve(R,y),ut=y.source;e.bindTexture(st,R.__webglTexture,n.TEXTURE0+G);let pt=i.get(ut);if(ut.version!==pt.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let at=re.getPrimaries(re.workingColorSpace),Zt=y.colorSpace===tn?null:re.getPrimaries(y.colorSpace),It=y.colorSpace===tn||at===Zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=_(y.image,!1,s.maxTextureSize);Q=Ft(y,Q);let dt=r.convert(y.format,y.colorSpace),Tt=r.convert(y.type),I=w(y.internalFormat,dt,Tt,y.normalized,y.colorSpace,y.isVideoTexture);ue(st,y);let K,rt=y.mipmaps,ht=y.isVideoTexture!==!0,xt=pt.__version===void 0||tt===!0,vt=ut.dataReady,Ot=T(y,Q);if(y.isDepthTexture)I=x(y.format===pn,y.type),xt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,I,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,I,Q.width,Q.height,0,dt,Tt,null));else if(y.isDataTexture)if(rt.length>0){ht&&xt&&e.texStorage2D(n.TEXTURE_2D,Ot,I,rt[0].width,rt[0].height);for(let at=0,Zt=rt.length;at<Zt;at++)K=rt[at],ht?vt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,dt,Tt,K.data):e.texImage2D(n.TEXTURE_2D,at,I,K.width,K.height,0,dt,Tt,K.data);y.generateMipmaps=!1}else ht?(xt&&e.texStorage2D(n.TEXTURE_2D,Ot,I,Q.width,Q.height),vt&&Lt(y,Q,dt,Tt)):e.texImage2D(n.TEXTURE_2D,0,I,Q.width,Q.height,0,dt,Tt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ht&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,I,rt[0].width,rt[0].height,Q.depth);for(let at=0,Zt=rt.length;at<Zt;at++)if(K=rt[at],y.format!==Bi)if(dt!==null)if(ht){if(vt)if(y.layerUpdates.size>0){let It=Gh(K.width,K.height,y.format,y.type);for(let _t of y.layerUpdates){let Jt=K.data.subarray(_t*It/K.data.BYTES_PER_ELEMENT,(_t+1)*It/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,_t,K.width,K.height,1,dt,Jt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,dt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,I,K.width,K.height,Q.depth,0,K.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?vt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Q.depth,dt,Tt,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,I,K.width,K.height,Q.depth,0,dt,Tt,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ht&&xt&&e.texStorage2D(n.TEXTURE_2D,Ot,I,rt[0].width,rt[0].height);for(let at=0,Zt=rt.length;at<Zt;at++)K=rt[at],y.format!==Bi?dt!==null?ht?vt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,dt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,at,I,K.width,K.height,0,K.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?vt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,K.width,K.height,dt,Tt,K.data):e.texImage2D(n.TEXTURE_2D,at,I,K.width,K.height,0,dt,Tt,K.data)}else if(y.isDataArrayTexture)if(ht){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,I,Q.width,Q.height,Q.depth),vt)if(y.layerUpdates.size>0){let at=Gh(Q.width,Q.height,y.format,y.type);for(let Zt of y.layerUpdates){let It=Q.data.subarray(Zt*at/Q.data.BYTES_PER_ELEMENT,(Zt+1)*at/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Zt,Q.width,Q.height,1,dt,Tt,It)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,dt,Tt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,dt,Tt,Q.data);else if(y.isData3DTexture)ht?(xt&&e.texStorage3D(n.TEXTURE_3D,Ot,I,Q.width,Q.height,Q.depth),vt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,dt,Tt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,dt,Tt,Q.data);else if(y.isFramebufferTexture){if(xt)if(ht)e.texStorage2D(n.TEXTURE_2D,Ot,I,Q.width,Q.height);else{let at=Q.width,Zt=Q.height;for(let It=0;It<Ot;It++)e.texImage2D(n.TEXTURE_2D,It,I,at,Zt,0,dt,Tt,null),at>>=1,Zt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let at=n.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==at){at.appendChild(Q),d.add(y),at.onpaint=Jt=>{let He=Jt.changedElements;for(let Wi of d)He.includes(Wi.image)&&(Wi.needsUpdate=!0)},at.requestPaint();return}let Zt;try{Zt=at.getElementImageDefaultSize(Q)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;at.requestPaint();return}let It=Math.ceil(Zt.width),_t=Math.ceil(Zt.height);if(It===0||_t===0)return;(xt||R.__width!==It||R.__height!==_t)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,It,_t,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=It,R.__height=_t),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:It,height:_t}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&xt){let at=qt(rt[0]);e.texStorage2D(n.TEXTURE_2D,Ot,I,at.width,at.height)}for(let at=0,Zt=rt.length;at<Zt;at++)K=rt[at],ht?vt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,dt,Tt,K):e.texImage2D(n.TEXTURE_2D,at,I,dt,Tt,K);y.generateMipmaps=!1}else if(ht){if(xt){let at=qt(Q);e.texStorage2D(n.TEXTURE_2D,Ot,I,at.width,at.height)}vt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Tt,Q)}else e.texImage2D(n.TEXTURE_2D,0,I,dt,Tt,Q);S(y)&&y.mipmapsAutoUpdate===!0&&b(st),pt.__version=ut.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Xt(R,y,G){if(y.image.length!==6)return;let st=ve(R,y),tt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let ut=i.get(tt);if(tt.version!==ut.__version||st===!0){e.activeTexture(n.TEXTURE0+G);let pt=re.getPrimaries(re.workingColorSpace),j=y.colorSpace===tn?null:re.getPrimaries(y.colorSpace),Q=y.colorSpace===tn||pt===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let dt=y.isCompressedTexture||y.image[0].isCompressedTexture,Tt=y.image[0]&&y.image[0].isDataTexture,I=[];for(let _t=0;_t<6;_t++)!dt&&!Tt?I[_t]=_(y.image[_t],!0,s.maxCubemapSize):I[_t]=Tt?y.image[_t].image:y.image[_t],I[_t]=Ft(y,I[_t]);let K=I[0],rt=r.convert(y.format,y.colorSpace),ht=r.convert(y.type),xt=w(y.internalFormat,rt,ht,y.normalized,y.colorSpace),vt=y.isVideoTexture!==!0,Ot=ut.__version===void 0||st===!0,at=tt.dataReady,Zt=T(y,K);ue(n.TEXTURE_CUBE_MAP,y);let It;if(y.isDepthTexture){if(xt=x(y.format===pn,y.type),Ot)if(vt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,K.width,K.height);else for(let _t=0;_t<6;_t++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,xt,K.width,K.height,0,rt,ht,null)}else if(dt){vt&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,xt,K.width,K.height);for(let _t=0;_t<6;_t++){It=I[_t].mipmaps;for(let Jt=0;Jt<It.length;Jt++){let He=It[Jt];y.format!==Bi?rt!==null?vt?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,He.width,He.height,rt,He.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,xt,He.width,He.height,0,He.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,0,0,He.width,He.height,rt,ht,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt,xt,He.width,He.height,0,rt,ht,He.data)}}}else{if(It=y.mipmaps,vt&&Ot){It.length>0&&Zt++;let _t=qt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Zt,xt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Tt){vt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,I[_t].width,I[_t].height,rt,ht,I[_t].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,xt,I[_t].width,I[_t].height,0,rt,ht,I[_t].data);for(let Jt=0;Jt<It.length;Jt++){let Wi=It[Jt].image[_t].image;vt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,Wi.width,Wi.height,rt,ht,Wi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,xt,Wi.width,Wi.height,0,rt,ht,Wi.data)}}else{vt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,rt,ht,I[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,xt,rt,ht,I[_t]);for(let Jt=0;Jt<It.length;Jt++){let He=It[Jt];vt?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,0,0,rt,ht,He.image[_t]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Jt+1,xt,rt,ht,He.image[_t])}}}S(y)&&y.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ut.__version=tt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function te(R,y,G,st,tt,ut){let pt=r.convert(G.format,G.colorSpace),j=r.convert(G.type),Q=w(G.internalFormat,pt,j,G.normalized,G.colorSpace),dt=i.get(y),Tt=i.get(G);if(Tt.__renderTarget=y,!dt.__hasExternalTextures){let I=Math.max(1,y.width>>ut),K=Math.max(1,y.height>>ut);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ut,Q,I,K,y.depth,0,pt,j,null):e.texImage2D(tt,ut,Q,I,K,0,pt,j,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ft(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,tt,Tt.__webglTexture,0,Ae(y)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,tt,Tt.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(R,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){let st=y.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ut=x(y.stencilBuffer,tt),pt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ft(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(y),ut,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(y),ut,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ut,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,R)}else{let st=y.textures;for(let tt=0;tt<st.length;tt++){let ut=st[tt],pt=r.convert(ut.format,ut.colorSpace),j=r.convert(ut.type),Q=w(ut.internalFormat,pt,j,ut.normalized,ut.colorSpace);ft(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae(y),Q,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xe(R,y,G){let st=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(y.depthTexture);tt.__renderTarget=y;let ut=st?y.depthTexture.image[0]:y.depthTexture.image;(!tt.__webglTexture||ut.width!==y.width||ut.height!==y.height)&&(ut.width=y.width,ut.height=y.height,y.depthTexture.needsUpdate=!0),st?nt(y.depthTexture,0):it(y.depthTexture,0);let pt=tt.__webglTexture,j=Ae(y),Q=st?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,dt=y.depthTexture.format===pn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===hn)ft(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,Q,pt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,dt,Q,pt,0);else if(y.depthTexture.format===pn)ft(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,Q,pt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,dt,Q,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(R){let y=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let st=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),st){let tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=st}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let st=0;st<6;st++)xe(y.__webglFramebuffer[st],R,st);else R.texture.mipmaps.length>0?xe(y.__webglFramebuffer[0],R,0):xe(y.__webglFramebuffer,R,0);else if(G){y.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[st]),y.__webglDepthbuffer[st]===void 0)y.__webglDepthbuffer[st]=n.createRenderbuffer(),Te(y.__webglDepthbuffer[st],R,!1);else{let tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Te(y.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(R,y,G){let st=i.get(R);y!==void 0&&te(st.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&We(R)}function si(R){let y=R.texture,G=i.get(R),st=i.get(y);R.addEventListener("dispose",O),P(R);let tt=R.textures,ut=R.isWebGLCubeRenderTarget===!0,pt=tt.length>1;if(pt||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=y.version,a.memory.textures++),ut){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[j][Q]=n.createFramebuffer()}else G.__webglFramebuffer[j]=n.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)G.__webglFramebuffer[j]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(pt)for(let j=0,Q=tt.length;j<Q;j++){let dt=i.get(tt[j]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ft(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<tt.length;j++){let Q=tt[j];G.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let dt=r.convert(Q.format,Q.colorSpace),Tt=r.convert(Q.type),I=w(Q.internalFormat,dt,Tt,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=Ae(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,I,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,G.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Te(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),ue(n.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)te(G.__webglFramebuffer[j][Q],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else te(G.__webglFramebuffer[j],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);S(y)?b(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let j=0,Q=tt.length;j<Q;j++){let dt=tt[j],Tt=i.get(dt),I=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,Tt.__webglTexture),ue(I,dt),te(G.__webglFramebuffer,R,dt,n.COLOR_ATTACHMENT0+j,I,0),S(dt)&&b(I)}e.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(j,st.__webglTexture),ue(j,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)te(G.__webglFramebuffer[Q],R,y,n.COLOR_ATTACHMENT0,j,Q);else te(G.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,j,0);S(y)?b(j):y.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&We(R)}function z(R){let y=R.textures;for(let G=0,st=y.length;G<st;G++){let tt=y[G];if(S(tt)&&tt.mipmapsAutoUpdate===!0){let ut=A(R),pt=i.get(tt).__webglTexture;e.bindTexture(ut,pt),b(ut),e.unbindTexture()}}}let Ui=[];function Ee(R){if(R.samples>0){if(ft(R)===!1){let y=R.textures,G=R.width,st=R.height,tt=n.COLOR_BUFFER_BIT,ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=i.get(R),j=y.length>1;if(j)for(let dt=0;dt<y.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<y.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Tt=i.get(y[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Tt,0)}n.blitFramebuffer(0,0,G,st,0,0,G,st,tt,n.NEAREST),l===!0&&(Ui.length=0,Ui.push(n.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ui.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ui))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let dt=0;dt<y.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Tt=i.get(y[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Tt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ae(R){return Math.min(s.maxSamples,R.samples)}function ft(R){let y=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function qe(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Ft(R,y){let G=R.colorSpace,st=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Hr&&G!==tn&&(re.getTransfer(G)===me?(st!==Bi||tt!==bi)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",G)),y}function qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=Z,this.getTextureUnits=lt,this.setTextureUnits=bt,this.setTexture2D=it,this.setTexture2DArray=ot,this.setTexture3D=ct,this.setTextureCube=nt,this.rebindTextures=ke,this.setupRenderTarget=si,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ft,this.dispose=q}function k_(n,t){function e(i,s=tn){let r,a=re.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===Jo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ko)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ih)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ah)return n.BYTE;if(i===Rh)return n.SHORT;if(i===fr)return n.UNSIGNED_SHORT;if(i===Zo)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===Qi)return n.HALF_FLOAT;if(i===Ph)return n.ALPHA;if(i===Lh)return n.RGB;if(i===Bi)return n.RGBA;if(i===hn)return n.DEPTH_COMPONENT;if(i===pn)return n.DEPTH_STENCIL;if(i===jo)return n.RED;if(i===Qo)return n.RED_INTEGER;if(i===is)return n.RG;if(i===tl)return n.RG_INTEGER;if(i===el)return n.RGBA_INTEGER;if(i===pa||i===ma||i===ga||i===xa)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===nl||i===sl||i===rl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ol||i===ll||i===cl||i===hl||i===va||i===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===al||i===ol)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ll)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===cl)return r.COMPRESSED_R11_EAC;if(i===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===va)return r.COMPRESSED_RG11_EAC;if(i===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===vl||i===_l||i===yl||i===Ml||i===bl||i===Sl||i===wl||i===Tl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ml)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_l)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ml)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===El||i===Al||i===Rl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===El)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cl||i===Il||i===_a||i===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ss?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var H_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V_=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ta(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ye({vertexShader:H_,fragmentShader:V_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends un{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Qh,m={},_=e.getContextAttributes(),S=null,b=null,A=[],w=[],x=new Kt,T=null,P=null,C=new Ge;C.viewport=new de;let F=new Ge;F.viewport=new de;let O=[C,F],L=new Yo,B=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let it=A[J];return it===void 0&&(it=new sr,A[J]=it),it.getTargetRaySpace()},this.getControllerGrip=function(J){let it=A[J];return it===void 0&&(it=new sr,A[J]=it),it.getGripSpace()},this.getHand=function(J){let it=A[J];return it===void 0&&(it=new sr,A[J]=it),it.getHandSpace()};function H(J){let it=w.indexOf(J.inputSource);if(it===-1)return;let ot=A[it];ot!==void 0&&(ot.update(J.inputSource,J.frame,c||a),ot.dispatchEvent({type:J.type,data:J.inputSource}))}function D(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",V);for(let J=0;J<A.length;J++){let it=w[J];it!==null&&(w[J]=null,A[J].disconnect(it))}B=null,q=null,g.reset();for(let J in m)delete m[J];if(t.setRenderTarget(S),f=null,u=null,d=null,s=null,b=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),P!==null){let J=P.camera;J.fov=P.fov,J.zoom=P.zoom,J.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",D),s.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,ct=null,nt=null;_.depth&&(nt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=_.stencil?pn:hn,ct=_.stencil?Ss:ji);let Bt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new gi(u.textureWidth,u.textureHeight,{format:Bi,type:bi,depthTexture:new Dn(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ot={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new gi(f.framebufferWidth,f.framebufferHeight,{format:Bi,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(J){for(let it=0;it<J.removed.length;it++){let ot=J.removed[it],ct=w.indexOf(ot);ct>=0&&(w[ct]=null,A[ct].disconnect(ot))}for(let it=0;it<J.added.length;it++){let ot=J.added[it],ct=w.indexOf(ot);if(ct===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=w.length){w.push(ot),ct=Bt;break}else if(w[Bt]===null){w[Bt]=ot,ct=Bt;break}if(ct===-1)break}let nt=A[ct];nt&&nt.connect(ot)}}function U(J,it){it===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(it.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let it=J.near,ot=J.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),L.near=F.near=C.near=it,L.far=F.far=C.far=ot,(B!==L.near||q!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,q=L.far),L.layers.mask=J.layers.mask|6,C.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let ct=J.parent,nt=L.cameras;U(L,ct);for(let Bt=0;Bt<nt.length;Bt++)U(nt[Bt],ct);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&J.isPerspectiveCamera&&(P={camera:J,fov:J.fov,zoom:J.zoom}),Z(J,L,ct)};function Z(J,it,ot){ot===null?J.matrix.copy(it.matrixWorld):(J.matrix.copy(ot.matrixWorld),J.matrix.invert(),J.matrix.multiply(it.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(it.projectionMatrix),J.projectionMatrixInverse.copy(it.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ir*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let lt=null;function bt(J,it){if(h=it.getViewerPose(c||a),p=it,h!==null){let ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let ct=!1;ot.length!==L.cameras.length&&(L.cameras.length=0,ct=!0);for(let Nt=0;Nt<ot.length;Nt++){let ue=ot[Nt],ve=null;if(f!==null)ve=f.getViewport(ue);else{let Lt=d.getViewSubImage(u,ue);ve=Lt.viewport,Nt===0&&(t.setRenderTargetTextures(b,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(b))}let $t=O[Nt];$t===void 0&&($t=new Ge,$t.layers.enable(Nt),$t.viewport=new de,O[Nt]=$t),$t.matrix.fromArray(ue.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ue.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ve.x,ve.y,ve.width,ve.height),Nt===0&&(L.matrix.copy($t.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ct===!0&&L.cameras.push($t)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Nt=d.getDepthInformation(ot[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(Nt,s.renderState)}if(nt&&nt.includes("camera-access")&&v){t.state.unbindTexture(),d=i.getBinding();for(let Nt=0;Nt<ot.length;Nt++){let ue=ot[Nt].camera;if(ue){let ve=m[ue];ve||(ve=new ta,m[ue]=ve);let $t=d.getCameraImage(ue);ve.sourceTexture=$t}}}}for(let ot=0;ot<A.length;ot++){let ct=w[ot],nt=A[ot];ct!==null&&nt!==void 0&&nt.update(ct,it,c||a)}lt&&lt(J,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),p=null}let Pt=new Zf;Pt.setAnimationLoop(bt),this.setAnimationLoop=function(J){lt=J},this.dispose=function(){}}},G_=new Gt,rp=new Wt;rp.set(-1,0,0,0,1,0,0,0,1);function W_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,kh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,S,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$e&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$e&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),S=_.envMap,b=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(rp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function q_(n,t,e,i){let s={},r={};function a(_,S){let b=S.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,S){let b=s[_.id];b===void 0&&(p(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",g));let A=S.program;i.updateUBOMapping(_,A);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let S=n.createBuffer(),b=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],b=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,x=b.length;w<x;w++){let T=b[w];if(Array.isArray(T))for(let P=0,C=T.length;P<C;P++)h(T[P],w,P,A);else h(T,w,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,S,b,A){if(u(_,S,b,A)===!0){let w=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let P=0;P<x.length;P++){let C=x[P],F=v(C,!0);d(C,_.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function d(_,S,b){typeof _=="number"||typeof _=="boolean"?S[b]=_:_.isMatrix3?(S[b]=_.elements[0],S[b+1]=_.elements[1],S[b+2]=_.elements[2],S[b+3]=0,S[b+4]=_.elements[3],S[b+5]=_.elements[4],S[b+6]=_.elements[5],S[b+7]=0,S[b+8]=_.elements[6],S[b+9]=_.elements[7],S[b+10]=_.elements[8],S[b+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-b),b):_.toArray(S,b)}function u(_,S,b,A){let w=_.value,x=S+"_"+b;if(Array.isArray(w)){A[x]===void 0&&(A[x]=[]);let T=A[x],P=!1;for(let C=0;C<w.length;C++)f(w[C],T,C)===!0&&(P=!0);return P}return f(w,A,x)}function f(_,S,b){if(S[b]===void 0)return typeof _=="number"||typeof _=="boolean"?S[b]=_:ArrayBuffer.isView(_)?S[b]=_.slice():S[b]=_.clone(),!0;{let A=S[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return S[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(_){let S=_.uniforms,b=0,A=16;for(let x=0,T=S.length;x<T;x++){let P=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,F=P.length;C<F;C++){let O=P[C],L=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(S[x])||Array.isArray(O.value),q=b;for(let D=0,V=L.length;D<V;D++){let U=L[D],Z=v(U,B),lt=b%A,bt=lt%Z.boundary,Pt=lt+bt;b+=bt,Pt!==0&&A-Pt<Z.storage&&(b+=A-Pt),D===0&&(q=b),b+=Z.storage}let H=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new H((b-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let w=b%A;return w>0&&(b+=A-w),_.__size=b,_.__cache={},this}function v(_,S){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(_){let S=_.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var X_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mn=null;function Y_(){return mn===null&&(mn=new or(X_,16,16,is,Qi),mn.name="DFG_LUT",mn.minFilter=ei,mn.magFilter=ei,mn.wrapS=ln,mn.wrapT=ln,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}var Ol=class{constructor(t={}){let{canvas:e=vf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=bi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,g=new Set([el,tl,Qo]),m=new Set([bi,ji,fr,Ss,Jo,Ko]),_=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,x=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,O=null,L=null,B=null,q=null;this._outputColorSpace=ti;let H=0,D=0,V=null,U=-1,Z=null,lt=new de,bt=new de,Pt=null,J=new wt(0),it=0,ot=e.width,ct=e.height,nt=1,Bt=null,oe=null,Nt=new de(0,0,ot,ct),ue=new de(0,0,ot,ct),ve=!1,$t=new dn,Lt=new Lo,kt=!1,Xt=!1,te=new Gt,Te=new k,xe=new de,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function si(){return V===null?nt:1}let z=i;function Ui(M,N){return e.getContext(M,N)}let Ee,Ae,ft,qe,Ft,qt,R,y,G,st,tt,ut,pt,j,Q,dt,Tt,I,K,rt,ht,xt,vt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",_t,!1),z===null){let N="webgl2";if(z=Ui(N,M),z===null)throw Ui(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(M){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),zt("WebGLRenderer: "+M.message),M}function Ot(){Ee=new sv(z),Ee.init(),ht=new k_(z,Ee),Ae=new Yx(z,Ee,t,ht),ft=new z_(z,Ee),Ae.reversedDepthBuffer&&u&&ft.buffers.depth.setReversed(!0),L=z.createFramebuffer(),B=z.createFramebuffer(),q=z.createFramebuffer(),qe=new ov(z),Ft=new w_,qt=new B_(z,Ee,ft,Ft,Ae,ht,qe),R=new nv(C),y=new a0(z),xt=new qx(z,y),G=new rv(z,y,qe,xt),st=new cv(z,G,y,xt,qe),I=new lv(z,Ae,qt),Q=new $x(Ft),tt=new S_(C,R,Ee,Ae,xt,Q),ut=new W_(C,Ft),pt=new E_,j=new L_(Ee),Tt=new Wx(C,R,ft,st,p,l),dt=new O_(C,st,Ae),vt=new q_(z,qe,Ae,ft),K=new Xx(z,Ee,qe),rt=new av(z,Ee,qe),qe.programs=tt.programs,C.capabilities=Ae,C.extensions=Ee,C.properties=Ft,C.renderLists=pt,C.shadowMap=dt,C.state=ft,C.info=qe}v!==bi&&(P=new uv(v,e.width,e.height,o,s,r));let at=new tu(C,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let M=Ee.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ee.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(M){M===void 0||M===nt||(nt=M,this.setSize(ot,ct,!1))},this.getSize=function(M){return M.set(ot,ct)},this.setSize=function(M,N,$=!0){if(at.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=M,ct=N,e.width=Math.floor(M*nt),e.height=Math.floor(N*nt),$===!0&&(e.style.width=M+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(ot*nt,ct*nt).floor()},this.setDrawingBufferSize=function(M,N,$){ot=M,ct=N,nt=$,e.width=Math.floor(M*$),e.height=Math.floor(N*$),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(v===bi){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(lt)},this.getViewport=function(M){return M.copy(Nt)},this.setViewport=function(M,N,$,W){M.isVector4?Nt.set(M.x,M.y,M.z,M.w):Nt.set(M,N,$,W),ft.viewport(lt.copy(Nt).multiplyScalar(si()).round())},this.getScissor=function(M){return M.copy(ue)},this.setScissor=function(M,N,$,W){M.isVector4?ue.set(M.x,M.y,M.z,M.w):ue.set(M,N,$,W),ft.scissor(bt.copy(ue).multiplyScalar(si()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(M){ft.setScissorTest(ve=M)},this.setOpaqueSort=function(M){Bt=M},this.setTransparentSort=function(M){oe=M},this.getClearColor=function(M){return M.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,$=!0){let W=0;if(M){let X=!1;if(V!==null){let mt=V.texture.format;X=g.has(mt)}if(X){let mt=V.texture.type,At=m.has(mt),gt=Tt.getClearColor(),Mt=Tt.getClearAlpha(),Dt=gt.r,Ht=gt.g,se=gt.b;At?(_[0]=Dt,_[1]=Ht,_[2]=se,_[3]=Mt,z.clearBufferuiv(z.COLOR,0,_)):(S[0]=Dt,S[1]=Ht,S[2]=se,S[3]=Mt,z.clearBufferiv(z.COLOR,0,S))}else W|=z.COLOR_BUFFER_BIT}N&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),P!==null&&P.dispose(),Tt.dispose(),pt.dispose(),j.dispose(),qt.dispose(),Ft.dispose(),R.dispose(),st.dispose(),G.dispose(),xt.dispose(),vt.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Wu),at.removeEventListener("sessionend",qu),cs.stop()};function Zt(M){M.preventDefault(),Oh("WebGLRenderer: Context Lost."),F=!0}function It(){Oh("WebGLRenderer: Context Restored."),F=!1;let M=qe.autoReset,N=dt.enabled,$=dt.autoUpdate,W=dt.needsUpdate,X=dt.type;Ot(),qe.autoReset=M,dt.enabled=N,dt.autoUpdate=$,dt.needsUpdate=W,dt.type=X}function _t(M){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Jt(M){let N=M.target;N.removeEventListener("dispose",Jt),He(N)}function He(M){Wi(M),Ft.remove(M)}function Wi(M){let N=Ft.get(M).programs;N!==void 0&&(N.forEach(function($){tt.releaseProgram($)}),(M.isShaderMaterial||M.isNodeMaterial)&&tt.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,$,W,X,mt){N===null&&(N=We);let At=X.isMesh&&X.matrixWorld.determinantAffine()<0,gt=em(M,N,$,W,X);ft.setMaterial(W,At);let Mt=$.index,Dt=1;if(W.wireframe===!0){if(Mt=G.getWireframeAttribute($),Mt===void 0)return;Dt=2}let Ht=$.drawRange,se=$.attributes.position,Ct=Ht.start*Dt,ee=(Ht.start+Ht.count)*Dt;mt!==null&&(Ct=Math.max(Ct,mt.start*Dt),ee=Math.min(ee,(mt.start+mt.count)*Dt)),Mt!==null?(Ct=Math.max(Ct,0),ee=Math.min(ee,Mt.count)):se!=null&&(Ct=Math.max(Ct,0),ee=Math.min(ee,se.count));let Ne=ee-Ct;if(Ne<0||Ne===1/0)return;xt.setup(X,W,gt,$,Mt);let be,_e=K;if(Mt!==null&&(be=y.get(Mt),_e=rt,_e.setIndex(be)),X.isMesh)W.wireframe===!0?(ft.setLineWidth(W.wireframeLinewidth*si()),_e.setMode(z.LINES)):_e.setMode(z.TRIANGLES);else if(X.isLine){let ri=W.linewidth;ri===void 0&&(ri=1),ft.setLineWidth(ri*si()),X.isLineSegments?_e.setMode(z.LINES):X.isLineLoop?_e.setMode(z.LINE_LOOP):_e.setMode(z.LINE_STRIP)}else X.isPoints?_e.setMode(z.POINTS):X.isSprite&&_e.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))_e.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ri=X._multiDrawStarts,Rt=X._multiDrawCounts,pi=X._multiDrawCount,fe=Mt?y.get(Mt).bytesPerElement:1,hs=Ft.get(W).currentProgram.getUniforms();for(let ai=0;ai<pi;ai++)hs.setValue(z,"_gl_DrawID",ai),_e.render(ri[ai]/fe,Rt[ai])}else if(X.isInstancedMesh)_e.renderInstances(Ct,Ne,X.count);else if($.isInstancedBufferGeometry){let ri=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Rt=Math.min($.instanceCount,ri);_e.renderInstances(Ct,Ne,Rt)}else _e.render(Ct,Ne)};function Gu(M,N,$,W){O!==null&&M.isNodeMaterial&&O.setObject(W,M),kt===!0&&Q.setState(M,$,!1),M.transparent===!0&&M.side===Mi&&M.forceSinglePass===!1?(M.side=$e,M.needsUpdate=!0,Cr(M,N,W),M.side=Qn,M.needsUpdate=!0,Cr(M,N,W),M.side=Mi):Cr(M,N,W)}this.compile=function(M,N,$=null){$===null&&($=M),O!==null&&O.renderStart(M,N,$),w=j.get($),w.init(N),T.push(w),$.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),M!==$&&M.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Xt=this.localClippingEnabled,kt=Q.init(this.clippingPlanes,Xt),kt===!0&&Q.setGlobalState(this.clippingPlanes,N),O!==null&&dt.render(w.state.shadowsArray,$,N);let W=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let gt=mt[At];Gu(gt,$,N,X),W.add(gt)}else Gu(mt,$,N,X),W.add(mt)}),w=T.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(M,N,$=null){let W=this.compile(M,N,$);return new Promise(X=>{function mt(){if(W.forEach(function(At){let Mt=Ft.get(At).currentProgram;(Mt===void 0||Mt.isReady())&&W.delete(At)}),W.size===0){X(M);return}setTimeout(mt,10)}Ee.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Pc=null;function Qp(M){Pc&&Pc(M)}function Wu(){cs.stop()}function qu(){cs.start()}let cs=new Zf;cs.setAnimationLoop(Qp),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(M){Pc=M,at.setAnimationLoop(M),M===null?cs.stop():cs.start()},at.addEventListener("sessionstart",Wu),at.addEventListener("sessionend",qu),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;O!==null&&O.renderStart(M,N);let $=at.enabled===!0&&at.isPresenting===!0,W=P!==null&&(V===null||$)&&P.begin(C,V);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,N,V),w=j.get(M,T.length),w.init(N),w.state.textureUnits=qt.getTextureUnits(),T.push(w),te.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Lt.setFromArrayCamera(N):$t.setFromProjectionMatrix(te,Oi,N.reversedDepth),Xt=this.localClippingEnabled,kt=Q.init(this.clippingPlanes,Xt),A=pt.get(M,x.length),A.init(),x.push(A),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let At=C.xr.getDepthSensingMesh();At!==null&&Lc(At,N,-1/0,C.sortObjects)}Lc(M,N,0,C.sortObjects),A.finish(),O!==null&&O.updateLights(w.state.lightsArray),C.sortObjects===!0&&A.sort(Bt,oe),ke=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ke&&Tt.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),kt===!0&&Q.beginShadows();let X=w.state.shadowsArray;if(dt.render(X,M,N),kt===!0&&Q.endShadows(),(W&&P.hasRenderPass())===!1){let At=A.opaque,gt=A.transmissive;if(w.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(gt.length>0)for(let Dt=0,Ht=Mt.length;Dt<Ht;Dt++){let se=Mt[Dt];Yu(At,gt,M,se)}ke&&Tt.render(M);for(let Dt=0,Ht=Mt.length;Dt<Ht;Dt++){let se=Mt[Dt];Xu(A,M,se,se.viewport)}}else gt.length>0&&Yu(At,gt,M,N),ke&&Tt.render(M),Xu(A,M,N)}V!==null&&D===0&&(qt.updateMultisampleRenderTarget(V),qt.updateRenderTargetMipmap(V)),W&&P.end(C),M.isScene===!0&&M.onAfterRender(C,M,N),xt.resetDefaultState(),U=-1,Z=null,T.pop(),T.length>0?(w=T[T.length-1],qt.setTextureUnits(w.state.textureUnits),kt===!0&&Q.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,O!==null&&O.renderEnd()};function Lc(M,N,$,W){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let At=N.isArrayCamera?Lt:$t;if(!M.frustumCulled||M.intersectsFrustum(At)){W&&xe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(te);let gt=st.update(M),Mt=M.material;Mt.visible&&A.push(M,gt,Mt,$,xe.z,null,N)}}else if(M.isMesh||M.isLine||M.isPoints){let At=N.isArrayCamera?Lt:$t;if(!M.frustumCulled||M.intersectsFrustum(At)){let gt=st.update(M),Mt=M.material;if(W&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),xe.copy(M.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),xe.copy(gt.boundingSphere.center)),xe.applyMatrix4(M.matrixWorld).applyMatrix4(te)),Array.isArray(Mt)){let Dt=gt.groups;for(let Ht=0,se=Dt.length;Ht<se;Ht++){let Ct=Dt[Ht],ee=Mt[Ct.materialIndex];ee&&ee.visible&&A.push(M,gt,ee,$,xe.z,Ct,N)}}else Mt.visible&&A.push(M,gt,Mt,$,xe.z,null,N)}}}let mt=M.children;for(let At=0,gt=mt.length;At<gt;At++)Lc(mt[At],N,$,W)}function Xu(M,N,$,W){let{opaque:X,transmissive:mt,transparent:At}=M;w.setupLightsView($),kt===!0&&Q.setGlobalState(C.clippingPlanes,$),W&&ft.viewport(lt.copy(W)),X.length>0&&Ba(X,N,$),mt.length>0&&Ba(mt,N,$),At.length>0&&Ba(At,N,$),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Yu(M,N,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[W.id]===void 0){let Ct=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[W.id]=new gi(1,1,{generateMipmaps:!0,type:Ct?Qi:bi,minFilter:bs,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let mt=w.state.transmissionRenderTarget[W.id],At=W.viewport||lt;mt.setSize(At.z*C.transmissionResolutionScale,At.w*C.transmissionResolutionScale);let gt=C.getRenderTarget(),Mt=C.getActiveCubeFace(),Dt=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(J),it=C.getClearAlpha(),it<1&&C.setClearColor(16777215,.5),C.clear(),ke&&Tt.render($);let Ht=C.toneMapping;C.toneMapping=fn;let se=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),w.setupLightsView(W),kt===!0&&Q.setGlobalState(C.clippingPlanes,W),Ba(M,$,W),qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let ee=0,Ne=N.length;ee<Ne;ee++){let be=N[ee],{object:_e,geometry:ri,material:Rt,group:pi}=be;if(Rt.side===Mi&&_e.layers.test(W.layers)){let fe=Rt.side;Rt.side=$e,Rt.needsUpdate=!0,$u(_e,$,W,ri,Rt,pi),Rt.side=fe,Rt.needsUpdate=!0,Ct=!0}}Ct===!0&&(qt.updateMultisampleRenderTarget(mt),qt.updateRenderTargetMipmap(mt))}C.setRenderTarget(gt,Mt,Dt),C.setClearColor(J,it),se!==void 0&&(W.viewport=se),C.toneMapping=Ht}function Ba(M,N,$){let W=N.isScene===!0?N.overrideMaterial:null;for(let X=0,mt=M.length;X<mt;X++){let At=M[X],{object:gt,geometry:Mt,group:Dt}=At,Ht=At.material;Ht.allowOverride===!0&&W!==null&&(Ht=W),gt.layers.test($.layers)&&$u(gt,N,$,Mt,Ht,Dt)}}function $u(M,N,$,W,X,mt){O!==null&&X.isNodeMaterial&&O.setObject(M,X),M.onBeforeRender(C,N,$,W,X,mt),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(C,N,$,W,M,mt),X.transparent===!0&&X.side===Mi&&X.forceSinglePass===!1?(X.side=$e,X.needsUpdate=!0,C.renderBufferDirect($,N,W,X,M,mt),X.side=Qn,X.needsUpdate=!0,C.renderBufferDirect($,N,W,X,M,mt),X.side=Mi):C.renderBufferDirect($,N,W,X,M,mt),M.onAfterRender(C,N,$,W,X,mt)}function Zu(M){let N=0;for(let $ of M)$.texture!==null&&N++;return N}function Cr(M,N,$){N.isScene!==!0&&(N=We);let W=Ft.get(M),X=w.state.lights,mt=w.state.shadowsArray,At=X.state.version,gt=tt.getParameters(M,X.state,mt,N,$,w.state.lightProbeGridArray),Mt=tt.getProgramCacheKey(gt),Dt=W.programs;W.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let Ht=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;W.envMap=R.get(M.envMap||W.environment,Ht),W.envMapRotation=W.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Dt===void 0&&(M.addEventListener("dispose",Jt),Dt=new Map,W.programs=Dt,W.programVariants=new Map);let se=Dt.get(Mt);if(se!==void 0){if(W.currentProgram===se&&W.lightsStateVersion===At)return Ku(M,gt),se}else gt.uniforms=tt.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,$,gt),M.onBeforeCompile(gt,C),se=tt.acquireProgram(gt,Mt),Dt.set(Mt,se),W.uniforms=gt.uniforms;let Ct=W.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ct.clippingPlanes=Q.uniform),Ku(M,gt),W.needsLights=nm(M),W.lightsStateVersion=At,W.needsLights&&(Ct.ambientLightColor.value=X.state.ambient,Ct.sunLights.value=X.state.sun,Ct.sunLightShadows.value=X.state.sunShadow,Ct.directionalLights.value=X.state.directional,Ct.directionalLightShadows.value=X.state.directionalShadow,Ct.spotLights.value=X.state.spot,Ct.spotLightShadows.value=X.state.spotShadow,Ct.rectAreaLights.value=X.state.rectArea,Ct.ltc_1.value=X.state.rectAreaLTC1,Ct.ltc_2.value=X.state.rectAreaLTC2,Ct.pointLights.value=X.state.point,Ct.pointLightShadows.value=X.state.pointShadow,Ct.hemisphereLights.value=X.state.hemi,Ct.sunShadowMatrix.value=X.state.sunShadowMatrix,Ct.sunShadowCascade.value=X.state.sunShadowCascade,Ct.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ct.spotLightMatrix.value=X.state.spotLightMatrix,Ct.spotLightMap.value=X.state.spotLightMap,Ct.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Zu(w.state.lightProbeGridArray),W.currentProgram=se,W.uniformsList=null,se}function tm(M,N,$,W,X){let mt=Ft.get(M),At=mt.currentProgram.id+","+W+","+X,gt=mt.programVariants.get(At);return gt===void 0?(gt=Cr(M,N,$),mt.programVariants.set(At,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=W,mt.toneMapping=X),gt}function Ju(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=pr.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Ku(M,N){let $=Ft.get(M);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function em(M,N,$,W,X){N.isScene!==!0&&(N=We),qt.resetTextureUnits();let mt=N.fog,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,gt=V===null?C.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:re.workingColorSpace,Mt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Dt=R.get(W.envMap||At,Mt),Ht=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,se=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ct=!!$.morphAttributes.position,ee=!!$.morphAttributes.normal,Ne=!!$.morphAttributes.color,be=fn;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(be=C.toneMapping);let _e=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ri=_e!==void 0?_e.length:0,Rt=Ft.get(W),pi=w.state.lights;if(kt===!0&&(Xt===!0||M!==Z)){let Se=M===Z&&W.id===U;Q.setState(W,M,Se)}let fe=!1,hs=!1;W.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==pi.state.version||X.isBatchedMesh&&Rt.batching===!1||!X.isBatchedMesh&&Rt.batching===!0||X.isBatchedMesh&&Rt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Rt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Rt.instancing===!1||!X.isInstancedMesh&&Rt.instancing===!0||X.isSkinnedMesh&&Rt.skinning===!1||!X.isSkinnedMesh&&Rt.skinning===!0||X.isInstancedMesh&&Rt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Rt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Rt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Rt.instancingMorph===!1&&X.morphTexture!==null||Rt.envMap!==Dt||W.fog===!0&&Rt.fog!==mt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==Q.numPlanes||Rt.numIntersection!==Q.numIntersection)||Rt.vertexAlphas!==Ht||Rt.vertexTangents!==se||Rt.morphTargets!==Ct||Rt.morphNormals!==ee||Rt.morphColors!==Ne||Rt.morphTargetsCount!==ri||Rt.numLightProbeGrids!==Zu(w.state.lightProbeGridArray)?fe=!0:(Rt.outputColorSpace!==gt||Rt.toneMapping!==be)&&(hs=!0):(fe=!0,Rt.__version=W.version);let ai=Rt.currentProgram;(fe===!0||hs===!0)&&(ai=hs===!0?tm(W,N,X,gt,be):Cr(W,N,X),O&&W.isNodeMaterial&&O.onUpdateProgram(W,ai,Rt));let ka=!1,Wn=!1,us=!1,he=ai.getUniforms(),je=Rt.uniforms;if(ft.useProgram(ai.program)&&(ka=!0,Wn=!0,us=!0),W.id!==U&&(U=W.id,Wn=!0),ka||Z!==M){ft.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),he.setValue(z,"projectionMatrix",M.projectionMatrix),he.setValue(z,"viewMatrix",M.matrixWorldInverse);let Xe=he.map.cameraPosition;Xe!==void 0&&Xe.setValue(z,Te.setFromMatrixPosition(M.matrixWorld)),Ae.logarithmicDepthBuffer&&he.setValue(z,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(z,"isOrthographic",M.isOrthographicCamera===!0),Z!==M&&(Z=M,Wn=!0,us=!0)}if(Rt.needsLights&&(pi.state.sunShadowMap.length>0&&he.setValue(z,"sunShadowMap",pi.state.sunShadowMap,qt),pi.state.directionalShadowMap.length>0&&he.setValue(z,"directionalShadowMap",pi.state.directionalShadowMap,qt),pi.state.spotShadowMap.length>0&&he.setValue(z,"spotShadowMap",pi.state.spotShadowMap,qt),pi.state.pointShadowMap.length>0&&he.setValue(z,"pointShadowMap",pi.state.pointShadowMap,qt)),X.isSkinnedMesh){he.setOptional(z,X,"bindMatrix"),he.setOptional(z,X,"bindMatrixInverse");let Se=X.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),he.setValue(z,"boneTexture",Se.boneTexture,qt))}X.isBatchedMesh&&(he.setOptional(z,X,"batchingTexture"),he.setValue(z,"batchingTexture",X._matricesTexture,qt),he.setOptional(z,X,"batchingIdTexture"),he.setValue(z,"batchingIdTexture",X._indirectTexture,qt),he.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&he.setValue(z,"batchingColorTexture",X._colorsTexture,qt));let qi=$.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&I.update(X,$,ai),(Wn||Rt.receiveShadow!==X.receiveShadow)&&(Rt.receiveShadow=X.receiveShadow,he.setValue(z,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(je.envMapIntensity.value=N.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Y_()),Wn){if(he.setValue(z,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&im(je,us),mt&&W.fog===!0&&ut.refreshFogUniforms(je,mt),ut.refreshMaterialUniforms(je,W,nt,ct,w.state.transmissionRenderTarget[M.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Se=b,Xe=0;for(let rn of w.state.lightProbeGridArray)rn.texture!==null&&(Se.textures[Xe]=rn.texture,Se.min[Xe]=rn.boundingBox.min,Se.max[Xe]=rn.boundingBox.max,Se.resolution[Xe]=rn.resolution,Se.intensity[Xe]=rn.intensity,Xe++);for(let rn in Se)Se[rn].length=Xe;je.probesSH.value=Se.textures,je.probesMin.value=Se.min,je.probesMax.value=Se.max,je.probesResolution.value=Se.resolution,je.probesIntensity.value=Se.intensity}pr.upload(z,Ju(Rt),je,qt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(pr.upload(z,Ju(Rt),je,qt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(z,"center",X.center),he.setValue(z,"modelViewMatrix",X.modelViewMatrix),he.setValue(z,"normalMatrix",X.normalMatrix),he.setValue(z,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Se=W.uniformsGroups;for(let Xe=0,rn=Se.length;Xe<rn;Xe++){let Qu=Se[Xe];vt.update(Qu,ai),vt.bind(Qu,ai)}}return ai}function im(M,N){M.ambientLightColor.needsUpdate=N,M.sunLights.needsUpdate=N,M.sunLightShadows.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function nm(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(M,N,$){let W=Ft.get(M);W.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ft.get(M.texture).__webglTexture=N,Ft.get(M.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){let $=Ft.get(M);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,$=0){V=M,H=N,D=$;let W=null,X=!1,mt=!1;if(M){let gt=Ft.get(M);if(gt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(z.FRAMEBUFFER,gt.__webglFramebuffer),lt.copy(M.viewport),bt.copy(M.scissor),Pt=M.scissorTest,ft.viewport(lt),ft.scissor(bt),ft.setScissorTest(Pt),U=-1;return}else if(gt.__webglFramebuffer===void 0)qt.setupRenderTarget(M);else if(gt.__hasExternalTextures)qt.rebindTextures(M,Ft.get(M.texture).__webglTexture,Ft.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ht=M.depthTexture;if(gt.__boundDepthTexture!==Ht){if(Ht!==null&&Ft.has(Ht)&&(M.width!==Ht.image.width||M.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(M)}}let Mt=M.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(mt=!0);let Dt=Ft.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?W=Dt[N][$]:W=Dt[N],X=!0):M.samples>0&&qt.useMultisampledRTT(M)===!1?W=Ft.get(M).__webglMultisampledFramebuffer:Array.isArray(Dt)?W=Dt[$]:W=Dt,lt.copy(M.viewport),bt.copy(M.scissor),Pt=M.scissorTest}else lt.copy(Nt).multiplyScalar(nt).round(),bt.copy(ue).multiplyScalar(nt).round(),Pt=ve;if($!==0&&(W=L),ft.bindFramebuffer(z.FRAMEBUFFER,W)&&ft.drawBuffers(M,W),ft.viewport(lt),ft.scissor(bt),ft.setScissorTest(Pt),X){let gt=Ft.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,$)}else if(mt){let gt=N;for(let Mt=0;Mt<M.textures.length;Mt++){let Dt=Ft.get(M.textures[Mt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Mt,Dt.__webglTexture,$,gt)}}else if(M!==null&&$!==0){let gt=Ft.get(M.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,$)}U=-1};function ju(M){let N=Ft.get(M);return(N.__readFormat!==M.format||N.__readType!==M.type)&&(N.__readFormat=M.format,N.__readType=M.type,N.__formatReadable=Ae.textureFormatReadable(M.format),N.__typeReadable=Ae.textureTypeReadable(M.type)),N}this.readRenderTargetPixels=function(M,N,$,W,X,mt,At,gt=0){if(!(M&&M.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Dt=ft.getBoundFramebuffer(z.READ_FRAMEBUFFER);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Mt);try{let Ht=M.textures[gt],se=Ht.format,Ct=Ht.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+gt);let ee=ju(Ht);if(ee.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ee.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-W&&$>=0&&$<=M.height-X&&z.readPixels(N,$,W,X,ht.convert(se),ht.convert(Ct),mt)}finally{ft.bindFramebuffer(z.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(M,N,$,W,X,mt,At,gt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Ft.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&At!==void 0&&(Mt=Mt[At]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(N>=0&&N<=M.width-W&&$>=0&&$<=M.height-X){let Dt=ft.getBoundFramebuffer(z.READ_FRAMEBUFFER);ft.bindFramebuffer(z.READ_FRAMEBUFFER,Mt);let Ht=M.textures[gt],se=Ht.format,Ct=Ht.type;M.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+gt);let ee=ju(Ht);if(ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ne),z.bufferData(z.PIXEL_PACK_BUFFER,mt.byteLength,z.STREAM_READ),z.readPixels(N,$,W,X,ht.convert(se),ht.convert(Ct),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ft.bindFramebuffer(z.READ_FRAMEBUFFER,Dt);let be=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await yf(z,be,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ne),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ne),z.deleteSync(be),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,$=0){let W=Math.pow(2,-$),X=Math.floor(M.image.width*W),mt=Math.floor(M.image.height*W),At=N!==null?N.x:0,gt=N!==null?N.y:0;qt.setTexture2D(M,0),ft.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,At,gt,X,mt),ft.unbindTexture()},this.copyTextureToTexture=function(M,N,$=null,W=null,X=0,mt=0){let At,gt,Mt,Dt,Ht,se,Ct,ee,Ne,be=M.isCompressedTexture?M.mipmaps[mt]:M.image;if($!==null)At=$.max.x-$.min.x,gt=$.max.y-$.min.y,Mt=$.isBox3?$.max.z-$.min.z:1,Dt=$.min.x,Ht=$.min.y,se=$.isBox3?$.min.z:0;else{let he=Math.pow(2,-X);At=Math.floor(M.width*he),gt=Math.floor(M.height*he),M.isDataArrayTexture?Mt=be.depth:M.isData3DTexture?Mt=Math.floor(be.depth*he):Mt=1,Dt=0,Ht=0,se=0}W!==null?(Ct=W.x,ee=W.y,Ne=W.z):(Ct=0,ee=0,Ne=0);let _e=ht.convert(N.format),ri=ht.convert(N.type),Rt;N.isData3DTexture?(qt.setTexture3D(N,0),Rt=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(qt.setTexture2DArray(N,0),Rt=z.TEXTURE_2D_ARRAY):(qt.setTexture2D(N,0),Rt=z.TEXTURE_2D),ft.activeTexture(z.TEXTURE0),ft.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),ft.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ft.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let pi=ft.getParameter(z.UNPACK_ROW_LENGTH),fe=ft.getParameter(z.UNPACK_IMAGE_HEIGHT),hs=ft.getParameter(z.UNPACK_SKIP_PIXELS),ai=ft.getParameter(z.UNPACK_SKIP_ROWS),ka=ft.getParameter(z.UNPACK_SKIP_IMAGES);ft.pixelStorei(z.UNPACK_ROW_LENGTH,be.width),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be.height),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,Dt),ft.pixelStorei(z.UNPACK_SKIP_ROWS,Ht),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,se);let Wn=M.isDataArrayTexture||M.isData3DTexture,us=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){let he=Ft.get(M),je=Ft.get(N),qi=Ft.get(he.__renderTarget),Se=Ft.get(je.__renderTarget);ft.bindFramebuffer(z.READ_FRAMEBUFFER,qi.__webglFramebuffer),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Xe=0;Xe<Mt;Xe++)Wn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.get(M).__webglTexture,X,se+Xe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ft.get(N).__webglTexture,mt,Ne+Xe)),z.blitFramebuffer(Dt,Ht,Dt+At,Ht+gt,Ct,ee,Ct+At,ee+gt,z.DEPTH_BUFFER_BIT,z.NEAREST);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||M.isRenderTargetTexture||Ft.has(M)){let he=Ft.get(M),je=Ft.get(N);ft.bindFramebuffer(z.READ_FRAMEBUFFER,B),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,q);for(let qi=0;qi<Mt;qi++)Wn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,he.__webglTexture,X,se+qi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,he.__webglTexture,X),us?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.__webglTexture,mt,Ne+qi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,je.__webglTexture,mt),X!==0?z.blitFramebuffer(Dt,Ht,Dt+At,Ht+gt,Ct,ee,Ct+At,ee+gt,z.COLOR_BUFFER_BIT,z.NEAREST):us?z.copyTexSubImage3D(Rt,mt,Ct,ee,Ne+qi,Dt,Ht,At,gt):z.copyTexSubImage2D(Rt,mt,Ct,ee,Dt,Ht,At,gt);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else us?M.isDataTexture||M.isData3DTexture?z.texSubImage3D(Rt,mt,Ct,ee,Ne,At,gt,Mt,_e,ri,be.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(Rt,mt,Ct,ee,Ne,be.width,be.height,Mt,_e,be.data):z.texSubImage3D(Rt,mt,Ct,ee,Ne,At,gt,Mt,_e,ri,be):M.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,mt,Ct,ee,At,gt,_e,ri,be.data):M.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,mt,Ct,ee,be.width,be.height,_e,be.data):z.texSubImage2D(z.TEXTURE_2D,mt,Ct,ee,At,gt,_e,ri,be);ft.pixelStorei(z.UNPACK_ROW_LENGTH,pi),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fe),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,hs),ft.pixelStorei(z.UNPACK_SKIP_ROWS,ai),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,ka),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&z.generateMipmap(Rt),ft.unbindTexture()},this.initRenderTarget=function(M){Ft.get(M).__webglFramebuffer===void 0&&qt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?qt.setTextureCube(M,0):M.isData3DTexture?qt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?qt.setTexture2DArray(M,0):qt.setTexture2D(M,0),ft.unbindTexture()},this.resetState=function(){H=0,D=0,V=null,ft.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var wi={},iu={};async function $_(n){let[t,e]=await Promise.all([fetch(`assets/${n}.json`).then(i=>i.json()),fetch(`assets/${n}.bin`).then(i=>i.arrayBuffer())]);return t.buf=e,wi[n]=t}var wa=n=>iu[n]||=$_(n).catch(t=>{throw delete iu[n],t}),eu={pos:[Int16Array,3],nor:[Int8Array,3],sn:[Int8Array,3],zone:[Uint8Array,1],ao:[Uint8Array,1],jo:[Uint8Array,4],we:[Uint8Array,4],reg:[Uint8Array,1]};function kl(n,t){let e=wi[n],i=e.pieces[t];if(!i)return null;if(i.d)return i.d;let s={n:i.n,meta:i,scale:1/(e.scale||16e3)};for(let r in eu)i[r]!==void 0&&(s[r]=new eu[r][0](e.buf,i[r],i.n*eu[r][1]));return s.idx=new Uint16Array(e.buf,i.idx,i.i),i.d=s}var Z_=new sa,nu=(n,t=!0)=>iu[n]||=Z_.loadAsync(n).then(e=>(e.colorSpace=t?ti:tn,e));var su={neve:{t:"neve",s:5,c:[.93,.96,1]},ghiaccio:{t:"ghiaccio",s:6,c:[.62,.82,.95]},lastricato:{t:"ciottoli",s:3.2,c:[.62,.6,.62]},pietra:{t:"pietra",s:3,c:[.66,.64,.66]},intonaco:{t:"intonaco",s:4,c:[.92,.8,.6]},rosso:{t:"intonaco",s:4,c:[.72,.27,.2]},verde:{t:"intonaco",s:4,c:[.36,.55,.45]},crema:{t:"intonaco",s:4,c:[.95,.9,.78]},mattoni:{t:"mattoni",s:2.4,c:[.74,.36,.27]},legno:{t:"legno",s:2.4,c:[.62,.42,.26]},legnoscuro:{t:"legno",s:2.4,c:[.33,.2,.13]},tegole:{t:"tegole",s:2.6,c:[.7,.3,.22]},cemento:{t:"cemento",s:5,c:[.74,.71,.66]},lamiera:{t:"lamiera",s:2.4,c:[.6,.66,.68]},lamierablu:{t:"lamiera",s:2.4,c:[.2,.42,.58]},rosa:{t:"intonaco",s:4,c:[.93,.58,.48]},giallo:{t:"intonaco",s:4,c:[.96,.76,.38]},celeste:{t:"intonaco",s:4,c:[.5,.74,.8]},piastrelle:{t:"piastrelle",s:2,c:[.86,.78,.66]},asse:{t:"legno",s:2,c:[.78,.62,.44]}},J_={abete:[.5,3,.5],alberone:[1,9,1],lampione:[.24,3.4,.24],panchina:[1.7,.5,.6],botte:[.8,1,.8],cassa:[1.2,1.2,1.2],regalo:[1,.9,1],pupazzo:[1,1.7,1],slitta:[1.8,1.2,3.6],bancarella:[2.6,1.05,1.2],roccia:[1.5,1.1,1.4],legnaia:[2.4,1.2,.9],staccionata:[2.4,1,.12],camino:[.9,1.6,.9],tavolo:[2.4,.9,1],scaffale:[2.6,2.3,.7],pozzo:[1.9,1,1.9],container:[6.1,2.6,2.44],bidone:[.62,.92,.62],pallet:[1.2,.5,1.2],palma:[.4,4,.4],bitta:[.5,.55,.5],peschereccio:[3.4,1,9],cabina:[2,2.4,2.2],ombrellone:[.1,2.2,.1],muletto:[1.3,1.9,2.5],vaso:[.7,.8,.7],faro:[4.6,14,4.6]},Hl=class{constructor(t,e,i,s){Object.assign(this,{id:t,name:e,half:i,env:s,boxes:[],ramps:[],props:[],lights:[],spawns:[],medkits:[],wires:[]})}box(t,e,i,s,r,a,o,l={}){return this.boxes.push({a:[Math.min(t,s),Math.min(e,r),Math.min(i,a)],b:[Math.max(t,s),Math.max(e,r),Math.max(i,a)],mat:o,solid:l.solid!==!1,draw:l.draw!==!1&&!!o,ice:o==="ghiaccio"}),this}deco(...t){return this.box(...t,{solid:!1})}clip(...t){return this.box(...t,null)}ramp(t,e,i,s,r,a,o,l,c={}){return this.ramps.push({a:[Math.min(t,s),e,Math.min(i,a)],b:[Math.max(t,s),r,Math.max(i,a)],dir:o,mat:l,stairs:!!c.stairs,solid:c.solid!==!1}),this}prop(t,e,i,s,r=0,a=1,o=null,l=!0){this.props.push({t,p:[e,i,s],r,s:a,col:o});let c=J_[t];if(!c||!l)return this;let h=Math.round(r/90)%2,d=(h?c[2]:c[0])*a/2,u=(h?c[0]:c[2])*a/2;if(this.clip(e-d,i,s-u,e+d,i+c[1]*a,s+u),t==="bancarella"){let f=(h?.75:1.45)*a,p=(h?1.45:.75)*a;this.clip(e-f,i+2.25*a,s-p,e+f,i+2.4*a,s+p)}return this}light(t,e,i,s=[1,.62,.28],r=60,a=.15){return this.lights.push({p:[t,e,i],c:s,w:r,r:a}),this}lamp(t,e,i,s=0){return this.prop("lampione",t,e,i,s).light(t,e+2.95,i,void 0,75,.2)}spawn(...t){return this.spawns.push(t),this}medkit(...t){return this.medkits.push(t),this}wall(t,e,i,s,r,a,o,l,c=[],h=null){let d=(f,p,v,g,m=l,_=o,S)=>{p-f>.01&&g-v>.01&&(t==="x"?this.box(f,v,e-_/2,p,g,e+_/2,m,S):this.box(e-_/2,v,f,e+_/2,g,p,m,S))},u=i;for(let[f,p,v,g]of[...c].sort((m,_)=>m[0]-_[0])){if(d(u,f-p/2,r,a),d(f-p/2,f+p/2,r,r+v),d(f-p/2,f+p/2,r+g,a),h){let m={solid:!1},_=o+.1;d(f-p/2-.12,f-p/2,r+v,r+g+.14,h,_,m),d(f+p/2,f+p/2+.12,r+v,r+g+.14,h,_,m),d(f-p/2,f+p/2,r+g,r+g+.14,h,_,m),v>0&&d(f-p/2-.18,f+p/2+.18,r+v-.1,r+v+.02,h,o+.26,m)}u=f+p/2}return d(u,s,r,a),this}house(t,e,i,s,r,a,o,l,c={}){let d={d:[1.7,0,2.45],w:[1.5,1,2.25],g:[3.2,0,3.1],b:[2.4,.95,2.4]},u=f=>(f||[]).map(([p,v,g=0])=>[v,d[p][0],d[p][1]+g,d[p][2]+g]);if(a.forEach((f,p)=>{let v=p*r,g=v+r;this.wall("x",e+.3/2,t,i,v,g,.3,o,u(f.n),l).wall("x",s-.3/2,t,i,v,g,.3,o,u(f.s),l).wall("z",t+.3/2,e+.3,s-.3,v,g,.3,o,u(f.w),l).wall("z",i-.3/2,e+.3,s-.3,v,g,.3,o,u(f.e),l)}),this.box(t+.3,0,e+.3,i-.3,.06,s-.3,c.floor||"legno"),l)for(let[f,p]of[[t,e],[i,e],[t,s],[i,s]])this.deco(f-.12,0,p-.12,f+.12,a.length*r-.01,p+.12,l);if(l)for(let f=1;f<=a.length;f++){let p=f*r;this.deco(t-.06,p-.22,e-.06,i+.06,p-.03,e+.02,l).deco(t-.06,p-.22,s-.02,i+.06,p-.03,s+.06,l).deco(t-.06,p-.22,e+.02,t+.02,p-.03,s-.02,l).deco(i-.02,p-.22,e+.02,i+.06,p-.03,s-.02,l)}return this}slab(t,e,i,s,r,a,o,l){if(!l)return this.box(t,r-a,e,i,r,s,o);let[c,h,d,u]=l;return h>e&&this.box(t,r-a,e,i,r,h,o),u<s&&this.box(t,r-a,u,i,r,s,o),c>t&&this.box(t,r-a,Math.max(h,e),c,r,Math.min(u,s),o),d<i&&this.box(d,r-a,Math.max(h,e),i,r,Math.min(u,s),o),this}gable(t,e,i,s,r,a,o,l,c=.5){if(o==="x"){let d=(e+s)/2;return this.ramp(t-c,r,e-c,i+c,r+a,d,"+z",l).ramp(t-c,r,d,i+c,r+a,s+c,"-z",l)}let h=(t+i)/2;return this.ramp(t-c,r,e-c,h,r+a,s+c,"+x",l).ramp(h,r,e-c,i+c,r+a,s+c,"-x",l)}rail(t,e,i,s,r,a="legnoscuro",o=.95){let l=Math.max(1,Math.round((s-i)/1.6)),c=(h,d,u,f,p,v)=>t==="x"?this.box(h,u,e-p,d,f,e+p,a,{solid:v}):this.box(e-p,u,h,e+p,f,d,a,{solid:v});c(i,s,r+o-.1,r+o,.07,!1),c(i,s,r+o*.45,r+o*.45+.08,.035,!1);for(let h=0;h<=l;h++){let d=i+(s-i-.12)*h/l;c(d,d+.12,r,r+o,.06,!1)}return t==="x"?this.clip(i,r,e-.08,s,r+o,e+.08):this.clip(e-.08,r,i,e+.08,r+o,s),this}bounds(t=40){let e=this.half;return this.clip(-e-3,-2,-e-3,e+3,t,-e).clip(-e-3,-2,e,e+3,t,e+3).clip(-e-3,-2,-e,-e,t,e).clip(e,-2,-e,e+3,t,e)}};function K_(){let n=new Hl("borgo","Borgo di Natale",28,{sky:"notte",fog:[2372700,.0105],sun:{dir:[-.45,.62,-.55],c:[.55,.7,1],w:1.05},amb:[.16,.23,.46],weather:"neve"});n.box(-28,-1,-28,28,0,28,"neve").bounds(),n.box(-11,0,-11,11,.05,11,"lastricato").box(-2.4,0,-16,2.4,.04,-11,"lastricato").box(-2.2,0,11,2.2,.04,17,"lastricato").box(11,0,-2,26,.04,2,"lastricato").box(-14.5,0,-2,-11,.04,2,"lastricato");for(let e of[-1,1]){n.box(-28,0,e*28,28,4.2,e*27.2,"pietra").box(e*28,0,-27.2,e*27.2,4.2,27.2,"pietra");for(let i=-27;i<28;i+=2.4)n.deco(i,4.2,e*28,i+1.3,4.9,e*27.3,"pietra").deco(i-.04,4.9,e*28.05,i+1.34,5.02,e*27.24,"neve").deco(e*28,4.2,i,e*27.3,4.9,i+1.3,"pietra").deco(e*28.05,4.9,i-.04,e*27.24,5.02,i+1.34,"neve")}n.house(-25,-25,-13,-15,3.2,[{s:[["d",-19],["w",-23],["w",-15.2]],e:[["d",-20]],n:[["w",-15.5]]},{e:[["d",-17.6]],s:[["w",-22.4],["w",-19],["w",-15.4]],w:[["w",-20]]}],"intonaco","legnoscuro"),n.slab(-24.7,-24.7,-13.3,-15.3,3.2,.22,"legno",[-23.6,-24.7,-18.6,-23.1]).ramp(-23.6,.06,-24.7,-18.6,3.2,-23.1,"+x","legnoscuro",{stairs:1}).rail("x",-23.05,-23.6,-18.7,3.2),n.slab(-24.7,-24.7,-13.3,-15.3,6.4,.22,"legnoscuro").gable(-25,-25,-13,-15,6.4,3.3,"x","neve").prop("camino",-22,7.6,-18.5,0,1,null,!1),n.prop("tavolo",-16,.06,-17.4,90).prop("scaffale",-24.2,.06,-18.5,90).prop("botte",-14.2,.06,-23.8).prop("cassa",-23.9,3.2,-16.3,0,.9).prop("tavolo",-15.6,3.2,-23.8,0).light(-19,2.6,-19.5,void 0,70).light(-18,5.8,-19.5,void 0,70),n.box(-13,2.95,-19.3,12,3.2,-16,"legno");for(let e of[-9,-4.2,4.2,9])n.box(e-.3,0,-19.1,e+.3,2.95,-18.5,"legnoscuro").box(e-.3,0,-16.8,e+.3,2.95,-16.2,"legnoscuro");n.rail("x",-19.2,-13,12,3.2).rail("x",-16.08,-13,-1.5,3.2).rail("x",-16.08,1.5,12,3.2).ramp(-1.5,.04,-16,1.5,3.2,-10.8,"-z","pietra",{stairs:1}),n.box(-6.5,3.2,-18.1,-5.3,4.3,-17.1,"legnoscuro").box(5.2,3.2,-18.1,6.4,4.3,-17.1,"legnoscuro"),n.house(12,-25,25,-13,3.2,[{s:[["d",15.2],["w",18.6]],w:[["d",-21.5]],e:[["w",-19]],n:[["w",18.5]]}],"rosso","legnoscuro").slab(12.3,-24.7,24.7,-13.3,3.2,.22,"legno").box(12,3.2,-25,25,4.1,-24.6,"rosso").box(24.6,3.2,-24.6,25,4.1,-13,"rosso").box(12,3.2,-24.6,12.4,4.1,-19.4,"rosso").box(12,3.2,-15.9,12.4,4.1,-13.4,"rosso").box(12,3.2,-13.4,20.8,4.1,-13,"rosso").box(23.2,3.2,-13.4,24.6,4.1,-13,"rosso");for(let e of[[11.95,-25.05,25.05,-24.55],[24.55,-24.55,25.05,-12.95],[11.95,-13.45,20.8,-12.95]])n.deco(e[0],4.1,e[1],e[2],4.2,e[3],"neve");n.ramp(20.8,0,-13,23.2,3.2,-7.6,"-z","pietra",{stairs:1}).box(16.6,3.2,-20,19.8,4.4,-18.8,"legno").deco(16.5,4.4,-20.1,19.9,4.5,-18.7,"neve").prop("camino",23.4,3.2,-23.4).prop("cassa",14,3.2,-23.4).prop("cassa",23.6,3.2,-15,0,.9),n.prop("scaffale",18,.06,-24.2).prop("tavolo",18,.06,-18).prop("regalo",22,.06,-23,0,1,["#c8303a","#f3d27a"]).prop("regalo",23.5,.06,-21.6,0,.8,["#2e7d5b","#f2f0e8"]).light(18.5,2.6,-19,void 0,80).light(18,5.5,-16,void 0,30),n.house(-25,13,-13,25,3.2,[{n:[["d",-19],["w",-22.8],["w",-15.2]],e:[["d",19],["w",15.6],["w",22.4]]},{n:[["d",-19],["w",-22.8],["w",-15.2]],e:[["w",16],["w",21.5]],s:[["w",-15.5]]}],"verde","legnoscuro"),n.slab(-24.7,13.3,-13.3,24.7,3.2,.22,"legno",[-23.6,23.1,-18.6,24.7]).ramp(-23.6,.06,23.1,-18.6,3.2,24.7,"+x","legnoscuro",{stairs:1}).rail("x",23.05,-23.6,-18.7,3.2).slab(-24.7,13.3,-13.3,24.7,6.4,.22,"legnoscuro").gable(-25,13,-13,25,6.4,3.6,"z","neve").prop("camino",-22.4,7.4,21,0,1,null,!1),n.box(-23.5,2.98,11.2,-14.5,3.2,13,"legno").rail("x",11.3,-23.5,-14.5,3.2).rail("z",-23.42,11.3,13,3.2).rail("z",-14.58,11.3,13,3.2);for(let e of[-23.2,-19-1.6,-19+1.6,-14.8])n.box(e-.12,0,11.3,e+.12,2.98,11.54,"legnoscuro");n.prop("tavolo",-21.5,.06,17).prop("tavolo",-17,.06,21.4).prop("botte",-24,.06,14.2).prop("botte",-23.1,.06,14.1).prop("cassa",-14.2,3.2,18.8,0,1).prop("scaffale",-24.2,3.2,17,90).light(-19,2.6,18.5,void 0,80).light(-18,5.8,18.5,void 0,70),n.house(12,12,25,25,5.6,[{n:[["g",16.2],["b",22.4,2.8]],w:[["g",18.5]],e:[["w",15,2.8],["w",21,2.8]]}],"mattoni","legnoscuro",{floor:"lastricato"}).box(20.4,2.55,12.3,24.7,2.8,24.7,"legno").ramp(15.2,.06,23,20.4,2.8,24.7,"+x","legnoscuro",{stairs:1}).rail("z",20.45,12.3,22.9,2.8).box(20.5,0,17.8,20.9,2.55,18.2,"legnoscuro").box(20.5,0,12.5,20.9,2.55,12.9,"legnoscuro"),n.slab(12.3,12.3,24.7,24.7,5.6,.22,"legnoscuro").gable(12,12,25,25,5.6,3.4,"z","neve").prop("tavolo",16,.06,17.4).prop("tavolo",16,.06,20.4).prop("regalo",16.4,.96,17.4,0,.5,["#d9a02b","#b3202c"]).prop("regalo",15.4,.96,20.4,0,.45,["#3a6ea5","#f3f0e6"]).prop("scaffale",24.1,.06,15,90).prop("scaffale",24.1,.06,19,90).prop("regalo",13.2,.06,24,0,1.1,["#b3202c","#f3f0e6"]).prop("regalo",13.1,.06,22.7,0,.8,["#2e7d5b","#d9a02b"]).prop("cassa",23.8,2.8,23.6).prop("regalo",23.9,2.8,14,0,.9,["#3a6ea5","#d9a02b"]).light(16.5,4.4,18.5,void 0,150,.3).light(22.6,2.1,17,void 0,45).light(22.6,5,20,void 0,60),n.box(-2.7,.05,-2.7,2.7,.45,2.7,"pietra").box(-1.9,.45,-1.9,1.9,.85,1.9,"pietra").prop("alberone",0,.85,0).light(2.6,2.2,2.6,[1,.75,.4],45,.3).light(-2.6,2.2,-2.6,[1,.75,.4],45,.3).light(0,7.5,3.4,[1,.7,.4],40,.3).light(0,7.5,-3.4,[1,.7,.4],40,.3);let t=[["#b3202c","#f3f0e6"],["#2e7d5b","#d9a02b"],["#d9a02b","#b3202c"],["#3a6ea5","#f3f0e6"]];[[2.1,1],[-2.2,.6],[.8,-2.25],[-1,2.2]].forEach(([e,i],s)=>n.prop("regalo",e,.45,i,20*s,.6,t[s])),[[-7.4,-5.6,90,"#b3202c"],[7.4,-5.6,90,"#2e7d5b"],[-7.4,5.6,90,"#d08a1e"],[7.4,5.6,90,"#2f5d8c"]].forEach(([e,i,s,r])=>n.prop("bancarella",e,.05,i,s,1,[r,"#f3ead8"]).light(e,1.95,i,void 0,28,.1)),[[-10.4,-10.4],[10.4,-10.4],[-10.4,10.4],[10.4,10.4],[13,-3],[-13.4,3],[3.4,18.4],[-3.4,18.4],[26,6],[-26.4,-10]].forEach(([e,i])=>n.lamp(e,0,i)),n.prop("panchina",-4.6,.05,9.6).prop("panchina",4.6,.05,9.6).prop("panchina",-4.6,.05,-9.2,180).prop("panchina",4.6,.05,-9.2,180).prop("botte",9.6,.05,-3).prop("botte",-9.7,.05,-3.1).prop("cassa",9.8,.05,9).prop("cassa",-9.7,.05,8.8),n.wires.push([[-10.4,3.2,-10.4],[0,8.3,0]],[[10.4,3.2,-10.4],[0,8.3,0]],[[-10.4,3.2,10.4],[0,8.3,0]],[[10.4,3.2,10.4],[0,8.3,0]],[[-10.4,3.2,10.4],[-3.4,3.2,18.4]],[[10.4,3.2,10.4],[3.4,3.2,18.4]],[[-13,5.6,-17.6],[12,4.4,-17.6]]),n.box(-7.5,0,19,7.5,1.2,27.2,"pietra").deco(-7.5,1.2,19.5,7.5,1.26,27.2,"neve").ramp(-2.2,0,16.6,2.2,1.2,19,"+z","pietra",{stairs:1}).box(-7.5,1.2,19,-2.4,2.1,19.4,"pietra").box(2.4,1.2,19,7.5,2.1,19.4,"pietra").deco(-7.5,2.1,18.95,-2.4,2.2,19.45,"neve").deco(2.4,2.1,18.95,7.5,2.2,19.45,"neve").prop("slitta",0,1.26,23.2,90).prop("regalo",-5.6,1.26,25.6,0,1.2,t[0]).prop("regalo",-4.2,1.26,26.2,0,.8,t[2]).prop("regalo",5.4,1.26,25.8,0,1.1,t[1]).prop("regalo",5.5,2.25,25.8,15,.7,t[3]).light(0,3.4,25.5,void 0,60).ramp(-10.2,0,24.6,-7.5,1.2,27.2,"+x","neve").ramp(7.5,0,24.6,10.2,1.2,27.2,"-x","neve"),n.box(-26,0,-8,-15,.03,7,"ghiaccio").prop("pupazzo",-20.5,.03,-.4,90).box(-18,0,4.4,-15.6,1.1,5.4,"neve").box(-25.6,0,-4.6,-23,1.1,-3.6,"neve").box(-17.8,0,-6.4,-16.8,1.1,-3.6,"neve").prop("abete",-26,0,8.8,20,1.1).prop("abete",-26.2,0,-12.4,70,1).prop("abete",-14.8,0,-11.6,0,.9).prop("roccia",-23.6,0,8.8,30).prop("staccionata",-16.6,0,7.7).prop("staccionata",-20,0,7.7).prop("cassa",-23.4,0,3.2,0,1).prop("abete",-15.6,0,9.6,0,.85),n.prop("abete",17,0,-4.4,0,1.2).prop("abete",25.4,0,-5,40,1.05).prop("abete",19,0,5.4,80,1.15).prop("abete",25.6,0,9.6,10,1.1).prop("abete",14,0,8,60,.9).prop("legnaia",22,0,4.4).prop("roccia",16.4,0,3.8,10,1).prop("roccia",23.4,0,-3.6,80,1.1).prop("cassa",25.8,0,-9.6).prop("cassa",25.8,1.2,-9.6,0,.85).prop("pozzo",20.4,.04,0).prop("pupazzo",14.8,0,-8.8,200,1).box(13,0,-7.2,16,1.05,-6.4,"neve"),[[-34,-40,1.2],[-14,-44,1.6],[8,-42,1.3],[30,-41,1.5],[44,-20,1.4],[43,6,1.7],[41,30,1.3],[18,43,1.5],[-8,42,1.3],[-31,41,1.6],[-44,18,1.4],[-43,-8,1.5]].forEach(([e,i,s],r)=>n.prop("monte",e*1.75,-2,i*1.75,r*77,s*1.5,null,!1)),[[-20,-33,0],[2,-34,1],[21,-33,2],[34,-14,1],[34,12,0],[33,26,2],[10,34,0],[-14,34,2],[-34,20,1],[-34,-2,0],[-33,-20,2]].forEach(([e,i,s],r)=>n.prop("casetta",e,0,i,[0,0,0,270,270,270,180,180,90,90,90][r],1.15,[["#a5423a","#cfa14a","#4d7565"][s],"#3a2618"],!1));for(let e=0;e<26;e++){let i=e/26*6.283+.1,s=41+e*37%9;n.prop("abete",Math.cos(i)*s,0,Math.sin(i)*s,e*50,1.6+e%3*.4,null,!1)}return[[-20,0,-12.5],[-23,.06,-20.5],[-16,3.2,-19],[0,3.2,-18],[18,3.2,-22],[22,.06,-16],[25.5,0,0],[15,0,-1],[22,.06,22],[22.5,2.8,16],[0,1.26,21],[-10,0,21],[-19,.06,21.6],[-17,3.2,15.5],[-25,0,6],[-14,0,8.6],[8.8,0,14.5],[0,0,-24],[-9,0,-23],[9,0,-23]].forEach(e=>n.spawn(...e)),[[-19,3.2,-17],[18,3.2,-16],[22.5,2.8,22],[-20.5,3.2,20],[0,.04,14.5],[-20.5,.03,2.4],[20.4,0,2.6],[0,0,-21.5]].forEach(e=>n.medkit(...e)),n}function j_(){let n=new Hl("porto","Porto Vecchio",30,{sky:"tramonto",fog:[15776138,.0062],sun:{dir:[.62,.42,.52],c:[1,.74,.46],w:5.2},amb:[.42,.52,.7],weather:"gabbiani",sea:-1.1});n.box(-30,-1.6,-30,30,0,22,"cemento").bounds().clip(-30,0,21.8,-21.2,30,22.1).clip(-18.8,0,21.8,14.8,30,22.1).clip(17.2,0,21.8,30,30,22.1),n.prop("peschereccio",-20,-.9+.75,26,0,1,["#2f6f8f","#f0e6d2","#c8452f"],!1).clip(-21.7,-1,22.1,-18.3,.55,29.6).clip(-20.9,.55,25.8,-19.1,2.7,27.6).clip(-21.9,.55,22.2,-21.6,30,30).clip(-18.4,.55,22.2,-18.1,30,30).ramp(-21,0,20.8,-19,.55,22.1,"+z","asse"),n.prop("peschereccio",16,-.9+.75,26,0,1,["#c8452f","#f0e6d2","#2f6f8f"],!1).clip(14.3,-1,22.1,17.7,.55,29.6).clip(15.1,.55,25.8,16.9,2.7,27.6).clip(14.1,.55,22.2,14.4,30,30).clip(17.6,.55,22.2,17.9,30,30).ramp(15,0,20.8,17,.55,22.1,"+z","asse");for(let l=-26;l<28;l+=6)Math.abs(l+20)>2.5&&Math.abs(l-16)>2.5&&n.prop("bitta",l,0,21.2);n.deco(-30,-.02,20.4,30,.03,20.7,"giallo").deco(-30,0,21.7,30,.12,22,"pietra");let t=[-28,-23.4,-18.8,-14.2,-9.6,-5,-.4,4.2,8.8,13.4];n.box(-30,3.2,-26,14,3.5,-20.6,"piastrelle").box(-30,0,-30,14,3.2,-26,"crema");for(let l of t)n.box(l-.35,0,-21.3,l+.35,3.2,-20.6,"crema").deco(l-.45,2.85,-21.4,l+.45,3.2,-20.52,"pietra").deco(l-.45,0,-21.4,l+.45,.3,-20.52,"pietra");n.box(-30,3.5,-20.95,-26.6,4.35,-20.6,"crema").box(-24.2,3.5,-20.95,1.8,4.35,-20.6,"crema").box(4.2,3.5,-20.95,14,4.35,-20.6,"crema").box(13.65,3.5,-26,14,4.35,-20.95,"crema").ramp(-26.6,0,-20.6,-24.2,3.5,-14.8,"-z","pietra",{stairs:1}).ramp(1.8,0,-20.6,4.2,3.5,-14.8,"-z","pietra",{stairs:1}),[["rosa",-30,-21,11],["giallo",-21,-11.5,13],["celeste",-11.5,-3,10.4],["crema",-3,5,12.4],["rosso",5,14,10.8]].forEach(([l,c,h,d])=>{n.box(c,3.5,-30,h,d,-26,l).deco(c-.1,d,-30.2,h+.1,d+.25,-25.6,"tegole");for(let u=4.6;u<d-1.8;u+=3)for(let f=c+1.5;f<h-1;f+=2.7)n.prop("finestra",f,u,-26,0,1,[["#2f6b57","#7a3b2a","#2f5d7c"][Math.floor(f+40)%3]],!1)});for(let l=0;l<9;l++){let c=-25.7+4.6*l;l%2?n.prop("finestra",c,.9,-26,0,1.1,["#2f6b57"],!1):n.prop("portone",c,0,-26,0,1,["#6b3a25"],!1)}n.prop("tavolo",-16.5,0,-24.4).prop("botte",-8,0,-25).prop("botte",-7.1,0,-25.2).prop("cassa",6.4,0,-25).prop("vaso",-11.8,3.5,-21.6).prop("vaso",-2.6,3.5,-21.6).prop("ombrellone",-18,3.5,-23.5,0,1,["#c8452f","#f3ead8"]).prop("tavolo",-18,3.5,-23.5,0,.8).prop("ombrellone",8.6,3.5,-23.5,0,1,["#2f6f8f","#f3ead8"]).prop("tavolo",8.6,3.5,-23.5,0,.8).prop("cassa",-5.6,3.5,-23.4).prop("vaso",12.8,3.5,-25),n.house(-29,-13,-15,11,6.4,[{e:[["g",-8],["g",5],["b",-1.5,3]],n:[["g",-20]],s:[["g",-20],["b",-26.4,3]]}],"mattoni",null,{floor:"cemento"}).slab(-28.7,-12.7,-15.3,10.7,6.4,.25,"lamiera").box(-28.7,2.8,-12.7,-24.2,3,10.7,"lamiera").box(-24.2,2.8,-4.2,-15.3,3,-.2,"lamiera"),n.ramp(-24.2,.06,1.6,-18.6,3,3.4,"-x","lamierablu",{stairs:1}).rail("z",-24.15,-12.7,-4.2,3,"lamierablu").rail("z",-24.15,-.2,1.5,3,"lamierablu").rail("z",-24.15,3.5,10.7,3,"lamierablu").rail("x",-4.15,-24.2,-15.3,3,"lamierablu").rail("x",-.25,-24.2,-15.3,3,"lamierablu");for(let[l,c]of[[-24.4,-8],[-24.4,7],[-17,-4],[-17,-.4]])n.box(l-.15,0,c-.15,l+.15,2.8,c+.15,"lamierablu");n.prop("scaffale",-28.2,.06,-9,90).prop("scaffale",-28.2,.06,-5,90).prop("scaffale",-28.2,.06,5,90).prop("muletto",-20.5,.06,-8.6,90,1,["#e0a020","#2b2b30"]).prop("cassa",-17.4,.06,-11.4).prop("cassa",-18.7,.06,-11.5).prop("cassa",-18,1.26,-11.4,0,.9).prop("cassa",-17,.06,9.2,0,1.1).prop("bidone",-22.6,.06,9.4,0,1,["#2f6f8f"]).prop("bidone",-23.3,.06,9,0,1,["#c8452f"]).prop("cassa",-27,3,9,0,1).prop("cassa",-27.4,3,-11,0,1).prop("pallet",-21,.06,7).light(-20,5.6,-7,[1,.85,.6],120,.3).light(-20,5.6,6,[1,.85,.6],120,.3).light(-26,2.4,-2,[1,.85,.6],40,.2);let e=(l,c,h,d,u)=>n.prop("container",l,c,h,d,1,[u]),[i,s,r,a,o]=["#b8402c","#2b6384","#3f7d62","#d99a2b","#d8d2c4"];e(-6,0,-9,0,i),e(-5,2.6,-9.05,0,s),e(4.6,0,-7,90,r),e(11.5,0,-13.5,0,a),e(9.8,0,2.6,90,s),e(9.8,2.6,3.4,90,i),e(-4,0,5.6,0,a),e(-9.6,0,14,90,o),e(1.6,0,13.6,0,i),e(1,2.6,13.6,0,r),e(18.8,0,-7,0,o),e(20,2.6,-7,0,a),e(4.6,0,-.6,90,o),n.ramp(-12.8,0,-9.9,-9.05,2.6,-8.1,"+x","asse").ramp(12.3,0,-8.1,15.75,2.6,-6.3,"+x","asse").box(-7.6,2.45,-.9-2.2,-6,2.6,4.4,"asse",{solid:!0}).ramp(-.95,0,5,3,2.6,6.6,"-x","asse").box(-8.2,2.45,-7.78,-6.6,2.6,-3.1,"asse").box(5.82,2.45,-2,8.58,2.6,-.4,"asse").ramp(8.6,0,5.7,11,2.6,9.6,"-z","asse").ramp(-8.35,0,12.8,-4.6,2.6,14.4,"-x","asse"),n.prop("gru",12.6,0,17.2,0,1,["#d9862b","#3a3f46"],!1);for(let[l,c]of[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]])n.clip(12.6+l-.22,0,17.2+c-.22,12.6+l+.22,7,17.2+c+.22);return n.house(19,4,29,16,3.2,[{w:[["d",10],["w",6.4],["w",13.6]],n:[["d",24]],s:[["w",22],["w",26]]},{w:[["d",10],["w",6.4],["w",13.6]],n:[["w",22],["w",26]],s:[["d",24]]}],"celeste","crema",{floor:"piastrelle"}).slab(19.3,4.3,28.7,15.7,3.2,.22,"legno",[27.1,5.2,28.7,10.4]).ramp(27.1,.06,5.2,28.7,3.2,10.4,"+z","legno",{stairs:1}).rail("z",27.05,5.2,10.3,3.2).slab(19.3,4.3,28.7,15.7,6.4,.22,"crema").gable(19,4,29,16,6.4,2.2,"z","tegole"),n.box(17.2,2.98,7.4,19,3.2,12.6,"crema").rail("z",17.3,7.4,12.6,3.2,"crema").rail("x",7.48,17.3,19,3.2,"crema").rail("x",12.52,17.3,19,3.2,"crema").box(22,2.98,16,26,3.2,18,"crema").rail("x",17.9,22,26,3.2,"crema").rail("z",22.08,16,17.9,3.2,"crema").ramp(26,0,16.2,30,3.2,17.9,"-x","pietra",{stairs:1}),n.prop("tavolo",23,.06,12.6).prop("scaffale",20,.06,5,0).prop("tavolo",22,3.2,6.6).prop("scaffale",28.2,3.2,13.8,90).prop("cassa",20.4,3.2,14.8,0,.9).light(24,2.6,10,[1,.85,.6],60).light(24,5.8,10,[1,.85,.6],60),n.box(18,0,-28,30,1.2,-17,"pietra").prop("faro",24.5,1.2,-23,0,1,["#f0ece2","#b8402c"]).ramp(18.8,0,-17,21.4,1.2,-14.6,"-z","pietra",{stairs:1}).box(18,1.2,-28,18.4,2.1,-17,"pietra").box(22,1.2,-17.4,30,2.1,-17,"pietra").prop("cassa",28.4,1.2,-18.6).prop("roccia",19.6,1.2,-26.4,0,.9).box(14,0,-30,18,4.5,-26,"pietra").ramp(14,0,-26,18,1.2,-23.4,"-z","pietra").box(14,0,-28,18,1.2,-26,"pietra"),[[15.6,0,-18.4],[-13.2,0,-16.6],[28.2,0,1],[28,0,-11.6],[-12.4,0,19]].forEach(([l,c,h],d)=>n.prop("palma",l,c,h,d*70,1+d%2*.15)),[[-2,0,-15.8,1],[.2,0,-13,1],[15.4,0,8.6,1],[14,0,-2.6,1.1],[-12.6,0,1.6,1],[22.6,0,-1.4,1],[22.6,1.2,-1.4,.85],[6.4,0,18.6,1],[-1.6,0,-.6,1.1]].forEach(([l,c,h,d])=>n.prop("cassa",l,c,h,0,d)),[[-12.8,-5],[-12.9,-4.2],[15,1.6],[6.9,9.6],[-3.2,18.8],[24.6,-3.4],[25.3,-3.2]].forEach(([l,c],h)=>n.prop("bidone",l,0,c,0,1,[[s,i,a][h%3]])),n.prop("pallet",-12.4,0,12).prop("pallet",19,0,19.6).prop("muletto",-6.4,0,18.4,60,1,["#e0a020","#2b2b30"]).prop("vaso",17.6,0,6.4).prop("vaso",17.6,0,13.7).prop("ombrellone",27.4,0,-6.6,0,1.1,["#d99a2b","#f3ead8"]).prop("panchina",27.4,0,-8.4),[[-48,-52,1.8],[-10,-62,2.2],[30,-56,2],[62,-34,1.7],[66,2,1.6],[-64,-20,1.9],[-66,14,1.5]].forEach(([l,c,h],d)=>n.prop("collina",l*1.8,-3,c*1.8,d*60,h*1.15,null,!1)),[[-36,-12,1,"rosa"],[-37,2,0],[36,-22,1],[37,-6,0],[37,10,2]].forEach(([l,c,h],d)=>n.prop("casetta",l,0,c,l<0?90:270,1.3,[["#e8a07e","#ecc071","#8fb9c0"][h],"#b5573f","sole"],!1)),n.prop("vela",-4,-.9,62,40,1.4,["#f3ead8","#7a3b2a"],!1).prop("vela",34,-.9,78,100,1.6,["#d9862b","#2b2b30"],!1).prop("vela",-46,-.9,70,10,1.5,["#c8452f","#f0e6d2"],!1),[[-22,.06,-10],[-26.5,3,-7],[-20,.06,8],[-28,0,15],[-20,.6,24.4],[-14,0,-18.5],[-22,0,-24],[0,0,-23],[10,3.5,-22],[-20,3.5,-22],[9,0,-18.2],[25,0,-13],[28.4,1.2,-26.6],[16,.6,24.4],[23,.06,8],[24,3.2,13],[27.5,0,20],[-1,0,18],[1,0,-3.6],[14.6,0,11.6]].forEach(l=>n.spawn(...l)),[[-26.5,3,5],[-8.6,2.6,-9],[22,3.2,10],[-9,3.5,-23.4],[-9.6,2.6,14],[27,1.2,-20],[0,0,1.6],[-20,0,18]].forEach(l=>n.medkit(...l)),n}var ap={borgo:K_,porto:j_};var Vl=class n{constructor(t){this.map=t,this.half=t.half,this.n=Math.ceil((t.half*2+8)/3),this.o=-t.half-4,this.s=[];for(let e of t.boxes)e.solid&&this.s.push({a:e.a,b:e.b,dir:null,ice:e.ice,mat:e.mat,k:0});for(let e of t.ramps)e.solid&&this.s.push({a:e.a,b:e.b,dir:e.dir,mat:e.mat,k:0});this.g=Array.from({length:this.n*this.n},()=>[]),this.stamp=1;for(let e of this.s){let[i,s,r,a]=this.range(e.a[0],e.b[0],e.a[2],e.b[2]);for(let o=i;o<=s;o++)for(let l=r;l<=a;l++)this.g[o*this.n+l].push(e)}this.buf=[]}ix(t){return Math.max(0,Math.min(this.n-1,Math.floor((t-this.o)/3)))}range(t,e,i,s){return[this.ix(t),this.ix(e),this.ix(i),this.ix(s)]}near(t,e,i){let[s,r,a,o]=this.range(t-i,t+i,e-i,e+i),l=this.buf;l.length=0;let c=++this.stamp;for(let h=s;h<=r;h++)for(let d=a;d<=o;d++)for(let u of this.g[h*this.n+d])u.k!==c&&(u.k=c,u.a[0]<t+i&&u.b[0]>t-i&&u.a[2]<e+i&&u.b[2]>e-i&&l.push(u));return l}static top(t,e,i){if(!t.dir)return t.b[1];let s=t.dir[1]==="x"?0:2,a=Math.max(0,Math.min(1,((s?i:e)-t.a[s])/(t.b[s]-t.a[s])));return t.dir[0]==="-"&&(a=1-a),t.a[1]+a*(t.b[1]-t.a[1])}ground(t,e,i,s){let r=-20,a=null;for(let o of this.near(t,e,i)){let l=n.top(o,Math.max(o.a[0],Math.min(o.b[0],t)),Math.max(o.a[2],Math.min(o.b[2],e)));l<=s&&l>r&&(r=l,a=o)}return this.hit=a,r}blocked(t,e,i,s,r,a=.5){for(let o of this.near(t,i,s)){let l=Math.max(o.a[0],Math.min(o.b[0],t)),c=Math.max(o.a[2],Math.min(o.b[2],i));if(!((l-t)**2+(c-i)**2>=s*s)&&n.top(o,l,c)>e+a&&o.a[1]<e+r)return!0}return!1}move(t,e){let i=Math.max(1,Math.ceil(Math.hypot(t.vx,t.vy,t.vz)*e/.22));e/=i;for(let s=0;s<i;s++){let r=t.ground?.5:.28;t.x+=t.vx*e,t.z+=t.vz*e;for(let c=0;c<3;c++){let h=!1;for(let d of this.near(t.x,t.z,t.r)){if(d.a[1]>=t.y+t.h||d.b[1]<=t.y+r)continue;let u=Math.max(d.a[0],Math.min(d.b[0],t.x)),f=Math.max(d.a[2],Math.min(d.b[2],t.z));if(d.dir&&n.top(d,u,f)<=t.y+r)continue;let p=t.x-u,v=t.z-f,g=p*p+v*v;if(g>=t.r*t.r)continue;if(g>1e-9){let _=Math.sqrt(g),S=t.r-_;p/=_,v/=_,t.x+=p*S,t.z+=v*S}else{let _=[t.x-d.a[0],d.b[0]-t.x,t.z-d.a[2],d.b[2]-t.z],S=_.indexOf(Math.min(..._));p=[-1,1,0,0][S],v=[0,0,-1,1][S],t.x+=p*(_[S]+t.r),t.z+=v*(_[S]+t.r)}let m=t.vx*p+t.vz*v;m<0&&(t.vx-=m*p,t.vz-=m*v),h=!0}if(!h)break}let a=t.y;t.y+=t.vy*e;let o=this.ground(t.x,t.z,t.r*.8,a+r),l=this.hit;if(t.vy<=0&&(t.y<=o||t.ground&&t.y-o<.35)?(t.y=o,t.vy=0,t.ground=!0,t.ice=!!(l&&l.ice),t.mat=l&&l.mat):(t.ground=!1,t.ice=!1),t.vy>0)for(let c of this.near(t.x,t.z,t.r*.8))c.a[1]>=a+t.h-.05&&c.a[1]<t.y+t.h&&(t.y=c.a[1]-t.h,t.vy=0)}}ray(t,e,i,s,r,a,o){let l=o;this.nx=0,this.ny=1,this.nz=0,this.rs=null;let c=++this.stamp,h=this.n,d=Math.floor((t-this.o)/3),u=Math.floor((i-this.o)/3),f=s>0?1:-1,p=a>0?1:-1,v=Math.abs(3/(s||1e-9)),g=Math.abs(3/(a||1e-9)),m=((s>0?d+1:d)*3+this.o-t)/(s||1e-9),_=((a>0?u+1:u)*3+this.o-i)/(a||1e-9),S=0;for(;S<l&&d>=0&&u>=0&&d<h&&u<h;){for(let b of this.g[d*h+u]){if(b.k===c)continue;b.k=c;let A=0,w=l,x=-1,T=0,P=!0;for(let L=0;L<3;L++){let B=L===0?t:L===1?e:i,q=L===0?s:L===1?r:a;if(Math.abs(q)<1e-9){if(B<b.a[L]||B>b.b[L]){P=!1;break}continue}let H=(b.a[L]-B)/q,D=(b.b[L]-B)/q,V=-1;if(H>D){let U=H;H=D,D=U,V=1}if(H>A&&(A=H,x=L,T=V),D<w&&(w=D),A>w){P=!1;break}}if(!P)continue;let C=x===0?T:0,F=x===1?T:0,O=x===2?T:0;if(b.dir){let L=b.dir[1]==="x"?0:2,B=(b.b[1]-b.a[1])/(b.b[L]-b.a[L])*(b.dir[0]==="+"?1:-1),q=b.dir[0]==="+"?b.a[1]:b.b[1],H=L?i:t,D=L?a:s,V=e-q-B*(H-b.a[L]),U=r-B*D;if(Math.abs(U)<1e-9){if(V>0)continue}else{let Z=-V/U;if(U<0){if(Z>A){A=Z;let lt=Math.hypot(1,B);C=L?0:-B/lt,F=1/lt,O=L?-B/lt:0,x=3}}else Z<w&&(w=Z);if(A>w)continue}}x<0||A>=l||(l=A,this.nx=C,this.ny=F,this.nz=O,this.rs=b)}m<_?(S=m,m+=v,d+=f):(S=_,_+=g,u+=p)}return l}los(t,e){let i=e.x-t.x,s=e.y-t.y,r=e.z-t.z,a=Math.hypot(i,s,r)||1e-6;return this.ray(t.x,t.y,t.z,i/a,s/a,r/a,a)>=a-.02}};var Gl=class{constructor(t){this.w=t;let e=t.half,i=this.n=Math.floor(e*2/.8);this.o=-e+(e*2-i*.8)/2+.8/2,this.x=[],this.y=[],this.z=[];let s=this.cells=Array.from({length:i*i},()=>[]);for(let c=0;c<i;c++)for(let h=0;h<i;h++){let d=this.o+c*.8,u=this.o+h*.8,f=new Set;for(let p of t.near(d,u,.05).slice()){let v=t.constructor.top(p,d,u);v>-.6&&v<7&&f.add(Math.round(v*100)/100)}for(let p of f)t.ground(d,u,.02,p+.45)>p+.02||(p=Math.max(p,t.ground(d,u,.28,p+.45)),!t.blocked(d,p,u,.3,1.75,.5)&&(s[c*i+h].push(this.x.length),this.x.push(d),this.y.push(p),this.z.push(u)))}let r=this.N=this.x.length;this.adj=Array.from({length:r},()=>[]);for(let c=0;c<i;c++)for(let h=0;h<i;h++)for(let d of s[c*i+h])for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){if(!u&&!f)continue;let p=c+u,v=h+f;if(!(p<0||v<0||p>=i||v>=i))for(let g of s[p*i+v]){let m=this.y[g]-this.y[d],_=Math.hypot(u,f)*.8,S=(this.x[d]+this.x[g])/2,b=(this.z[d]+this.z[g])/2;if(m>1.22||m<-7)continue;let A=t.ground(S,b,.05,Math.max(this.y[d],this.y[g])+.3),w=Math.abs(m)<=.45||Math.abs(m)<1&&Math.abs(A-(this.y[d]+this.y[g])/2)<.16,x=Math.max(this.y[d],this.y[g]);t.blocked(S,w?Math.min(this.y[d],this.y[g])+Math.abs(m)*.5:x,b,.3,1.7,w?.55:.1)||!w&&u&&f||this.adj[d].push([g,_+(w?Math.abs(m):m>0?2.2:1.2),w?0:m>0?1:2])}}this.g=new Float32Array(r),this.from=new Int32Array(r),this.kind=new Uint8Array(r),this.st=new Int32Array(r),this.cl=new Int32Array(r),this.run=0,this.comp=new Int32Array(r).fill(-1);let a=0,o=0,l=[];for(let c=0;c<r;c++)if(this.comp[c]<0){let h=0,d=[c];for(this.comp[c]=o;d.length;){let u=d.pop();h++;for(let[f]of this.adj[u])this.comp[f]<0&&(this.comp[f]=o,d.push(f))}l.push(h),h>l[a]&&(a=o),o++}this.main=a,this.size=l[a]}nearest(t,e,i){let s=Math.round((t-this.o)/.8),r=Math.round((i-this.o)/.8),a=-1,o=1e9;for(let l=0;l<5;l++){for(let c=s-l;c<=s+l;c++)for(let h=r-l;h<=r+l;h++)if(!(c<0||h<0||c>=this.n||h>=this.n||Math.max(Math.abs(c-s),Math.abs(h-r))!==l))for(let d of this.cells[c*this.n+h]){let u=this.y[d]-e,f=Math.hypot(this.x[d]-t,this.z[d]-i)+Math.abs(u)*(u>.6?4:1);f<o&&(o=f,a=d)}if(a>=0&&o<l*.8+1)break}return a}path(t,e,i=0){if(t<0||e<0)return null;let{g:s,from:r,st:a,cl:o,x:l,y:c,z:h,kind:d}=this,u=++this.run,f=[],p=_=>Math.hypot(l[_]-l[e],h[_]-h[e])+Math.abs(c[_]-c[e])*.5,v=(_,S)=>{let b=f.length;for(f.push([S,_]);b;){let A=b-1>>1;if(f[A][0]<=S)break;f[b]=f[A],b=A}f[b]=[S,_]},g=()=>{let _=f[0],S=f.pop();if(f.length){let b=0;for(;;){let A=2*b+1;if(A>=f.length||(A+1<f.length&&f[A+1][0]<f[A][0]&&A++,f[A][0]>=S[0]))break;f[b]=f[A],b=A}f[b]=S}return _[1]};s[t]=0,a[t]=u,r[t]=-1,v(t,p(t));let m=0;for(;f.length&&m++<9e3;){let _=g();if(_===e){let S=[];for(let b=e;b>=0;b=r[b])S.push({x:l[b],y:c[b],z:h[b],k:r[b]>=0?d[b]:0});return S.reverse()}if(o[_]!==u){o[_]=u;for(let[S,b,A]of this.adj[_]){let w=s[_]+b*(i?1+i*((S*7919+u*31)%17)/17:1);(a[S]!==u||w<s[S])&&(a[S]=u,s[S]=w,r[S]=_,d[S]=A,v(S,w+p(S)))}}}return null}};var Ti={value:0},Li={opaco:["Opaco",.82,0,0],lucido:["Lucido",.22,0,0],metallo:["Metallo",.3,.95,0],cromo:["Cromo",.06,1,0],velluto:["Velluto",1,0,0,200],neon:["Neon",.6,0,.85],iride:["Iridescente",.2,.35,0,100]},As=["Tinta unita","Mimetico","Righe","Diagonali","Scacchi","Pois","Esagoni","Tigre","Leopardo","Digitale","Galassia","Fiocchi","Sfumato","Fiamme","Tartan","Circuiti","Lava","Onde","Scaglie","Cristallo"],ru=["Nessuno","Guerriero","Mezza faccia","Banda","Stelle","Lacrime","Clown","Tricolore","Graffi","Lentiggini"],Q_=`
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
}`;function vr(n={}){let t=new ia({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:.9,...n});return t.u={uTime:Ti,uPS:{value:1},uFlash:{value:0},uFlashC:{value:new wt(1,1,1)},uIce:{value:0},uGone:{value:0},uTint:{value:new wt(1,1,1)}},t.onBeforeCompile=e=>{Object.assign(e.uniforms,t.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aAux; attribute vec3 aCol2; varying vec3 vBind; varying vec4 vAux; varying vec3 vCol2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBind=aBind; vAux=aAux; vCol2=aCol2;`).replace("attribute vec4 aAux;","attribute vec4 aAux; attribute vec3 aBind;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+Q_).replace("#include <color_fragment>",`#include <color_fragment>
        if(uGone>0.){ float g=n3(vBind*22.); if(g<uGone) discard; if(g<uGone+.09) diffuseColor.rgb=uFlashC*3.; }
        float em=vAux.z, sp=floor(vAux.w/100.+.001), id=floor(vAux.w-sp*100.+.5);
        if(id>29.5) diffuseColor.rgb=mix(diffuseColor.rgb,vCol2,paint(id-29.,vBind)); else if(id>.5){ vec4 k=pat(id,vBind,diffuseColor.rgb,vCol2,em); diffuseColor.rgb=mix(diffuseColor.rgb,k.rgb,k.a); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vAux.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vAux.y;").replace("#include <emissivemap_fragment>",`float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
        if(sp>.5&&sp<1.5){ vec3 ir=.5+.5*cos(6.2831*(fr*1.2+vBind.y*1.5+vec3(0.,.33,.67))); diffuseColor.rgb=mix(diffuseColor.rgb,ir,.25+.6*fr); } else if(sp>1.5) diffuseColor.rgb+=diffuseColor.rgb*fr*1.4;
        totalEmissiveRadiance+=diffuseColor.rgb*em+uFlashC*uFlash; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.82,1.),uIce*.75);`).replace("#include <opaque_fragment>",`outgoingLight=(outgoingLight-totalEmissiveRadiance)*uTint+totalEmissiveRadiance+diffuseColor.rgb*fr*.22*uTint;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"look",t}var Wl=new wt,Ke=n=>(Wl.set(n),[Wl.r,Wl.g,Wl.b]),op={DARK:["#16181c",.55,.1,0],METAL:["#9aa3ad",.32,.9,0],EYE:["#f4f1ea",.18,0,.03],PUPIL:["#08080a",.1,0,0],WHITE:["#f6f4ee",.8,0,0],GOLD:["#e0a63a",.28,.9,0]};function t1(n,t,e){let i=Li[t.fin]||Li.opaco,s=(i[4]||0)+(t.pat||0);switch(n){case"A":return[Ke(t.a),i[1],i[2],i[3],s,Ke(t.p||t.b)];case"B":return[Ke(t.b),i[1],i[2],i[3],i[4]||0];case"C":return[Ke(t.c),Math.min(i[1],.5),Math.max(i[2],.2),0,0];case"D":{let r=Ke(t.a),a=Ke(t.b);return[r.map((o,l)=>o*.28+a[l]*.35),i[1],i[2],0,i[4]||0]}case"GEM":return[Ke(t.g||"#5ff2ff").map((a,o)=>a*.85+Ke(t.a)[o]*.15),.08,.15,.42,100];case"ORN":return[Ke(t.c),.24,.75,.06,0];case"GLOW":return[Ke(t.g||"#5ff2ff"),.4,0,1.6,0];case"SKIN":return[Ke(e.skin),...e1(e),Ke(e.paintCol||"#c22")];case"SKIN2":return[Ke(e.skin2||"#f0e2d0"),.75,0,0,0];case"HAIR":{let r=Li[e.hairFin]||Li.opaco;return[Ke(e.hair),Math.min(r[1],.62),r[2],r[3],(r[4]||0)+(e.hairPat||0),Ke(e.hair2||e.hair)]}case"IRIS":return[Ke(e.iris),.12,0,.22,0];case"LIP":return[Ke(e.lip),.45,0,0,0];case"BROW":return[Ke(e.brow||e.hair),.8,0,0,0];default:{let r=op[n]||op.DARK;return[Ke(r[0]),r[1],r[2],r[3],0]}}}function e1(n){let t=Li[n.skinFin]||Li.opaco;return[t===Li.opaco?.62:t[1],t[2],t[3],t[4]||0]}function ql(n,t,e,i,s,r,a=0){let o={};for(let l=0;l<e.n;l++){let c=e.zone[l],h=o[c]||=t1(i[c],s,r),d=.34+.66*e.ao[l]/255,u=t+l,f=h[3]>1?1:d;n.col[u*3]=h[0][0]*f,n.col[u*3+1]=h[0][1]*f,n.col[u*3+2]=h[0][2]*f;let p=h[5]||h[0];n.col2[u*3]=p[0]*f,n.col2[u*3+1]=p[1]*f,n.col2[u*3+2]=p[2]*f,n.aux[u*4]=h[1],n.aux[u*4+1]=h[2],n.aux[u*4+2]=h[3],n.aux[u*4+3]=h[4]+(i[c]==="SKIN"?a:0)}}var au={},i1={notte:["#0b1534","#24345c","#5a4a78"],tramonto:["#3f7fb8","#9cc3cf","#ffc48a"]};async function lp(n,t){if(au[n])return au[n];let e=ap[n](),[i,s]=await Promise.all([wa(n),nu(`assets/${n}.webp`)]),r=[...new Set(i.arch.groups.map(D=>su[D[0]].t))],a={};await Promise.all(r.map(async D=>{let V=a[D]=await nu(`assets/tex/${D}.jpg`);V.wrapS=V.wrapT=js,V.anisotropy=4})),s.channel=1,s.flipY=!0,s.generateMipmaps=!1,s.minFilter=ei,s.needsUpdate=!0;let o=new Ue,l=i.buf,c=i.arch,h=new Fe,d=e.env,u=d.sky==="notte",f=u?1.55:1;h.setAttribute("position",new ye(new Float32Array(l,c.pos,c.n*3),3)),h.setAttribute("uv",new ye(new Float32Array(l,c.uv,c.n*2),2)),h.setAttribute("uv1",new ye(new Uint16Array(l,c.uv2,c.n*2),2,!0)),h.setIndex(new ye(new Uint32Array(l,c.idx,c.i),1));let p=c.groups.map(([D,V,U],Z)=>{h.addGroup(V,U,Z);let lt=su[D],bt=new vi({map:a[lt.t],lightMap:s,lightMapIntensity:i.range*Math.PI*f*1.12,color:new wt().setRGB(...lt.c,ti)});return bt.onBeforeCompile=Pt=>{Pt.fragmentShader=Pt.fragmentShader.replace("lightMapTexel.rgb * lightMapIntensity",`(lightMapTexel.rgb + ${u?"vec3(.022,.026,.040)":"vec3(.050,.046,.046)"}) * lightMapIntensity`)},bt});h.computeBoundingSphere(),o.add(new le(h,p));let v=i.props,g=new ye(new Int16Array(l,v.pos,v.n*3),3),m=new ye(new Uint8Array(l,v.col,v.n*4),4,!0),_=new ye(new Uint32Array(l,v.idx,v.i),1),S=new vi({vertexColors:!0});S.onBeforeCompile=D=>{D.fragmentShader=D.fragmentShader.replace("#include <color_fragment>",`vec3 pc=vColor.rgb*vColor.rgb; diffuseColor.rgb*=pc*(1.+${u?"1.5":".9"}*exp(-dot(pc,vec3(9.))))*${(i.prange*f).toFixed(3)};`)};for(let[D,V,U,Z,lt,bt]of v.chunks){let Pt=new Fe;Pt.setAttribute("position",g),Pt.setAttribute("color",m),Pt.setIndex(_),Pt.setDrawRange(D,V),Pt.boundingSphere=new hi(new k(U*v.ps,Z*v.ps,lt*v.ps),bt*v.ps);let J=new le(Pt,S);J.scale.setScalar(1/v.ps),J.matrixAutoUpdate=!1,J.updateMatrix(),o.add(J)}let[b,A,w]=i1[d.sky],x=new k(...d.sun.dir).normalize(),T=new le(new vs(400,32,16),new Ye({side:$e,depthWrite:!1,uniforms:{uTime:Ti,a:{value:new wt(b)},b:{value:new wt(A)},c:{value:new wt(w)},s:{value:x},n:{value:u?1:0}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`varying vec3 d; uniform vec3 a,b,c,s; uniform float n,uTime; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ return ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+7.)*.15+ns(p*8.9)*.08; }
      void main(){ vec3 r=normalize(d); float y=max(r.y,0.); vec3 k=mix(c,b,smoothstep(0.,.16,y)); k=mix(k,a,smoothstep(.12,.65,y)); float sd=max(dot(r,s),0.); vec2 q=r.xz/(y+.12);
      if(n>.5){ vec3 g=floor(r*170.); float st=step(.9965,h(g.xy+g.z*7.)); k+=st*smoothstep(.02,.25,y)*(.5+.5*sin(uTime*2.+g.x)); k+=vec3(.95,.97,1.)*smoothstep(.9988,.9991,sd)*(.8+.2*ns(r.xy*40.)); k+=vec3(.25,.32,.5)*pow(sd,40.)*.6; float au=fb(vec2(q.x*1.1+uTime*.02,q.y*.25)); float w=smoothstep(.45,.8,au)*smoothstep(.06,.25,y)*smoothstep(.75,.3,y)*smoothstep(.2,-.5,r.z); k+=mix(vec3(.1,.8,.5),vec3(.4,.25,.9),smoothstep(.15,.5,y))*w*.6; }
      else { k+=vec3(1.,.75,.4)*(pow(sd,900.)*4.+pow(sd,12.)*.35); float cl=smoothstep(.45,.85,fb(q*.55+vec2(uTime*.006,0.)))*smoothstep(.03,.25,y); k=mix(k,mix(vec3(1.,.82,.70),vec3(1.,.95,.88),y),cl*.75); }
      gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));T.renderOrder=-1,T.frustumCulled=!1,o.add(T);let P;d.sea!==void 0&&(P=new le(new zi(700,700).rotateX(-Math.PI/2),new Ye({fog:!1,uniforms:{uTime:Ti,s:{value:x},f:{value:new wt(d.fog[0])}},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform float uTime; uniform vec3 s,f; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),q=fract(p); q=q*q*(3.-2.*q); return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y); } float H(vec2 p){ return n(p*.55+uTime*.35)+.5*n(p*1.3-uTime*.5)+.22*n(p*3.1+uTime); }
      void main(){ vec3 v=normalize(cameraPosition-w); float D=length(cameraPosition-w),e=.12+D*.004; vec2 p=w.xz; float a=H(p); vec3 N=normalize(vec3((a-H(p+vec2(e,0.)))*.55,e*2.2,(a-H(p+vec2(0.,e)))*.55)); float fr=.03+.97*pow(1.-max(dot(N,v),0.),4.); vec3 k=mix(vec3(.03,.20,.25),vec3(.07,.40,.42),a*.55); k=mix(k,vec3(.95,.66,.46),fr*.8); k+=vec3(1.,.75,.45)*pow(max(dot(reflect(-v,N),s),0.),90.)*1.6; k+=vec3(.9)*smoothstep(1.32,1.5,a)*.35; k=mix(k,f,1.-exp(-pow(D*.0062,2.))); gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),P.position.y=d.sea,o.add(P));let C;if(d.weather==="neve"){let V=new Float32Array(2700);for(let Z=0;Z<900*3;Z++)V[Z]=Math.random();let U=new Fe;U.setAttribute("position",new ye(V,3)),C=new Kr(U,new Ye({transparent:!0,depthWrite:!1,uniforms:{uTime:Ti,uH:{value:800}},vertexShader:"uniform float uTime,uH; varying float o; void main(){ vec3 S=vec3(34.,18.,34.); vec3 p=position*S; p.y-=uTime*(1.1+position.x*.9); p.x+=sin(uTime*.7+position.z*20.)*.7+uTime*.4; p=mod(p-cameraPosition+S*.5,S)-S*.5+cameraPosition; vec4 e=viewMatrix*vec4(p,1.); o=smoothstep(.6,2.,-e.z); gl_PointSize=min(12.,uH*.034*(.5+position.z)/max(.3,-e.z)); gl_Position=projectionMatrix*e; }",fragmentShader:"varying float o; void main(){ float r=length(gl_PointCoord-.5); gl_FragColor=vec4(.92,.96,1.,smoothstep(.5,.1,r)*.75*o); }"}))}else{C=new Ue;let D=new Fe;D.setAttribute("position",new ye(new Float32Array([0,0,.25,0,0,-.25,1.1,.1,-.1,0,0,.25,-1.1,.1,-.1,0,0,-.25]),3));let V=new Ye({side:Mi,uniforms:{uTime:Ti},vertexShader:"uniform float uTime; varying float k; void main(){ vec3 p=position; p.y+=abs(p.x)*(.15+.5*sin(uTime*5.+modelMatrix[3].x)); k=1.-abs(p.x)*.4; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying float k; void main(){ gl_FragColor=vec4(vec3(.95,.93,.9)*k,1.); }"});for(let U=0;U<9;U++){let Z=new le(D,V);Z.userData={r:14+U*4,s:(.1+U*.013)*(U%2?1:-1),y:15+U*5%9,o:U*2},C.add(Z)}C.update=()=>C.children.forEach(U=>{let Z=U.userData,lt=Ti.value*Z.s+Z.o;U.position.set(Math.cos(lt)*Z.r,Z.y+Math.sin(lt*3)*1.5,Math.sin(lt)*Z.r+10),U.rotation.y=-lt+(Z.s>0?Math.PI:0)})}C.frustumCulled=!1,o.add(C);let F=new Ki;F.add(new le(T.geometry,T.material));let O=new le(new Zn(300,24).rotateX(-Math.PI/2),new vi({color:u?"#3a4a78":"#a88f72"}));if(O.position.y=-20,F.add(O),u)for(let D=0;D<8;D++){let V=new le(new vs(9,8,6),new vi({color:new wt(5,2.8,1.2)}));V.position.set(Math.cos(D*.785)*90,10+D%3*14,Math.sin(D*.785)*90),F.add(V)}else{let D=new le(new vs(28,12,8),new vi({color:new wt(9,6,3)}));D.position.copy(x).multiplyScalar(260),F.add(D)}let L=new mr(t),B=L.fromScene(F,.03,1,900).texture;L.dispose();let q=new Vl(e),H=new Gl(q);return au[n]={id:n,map:e,group:o,env:B,world:q,nav:H,night:u,sun:x,sky:T,wx:C,fog:new qr(d.fog[0],u?26:40,u?120:190),lights:e.lights}}function _r(n,t,e,i,s){let r=n.night,a=n.world,o=n.sun,l=r?.52:.6,c=r?.6:.63,h=r?.86:.7;a.ray(t,e,i,o.x,o.y,o.z,60)>=59&&(r?(l+=.22,c+=.28,h+=.4):(l+=.85,c+=.66,h+=.44));for(let d of n.lights){let u=d.p[0]-t,f=d.p[1]-e,p=d.p[2]-i,v=u*u+f*f+p*p;if(v>80)continue;let g=d.w*.055/(v+2.5);if(g<.05)continue;let m=Math.sqrt(v);a.ray(t,e,i,u/m,f/m,p/m,m)<m-.5||(l+=d.c[0]*g,c+=d.c[1]*g,h+=d.c[2]*g)}return s.setRGB(Math.min(1.9,l),Math.min(1.8,c),Math.min(1.7,h))}var Xl=900,cp=60,yr=new wt,Mr=new Gt,Ta=new k,Ea=new Qe,ou=new k,hp=new k(0,0,1),up=new k,dp=(n,t,e={},i=ts)=>new Ye({transparent:!0,depthWrite:!1,blending:i,uniforms:{uTime:Ti,...e},vertexShader:t,fragmentShader:n,side:Mi}),Yl=class{constructor(t){this.p=[];let e=new ca,i=new zi(1,1);e.index=i.index,e.setAttribute("position",i.attributes.position),this.A=new Ln(new Float32Array(Xl*4),4),this.B=new Ln(new Float32Array(Xl*4),4),this.K=new Ln(new Float32Array(Xl*2),2),e.setAttribute("iA",this.A),e.setAttribute("iB",this.B),e.setAttribute("iK",this.K),e.instanceCount=0,this.g=e,this.mesh=new le(e,dp("varying vec2 vU; varying vec4 vC; varying float vT; void main(){ float r=length(vU), k; if(vT<.5) k=smoothstep(.5,.0,r); else if(vT<1.5) k=smoothstep(.5,.15,r)*.75; else if(vT<2.5) k=1.; else if(vT<3.5){ float an=atan(vU.x,vU.y); k=step(r,.5*(.4+.6*abs(cos(an*3.)))); } else { k=smoothstep(.5,.44,r)*smoothstep(.30,.40,r); } if(k*vC.a<.01) discard; gl_FragColor=vec4(vC.rgb,vC.a*k); }","attribute vec4 iA; attribute vec4 iB; attribute vec2 iK; varying vec2 vU; varying vec4 vC; varying float vT; void main(){ vU=position.xy; vC=iB; vT=iK.x; float co=cos(iK.y), si=sin(iK.y); vec2 o=mat2(co,si,-si,co)*position.xy*iA.w; if(iK.x>1.5&&iK.x<2.5) o.x*=.3+.7*abs(cos(iK.y*1.7)); vec4 e=viewMatrix*vec4(iA.xyz,1.); e.xy+=o; gl_Position=projectionMatrix*e; }")),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh);let s=new zi(1,1).translate(0,0,0);this.tr=[],this.tm=new xs(new ea(1,1,1,5,1,!0).rotateX(Math.PI/2).translate(0,0,.5),new vi({transparent:!0,blending:ys,depthWrite:!1,toneMapped:!1}),cp),s.dispose(),this.tm.frustumCulled=!1,this.tm.count=0,this.tm.setColorAt(0,yr),t.add(this.tm),this.dm=new xs(new Zn(.055,7),new vi({color:"#15120f",transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),90),this.dm.frustumCulled=!1,this.dm.count=0,this.di=0,t.add(this.dm),this.sh=new xs(new Zn(1,18).rotateX(-Math.PI/2),dp("varying vec2 vU; uniform float uTime; void main(){ float k=smoothstep(1.,.15,length(vU)); gl_FragColor=vec4(0.,0.,.02,k*.5); }","varying vec2 vU; void main(){ vU=position.xz; gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }"),16),this.sh.frustumCulled=!1,this.sh.count=0,this.sh.renderOrder=1,t.add(this.sh),this.lights=[0,1].map(()=>{let r=new oa(16755285,0,9,1.8);return t.add(r),r}),this.li=0}add(t,e,i,s,r,a,o,l,c,h={}){this.p.length>=Xl&&this.p.shift(),yr.set(c);let d=h.glow??1;this.p.push({x:t,y:e,z:i,vx:s,vy:r,vz:a,size:o,life:l,t:0,r:yr.r*d,g:yr.g*d,b:yr.b*d,a:h.a??1,k:h.t??0,gr:h.grav??0,dr:h.drag??0,grow:h.grow??0,rot:Math.random()*6,vr:h.spin??0,floor:h.floor??-99})}burst(t,e,i,s,r={}){for(let a=0;a<e;a++){let o=Math.random()*6.283,l=Math.random()*2-1,c=Math.sqrt(1-l*l),h=s*(.35+Math.random()*.65);this.add(t.x,t.y,t.z,Math.cos(o)*c*h+(r.vx||0),l*h+(r.up||0),Math.sin(o)*c*h+(r.vz||0),(r.size||.1)*(.6+Math.random()*.8),(r.life||.5)*(.6+Math.random()*.7),Array.isArray(i)?i[Math.floor(Math.random()*i.length)]:i,r)}}tracer(t,e,i,s,r,a,o="#ffd9a0",l=.014,c=.07){this.tr.length>=cp&&this.tr.shift(),this.tr.push({x:t,y:e,z:i,ex:s,ey:r,ez:a,c:new wt(o),w:l,life:c,t:0})}impact(t,e,i){let s=i==="neve"?"#ffffff":/legno|asse/.test(i)?"#b98a5a":/lamiera/.test(i)||!i?"#ffd59a":"#b9b0a4";this.burst(t,5,s,2.2,{vx:e.x*1.8,up:e.y*1.8+.8,vz:e.z*1.8,size:.05,life:.35,grav:9}),this.add(t.x+e.x*.05,t.y+e.y*.05,t.z+e.z*.05,e.x*.5,e.y*.5+.3,e.z*.5,.22,.4,s,{t:1,a:.45,grow:.7}),Ea.setFromUnitVectors(hp,up.set(e.x,e.y,e.z)),Mr.compose(Ta.set(t.x+e.x*.012,t.y+e.y*.012,t.z+e.z*.012),Ea,ou.set(1,1,1)),this.dm.setMatrixAt(this.di,Mr),this.di=(this.di+1)%90,this.dm.count=Math.min(90,this.dm.count+1),this.dm.instanceMatrix.needsUpdate=!0}flash(t,e,i=30,s=9,r=.12){let a=this.lights[this.li=1-this.li];a.position.set(t.x,t.y,t.z),a.color.set(e),a.distance=s,a.p0=i,a.t=a.t0=r}boom(t,e,i=["#ffcf70","#ff8a2b","#ff5a1f"]){this.flash(t,i[1],160,e*4,.35),this.burst(t,22,i,e*2.4,{size:e*.26,life:.38,drag:4,glow:2.2}),this.burst(t,14,"#4a4440",e*1.1,{t:1,size:e*.35,life:1.1,a:.5,drag:2.5,grow:e*.5,up:1}),this.burst(t,18,"#ffd59a",e*3.4,{size:.07,life:.7,grav:12,glow:2}),this.add(t.x,t.y+.1,t.z,0,0,0,e*.5,.32,i[0],{t:4,grow:e*6,glow:1.6})}kill(t,e,i){let s={x:e.x,y:e.y+1,z:e.z};if(t==="fiocchi")this.burst(s,46,["#ffffff","#bfe6ff","#8fd0ff"],4,{t:3,size:.17,life:1.4,grav:2.5,drag:1.6,spin:3,up:1.6}),this.add(s.x,s.y,s.z,0,0,0,.4,.45,"#cfeeff",{t:4,grow:9});else if(t==="fiamme")this.burst(s,40,["#ffcf4a","#ff8a2b","#ff4a1f"],3,{size:.34,life:.8,grav:-6,drag:2,glow:2}),this.flash(s,"#ff7a2b",90,9,.5);else if(t==="fulmine"){let r=s.x,a=s.z,o=s.y+9;for(let l=0;l<9;l++){let c=s.x+(Math.random()-.5)*1.4*(l<8),h=s.z+(Math.random()-.5)*1.4*(l<8),d=o-1.1;this.tracer(r,o,a,c,d,h,"#bfe0ff",.05,.28),r=c,o=d,a=h}this.burst(s,26,["#ffffff","#9fd0ff"],7,{size:.08,life:.5,grav:8,glow:2}),this.flash(s,"#9fd0ff",220,16,.4)}else if(t==="regali")this.burst(s,40,["#c8303a","#2e8f5b","#ffb627","#f6f1e7","#2f77c4"],5.5,{t:2,size:.22,life:1.6,grav:9,drag:.6,spin:6,up:4,floor:e.y+.05});else if(t==="buconero"){for(let r=0;r<46;r++){let a=r/46*6.28*3,o=1.8+Math.random();this.add(s.x+Math.cos(a)*o,s.y+(Math.random()-.5)*.5,s.z+Math.sin(a)*o,-Math.cos(a)*o*1.7+Math.sin(a)*3,0,-Math.sin(a)*o*1.7-Math.cos(a)*3,.14,.6,r%2?"#b48bff":"#5a2ea6",{glow:2})}this.add(s.x,s.y,s.z,0,0,0,1.3,.7,"#05020a",{t:1,a:1,grow:-1.7}),this.flash(s,"#8a5cff",90,9,.6)}else this.burst(s,60,["#c8303a","#ffb627","#3fd6a8","#5fc9e8","#ff7ad1","#f6f1e7",i],5,{t:2,size:.1,life:1.7,grav:5,drag:1.4,spin:9,up:3,floor:e.y+.03})}update(t){let e=0,i=this.A.array,s=this.B.array,r=this.K.array,a=this.p;for(let l=0;l<a.length;l++){let c=a[l];if(c.t+=t,c.t>=c.life)continue;let h=Math.exp(-c.dr*t);c.vx*=h,c.vz*=h,c.vy=c.vy*h-c.gr*t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.y<c.floor&&(c.y=c.floor,c.vx=c.vz=c.vy=0,c.vr=0),c.size=Math.max(.001,c.size+c.grow*t),c.rot+=c.vr*t;let d=1-c.t/c.life,u=e*4;i[u]=c.x,i[u+1]=c.y,i[u+2]=c.z,i[u+3]=c.size,s[u]=c.r,s[u+1]=c.g,s[u+2]=c.b,s[u+3]=c.a*Math.min(1,d*2.2),r[e*2]=c.k,r[e*2+1]=c.rot,a[e++]=c}a.length=e,this.g.instanceCount=e,this.A.needsUpdate=this.B.needsUpdate=this.K.needsUpdate=!0;let o=0;for(let l of this.tr){if(l.t+=t,l.t>=l.life)continue;let c=1-l.t/l.life;Ta.set(l.ex-l.x,l.ey-l.y,l.ez-l.z);let h=Ta.length()||.01;Ea.setFromUnitVectors(hp,Ta.multiplyScalar(1/h)),Mr.compose(up.set(l.x,l.y,l.z),Ea,ou.set(l.w*c,l.w*c,h)),this.tm.setMatrixAt(o,Mr),this.tm.setColorAt(o,yr.copy(l.c).multiplyScalar(c*1.6)),this.tr[o++]=l}this.tr.length=o,this.tm.count=o,this.tm.instanceMatrix.needsUpdate=!0,this.tm.instanceColor&&(this.tm.instanceColor.needsUpdate=!0);for(let l of this.lights)l.t>0?(l.t-=t,l.intensity=l.p0*Math.max(0,l.t/l.t0)):l.intensity=0}shadows(t,e){let i=0;for(let s of t){if(i>=16)break;let r=e.ground(s.x,s.z,.1,s.y+.3),a=s.y-r;if(a>5)continue;let o=.46*(1+a*.15);Mr.compose(Ta.set(s.x,r+.025,s.z),Ea.identity(),ou.set(o,1,o)),this.sh.setMatrixAt(i++,Mr)}this.sh.count=i,this.sh.instanceMatrix.needsUpdate=!0}clear(){this.p.length=0,this.tr.length=0,this.dm.count=0,this.di=0,this.sh.count=0}};var Re=n=>({auto:!0,pellets:1,head:1.6,zoom:1.25,mob:1,ads:.16,fall:[22,55,.6],recoil:.5,snd:"rifle",...n}),ae={falco:Re({name:"Falco",kind:"Fucile d'assalto",slot:0,price:900,dmg:21,rpm:620,mag:30,reload:1.9,spread:[2,.35],recoil:.42,boxMag:[0,-.108,.155],d:"Equilibrato e affidabile a ogni distanza."}),vespa:Re({name:"Vespa",kind:"Mitraglietta",slot:0,price:800,dmg:14,rpm:960,mag:34,reload:1.55,spread:[2.4,.9],recoil:.3,mob:1.08,fall:[11,32,.5],snd:"smg",boxMag:[0,-.2,-.03],d:"Raffica velocissima, letale da vicino."}),tuono:Re({name:"Tuono",kind:"Fucile a pompa",slot:0,price:1100,dmg:12.5,pellets:9,rpm:78,mag:6,reload:2.5,spread:[4.2,3.2],recoil:3.2,auto:!1,head:1.25,fall:[6,20,.22],snd:"shotgun",d:"Nove pallettoni: un colpo a bruciapelo e via."}),tridente:Re({name:"Tridente",kind:"Fucile a raffica",slot:0,price:1500,dmg:24,rpm:780,burst:3,burstGap:.3,mag:27,reload:2,spread:[1.8,.18],recoil:.4,zoom:1.45,d:"Tre colpi precisi per ogni pressione."}),dardo:Re({name:"Dardo",kind:"Balestra esplosiva",slot:0,price:1900,dmg:62,rpm:70,mag:1,reload:1.05,spread:[.9,.1],recoil:1.2,auto:!1,zoom:1.5,proj:{speed:58,grav:7,r:2.2,splash:48,model:"dardo_mag",off:[0,-.103,-.3]},snd:"bow",d:"Dardi che esplodono poco dopo l\u2019impatto."}),lince:Re({name:"Lince",kind:"Fucile di precisione",slot:0,price:2200,dmg:98,rpm:46,mag:5,reload:2.7,spread:[5.5,0],recoil:3.4,auto:!1,head:2.1,zoom:4,mob:.94,ads:.26,fall:[200,300,1],snd:"sniper",d:"Colpo alla testa: eliminazione immediata."}),colosso:Re({name:"Colosso",kind:"Mitragliatrice",slot:0,price:2100,dmg:20,rpm:760,mag:90,reload:3.8,spread:[3,.8],recoil:.46,mob:.87,ads:.26,snd:"heavy",d:"Novanta colpi senza respirare. Pesa."}),nova:Re({name:"Nova",kind:"Raggio al plasma",slot:0,price:2900,dmg:9.5,rpm:1200,mag:70,reload:2.2,spread:[.5,.1],recoil:.05,head:1.3,beam:!0,fall:[18,34,.4],snd:"beam",d:"Raggio continuo: tienilo sul bersaglio."}),meteora:Re({name:"Meteora",kind:"Lanciarazzi",slot:0,price:3600,dmg:40,rpm:60,mag:2,reload:2.9,spread:[.6,.2],recoil:2.6,auto:!1,mob:.9,proj:{speed:34,grav:0,r:4.2,splash:95,model:"razzo",smoke:1},snd:"rocket",d:"Razzi ad area. S\xEC, puoi usarli per saltare."}),spillo:Re({name:"Spillo",kind:"Pistola",slot:1,price:350,dmg:25,rpm:380,mag:14,reload:1.25,spread:[1.4,.3],recoil:.8,auto:!1,mob:1.08,fall:[16,40,.55],snd:"pistol",boxMag:[0,-.088,-.03],d:"Leggera e precisa, non tradisce mai."}),raffica:Re({name:"Raffica",kind:"Pistola mitragliatrice",slot:1,price:700,dmg:12,rpm:1080,mag:22,reload:1.4,spread:[2.9,1.3],recoil:.42,mob:1.08,fall:[9,26,.45],snd:"smg",boxMag:[0,-.175,-.045],d:"Svuota il caricatore in un attimo."}),sceriffo:Re({name:"Sceriffo",kind:"Revolver",slot:1,price:1e3,dmg:56,rpm:135,mag:6,reload:2.1,spread:[1.7,.12],recoil:2.2,auto:!1,head:1.9,zoom:1.4,mob:1.05,fall:[24,55,.65],snd:"revolver",d:"Sei colpi, tutti memorabili."}),bengala:Re({name:"Bengala",kind:"Pistola lanciarazzi",slot:1,price:1200,dmg:30,rpm:60,mag:1,reload:1.35,spread:[.8,.2],recoil:1.4,auto:!1,mob:1.05,proj:{speed:42,grav:9,r:1.8,splash:20,burn:5,flare:1},snd:"flare",d:"Chi viene colpito prende fuoco."}),scintilla:Re({name:"Scintilla",kind:"Pistola elettrica",slot:1,price:1700,dmg:34,rpm:190,mag:9,reload:1.6,spread:[.9,.1],recoil:.7,auto:!1,mob:1.06,chain:1,slow:.7,snd:"zap",d:"La scarica rallenta e salta sui vicini."}),pugnale:Re({name:"Pugnale",kind:"Lama corta",slot:2,price:250,dmg:52,rpm:125,mob:1.16,reach:2.3,back:2.4,snd:"swish",d:"Alle spalle \xE8 micidiale. Corri pi\xF9 veloce."}),padella:Re({name:"Padella",kind:"Utensile contundente",slot:2,price:600,dmg:60,rpm:92,mob:1.12,reach:2.5,knock:9,snd:"swish",hit:"pan",d:"DONG. Spinge via chiunque."}),caramella:Re({name:"Bastoncino",kind:"Zucchero filante",slot:2,price:850,dmg:48,rpm:108,mob:1.14,reach:2.8,heal:22,snd:"swish",d:"Ogni colpo a segno ti rid\xE0 salute."}),katana:Re({name:"Katana",kind:"Lama lunga",slot:2,price:1500,dmg:62,rpm:105,mob:1.14,reach:3.1,lunge:9,snd:"swish",d:"Ogni fendente ti lancia in avanti."}),martello:Re({name:"Martellone",kind:"Arma pesante",slot:2,price:1900,dmg:105,rpm:56,mob:1,reach:3,knock:13,aoe:2.4,snd:"swishh",d:"Lento, ma fa volare tutti."}),granata:Re({name:"Granata",kind:"Esplosiva",slot:3,price:300,dmg:0,cd:11,thr:{fuse:1.7,r:5,splash:105,bounce:.42},d:"Un classico. Rimbalza, poi botto."}),palladineve:Re({name:"Palla di neve",kind:"Congelante",slot:3,price:550,dmg:0,cd:12,thr:{impact:1,r:4.2,splash:22,ice:2.6},d:"Congela e rallenta chi sta nell\u2019area."}),molotov:Re({name:"Molotov",kind:"Incendiaria",slot:3,price:700,dmg:0,cd:15,thr:{impact:1,r:3.2,splash:14,fire:6},d:"Lascia a terra una pozza di fuoco."}),fumogeno:Re({name:"Fumogeno",kind:"Copertura",slot:3,price:400,dmg:0,cd:16,thr:{fuse:.9,r:4.6,smoke:9,bounce:.3},d:"I nemici nel fumo non ti vedono."}),medikit:Re({name:"Medikit",kind:"Cura",slot:3,price:650,dmg:0,cd:18,self:{heal:75,time:.9},d:"Ti cura subito di 75 punti."})},$l=["Primaria","Secondaria","Corpo a corpo","Utilit\xE0"],On=[{n:"Comune",c:"#b9c0c4",m:1,b:0},{n:"Rara",c:"#4fb3e8",m:1.55,b:.02},{n:"Epica",c:"#c078e8",m:2.4,b:.04},{n:"Leggendaria",c:"#ffb627",m:4,b:.06},{n:"Mitica",c:"#ff5a4d",m:7,b:.08}],Aa={sight:{n:"Mirino",o:{puntorosso:["Punto rosso",150,{zoom:1.35}],olografico:["Olografico",220,{zoom:1.5}],ottica2:["Ottica 2,5\xD7",380,{zoom:2.5,ads:1.15}],ottica6:["Ottica 5\xD7",600,{zoom:5,ads:1.35}]}},barrel:{n:"Canna",o:{silenziatore:["Silenziatore",350,{silent:1,range:.9}],compensatore:["Compensatore",300,{recoil:.7}],cannalunga:["Canna lunga",420,{range:1.35,spread:.85}]}},under:{n:"Sotto canna",o:{impugnatura:["Impugnatura",280,{recoil:.85,ads:.85}],laser:["Laser",320,{hip:.62}]}},mag:{n:"Caricatore",o:{esteso:["Esteso",450,{mag:1.4,reload:1.12}],rapido:["Rapido",380,{reload:.72}]}}},fp=(n,t)=>ae[n].slot>1?!1:t==="sight"?!["meteora","bengala"].includes(n):t==="barrel"?!["dardo","meteora","nova","bengala","scintilla"].includes(n):t==="under"?["falco","vespa","lince","tridente","colosso","dardo","nova","spillo","raffica"].includes(n):!["dardo","bengala"].includes(n);function ss(n){let t=ae[n.w],e=On[n.q||0].b,i={...t,id:n.w,dmg:t.dmg*(1+e+(n.roll||0)),reload:(t.reload||0)*(1-e),spread:[...t.spread||[0,0]],fall:[...t.fall],hip:1};n.w==="lince"&&(i.zoom=5);for(let s in n.att||{}){let r=n.att[s]&&Aa[s].o[n.att[s]];if(!r)continue;let a=r[2];a.zoom&&(i.zoom=a.zoom),a.ads&&(i.ads*=a.ads),a.silent&&(i.silent=1),a.range&&(i.fall[0]*=a.range,i.fall[1]*=a.range),a.recoil&&(i.recoil*=a.recoil),a.spread&&(i.spread[0]*=a.spread,i.spread[1]*=a.spread),a.hip&&(i.spread[0]*=a.hip),a.mag&&(i.mag=Math.round(i.mag*a.mag)),a.reload&&(i.reload*=a.reload)}return i.scoped=i.zoom>=2.4,i}var br=[{n:"Officina",a:"#4a5560",b:"#23272c",c:"#e0a63a",g:"#6fe3ff",p:"#2d343b",pat:0,fin:"opaco"},{n:"Bosco",a:"#5c6b43",b:"#33291f",c:"#c98f3c",g:"#d7ff7a",p:"#2f3a22",pat:1,fin:"opaco"},{n:"Vernice rossa",a:"#c8303a",b:"#22252a",c:"#f3ead8",g:"#ffd166",p:"#7a1620",pat:0,fin:"lucido"},{n:"Deserto",a:"#c9a36a",b:"#5a4632",c:"#7a2e22",g:"#ff9d5c",p:"#8a6a3e",pat:9,fin:"opaco"},{n:"Artico",a:"#e8eef2",b:"#5b7486",c:"#2f8fc4",g:"#9be8ff",p:"#8fb4c9",pat:11,fin:"lucido"},{n:"Tigrata",a:"#ef8b2c",b:"#1c1a18",c:"#f7f0df",g:"#ffe08a",p:"#17120d",pat:7,fin:"lucido"},{n:"Oceano",a:"#1c6f8c",b:"#0e2c3a",c:"#f2c14e",g:"#5ff2ff",p:"#5fc9c0",pat:17,fin:"metallo"},{n:"Circuito",a:"#1a1f2b",b:"#0d0f14",c:"#43e08c",g:"#43e08c",p:"#43e08c",pat:15,fin:"opaco"},{n:"Leopardo",a:"#e2b45c",b:"#3a2415",c:"#2a1a10",g:"#ffcf70",p:"#8a5524",pat:8,fin:"velluto"},{n:"Oro zecchino",a:"#f0b63e",b:"#3a2a12",c:"#fff1c4",g:"#fff1a8",p:"#c98a1e",pat:0,fin:"metallo"},{n:"Magma",a:"#1b1412",b:"#0f0b0a",c:"#ff6a2b",g:"#ff8a3c",p:"#ff5a1f",pat:16,fin:"opaco"},{n:"Nebulosa",a:"#5a2ea6",b:"#150f2a",c:"#ff7ad1",g:"#b48bff",p:"#38d6ff",pat:10,fin:"lucido"},{n:"Aurora",a:"#3fd6a8",b:"#122a33",c:"#b48bff",g:"#8dffde",p:"#7a5cff",pat:12,fin:"iride"},{n:"Drago",a:"#8e1420",b:"#140a0a",c:"#f0b63e",g:"#ff5a1f",p:"#ffb32e",pat:13,fin:"cromo"}],n1=[[0,1,2,3],[2,3,4,5,6],[5,6,7,8],[9,10,11],[11,12,13]],Ce=(n,t,e,i,s=t,r=0,a="lucido")=>({a:n,b:t,c:e,g:i,p:s,pat:r,fin:a}),s1={falco:Ce("#3f4d63","#1c2028","#e9eef4","#43e4ff"),vespa:Ce("#ffc31a","#1b191e","#fff2a8","#2fe0ff"),spillo:Ce("#dfe5ec","#22262e","#43e4ff","#43e4ff"),pugnale:Ce("#2f9be0","#23272f","#e9eef4","#8fe6ff"),padella:Ce("#3b4048","#8a4a28","#c98f3c","#ffd166"),granata:Ce("#55813c","#1f2620","#ffc53a","#ff5a3c"),fumogeno:Ce("#8d99a6","#262b33","#ff8a2b","#ffd166"),tuono:Ce("#2348c4","#15182b","#ffcb2e","#fff27a"),raffica:Ce("#f0356f","#1d1826","#ffd9e4","#5ff0ff"),bengala:Ce("#e8481f","#2a1512","#ffc44d","#ffa52e","#7a1410",18),molotov:Ce("#2f7d4a","#f1e2c0","#ffbe2e","#ff8a2b"),palladineve:Ce("#dff2ff","#5fa8d8","#ffffff","#86dcff"),medikit:Ce("#e22a3a","#f3f4f6","#c9d2da","#ff3d4d"),caramella:Ce("#e0182a","#fff8f2","#18a048","#ffd76a"),tridente:Ce("#6420d0","#1b1033","#ffa6ec","#ff86f2","#1c0850",10),dardo:Ce("#a4e012","#15170f","#d6ff3a","#e4ff5a","#25420a",18),lince:Ce("#4a6bff","#242a78","#ffc4f8","#7fe0ff","#d58cff",19,"iride"),colosso:Ce("#6d18cf","#1a0d2c","#ffb92a","#ffe27a"),sceriffo:Ce("#8f1cff","#260a4c","#ff8af6","#ff52f0","#ff6bff",10),scintilla:Ce("#1f9dbd","#0f2a3c","#d2f5ff","#4ff8ff"),nova:Ce("#8126f0","#1b1028","#ff62e4","#66e2ff","#ff5cf0",10),meteora:Ce("#a80f1a","#15111c","#e6a336","#ff2f48","#2a0408",16),katana:Ce("#5a35b4","#17102a","#d0a4ff","#ff62f6","#9f7bff",19),martello:Ce("#8a18ee","#1b1028","#ff8af0","#ff4cf2","#ff6bff",10)},rs=n=>({...s1[n],n:"Originale"}),pp=(n,t,e=Math.random)=>{let i=n1[t],s=e();if(s<.6)return rs(n);let{n:r,...a}=br[i[Math.floor((s-.6)/.4*i.length)]];return{...a,n:r}},mp=n=>{let t=n&&br.find(e=>e.n===n.n);return!!t&&Object.keys(t).every(e=>t[e]===n[e])},ns={head:{n:"Testa",o:[["umano","Umano",0],["robot","Robot",0],["teschio","Teschio",0],["volpe","Volpe",0],["rettile","Rettile",0],["pupazzo","Pupazzo di neve",0]]},ears:{n:"Orecchie",o:[["no","Nessuna",0],["umane","Umane",0],["elfo","Elfiche",0],["gatto","Gatto",0],["coniglio","Coniglio",0],["alce","Palchi di renna",0]]},eyes:{n:"Occhi",o:[["normali","Normali",0],["decisi","Decisi",0],["assonnati","Assonnati",0],["spalancati","Spalancati",0],["felini","Felini",0],["laser","Laser",0],["demone","Demone",0]]},brows:{n:"Sopracciglia",o:[["no","Nessuna",0],["naturali","Naturali",0],["folte","Folte",0],["arrabbiate","Arrabbiate",0],["sottili","Sottili",0],["triste","Tristi",0]]},mouth:{n:"Bocca",o:[["neutra","Neutra",0],["sorriso","Sorriso",0],["ghigno","Ghigno",0],["denti","A tutti denti",0],["zanne","Vampiro",0]]},beard:{n:"Barba",o:[["no","Nessuna",0],["corta","Corta",0],["lunga","Lunga",0],["baffi","Baffi",0],["manubrio","Manubrio",0],["pizzetto","Pizzetto",0],["natale","Babbo Natale",0]]},hair:{n:"Capelli",o:[["no","Calvo",0],["rasati","Rasati",0],["corti","Corti",0],["ciuffo","Ciuffo",0],["mohawk","Cresta",0],["spettinati","Punte",0],["caschetto","Caschetto",0],["lunghi","Lunghi",0],["coda","Coda alta",0],["chignon","Chignon",0],["ricci","Ricci",0],["trecce","Trecce",0],["dread","Dread",0],["fiamma","Fiamma",0]]},hat:{n:"Copricapo",o:[["no","Nessuno",0],["natale","Babbo Natale",0],["berretto","Berretto",0],["lana","Pompon",0],["elfo","Elfo",0],["cuffie","Cuffie",0],["cowboy","Cowboy",0],["elmetto","Elmetto",0],["cilindro","Cilindro",0],["strega","Strega",0],["ninja","Ninja",0],["corna","Corna",0],["futuro","Casco spaziale",0],["corona","Corona",0],["aureola","Aureola",0]]},face:{n:"Viso",o:[["no","Niente",0],["occhiali","Occhiali scuri",0],["tondi","Occhiali tondi",0],["naso","Naso luminoso",0],["benda","Benda",0],["ninja","Bandana",0],["visore","Visore",0],["hockey","Hockey",0],["gas","Antigas",0],["oni","Oni",0]]},torso:{n:"Busto",o:[["maglietta","Maglietta",0],["canotta","Canotta",0],["felpa","Felpa",0],["maglione","Maglione",0],["tattica","Tattica",0],["kimono","Kimono",0],["completo","Completo",0],["cappotto","Cappotto",0],["tuta","Tuta spaziale",0],["armatura","Armatura",0]]},legs:{n:"Gambe",o:[["jeans","Jeans",0],["corti","Pantaloncini",0],["jogger","Jogger",0],["cargo","Cargo",0],["leggings","Leggings",0],["eleganti","Eleganti",0],["kilt","Kilt",0],["armatura","Armatura",0]]},shoes:{n:"Scarpe",o:[["no","Scalzo",0],["sneakers","Sneakers",0],["stivali","Stivali",0],["elfo","Elfo",0],["corazzati","Corazzati",0],["hover","Hover",0]]},gloves:{n:"Mani",o:[["no","Nude",0],["mezzedita","Mezze dita",0],["pelle","Pelle",0],["corazza","Corazza",0],["artigli","Artigli",0]]},shoulders:{n:"Spalle",o:[["no","Niente",0],["spalline","Spalline",0],["pelliccia","Pelliccia",0],["placche","Placche",0],["spuntoni","Spuntoni",0],["sfere","Reattori",0]]},back:{n:"Schiena",o:[["no","Niente",0],["zaino","Zaino",0],["mantello","Mantello",0],["sacco","Sacco dei doni",0],["scudo","Scudo",0],["katane","Katane",0],["jetpack","Jetpack",0],["ali_drago","Ali di drago",0],["ali_meccaniche","Ali meccaniche",0],["ali_angelo","Ali d\u2019angelo",0]]},tail:{n:"Coda",o:[["no","Nessuna",0],["gatto","Gatto",0],["volpe","Volpe",0],["robot","Robot",0],["drago","Drago",0]]}},Zl=[["height","Altezza",.84,1.16],["build","Corporatura",.78,1.45],["head","Testa",.85,1.7],["neck","Collo",.6,1.7],["shoulders","Spalle",.75,1.45],["chest","Petto",.8,1.5],["waist","Vita",.72,1.4],["belly","Pancia",1,2.1],["hips","Fianchi",.8,1.4],["torso","Busto",.85,1.2],["arms","Muscoli braccia",.7,1.8],["armLen","Lunghezza braccia",.88,1.18],["hands","Mani",.8,1.7],["legs","Lunghezza gambe",.78,1.22],["thighs","Muscoli gambe",.75,1.6],["feet","Piedi",.85,1.7],["hairVol","Volume capelli",.9,1.5],["hatSize","Misura cappello",.85,1.8],["faceSize","Misura maschera",.9,1.4],["wings","Ali",.6,1.6],["tail","Coda",.6,1.8]],lu=[["eye","Occhi"],["eyeGap","Distanza occhi"],["nose","Naso"],["jaw","Mascella"],["chin","Mento"],["cheek","Zigomi"],["ears","Orecchie"],["brow","Altezza sopracciglia"]],Ra=[["coriandoli","Coriandoli",0],["fiocchi","Fiocchi di neve",0],["fiamme","Fiammata",0],["fulmine","Fulmine",0],["regali","Pioggia di regali",0],["buconero","Buco nero",0]],Jl=[["no","Nessuna",0],["neve","Nevicata",0],["scintille","Scintille",0],["fuoco","Fuoco",0],["stelle","Stelle",0],["veleno","Tossica",0]],Ca=[["braccia","Braccia conserte",0],["saluto","Saluto",0],["vittoria","Esultanza",0],["ballo","Balletto",0],["muscoli","Muscoli",0],["inchino","Inchino",0],["robot","Robot",0],["twist","Twist",0]],gp=[[1,"Novellino"],[3,"Attaccabrighe"],[5,"Testa calda"],[8,"Terrore del borgo"],[12,"Mercante d\u2019armi"],[16,"Campione di quartiere"],[22,"Leggenda del porto"],[30,"Re della Baruffa"]],Ei=(n,t,e,i="#5ff2ff",s=t,r=0,a="opaco")=>({a:n,b:t,c:e,g:i,p:s,pat:r,fin:a}),cu=["#fbe0cc","#f2c6a0","#e0a57a","#c4845a","#9c603c","#6e4028","#46281a","#8fd0a0","#7fb2e8","#c79be0","#e87a7a","#f2d35c","#b9c4cc","#3a4250"],xn=["#f6f1e7","#c9ced1","#7d868c","#3a4047","#15171a","#5c3b26","#a8713f","#e2c08d","#c8303a","#7a1620","#ef6a4c","#ef8b2c","#ffb627","#f7e06a","#9ccf4e","#2e8f5b","#1c4d3a","#3fd6a8","#5fc9e8","#2f77c4","#1f3264","#5a2ea6","#b06be0","#ff7ad1","#d8486a"];function Rs(){return{skin:"#e0a57a",skin2:"#f3e2cf",skinFin:"opaco",hair2:"#d8486a",hairPat:0,hairFin:"opaco",iris:"#3d8f6a",lip:"#b8685a",brow:"#2c1a10",paint:0,paintCol:"#c8303a",tattoo:0,head:"umano",ears:"umane",eyes:"normali",brows:"naturali",mouth:"ghigno",beard:"no",hair:"ciuffo",hairCol:null,hat:"no",face:"no",torso:"felpa",legs:"cargo",shoes:"sneakers",gloves:"mezzedita",shoulders:"no",back:"no",tail:"no",body:{head:1.14},face3:{},killfx:"coriandoli",aura:"no",auraCol:"#ffd166",emote:"braccia",style:{torso:Ei("#c8303a","#f3ead8","#ffb627"),legs:Ei("#37414d","#232a33","#ffb627"),shoes:Ei("#f3ead8","#22252a","#c8303a"),gloves:Ei("#2a2d33","#c8303a","#ffb627"),hat:Ei("#c8303a","#f3ead8","#ffb627"),face:Ei("#22252a","#8a8f96","#c8303a"),shoulders:Ei("#5a6570","#33393f","#ffb627"),back:Ei("#3d4a38","#7a6a48","#c98f3c"),tail:Ei("#d9742c","#f6f1e7","#22252a"),hair:Ei("#3b2417","#d8486a","#ffb627","#ff8a2b"),ears:Ei("#6b4a30","#f2d9c4","#ffb627"),head:Ei("#c4c9cc","#7d868c","#ef8b2c"),eyes:Ei("#fff","#fff","#fff","#ff4a3d")}}}var as=n=>({...n,hairPiece:n.hair,hair:n.hairCol||"#3b2417"}),di=(n,t)=>n[Math.floor(t()*n.length)];function Kl(n=Math.random,t=null){let e=Rs(),i=[["#c8303a","#f3ead8","#ffb627"],["#1f3264","#ffb627","#ef6a4c"],["#1c4d3a","#e2c08d","#c8303a"],["#15171a","#ef8b2c","#f6f1e7"],["#5a2ea6","#ff7ad1","#5fc9e8"],["#f6f1e7","#2f77c4","#c8303a"],["#ef8b2c","#1f3264","#f7e06a"],["#3a4047","#3fd6a8","#f6f1e7"],["#7a1620","#15171a","#ffb627"],["#9ccf4e","#1c4d3a","#f7e06a"],["#5fc9e8","#f6f1e7","#d8486a"]],s=di(i,n);for(let a in ns){let o=ns[a].o.filter(l=>!t||!l[2]||t.includes(a+":"+l[0]));e[a]=di(o,n)[0],["hat","face","shoulders","back","tail","beard"].includes(a)&&n()<.52&&(e[a]="no")}n()<.62&&(e.head="umano"),n()<.6&&(e.ears="umane"),e.ears==="no"&&e.head==="umano"&&(e.ears="umane"),e.skin=e.head==="umano"?di(cu.slice(0,n()<.85?7:14),n):{robot:di(["#c9ced1","#ffb627","#5fc9e8","#3a4047"],n),teschio:"#ece4d0",volpe:"#d9742c",rettile:di(["#5fae5a","#3fa6a0","#b0504a"],n),pupazzo:"#f6f4ee"}[e.head],e.hairCol=di(["#1b120c","#3b2417","#6b3f22","#a8713f","#e2c08d","#c04a22","#c9ced1","#d8486a","#5fc9e8","#5a2ea6","#9ccf4e"],n),e.brow=e.hairCol,e.iris=di(["#3d8f6a","#3d7fc4","#6b4426","#8a97a0","#c98f2e","#7a4ac0"],n),e.hairPat=n()<.15?12:0,e.hair2=di(xn,n);for(let a in e.style){let o=n()<.75?s:di(i,n),l=n();e.style[a]={...Ei(...l<.6?o:[o[1],o[0],o[2]]),g:di(["#5ff2ff","#ff8a2b","#8dff7a","#ff4a6a","#ffe08a"],n),p:di([o[1],o[2],"#15171a"],n),pat:n()<.3?1+Math.floor(n()*(r1-1)):0,fin:di(["opaco","opaco","opaco","lucido","metallo","velluto"],n)}}let r=(a,o)=>a+(o-a)*(n()+n())/2;return e.body={head:r(1.05,1.3),height:r(.92,1.08),build:r(.85,1.3),shoulders:r(.9,1.2),belly:n()<.2?r(1.2,2):1,arms:r(.85,1.4),legs:r(.92,1.08),hands:r(.95,1.25),feet:r(1,1.25)},e.face3={eye:r(-.4,.8),nose:r(-.6,.9),jaw:r(-.6,.7),chin:r(-.5,.8),cheek:r(-.5,.8),eyeGap:r(-.6,.6)},e.paint=n()<.22?1+Math.floor(n()*9):0,e.paintCol=di(s,n),e.tattoo=n()<.08?di([2,15,7],n):0,e.killfx=di(Ra,n)[0],e.aura="no",e.emote=di(Ca,n)[0],e}var r1=18,zn=["Gigi_Tuono","NonnaLaser","xXPandoroXx","Torrone99","IlMaresciallo","Zampogna","MimmoMira","LaBefana","CapitanRag\xF9","Struffolo","BrunoBotta","GattoVolante","Pistacchia","DonCamper","ErPi\xF9Forte","Sbirulino77","MissPanettone","TizioACaso","Cotechino","LadyGrimilde","Furia_Rosa","Bombolone","ZioPeppe","Scamorza","Ghiacciolo","KekkoKO","Trottola","Mandarina","SorCesare","Pinolo"],xp=[["tutti","Tutti"],[1,"1v1"],[2,"2v2"],[3,"3v3"],[4,"4v4"],[5,"5v5"]],vn={facile:{n:"Facile",react:.75,err:5.2,turn:3.6,burst:.45,m:.7,dmg:.6},normale:{n:"Normale",react:.46,err:3.1,turn:5.5,burst:.7,m:1,dmg:.8},difficile:{n:"Difficile",react:.28,err:1.9,turn:8,burst:.9,m:1.4,dmg:1},incubo:{n:"Incubo",react:.15,err:1,turn:12,burst:1,m:2,dmg:1.1}};var du="baruffa-v1",_n=()=>Date.now(),a1=0,Sr=(n,t=0,e=Math.random)=>({u:_n().toString(36)+(a1++).toString(36)+Math.floor(Math.random()*1e6).toString(36),w:n,q:t,roll:Math.round((e()*.06-.02)*1e3)/1e3,skin:pp(n,t,e),att:{},k:0});function vp(){let n=["falco","spillo","pugnale","granata"].map(t=>Sr(t));return n.forEach(t=>{t.roll=0,t.skin=rs(t.w)}),{v:1,art:2,name:"Giocatore",coins:1500,xp:0,inv:n,load:n.map(t=>t.u),look:{...Rs(),hairCol:"#3b2417"},presets:[null,null,null,null,null,null],owned:[],att:[],sales:[],impact:{},bought:[],stats:{k:0,d:0,win:0,games:0,best:0,earn:0},set:{sens:1,adsSens:.7,assist:!0,autofire:!1,vol:.8,music:.5,quality:"auto",btn:1,left:!1,fps:!1,invert:!1,fov:100,vib:!0},opt:{mode:"tutti",map:"borgo",diff:"normale",bots:7,time:5,goal:20},day:""}}var Y;try{Y=JSON.parse(localStorage.getItem(du))}catch{}if(!Y||Y.v!==1)Y=vp();else{let n=vp();if(!Y.art)for(let t of Y.inv)mp(t.skin)&&(t.skin=rs(t.w));for(let t in n)Y[t]===void 0&&(Y[t]=n[t]);Y.set={...n.set,...Y.set},Y.opt={...n.opt,...Y.opt},Y.look={...n.look,...Y.look,style:{...n.look.style,...Y.look.style}}}var uu,ie=n=>{clearTimeout(uu);let t=()=>{try{localStorage.setItem(du,JSON.stringify(Y))}catch{}};n?t():uu=setTimeout(t,250)},_p=()=>{clearTimeout(uu),localStorage.removeItem(du),location.reload()},fu=n=>Y.inv.find(t=>t.u===n),Ql=()=>Y.load.map((n,t)=>fu(n)||Y.inv.find(e=>ae[e.w].slot===t)),tc=(n,t,e)=>!e||Y.owned.includes(n+":"+t),Ia=n=>Y.coins<n?!1:(Y.coins-=Math.round(n),ie(),!0),Pa=(n=Y.xp)=>{let t=1,e=300;for(;n>=e;)n-=e,t++,e=Math.round(e*1.13+40);return{l:t,cur:n,need:e}},jl=(n,t=0)=>{let e=2166136261^t;for(let i of String(n))e=Math.imul(e^i.charCodeAt(0),16777619);return e^=e>>>13,e=Math.imul(e,1274126177),((e^e>>>16)>>>0)/4294967296},hu=(n,t)=>{let e=Math.floor(t),i=t-e,s=i*i*(3-2*i);return(jl(n,e)*(1-s)+jl(n,e+1)*s)*2-1};function pu(n,t=_n()){let e=t/6e4,i=Y.impact[n],s=i&&t>=i[1]?i[0]*Math.exp(-(t-i[1])/18e5):0;return Math.max(.55,1+.2*hu(n+"a",e/95)+.11*hu(n+"b",e/23)+.05*hu(n+"c",e/5)+s)}var yp=(n,t=40,e=4)=>Array.from({length:t},(i,s)=>pu(n,_n()-(t-1-s)*e*6e4)),ec=(n,t)=>{let e=Y.impact[n],i=e?e[0]*Math.exp(-(_n()-e[1])/18e5):0;Y.impact[n]=[Math.max(-.3,Math.min(.3,i+t)),_n()]},o1=n=>Object.entries(n.att||{}).reduce((t,[e,i])=>t+(i?Aa[e].o[i][1]*.4:0),0),yn=(n,t)=>Math.round((ae[n.w].price*On[n.q].m*(1+(n.roll||0)*4)+o1(n)+Math.min(300,(n.k||0)*2))*pu(n.w,t)/5)*5,mu=n=>Math.round(ae[n].price*pu(n)/5)*5;function Mp(n){let t=mu(n);if(!Ia(t))return null;let e=Sr(n,0);return e.skin=rs(n),Y.inv.push(e),ec(n,.03),ie(),e}var ic=n=>Y.inv.filter(t=>ae[t.w].slot===ae[n.w].slot).length>1;function bp(n){Y.inv=Y.inv.filter(e=>e.u!==n.u);let t=ae[n.w].slot;Y.load[t]===n.u&&(Y.load[t]=Y.inv.find(e=>ae[e.w].slot===t)?.u)}var gu=n=>Math.round(yn(n)*.7/5)*5;function Sp(n){if(!ic(n))return 0;let t=gu(n);return bp(n),Y.coins+=t,Y.stats.earn+=t,ec(n.w,-.04),ie(),t}function xu(){let n=Math.floor(_n()/48e4),t=[],e=Object.keys(ae);for(let i=0;i<14;i++){let s=0,r=()=>jl("m"+i+"_"+s++,n),a=r(),o=a<.34?0:a<.66?1:a<.86?2:a<.965?3:4,l=e[Math.floor(r()*e.length)],c=Sr(l,o,r);if(c.u=`L${n}_${i}`,c.k=Math.floor(r()*60),Y.bought.includes(c.u))continue;let h=r()<.22?.68+r()*.16:.92+r()*.42;t.push({item:c,seller:zn[Math.floor(r()*zn.length)],price:Math.round(yn(c,n*48e4)*h/5)*5,val:yn(c)})}return{list:t,next:(n+1)*48e4-_n()}}function wp(n){if(Y.bought.includes(n.item.u)||!Ia(n.price))return null;Y.bought=[...Y.bought.slice(-60),n.item.u];let t={...n.item,u:Sr("falco").u};return Y.inv.push(t),ec(t.w,.02),ie(),t}function Tp(n,t){if(n.tries>=3)return{t:"no"};n.tries=(n.tries||0)+1;let e=Math.max(n.price*(.82+jl(n.item.u,7)*.13),n.val*.6);if(t>=e)return n.price=t,{t:"ok"};let i=Math.round((n.price*.55+e*.45)/5)*5;return t<e*.7||n.tries>=3?(n.tries=3,{t:"no"}):(n.price=Math.max(i,t),{t:"contro",p:n.price})}function Ep(n,t){return!ic(n)||Y.sales.length>=4?!1:(bp(n),Y.sales.push({item:n,price:t,t:_n(),last:_n(),offers:[],sold:0}),ie(),!0)}function Ap(){let n=[],t=_n();for(let e of Y.sales){if(e.sold)continue;let i=Math.min(6*3600,(t-e.last)/1e3);if(e.last=t,i<=0)continue;let s=e.price/yn(e.item),r=70*Math.exp(4.2*(s-.95));if(Math.random()<1-Math.exp(-i/r))e.sold=e.price,e.buyer=zn[Math.floor(Math.random()*zn.length)],n.push(e);else if(s<2.2&&e.offers.length<2&&Math.random()<1-Math.exp(-i/100)){let a=Math.round(Math.min(e.price*.95,yn(e.item)*(.78+Math.random()*.24))/5)*5;e.offers.push({n:zn[Math.floor(Math.random()*zn.length)],p:a}),n.push({offer:a,item:e.item})}}return Y.sales.length&&ie(),n}function nc(n){Y.sales=Y.sales.filter(t=>t!==n),n.sold?(Y.coins+=n.sold,Y.stats.earn+=n.sold,ec(n.item.w,-.02)):Y.inv.push(n.item),ie()}function Rp(n,t){n.sold=t.p,n.buyer=t.n,nc(n)}var Cp=(n,t)=>{n.offers=n.offers.filter(e=>e!==t),ie()};var Et=(n=0,t=0,e=0)=>new k(n,t,e),Hn=()=>new Qe,kn=(n,t,e)=>Math.min(e,Math.max(t,n)),ki=(n,t,e)=>n+(t-n)*e,c1=new Set(["head","ears","eyes","brows","mouth","beard"]),h1=["head","ears","eyes","brows","mouth","beard","hair","hat","face","torso","legs","shoes","gloves","shoulders","back","tail"],Hi=.70710678;function u1(n){let t=wi.chars.bones,e=t.length,i=[],s=[],r=d=>n[d]??1,a=r("build"),o=(d,u,f)=>[d,u,f];t.forEach(([d,u,f],p)=>{let v=d.replace(/[LR]$/,""),g;if(v==="hips"?g=o(a,1,a):v==="spine"?g=o(a,r("torso"),a):v==="chest"?g=o(a*.5+.5,r("torso"),a):v==="clav"?g=o(1,1,1):v==="neck"?g=o(.6+.4*a,r("neck"),.6+.4*a):v==="head"||v==="hairb"?g=o(r("head"),r("head"),r("head")):v==="uarm"||v==="farm"?g={t:a*r("arms"),l:r("armLen")}:v==="hand"?g=o(r("hands"),r("hands"),r("hands")):v==="uleg"||v==="lleg"?g=o(a*r("thighs"),r("legs"),a*r("thighs")):v==="foot"?g=o(r("feet"),r("feet"),r("feet")):v.startsWith("tail")?g=o(r("tail"),r("tail"),r("tail")):v==="wing"?g=o(r("wings"),r("wings"),r("wings")):g=o(1,r("legs"),1),i.push(g),u<0){s.push([f[0],0,f[2]]);return}let m=[f[0]-t[u][2][0],f[1]-t[u][2][1],f[2]-t[u][2][2]],_=Lp(i[u],m,d);v==="clav"&&(_[0]*=r("shoulders")),v==="uarm"&&(_[0]+=(r("shoulders")-1)*.13*Math.sign(_[0])+(a-1)*.05*Math.sign(_[0])),v==="uleg"&&(_[0]*=.6+.4*r("hips")),s.push([s[u][0]+_[0],s[u][1]+_[1],s[u][2]+_[2]])});let l=Math.abs(s[14][1]-s[13][1])+Math.abs(s[15][1]-s[14][1]),c=.085*r("feet"),h=c-s[15][1];return s.forEach(d=>d[1]+=h),{S:i,P:s,leg:l,foot:c}}function Lp(n,t,e){if(n.l===void 0)return[t[0]*n[0],t[1]*n[1],t[2]*n[2]];let i=/R$/.test(e)?-1:1,s=(t[0]*i-t[1])*Hi,r=t[0]-s*Hi*i,a=t[1]+s*Hi;return[r*n.t+s*Hi*i*n.l,a*n.t-s*Hi*n.l,t[2]*n.t]}var Ip={eye:[.0416,1.6805,.075],nose:[0,1.653,.125],ear:[.103,1.67,-.016],jaw:[0,1.592,.055]};function d1(n){let t=[["body","body"]],e=wi.chars.pieces,i=(o,l)=>l&&l!=="no"&&e[o+"_"+l],s=e["head_"+n.head]||{},r=i("hat",n.hat)||{},a=i("face",n.face)||{};for(let o of h1){let l=o==="hair"?n.hairPiece:n[o];i(o,l)&&((o==="eyes"||o==="brows")&&s.noeyes||(o==="mouth"||o==="beard")&&n.head!=="umano"||o==="brows"&&n.head!=="umano"||o==="ears"&&/umane|elfo/.test(l)&&(s.noears||s.noeyes||r.hideears)||r.hideface&&(o==="beard"||o==="mouth"||o==="face")||a.hidebeard&&(o==="beard"||o==="mouth")||o==="hair"&&s.noears&&n.head==="pupazzo"||t.push([o,o+"_"+l]))}return t}function f1(n,t=!1){let e=wi.chars,i=e.bones,{S:s,P:r,leg:a,foot:o}=u1(n.body||{}),l=d1(n).filter(([V])=>!t||/body|torso|gloves|shoulders/.test(V)).map(([V,U])=>[V,kl("chars",U)]),c=new Set,h=0,d=0;for(let[,V]of l){h+=V.n,d+=V.idx.length;for(let U of V.meta.covers||[])c.add(U)}let u=new Float32Array(h*3),f=new Float32Array(h*3),p=new Int8Array(h*3),v=new Uint8Array(h*4),g=new Uint8Array(h*4),m=new(h>65535?Uint32Array:Uint16Array)(d),_={col:new Float32Array(h*3),col2:new Float32Array(h*3),aux:new Float32Array(h*4)},S=n.body||{},b=V=>S[V]??1,A=b("waist"),w=b("hips"),x=b("chest"),T=b("belly")-1,P=n.hat&&n.hat!=="no"&&e.pieces["hat_"+n.hat],C=P&&P.squash?(P.squash-1.55)*1.14+1.55:9,F=i.findIndex(V=>V[0]==="head"),O=n.face3||{},L=new Set(i.map((V,U)=>/arm|hand/.test(V[0])?U:-1)),B=0,q=0;for(let[V,U]of l){let Z=U.scale,lt=c1.has(V),bt=V==="hair",Pt=/body|torso|legs/.test(V)||V==="back";for(let it=0;it<U.n;it++){let ot=U.pos[it*3]*Z,ct=U.pos[it*3+1]*Z,nt=U.pos[it*3+2]*Z,Bt=B+it,oe=Bt*3;if(f[oe]=ot,f[oe+1]=ct,f[oe+2]=nt,Pt&&ct>.7&&ct<1.5){let Lt=0;for(let kt=0;kt<4;kt++)L.has(U.jo[it*4+kt])&&(Lt+=U.we[it*4+kt]);if(Lt=1-Lt/255,Lt>0){let kt=(te,Te)=>Math.exp(-(((ct-te)/Te)**2)),Xt=1+((A-1)*kt(1.1,.1)+(w-1)*kt(.93,.11)+(x-1)*.5*kt(1.3,.1))*Lt;ot*=Xt,nt*=Xt,nt>0&&(nt+=(T*.16*kt(1.07,.11)+(x-1)*.07*kt(1.32,.07)*Math.exp(-(((Math.abs(ot)-.075)/.07)**2)))*Lt*Math.min(1,nt/.08))}}if(V==="body"&&n.torso!=="canotta"&&ct>1.36&&ct<1.53&&Math.abs(ot)>.05&&Math.abs(ot)<.26){let Lt=.024*kn((Math.abs(ot)-.05)/.03,0,1)*kn((1.53-ct)/.03,0,1);ot-=U.nor[it*3]/127*Lt,ct-=U.nor[it*3+1]/127*Lt,nt-=U.nor[it*3+2]/127*Lt}if(V==="torso"&&ct>.84&&ct<1.14&&Math.abs(ot)<.24){let Lt=.017*Math.min(1,(1.14-ct)/.06);ot+=U.nor[it*3]/127*Lt,nt+=U.nor[it*3+2]/127*Lt}if(V==="torso"&&ct>1.34&&ct<1.54&&Math.abs(ot)<.24){let Lt=.012*Math.min(1,(ct-1.34)/.06);ot+=U.nor[it*3]/127*Lt,ct+=U.nor[it*3+1]/127*Lt,nt+=U.nor[it*3+2]/127*Lt}if(lt){let Lt=ot<0?-1:1,kt=(Xt,te,Te)=>{let xe=ot-Xt[0]*Lt,We=ct-Xt[1],ke=nt-Xt[2],si=Math.exp(-(xe*xe+We*We+ke*ke)/(te*te))*(Te-1);ot+=xe*si,ct+=We*si,nt+=ke*si};if(O.eyeGap){let Xt=Math.exp(-(((Math.abs(ot)-.042)**2+(ct-1.69)**2)/.0022))*Math.max(0,Math.min(1,nt/.05));ot+=Lt*O.eyeGap*.014*Xt}if(O.eye&&kt(Ip.eye,.05,1+O.eye*.45),O.nose&&kt(Ip.nose,.026,1+O.nose*.9),O.jaw){let Xt=Math.exp(-(((ct-1.6)/.05)**2));ot*=1+O.jaw*.28*Xt}if(O.chin){let Xt=Math.exp(-((ct-1.565)**2+(nt-.07)**2)/.0016);ct-=O.chin*.022*Xt,nt+=O.chin*.016*Xt}if(O.ears&&V==="ears"){let Xt=ot-.1*Lt,te=ct-1.67,Te=nt+.016,xe=1+O.ears*.7;ot=.1*Lt+Xt*xe,ct=1.67+te*xe,nt=-.016+Te*xe}if(O.cheek){let Xt=Math.exp(-(((Math.abs(ot)-.055)**2+(ct-1.635)**2+(nt-.05)**2)/.0014));ot+=Lt*O.cheek*.015*Xt,nt+=O.cheek*.008*Xt}O.brow&&V==="brows"&&(ct+=O.brow*.01)}if(bt){let Lt=S.hairVol??1;if(Lt!==1&&(ot*=Lt,nt=(nt+.02)*Lt-.02,ct=1.7+(ct-1.7)*Lt),ct>C-.03){let kt=ot,Xt=ct-1.712,te=nt+.018,Te=Math.hypot(kt/1,Xt/1.1,te/1.14),xe=.1035,We=kn((ct-C+.03)/.03,0,1);if(Te>xe){let ke=ki(1,xe/Te,We);ot=kt*ke,ct=1.712+Xt*ke,nt=te*ke-.018}}}if(V==="hat"||V==="face"){let Lt=S[V==="hat"?"hatSize":"faceSize"]??1;if(Lt!==1){let kt=V==="hat"?1.76:1.67,Xt=V==="hat"?-.01:.05;ot*=Lt,ct=kt+(ct-kt)*Lt,nt=Xt+(nt-Xt)*Lt}}let Nt=0,ue=0,ve=0,$t=0;for(let Lt=0;Lt<4;Lt++){let kt=U.we[it*4+Lt];if(!kt)continue;let Xt=U.jo[it*4+Lt],te=i[Xt][2],Te=Lp(s[Xt],[ot-te[0],ct-te[1],nt-te[2]],i[Xt][0]);Nt+=kt*(r[Xt][0]+Te[0]),ue+=kt*(r[Xt][1]+Te[1]),ve+=kt*(r[Xt][2]+Te[2]),$t+=kt}u[oe]=Nt/$t,u[oe+1]=ue/$t,u[oe+2]=ve/$t,p[oe]=U.nor[it*3],p[oe+1]=U.nor[it*3+1],p[oe+2]=U.nor[it*3+2]}v.set(U.jo,B*4),g.set(U.we,B*4);let J=n.style[V]||{a:"#888",b:"#444",c:"#c93"};if(ql(_,B,U,e.zones,J,n,V==="head"&&n.paint?29+n.paint:V==="body"&&n.tattoo||0),V==="body"&&n.tattoo)for(let it=0;it<U.n;it++)U.reg[it]===0&&(_.aux[(B+it)*4+3]=0);for(let it=0;it<U.idx.length;it+=3){let ot=U.idx[it],ct=U.idx[it+1],nt=U.idx[it+2];if(!(V==="body"&&c.has(U.reg[ot])&&c.has(U.reg[ct])&&c.has(U.reg[nt]))){if(t){let Bt=0;for(let oe=0;oe<4;oe++)L.has(U.jo[ot*4+oe])&&(Bt+=U.we[ot*4+oe]);if(Bt<150)continue}m[q++]=B+ot,m[q++]=B+ct,m[q++]=B+nt}}B+=U.n}let H=new Fe,D=(V,U,Z,lt=!1)=>H.setAttribute(V,new ye(U,Z,lt));return D("position",u,3),D("aBind",f,3),D("normal",p,3,!0),D("color",_.col,3),D("aCol2",_.col2,3),D("aAux",_.aux,4),D("skinIndex",v,4),D("skinWeight",g,4,!0),H.setIndex(new ye(m.subarray(0,q),1)),H.boundingSphere=new hi(Et(0,1,0),2),{g:H,P:r,leg:a,foot:o}}var p1=Et(1,0,0),TS=Et(0,1,0),cc=Et(0,0,1),Pp=new Gt,Di=Et(),sc=Et(),rc=Et(),_u=Et(),vu=Et(),Ai=Hn(),Bn=Hn(),ac=Hn();function lc(n,t,e){return vu.crossVectors(n,t).normalize(),_u.crossVectors(vu,n).normalize(),Pp.makeBasis(n,_u,vu),e.setFromRotationMatrix(Pp)}var La=(n,t)=>lc(n.normalize(),t,Hn()).invert(),yu=Et(Hi,-Hi,0),Mu=Et(-Hi,-Hi,0),oc={L:La(yu.clone(),Di.crossVectors(yu,cc).clone()),R:La(Mu.clone(),Di.crossVectors(Mu,cc).clone())},m1=La(Et(0,-1,0),p1),g1={L:La(yu.clone(),cc),R:La(Mu.clone(),cc)},Le=new Ii(0,0,0,"YXZ"),Vn=class{constructor(t,e=!1){this.root=new Ue,this.arms=e,this.mat=vr(),this.ph=Math.random()*6,this.sp={cape:0,capeV:0,tail:0,tailV:0,side:0},this.t=Math.random()*9,this.sw=0,this.air=0,this.sl=0,this.mv=Et(),this.set(t)}set(t){this.cfg=t;let e=f1(t,this.arms),i=wi.chars.bones;this.P=e.P.map(c=>Et(...c)),this.leg=e.leg,this.foot=e.foot,this.scale=this.arms?1:t.body?.height??1,this.root.scale.setScalar(this.scale),this.mesh&&(this.root.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.skeleton.dispose());let s=this.bones=i.map(()=>new ar);i.forEach(([,c],h)=>{s[h].position.copy(this.P[h]),c>=0&&(s[c].add(s[h]),s[h].position.sub(this.P[c]))}),this.off=s.map(c=>c.position.clone()),this.par=i.map(c=>c[1]),this.id={},i.forEach((c,h)=>this.id[c[0]]=h),this.wq=s.map(Hn),this.wp=s.map(()=>Et());let r=this.P.map(c=>new Gt().makeTranslation(-c.x,-c.y,-c.z)),a=this.mesh=new Zr(e.g,this.mat);a.frustumCulled=!this.arms,a.add(s[0]),a.bind(new Jr(s,r),new Gt),a.boundingSphere=new hi(Et(0,1,0),2.2),this.root.add(a);let o=this.id,l=(c,h)=>this.P[o[c]].distanceTo(this.P[o[h]]);this.L={ua:l("uarmL","farmL"),fa:l("farmL","handL"),ul:l("ulegL","llegL"),ll:l("llegL","footL")},this.hand=t.body?.hands??1,this.hipY=this.P[o.hips].y}w(t,e){let i=this.id[t];this.wq[i].copy(e),this.place(i)}place(t){let e=this.par[t];e>=0&&this.wp[t].copy(this.off[t]).applyQuaternion(this.wq[e]).add(this.wp[e])}rel(t,e){let i=this.id[t],s=this.par[i];this.wq[i].copy(this.wq[s]).multiply(e),this.place(i)}limb(t,e,i,s,r,a,o,l){let c=this.wp[this.id[t]];Di.subVectors(s,c);let h=Di.length(),d=(a+o)*.999;h=kn(h,Math.abs(a-o)+.02,d),Di.normalize(),sc.copy(r).addScaledVector(Di,-r.dot(Di)).normalize();let u=(a*a+h*h-o*o)/(2*a*h),f=Math.sqrt(Math.max(0,1-u*u));rc.crossVectors(sc,Di).normalize();let p=Et().copy(Di).multiplyScalar(u).addScaledVector(sc,f),v=Et().copy(c).addScaledVector(p,a),g=Et().copy(c).addScaledVector(Di,h),m=g.clone().sub(v).normalize(),_=rc.clone();this.w(t,lc(p,_,Ai).multiply(l)),this.w(e,lc(m,_,Ai).multiply(l)),this.place(this.id[i])}grip(t,e,i,s){let r=t==="L",a=Di.copy(i).normalize(),o=sc.copy(s);lc(a,o,Bn).multiply(g1[t]);let l=Bn.clone(),c=Et(r?-Hi:Hi,-Hi,0).applyQuaternion(l),h=Et().copy(e).addScaledVector(a.clone(),-.088*this.hand).addScaledVector(c,-.036*this.hand),d=Et(r?.55:-.55,-.8,-.35);this.pole&&d.applyQuaternion(this.pole),this.limb("uarm"+t,"farm"+t,"hand"+t,h,d,this.L.ua,this.L.fa,oc[t]),this.w("hand"+t,l)}holdWeapon(t,e,i,s=1){let r=Et(0,0,1).applyQuaternion(e),a=Et(0,1,0).applyQuaternion(e),o=Et(1,0,0).applyQuaternion(e);if(i.melee||i.util?this.grip("R",t,o.clone().multiplyScalar(.75).addScaledVector(r,.65),a):this.grip("R",t,r.clone().addScaledVector(o,.12),a.clone().addScaledVector(r,-.18)),i.fore&&s>.5){let l=Et(...i.fore).applyQuaternion(e).add(t);return i.pistol?this.grip("L",l.addScaledVector(o,.012),r.clone().addScaledVector(o,-.55),a):this.grip("L",l,o.clone().multiplyScalar(-1).addScaledVector(r,.45).addScaledVector(a,i.vert?0:.1),i.vert?a:r.clone().addScaledVector(a,.1)),!0}return!1}hang(t,e=.22,i=.1,s=.35){let r=t==="L"?1:-1,a=this.wq[this.id.chest],o=this.wp[this.id["uarm"+t]],l=this.L.ua+this.L.fa,c=Et(r*Math.sin(e)*l,-Math.cos(e)*l*(1-s*.12),i*l+s*.1).applyQuaternion(a).add(o);this.limb("uarm"+t,"farm"+t,"hand"+t,c,rc.set(r*.5,0,-1).applyQuaternion(a).clone(),this.L.ua,this.L.fa,oc[t]),this.wq[this.id["hand"+t]].copy(this.wq[this.id["farm"+t]])}flush(){for(let t=0;t<this.bones.length;t++){let e=this.par[t],i=this.bones[t];e<0?(i.position.copy(this.wp[t]),i.quaternion.copy(this.wq[t])):i.quaternion.copy(Ai.copy(this.wq[e]).invert().multiply(this.wq[t]))}}update(t,e){this.t+=e;let i=this.id,s=this.t,r=Math.hypot(t.vx||0,t.vz||0)/this.scale,a=1-Math.exp(-e*12);this.sw=ki(this.sw,Math.min(1,r/5),a),this.air=ki(this.air,t.ground===!1?1:0,1-Math.exp(-e*14)),this.sl=ki(this.sl,t.slide?1:0,1-Math.exp(-e*14)),r>.3&&this.mv.lerp(Di.set((t.vx||0)/r/this.scale,0,(t.vz||0)/r/this.scale),a);let o=this.sw,l=Math.min(.46,.1+r*.055)*(this.leg/.845),c=t.dead||0;this.ph+=Math.min(r*Math.PI/(2*l+.02),19)*e*(r>.3?1:0);let h=t.emote?x1[t.emote](s,this):null,d=Math.sin(s*1.9)*.006,u=this.hipY,f=this.mv.z<-.3?-1:1,p=u-.035*o-.05+Math.abs(Math.sin(this.ph))*.05*o+d*(1-o)-this.sl*(u-.36)+this.air*.02,v=Math.sin(s*.8)*.008*(1-o),g=Math.atan2(this.mv.x*f,Math.max(.25,Math.abs(this.mv.z)))*.55*o,m=Hn().setFromEuler(Le.set(.1*o*this.mv.z-.55*this.sl,g+Math.sin(this.ph)*.1*o,-this.mv.x*.05*o));if(this.wp[0].set(v,p,this.P[0].z-.05*this.sl),h?.hip&&(this.wp[0].add(h.hip),h.hr&&m.multiply(Bn.setFromEuler(Le.set(...h.hr)))),c){let H=1-(1-c)**2;this.wp[0].y=ki(p,.14,H),this.wp[0].z-=.35*H,m.multiply(Bn.setFromEuler(Le.set(-1.45*H,.3*H,.15*H)))}this.wq[0].copy(m);let _=(t.pitch||0)*(1-c),S=h?0:1,b=-g*.95+(t.weapon&&!t.W?.melee&&S?-.18:0),A=h?.sp||[0,0,0];this.rel("spine",Ai.setFromEuler(Le.set(-_*.28+.05*o+.3*this.sl+A[0]*.5,b*.5-Math.sin(this.ph)*.1*o+A[1]*.5,A[2]*.5))),this.rel("chest",Ai.setFromEuler(Le.set(-_*.34+.28*this.sl+Math.sin(s*1.9)*.012+A[0]*.5,b*.5-Math.sin(this.ph)*.06*o+A[1]*.5,A[2]*.5)));let w=h?.hd||[0,0,0],x=t.look||[0,0];ac.setFromEuler(Le.set(-_*.85+w[0]-x[1]-(c?1.3*c:0),w[1]+x[0],w[2])),c&&ac.premultiply(m),this.rel("neck",Hn()),this.wq[i.neck].slerp(ac,.5),this.place(i.head),this.w("head",ac),this.rel("clavL",Ai.identity()),this.rel("clavR",Ai.identity()),this.place(i.uarmL),this.place(i.uarmR);for(let H of["L","R"]){let D=H==="L"?1:-1;this.place(i["uleg"+H]);let V=this.wp[i["uleg"+H]],U=this.ph+(D>0?0:Math.PI),Z=Math.cos(U)*l*o,lt=Math.max(0,Math.sin(U)*-1),bt=.5+.5*o,Pt=0,J=Et(this.P[i["foot"+H]].x*(1.25-.35*o)+this.mv.x*Z,this.foot+lt*.2*o*Math.min(1,r/4),.02+this.mv.z*Z+(1-o)*D*.07);if(Pt=(lt*.7*(f>0?1:.3)-Math.max(0,-Math.cos(U))*.3)*o,this.air>.01){let it=this.air,ot=t.vy>0?1:.6;J.lerp(Et(V.x+D*.03,V.y-this.leg*(D>0?.62:.82)*(1.1-.15*ot),D>0?.24:-.14),it),Pt=ki(Pt,D>0?.2:.7,it)}this.sl>.01&&(J.lerp(D>0?Et(.14,this.foot+.05,.74):Et(-.2,this.foot,.22),this.sl),Pt=ki(Pt,D>0?-.5:0,this.sl)),h?.feet&&J.add(h.feet[D>0?0:1]),c&&(J.lerp(Et(D*.2,.1,.55+D*.08),c),Pt=ki(Pt,-.9,c)),this.limb("uleg"+H,"lleg"+H,"foot"+H,J,rc.set(D*.12,0,1).applyQuaternion(this.wq[0]).clone(),this.L.ul,this.L.ll,m1),this.w("foot"+H,Ai.setFromEuler(Le.set(Pt,(h?.toe??.12)*D+g*.4,0)))}this.pole=null;let T=t.W;if(h||!t.weapon||c>.15){t.weapon&&(t.weapon.visible=!1);for(let H of["L","R"]){let D=h?.[H];D&&!c?(this.limb("uarm"+H,"farm"+H,"hand"+H,D.p.clone().multiply(_u.set(1,this.leg/.845,1)),D.pole||Et(H==="L"?.6:-.6,-.6,-.6),this.L.ua,this.L.fa,oc[H]),D.q?this.w("hand"+H,D.q):this.wq[i["hand"+H]].copy(this.wq[i["farm"+H]])):this.hang(H,c?.9:.2+.04*Math.sin(s*1.3),(H==="L"?-1:1)*Math.cos(this.ph)*.5*o,c?0:.5+o)}}else{let H=this.weaponPose(t);if(t.weapon.visible=!0,t.weapon.position.copy(H.p),t.weapon.quaternion.copy(H.q),!this.holdWeapon(H.p,H.q,T,t.reload?this.magHand(t):1)){if(t.reload&&T.mag)this.reloadHand(t,H);else if(T.melee||T.util){let D=Et(.2,.02,.3).applyQuaternion(H.a).add(this.wp[i.chest]);this.limb("uarmL","farmL","handL",D,Et(.7,-.6,-.3),this.L.ua,this.L.fa,oc.L),this.wq[i.handL].copy(this.wq[i.farmL])}}}let P=this.sp,C=kn((t.vz||0)*.13+Math.abs(t.vx||0)*.04-(t.vy||0)*.07+this.sl*.3,-.35,1.35);P.capeV+=((C-P.cape)*60-P.capeV*9)*e,P.cape+=P.capeV*e,P.side=ki(P.side,kn(-(t.vx||0)*.05-(t.turn||0)*.06,-.6,.6),1-Math.exp(-e*6));let F=Math.sin(s*5+1)*.05*(.4+o),O=(H,D=0)=>Ai.setFromEuler(Le.set(H,0,D)),L=Math.max(-.04,P.cape);this.rel("cape0",O(L*.55+F*.4,P.side*.4)),this.rel("cape1",O(L*.3+Math.sin(s*4)*.05*(.4+o),P.side*.3)),this.rel("cape2",O(L*.2+Math.sin(s*4-1)*.08*(.4+o),P.side*.3)),this.rel("hairb",O(kn(L*.5,-.1,.7)+F*.5,P.side*.5));let B=Math.sin(s*2.1)*.22;this.rel("tail0",Ai.setFromEuler(Le.set(-P.cape*.3+.05,B*.6+P.side,0))),this.rel("tail1",Ai.setFromEuler(Le.set(-P.cape*.15,B+P.side,0))),this.rel("tail2",Ai.setFromEuler(Le.set(.05,B*1.2*Math.cos(s*2.1-.8)+P.side,0)));let q=this.air>.5?Math.sin(s*17)*.55:Math.sin(s*1.7)*.07-.05-.18*o;this.rel("wingL",Ai.setFromEuler(Le.set(0,.1+q*.45,q*.8))),this.rel("wingR",Ai.setFromEuler(Le.set(0,-.1-q*.45,-q*.8))),this.flush()}magHand(t){return t.reload<.12||t.reload>.88?1:0}reloadHand(t,e){let i=t.reload,s=t.W,r=Et(...s.mag).applyQuaternion(e.q).add(e.p),a=Et(.18,-.22,.1).applyQuaternion(e.a||e.q).add(this.arms?e.p:this.wp[this.id.chest]),o=i<.3?(i-.12)/.18:i<.5?1-(i-.3)/.2:i<.75?(i-.5)/.25:1,l=i<.3?1:0,c=a.lerp(r,l?1-kn((i-.22)/.1,0,1):kn((i-.5)/.22,0,1));this.grip("L",c,Et(-1,.3,.2).applyQuaternion(e.q),Et(0,0,1).applyQuaternion(e.q))}weaponPose(t){let e=t.W,i=Hn().setFromEuler(Le.set(-(t.pitch||0),0,0)),s=this.wp[this.id.chest],r=this.wp[this.id.uarmR],a=t.kick||0,o=this.sw,l,c=Hn(),h=1-(t.raise??1),d=(this.L.ua+this.L.fa)/.53;if(e.melee){l=Et(-.25,.02,.3);let f=t.swing||0;c.setFromEuler(Le.set(.45,.1,.15)),f>0&&bu(e,f,l,c)}else if(e.util){l=Et(-.22,.06,.3);let f=t.swing||0;f>0&&(l.y+=Math.sin(f*3.1)*.28,l.z+=f<.5?-.35*f*2:(f-.5)*1.1-.35)}else e.pistol?l=Et(-.055,.13,.47):e.shoulder?l=Et(-.185,.11,.2):l=Et(-.125,.085,.335+(e.short?.05:0));if(t.menu&&(e.melee?c.setFromEuler(Le.set(.25,0,.2)):e.util||(l=Et(-.16,-.12,.25),c.setFromEuler(Le.set(e.pistol?.7:.42,.85,-.25)),e.pistol&&l.set(-.15,-.12,.24),e.shoulder&&(l.set(-.17,.1,.2),c.setFromEuler(Le.set(-.35,.1,0))))),l.multiplyScalar(d),l.y+=Math.sin(this.ph*2)*.01*o,l.z-=a*.06,h>0&&(l.y-=h*.25,c.multiply(Bn.setFromEuler(Le.set(h*.9,0,0)))),t.reload){let f=Math.sin(Math.min(1,t.reload*1.02)*Math.PI);c.multiply(Bn.setFromEuler(Le.set(-.35*f,.15*f,.45*f)))}return c.multiply(Bn.setFromEuler(Le.set(-a*.1,0,0))),{p:l.clone().applyQuaternion(i).add(Di.set(0,r.y-.1,s.z)),q:i.clone().multiply(c),a:i}}dispose(){this.mesh.geometry.dispose(),this.mesh.skeleton.dispose(),this.mat.dispose()}};function bu(n,t,e,i,s=0){let r=h=>h*h*(3-2*h),a=t<.25?r(t/.25):1,o=t<.25?0:t<.55?r((t-.25)/.3):1,l=t<.55?0:r((t-.55)/.45),c=(h,d,u)=>ki(ki(ki(0,h,a),d,o),0,l)+u*0;n.stab?(e.z+=c(-.12,.38,0),e.x+=c(-.04,.14,0),i.multiply(Bn.setFromEuler(Le.set(c(.2,1.25,0),0,c(0,.15,0))))):(e.x+=c(-.12,.3,0),e.y+=c(.24,-.18,0),e.z+=c(-.08,.16,0),i.multiply(Bn.setFromEuler(Le.set(c(-.8,1.35,0),c(-.3,.9,0),c(-.5,.8,0)))))}var _i=(n,t,e,i)=>({p:Et(n,t,e),pole:i}),x1={saluto:n=>({R:_i(-.42+Math.sin(n*9)*.09,1.78,.16,Et(-1,-.4,-.1)),sp:[0,0,.06],hd:[0,0,-.1]}),ballo:n=>{let t=Math.sin(n*6.4),e=Math.sin(n*12.8);return{hip:Et(t*.08,-.05+Math.abs(e)*-.035,0),hr:[0,t*.25,t*.08],sp:[0,-t*.5,-t*.12],hd:[e*.06,t*.15,0],L:_i(.3-t*.22,1.18+t*.3,.3),R:_i(-.3-t*.22,1.18-t*.3,.3),feet:[Et(0,Math.max(0,t)*.09,0),Et(0,Math.max(0,-t)*.09,0)]}},muscoli:n=>{let t=.5+.5*Math.sin(n*3);return{L:_i(.4,1.66+t*.03,.02+t*.05,Et(1,.1,-.1)),R:_i(-.4,1.66+t*.03,.02+t*.05,Et(-1,.1,-.1)),sp:[-.1,Math.sin(n*1.5)*.25,0],hd:[-.05,Math.sin(n*1.5)*.3,0],hip:Et(0,-.03*t,0)}},inchino:n=>{let t=Math.max(0,Math.sin(n*1.6));return{sp:[t*1.1,0,0],hd:[t*.9,0,0],hip:Et(0,-.03*t,-.1*t),R:_i(-.02-.3*(1-t),1.12-.06*t,.24+.22*t),L:_i(.5,1.05+.12*t,-.2*t)}},robot:n=>{let t=Math.floor(n*3.2),e=[[.35,1.35,.3],[.4,1,.25],[.3,1.62,.15],[.48,1.28,.1]],i=e[t%4],s=e[(t+2)%4],r=[-.3,.3,0,.2][t%4];return{L:_i(...i),R:_i(-s[0],s[1],s[2]),sp:[0,r,0],hd:[0,-r*1.8,[.15,0,-.15,0][t%4]],hip:Et(0,-.03,0)}},vittoria:n=>{let t=Math.abs(Math.sin(n*5));return{hip:Et(0,t*.16-.06,0),feet:[Et(0,t*.13,0),Et(0,t*.13,0)],L:_i(.34,1.98+t*.1,.05,Et(1,0,-.3)),R:_i(-.34,1.98+t*.1,.05,Et(-1,0,-.3)),hd:[-.2,0,0]}},braccia:n=>({L:_i(-.12,1.26,.27,Et(.8,-.7,.1)),R:_i(.12,1.22,.24,Et(-.8,-.7,.1)),sp:[-.06,0,0],hd:[0,Math.sin(n*.7)*.15,0],hip:Et(.03,0,0)}),twist:n=>{let t=Math.sin(n*7);return{hip:Et(0,-.12+Math.sin(n*3.5)*.05,0),hr:[0,t*.55,0],sp:[.12,-t*.9,0],L:_i(.28+t*.1,1.15,.28-t*.16),R:_i(-.28+t*.1,1.15,.28+t*.16),toe:.1+t*.5,hd:[0,t*.2,0]}}};function Da(n,t=0){let e=n.map(p=>[kl("weapons",p.name),p]).filter(p=>p[0]),i=0,s=0;for(let[p]of e)i+=p.n,s+=p.idx.length;if(!i)return null;let r=new Float32Array(i*3),a=new Int8Array(i*3),o=new Uint16Array(s),l={col:new Float32Array(i*3),col2:new Float32Array(i*3),aux:new Float32Array(i*4)},c=t&&new Int8Array(i*3),h=0,d=0;for(let[p,v]of e){let[g,m,_]=v.p||[0,0,0];for(let S=0;S<p.n;S++)r[(h+S)*3]=p.pos[S*3]*p.scale+g,r[(h+S)*3+1]=p.pos[S*3+1]*p.scale+m,r[(h+S)*3+2]=p.pos[S*3+2]*p.scale+_;a.set(p.nor,h*3),c&&p.sn&&c.set(p.sn,h*3),ql(l,h,p,wi.weapons.zones,v.st,{});for(let S of p.idx)o[d++]=h+S;h+=p.n}let u=new Fe,f=(p,v,g,m=!1)=>u.setAttribute(p,new ye(v,g,m));return f("position",r,3),f("aBind",r,3),f("normal",a,3,!0),f("color",l.col,3),f("aCol2",l.col2,3),f("aAux",l.aux,4),c&&f("aSn",c,3,!0),u.setIndex(new ye(o,1)),u.computeBoundingSphere(),u}var Su={},v1=n=>{if(Su[n])return Su[n];let t=Su[n]=new vi({color:"#07060c",side:$e});return t.onBeforeCompile=e=>{e.uniforms.uInk={value:n},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aSn; uniform float uInk;`).replace("#include <begin_vertex>","vec3 transformed=position+aSn*min(.004,-(modelViewMatrix*vec4(position,1.)).z*uInk/projectionMatrix[1][1]);")},t.customProgramCacheKey=()=>"ink",t};function os(n,t=0){let e=ae[n.w],i=wi.weapons.pieces[n.w],s=n.skin,r=n.att||{},a=new Ue,o=vr(),l=t&&v1(t);o.u.uPS.value=2.6;let c=[{name:n.w,st:s}],h=[...i.muzzle||[0,0,.1]],d=i.sight?i.sight[0]+.022:.1,u=i.sight?i.sight[1]:0,f=i.scope&&!r.sight?i.scope:r.sight&&"acc_"+r.sight;f&&i.sight&&(c.push({name:f,st:s,p:[0,i.sight[0]-.006,i.sight[1]]}),d=i.sight[0]-.006+wi.weapons.pieces[f].sy);let p=r.barrel&&"acc_"+r.barrel;p&&i.muzzle&&(c.push({name:p,st:s,p:h}),h[2]+=wi.weapons.pieces[p].len),r.under&&i.under?.[1]&&c.push({name:"acc_"+r.under,st:s,p:[0,i.under[0],i.under[1]]});let v=S=>{let b=Da(S,t);if(!b)return null;let A=new le(b,o);return l&&A.add(new le(b,l)),a.add(A),A};a.main=v(c),a.mag=v([{name:n.w+"_mag",st:s},...r.mag==="esteso"&&i.mag?.[1]!==void 0&&e.boxMag?[{name:"acc_caricatore",st:s,p:e.boxMag}]:[]]),a.mov=v([{name:n.w+"_mov",st:s}]),r.mag==="esteso"&&!wi.weapons.pieces[n.w+"_mag"]&&a.mag&&(a.mag.visible=!1);let g=wi.weapons.pieces[n.w+"_fx"];if(a.fold=0,g){let S=v([{name:n.w+"_fx",st:s}]);a.updateMatrixWorld=function(b){let A=Ti.value,w=Math.max(.001,1-this.fold);S.position.set(g.fx[0],g.fx[1]+Math.sin(A*2.1)*g.bob,g.fx[2]-(1-w)*.06),S.rotation[g.ax]=A*g.sp,S.scale.setScalar(w),Ue.prototype.updateMatrixWorld.call(this,b)}}let m=i.fore,_=r.under==="impugnatura"&&i.under?.[1];return _&&(m=[0,i.under[0]-.045,i.under[1]]),a.W={melee:!!i.melee,util:!!i.util,stab:n.w==="pugnale",pistol:e.slot===1,shoulder:n.w==="meteora",short:n.w==="vespa",fore:m,vert:_,mag:i.mag,muzzle:h,sight:d,sz:u,scope:f},a.mat=o,a.dispose=()=>{a.children.forEach(S=>S.geometry.dispose()),o.dispose()},a}var Ie=Math.random,hc=n=>{for(;n>Math.PI;)n-=6.28319;for(;n<-Math.PI;)n+=6.28319;return n},uc=class{constructor(t,e,i){this.f=t,this.g=e,this.D=vn[i],this.sk=.8+Ie()*.4,this.i={mx:0,mz:0,jump:!1,slide:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1},this.reset(),this.agg=Ie()}reset(){this.t=null,this.see=0,this.path=null,this.pi=0,this.th=Ie()*.2,this.mem=null,this.ex=this.ey=0,this.tx=this.ty=0,this.st=1,this.stT=0,this.stuck=0,this.lx=0,this.lz=0,this.goalT=0,this.wait=0,this.sw=0,this.burstT=0}visible(t){let e=this.f,i=this.g,s=t.x-e.x,r=t.z-e.z,a=Math.hypot(s,r);if(a>60||Math.abs(hc(Math.atan2(s,r)-e.yaw))>1.15&&a>4&&e.lastHurt?.by!==t||i.smoked(e,t))return 0;let l={x:e.x,y:e.y+e.eye,z:e.z};return i.world.los(l,{x:t.x,y:t.y+t.eye,z:t.z})?2:i.world.los(l,{x:t.x,y:t.y+.9,z:t.z})?1:0}pick(){let t=this.f,e=null,i=1e9;for(let s of this.g.fighters){if(!this.g.foe(t,s)||!s.alive||s.protect>0||!this.visible(s))continue;let a=Math.hypot(s.x-t.x,s.z-t.z);s===this.t&&(a*=.65),t.lastHurt&&t.lastHurt.by===s&&this.g.time-t.lastHurt.t<3&&(a*=.5),s.hp<60&&(a*=.8),a<i&&(i=a,e=s)}e!==this.t&&(this.see=0,this.t&&!e&&(this.mem={x:this.t.x,y:this.t.y,z:this.t.z,t:this.g.time,v:this.t}),this.t=e,e&&(this.ex=(Ie()-.5)*2,this.ey=(Ie()-.5)*1.4))}goto(t,e,i){let s=this.g.nav,r=this.f,a=s.path(s.nearest(r.x,r.y,r.z),s.nearest(t,e,i),.7);a?(this.path=a,this.pi=Math.min(1,a.length-1)):this.path=null,this.goalT=this.g.time}goal(){let t=this.f,e=this.g;if(t.hp<65){let s=null,r=1e9;for(let a of e.medkits)if(a.on){let o=Math.hypot(a.x-t.x,a.z-t.z)+Math.abs(a.y-t.y)*3;o<r&&(r=o,s=a)}if(s&&r<40)return this.goto(s.x,s.y,s.z)}if(this.mem&&e.time-this.mem.t<6){let s=this.mem;return this.mem=null,this.goto(s.x,s.y,s.z)}if(Ie()<.62){let s=e.fighters.filter(a=>e.foe(t,a)&&a.alive),r=s[Math.floor(Ie()*s.length)];if(r)return this.goto(r.x,r.y,r.z)}let i=e.map.spawns[Math.floor(Ie()*e.map.spawns.length)];this.goto(...i)}think(){let t=this.f,e=this.i,i=this.g;this.pick();let s=this.t,r=t.items;if(s){let a=Math.hypot(s.x-t.x,s.z-t.z),o=r[0],l=r[1],c=t.cur,h=u=>r[u].ammo>0||r[u].s.slot===2,d=o.s.fall[1]<24?a<13?0:1:o.s.scoped||o.s.id==="lince"?a>9?0:1:0;c=h(d)?d:h(1-d)?1-d:t.cur,(a<2.9&&(!h(t.cur)||Ie()<.22*this.agg)||t.cur===2&&a<3.4&&Ie()<.8)&&(c=2),c!==t.cur&&this.sw<=0&&(e.slot=c,this.sw=.9),this.stT<=0&&(this.st=Ie()<.5?-1:1,Ie()<.18&&(this.st=0),this.stT=.35+Ie()*.8,Ie()<.16*this.D.burst+.04&&t.ground&&(e.jump=!0),Ie()<.16*this.D.burst&&a<16&&(e.slide=!0)),t.utilCd<=0&&!t.throwT&&(r[3].s.self?t.hp<75:a>6&&a<20&&Ie()<.05+.05*this.D.burst)&&(e.util=!0)}else if(t.items[3].s.self&&t.hp<90&&t.utilCd<=0)e.util=!0;else{let a=r[t.cur];a.s.slot<2&&a.ammo<a.s.mag*.5&&!t.reloadT?e.reload=!0:t.cur===1&&r[0].ammo>0&&this.sw<=0&&(e.slot=0,this.sw=1)}if(!s&&(!this.path||i.time-this.goalT>14)&&this.goal(),s&&(!this.path||i.time-this.goalT>1.6)){let a=Math.hypot(s.x-t.x,s.z-t.z),o=r[t.cur].s,l=o.slot===2?0:o.fall[1]<24?5:o.scoped?26:13;a>l*1.25||this.visible(s)<2||Math.abs(s.y-t.y)>2?this.goto(s.x,s.y,s.z):this.path=null}}update(t){let e=this.f,i=this.g,s=this.i,r=this.D;s.jump=s.slide=s.reload=s.util=!1,s.slot=-1,this.stT-=t,this.sw-=t,this.th-=t,this.th<=0&&(this.think(),this.th=.13+Ie()*.1);let a=0,o=0,l=e.yaw,c=0,h=this.t&&this.t.alive?this.t:null;if(this.path){let m=this.path[this.pi];if(m&&Math.hypot(m.x-e.x,m.z-e.z)<.55&&Math.abs(m.y-e.y)<1.3&&(this.pi++,m=this.path[this.pi]),!m)this.path=null;else{let _=m.x-e.x,S=m.z-e.z;if(m.k===2&&e.y>m.y+.8){let w=this.path[this.pi-1]||m,x=m.x-w.x,T=m.z-w.z,P=Math.hypot(x,T);P<.1&&(x=this.dx||1,T=this.dz||0,P=1),_+=x/P*.9,S+=T/P*.9,this.dx=x/P,this.dz=T/P}let b=Math.hypot(_,S)||1;a=_/b,o=S/b,m.k===1&&e.ground&&m.y>e.y+.45&&b<1.15&&(s.jump=!0);let A=this.path[Math.min(this.path.length-1,this.pi+3)];l=Math.atan2(A.x-e.x,A.z-e.z),Math.hypot(A.x-e.x,A.z-e.z)<.4&&(l=e.yaw),c=Math.max(-.4,Math.min(.4,(A.y-e.y)*.12)),!h&&e.ground&&Ie()<t*.35&&this.path.length-this.pi>8&&(s.slide=!0),!h&&e.ground&&Ie()<t*.2&&(s.jump=!0)}this.stuck=Math.hypot(e.x-this.lx,e.z-this.lz)<1.4*t?this.stuck+t:Math.max(0,this.stuck-t*2),this.stuck>.45&&(s.jump=!0,this.stuck>1.1&&(this.path=null,this.stuck=0,this.goal()))}if(this.lx=e.x,this.lz=e.z,h){this.see+=t;let m=e.items[e.cur].s,_=Math.hypot(h.x-e.x,h.z-e.z),S=r.err*this.sk,b=m.proj?_/m.proj.speed:.03;this.tx+=(this.ex-this.tx)*t*2.2,this.ty+=(this.ey-this.ty)*t*2.2,Ie()<t*1.5&&(this.ex=(Ie()+Ie()-1)*1.5,this.ey=Ie()+Ie()-1);let A=1+1.4*Math.exp(-this.see*1.6)+Math.min(1,Math.hypot(h.vx,h.vz)*.05),w=h.x+h.vx*b-e.x,x=h.z+h.vz*b-e.z,T=h.y+(m.proj?.r>3?.3:r.err<2&&this.sk<1?h.eye-.02:1.15)-e.y-e.eye+(m.proj?.grav?m.proj.grav*b*b*.5:0);l=Math.atan2(w,x)+this.tx*S*A*.0175,c=Math.atan2(T,_)+this.ty*S*A*.0175;let P=Math.abs(hc(Math.atan2(w,x)-e.yaw)),C=Math.max(.05,Math.atan2(m.slot===2?1.2:.55,_)),F=this.see>r.react*this.sk&&P<C&&!i.smoked(e,h);if(this.burstT-=t,this.burstT<-(.5+r.burst*1.2)&&(this.burstT=.1+(1-r.burst)*.5),s.fire=m.slot===2?_<m.reach+.3&&P<.6:F&&(this.burstT<=0||_<7),s.ads=m.slot<2&&_>12,m.scoped&&e.ads<.85&&(s.fire=!1),e.items[e.cur].ammo<=0&&m.slot<2&&(s.reload=!0),m.slot===2){let O=_||1;a=(h.x-e.x)/O,o=(h.z-e.z)/O}else if(this.path)a+=Math.cos(e.yaw)*this.st*.5,o-=Math.sin(e.yaw)*this.st*.5;else{let O=Math.cos(e.yaw)*this.st,L=-Math.sin(e.yaw)*this.st,B=_<5&&m.fall[1]>24?-.7:_<9&&this.agg<.4?-.35:.12;a=O+Math.sin(e.yaw)*B,o=L+Math.cos(e.yaw)*B,i.world.ground(e.x+a*.9,e.z+o*.9,.2,e.y+.5)<e.y-1.4&&(a=-a,o=-o,this.st*=-1)}}else if(s.fire=!1,s.ads=!1,e.lastHurt&&i.time-e.lastHurt.t<.8&&e.lastHurt.by!==e&&e.lastHurt.by){let m=e.lastHurt.by;l=Math.atan2(m.x-e.x,m.z-e.z)}let d=Math.min(1,t*r.turn*(h?1.25:.9)),u=hc(l-e.yaw),f=r.turn*1.1*t;e.yaw=hc(e.yaw+Math.max(-f,Math.min(f,u*d*1.6))),e.pitch+=(c-e.pitch)*d;let p=Math.hypot(a,o);p>1&&(a/=p,o/=p);let v=Math.sin(e.yaw),g=Math.cos(e.yaw);return s.mz=a*v+o*g,s.mx=-a*g+o*v,s}};var Eu={};rm(Eu,{ear:()=>Tu,init:()=>Na,music:()=>Ua,play:()=>St,setVol:()=>mc,vol:()=>Cs});var pe,fc,pc,wu,wr={x:0,z:0,yaw:0},Cs={sfx:.8,mus:.5};function Na(){if(pe){pe.state!=="running"&&pe.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;pe=new n;let t=pe.createDynamicsCompressor();t.threshold.value=-14,t.connect(pe.destination),fc=pe.createGain(),fc.connect(t),pc=pe.createGain(),pc.connect(t),wu=pe.createBuffer(1,pe.sampleRate*2,pe.sampleRate);let e=wu.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;mc()}function mc(n=Cs.sfx,t=Cs.mus){Cs.sfx=n,Cs.mus=t,pe&&(fc.gain.value=n,pc.gain.value=t*.5)}var Tu=(n,t,e)=>{wr.x=n,wr.z=t,wr.yaw=e};function _1(n,t=1){let e=pe.createGain(),i=e;if(n){let s=n.x-wr.x,r=n.z-wr.z,a=Math.hypot(s,r),o=t/(1+(a/9)**1.5);if(e.gain.value=o,o<.012)return null;if(pe.createStereoPanner){let l=pe.createStereoPanner(),c=Math.atan2(s,r)-wr.yaw;l.pan.value=a<1?0:-Math.sin(c)*.75*Math.min(1,a/6),e.connect(l),i=l}if(a>14){let l=pe.createBiquadFilter();l.type="lowpass",l.frequency.value=Math.max(700,9e3-a*170),i.connect(l),i=l}}else e.gain.value=t;return i.connect(fc),e}function Qt(n,t,e,i,s,r,a="lowpass",o=.8){let l=pe.createBufferSource();l.buffer=wu;let c=pe.createBiquadFilter(),h=pe.createGain();c.type=a,c.Q.value=o,c.frequency.setValueAtTime(i,t),c.frequency.exponentialRampToValueAtTime(Math.max(30,s),t+e),h.gain.setValueAtTime(r,t),h.gain.exponentialRampToValueAtTime(8e-4,t+e),l.connect(c).connect(h).connect(n),l.start(t,Math.random()*1.5),l.stop(t+e+.02)}function Vt(n,t,e,i,s,r,a="sine"){let o=pe.createOscillator(),l=pe.createGain();o.type=a,o.frequency.setValueAtTime(i,t),o.frequency.exponentialRampToValueAtTime(Math.max(20,s),t+e),l.gain.setValueAtTime(r,t),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l).connect(n),o.start(t),o.stop(t+e+.02)}var Dp={rifle:(n,t)=>{Qt(n,t,.13,5200,500,.75),Vt(n,t,.09,190,55,.8,"triangle"),Qt(n,t,.03,7e3,5e3,.4,"highpass")},smg:(n,t)=>{Qt(n,t,.08,5600,900,.55),Vt(n,t,.05,250,90,.5,"triangle")},heavy:(n,t)=>{Qt(n,t,.17,3600,300,.85),Vt(n,t,.13,140,42,1,"triangle")},pistol:(n,t)=>{Qt(n,t,.1,6200,800,.6),Vt(n,t,.07,260,80,.6,"triangle")},revolver:(n,t)=>{Qt(n,t,.26,4600,240,.95),Vt(n,t,.16,170,40,1,"triangle")},shotgun:(n,t)=>{Qt(n,t,.32,3900,180,1.1),Vt(n,t,.2,120,34,1.2,"triangle"),Qt(n,t+.34,.05,2600,1800,.3,"bandpass"),Qt(n,t+.46,.06,1900,1300,.3,"bandpass")},sniper:(n,t)=>{Qt(n,t,.55,5200,140,1.1),Vt(n,t,.3,150,30,1.2,"triangle"),Qt(n,t+.5,.05,2400,1800,.22,"bandpass"),Qt(n,t+.66,.06,1800,1200,.22,"bandpass")},silent:(n,t)=>{Qt(n,t,.07,1700,420,.4),Vt(n,t,.04,160,70,.25)},bow:(n,t)=>{Vt(n,t,.22,320,90,.5,"sawtooth"),Qt(n,t,.16,2400,500,.4,"bandpass")},beam:(n,t)=>{Vt(n,t,.085,940+Math.random()*60,720,.16,"sawtooth"),Vt(n,t,.085,236,200,.22,"square")},rocket:(n,t)=>{Qt(n,t,.6,1500,200,.9),Vt(n,t,.25,130,40,.9,"triangle")},flare:(n,t)=>{Qt(n,t,.5,3800,700,.5,"bandpass"),Vt(n,t,.3,700,1500,.16)},zap:(n,t)=>{Vt(n,t,.16,1900,240,.32,"sawtooth"),Qt(n,t,.12,7e3,3e3,.3,"highpass")},swish:(n,t)=>Qt(n,t,.2,700,2600,.45,"bandpass",1.4),swishh:(n,t)=>Qt(n,t,.34,320,1500,.7,"bandpass",1.2),melee:(n,t)=>{Qt(n,t,.1,2200,300,.8),Vt(n,t,.12,200,60,.8,"triangle")},pan:(n,t)=>{for(let e of[523,871,1310,1790])Vt(n,t,.8,e,e*.99,.26);Qt(n,t,.05,5e3,2e3,.5)},boom:(n,t)=>{Qt(n,t,.9,1900,60,1.5),Vt(n,t,.55,95,22,1.6,"triangle"),Qt(n,t+.05,.4,5e3,600,.3)},ice:(n,t)=>{for(let e=0;e<6;e++)Vt(n,t+e*.025,.25,2100+Math.random()*2400,1500,.13);Qt(n,t,.3,6e3,2500,.5,"highpass")},fire:(n,t)=>Qt(n,t,.7,900,2600,.7,"bandpass",.5),smoke:(n,t)=>Qt(n,t,1.1,2600,500,.4,"bandpass",.4),bounce:(n,t)=>{Vt(n,t,.05,620,380,.3,"triangle"),Qt(n,t,.03,3200,1800,.25)},hit:(n,t)=>{Vt(n,t,.05,1150,900,.22,"square")},crit:(n,t)=>{Vt(n,t,.09,1700,1500,.26,"square"),Vt(n,t+.035,.13,2550,2400,.2)},kill:(n,t)=>{[660,880,1320].forEach((e,i)=>Vt(n,t+i*.055,.18,e,e,.26,"triangle"))},hurt:(n,t)=>{Qt(n,t,.12,900,200,.7),Vt(n,t,.12,150,70,.6,"triangle")},die:(n,t)=>{Vt(n,t,.6,330,60,.5,"sawtooth"),Qt(n,t,.4,1200,150,.5)},reload1:(n,t)=>{Qt(n,t,.04,2600,1500,.35,"bandpass"),Vt(n,t,.03,340,200,.2,"square")},reload2:(n,t)=>{Qt(n,t,.05,3400,1700,.45,"bandpass"),Vt(n,t,.04,460,260,.22,"square")},empty:(n,t)=>Vt(n,t,.03,900,700,.16,"square"),swap:(n,t)=>Qt(n,t,.09,1500,3200,.22,"bandpass"),step:(n,t)=>{Qt(n,t,.07,850,250,.3)},snow:(n,t)=>{Qt(n,t,.1,2600,900,.22,"bandpass",.7)},wood:(n,t)=>{Vt(n,t,.06,170,100,.25,"triangle"),Qt(n,t,.05,900,300,.22)},jump:(n,t)=>Qt(n,t,.12,500,1300,.2,"bandpass"),land:(n,t)=>{Qt(n,t,.1,700,150,.45),Vt(n,t,.08,110,50,.4)},slide:(n,t)=>Qt(n,t,.5,1700,500,.35,"bandpass",.5),heal:(n,t)=>{[523,659,784,1047].forEach((e,i)=>Vt(n,t+i*.06,.25,e,e,.18,"sine"))},spawn:(n,t)=>{Vt(n,t,.3,300,900,.2,"triangle")},ui:(n,t)=>Vt(n,t,.045,720,880,.16,"triangle"),back:(n,t)=>Vt(n,t,.06,620,430,.16,"triangle"),buy:(n,t)=>{[988,1319].forEach((e,i)=>Vt(n,t+i*.07,.28,e,e,.2,"square"))},sell:(n,t)=>{[1319,1568,2093].forEach((e,i)=>Vt(n,t+i*.05,.2,e,e,.16,"square"))},no:(n,t)=>{Vt(n,t,.12,210,160,.3,"square")},tick:(n,t)=>Vt(n,t,.1,660,660,.28,"square"),go:(n,t)=>{Vt(n,t,.45,990,990,.32,"square"),Vt(n,t,.45,1485,1485,.16,"square")},win:(n,t)=>{[523,659,784,1047,784,1047].forEach((e,i)=>Vt(n,t+i*.13,.4,e,e,.25,"triangle"))},lose:(n,t)=>{[440,415,370,330].forEach((e,i)=>Vt(n,t+i*.18,.4,e,e*.98,.25,"triangle"))}};function St(n,t=null,e=1){if(!pe||pe.state!=="running"||!Cs.sfx||!Dp[n])return;let i=_1(t,e);i&&Dp[n](i,pe.currentTime+.002)}var dc=null,Mn=0,bn=0,y1=[[0,4,7,11,14],[9,12,16,19,21],[5,9,12,16,19],[7,11,14,17,19]],M1=[16,null,14,12,11,null,7,null,9,null,12,null,16,14,null,null,17,null,16,12,9,null,5,null,7,9,11,null,14,null,null,null];function Ua(n){if(!n){clearInterval(dc),dc=null;return}dc||!pe||(bn=pe.currentTime+.1,Mn=0,dc=setInterval(()=>{if(!pe||pe.state!=="running"||!Cs.mus){bn=pe?pe.currentTime+.1:0;return}for(;bn<pe.currentTime+.35;){let t=y1[Math.floor(Mn/8)%4],e=r=>261.6*2**(r/12),i=pc;Vt(i,bn,1.1,e(t[[0,2,1,3,2,4,3,1][Mn%8]]+12),e(t[[0,2,1,3,2,4,3,1][Mn%8]]+12),.1,"sine"),Mn%8===0&&Vt(i,bn,1.9,e(t[0]-24),e(t[0]-24),.3,"triangle"),Mn%8===4&&Vt(i,bn,.9,e(t[2]-24),e(t[2]-24),.2,"triangle");let s=M1[Mn%32];s!==null&&Math.floor(Mn/32)%3!==0&&(Vt(i,bn,1.3,e(s+12),e(s+12),.17,"triangle"),Vt(i,bn,.7,e(s+24),e(s+24),.05)),Mn%2===0&&Qt(i,bn,.04,9e3,7e3,.05,"highpass"),Mn++,bn+=.205}},120))}var ce=Math.random,Is=(n,t,e)=>Math.min(e,Math.max(t,n)),Ps=150,b1=20.5,Np=1.62,Au=new k,VS=new wt,gc=class{constructor(t,e){Object.assign(this,{game:t,name:e.name,me:!!e.me,look:e.look,items:e.items.map(i=>({it:i,s:ss(i),ammo:ss(i).mag||0})),kills:0,deaths:0,heads:0,dmgDone:0,streak:0,best:0,yaw:0,pitch:0,r:.34,h:1.72,eye:Np}),this.x=this.y=this.z=this.vx=this.vy=this.vz=0,this.wm=[],this.revive(),this.alive=!1,this.tint=new wt(1,1,1),this.tt=ce()}revive(){Object.assign(this,{hp:Ps,alive:!0,cur:0,prev:0,raise:0,reloadT:0,next:0,burst:0,ads:0,kick:0,swing:0,slideT:0,slideCd:0,crouch:0,jb:0,coy:0,freeze:0,slow:0,burn:0,burnBy:null,protect:1.6,throwT:0,utilCd:this.utilCd>0?this.utilCd:0,regen:0,dead:0,gone:0,flash:0,lastHurt:null,vx:0,vy:0,vz:0,ground:!1,bloom:0,stepD:0,fireLock:!1,hitters:new Map});for(let t of this.items)t.ammo=t.s.mag||0}get w(){return this.items[this.cur]}dir(t,e=0){let i=this.yaw,s=this.pitch;if(e){let a=ce()*6.283,o=Math.sqrt(ce())*e*.01745;i+=Math.cos(a)*o/Math.max(.3,Math.cos(s)),s+=Math.sin(a)*o}let r=Math.cos(s);return t.set(Math.sin(i)*r,Math.sin(s),Math.cos(i)*r)}rightOff(t,e,i,s){let r=Math.sin(this.yaw),a=Math.cos(this.yaw);return s.set(this.x-a*t+r*i*Math.cos(this.pitch),this.y+this.eye+e+Math.sin(this.pitch)*i,this.z+r*t+a*i*Math.cos(this.pitch))}},xc=class{constructor(t){Object.assign(this,t),this.world=t.M.world,this.nav=t.M.nav,this.map=t.M.map,this.time=0,this.left=t.opt.time*60,this.phase="conto",this.cd=3.2,this.proj=[],this.zones=[],this.root=new Ue,t.scene.add(this.root),this.feed=[],this.fighters=[],this.bots=[],this.first=!0,this.size=typeof t.opt.mode=="number"?t.opt.mode:0,this.teams=this.size>0,this.winner=-1,this.me=new gc(this,{name:t.name,me:!0,look:t.look,items:t.items}),this.fighters.push(this.me);let e=[...zn].sort(()=>ce()-.5),i=[0,1,2,3].map(o=>Object.keys(ae).filter(l=>ae[l].slot===o)),s=this.teams?this.size*2-1:t.opt.bots;this.me.team=0;for(let o=0;o<s;o++){let l=i.map((h,d)=>{let u=h[Math.floor(ce()*h.length)],f=[0,0,0,1,1,2,3][Math.floor(ce()*7)],p=Sr(u==="meteora"&&ce()<.6?"falco":u,f);return d===0&&ce()<.5&&u!=="lince"&&u!=="tuono"&&!ae[u].proj&&(p.att.sight=ce()<.5?"puntorosso":"olografico"),p}),c=new gc(this,{name:e[o],look:as(Kl()),items:l});c.team=o<this.size-1?0:1,c.bot=new uc(c,this,t.opt.diff),this.fighters.push(c),this.bots.push(c)}this.medkits=this.map.medkits.map(([o,l,c])=>({x:o,y:l,z:c,on:!0,t:0}));let r=Da([{name:"medikit",st:{a:"#e5383b",b:"#ffffff",c:"#fff",g:"#fff",pat:0,fin:"lucido"}}]),a=vr();a.emissive.set("#5a1012");for(let o of this.medkits)o.o=new le(r,a),o.o.scale.setScalar(2.6),o.o.position.set(o.x,o.y+.7,o.z),this.root.add(o.o);this.own=[r,a]}foe(t,e){return t!==e&&(!this.teams||t.team!==e.team)}score(t){return this.fighters.reduce((e,i)=>e+(i.team===t?i.kills:0),0)}*build(){for(let t of this.fighters)t.rig=new Vn(t.look),this.root.add(t.rig.root),t.rig.root.visible=!1,t.wm=t.items.map(e=>{let i=os(e.it);return i.visible=!1,t.rig.root.add(i),i}),t.rig.mat.u.uFlashC.value.set("#ffffff"),yield;for(let t of this.fighters)this.spawn(t)}smoked(t,e){for(let i of this.zones)if(i.k==="fumo"&&i.t>.5){let s=i.x-t.x,r=i.z-t.z,a=e.x-t.x,o=e.z-t.z,l=a*a+o*o||1,c=Is((s*a+r*o)/l,0,1),h=t.x+a*c-i.x,d=t.z+o*c-i.z;if(h*h+d*d<(i.r*.85)**2&&Math.abs(t.y-i.y)<5)return!0}return!1}spawn(t){let e=null,i=-1e9;for(let s of this.map.spawns){let r=ce()*6;for(let a of this.fighters)if(a!==t&&a.alive){let o=Math.hypot(a.x-s[0],a.z-s[2])+Math.abs(a.y-s[1]);if(!this.foe(t,a)){r-=Math.min(o,40)*.3+(o<2?40:0);continue}r+=Math.min(o,26)*.35-(o<9?40:0)-(o<32&&this.world.los({x:s[0],y:s[1]+1.5,z:s[2]},{x:a.x,y:a.y+1.5,z:a.z})?9:0)}r>i&&(i=r,e=s)}t.revive(),t.x=e[0],t.z=e[2],t.y=this.world.ground(t.x,t.z,.3,e[1]+.6),t.yaw=Math.atan2(-t.x,-t.z),t.pitch=0,t.ground=!0,t.bot&&t.bot.reset(),t.rig&&(t.rig.root.visible=!t.me,t.rig.mat.u.uGone.value=0),this.first||(St("spawn",t.me?null:t,.5),this.fx.burst({x:t.x,y:t.y+1,z:t.z},12,"#9be8ff",3,{size:.12,life:.5,glow:1.5}))}rayFighters(t,e,i,s,r,a,o=0){let l=r,c=null,h=!1;for(let d of this.fighters){if(d===a||!d.alive||a&&!this.foe(a,d))continue;let u=d.eye+.03,f=.19+o,p=d.x-t,v=d.z-i,g=d.y+u-e,m=p*s.x+g*s.y+v*s.z,_=p*p+g*g+v*v-m*m;if(_<f*f&&m>0){let b=m-Math.sqrt(f*f-_);b<l&&(l=Math.max(0,b),c=d,h=!0)}let S=s.x*s.x+s.z*s.z;if(S>1e-6){let b=p*s.x+v*s.z,A=.33+o,w=b*b-S*(p*p+v*v-A*A);if(w>0){let x=Math.max(0,(b-Math.sqrt(w))/S),T=e+s.y*x;b>0&&x<l&&T>d.y-.05&&T<d.y+u-.14&&(l=x,c=d,h=!1)}}}return this.hd=h,this.ht=l,c}shoot(t,e){let i=e.s,s=new k,r={x:t.x,y:t.y+t.eye,z:t.z},a=Math.hypot(t.vx,t.vz),o=i.spread[0]+(i.spread[1]-i.spread[0])*t.ads,l=o+t.bloom*(1-t.ads*.6)+(1-t.ads*.7)*(a*.09+(t.ground?0:1.2));t.bloom=Math.min(2.2,t.bloom+i.recoil*.22),t.kick=1,t.protect=0,e.ammo--;let c=t.rightOff(t.ads>.6&&t.me?0:.16,-.13,.75,new k);if(St(i.silent?"silent":i.snd,t.me?null:t,t.me?.55:.75),i.beam||(this.fx.add(c.x,c.y,c.z,t.vx,0,t.vz,i.silent?.1:.3,.05,"#ffd27a",{glow:3}),i.silent||this.fx.flash(c,"#ffb45a",14,7,.06)),i.proj){t.dir(s,l),this.launch(t,i,c,s);return}let h=e.it.skin.g||"#6fe3ff",d=new Map;for(let u=0;u<i.pellets;u++){t.dir(s,l);let f=this.world.ray(r.x,r.y,r.z,s.x,s.y,s.z,140),p=this.world.nx,v=this.world.ny,g=this.world.nz,m=this.world.rs,_=this.rayFighters(r.x,r.y,r.z,s,f,t,t.me&&this.assist?.05:0),S=_?this.ht:f,b={x:r.x+s.x*S,y:r.y+s.y*S,z:r.z+s.z*S};if(i.beam&&S<2||this.fx.tracer(c.x,c.y,c.z,b.x,b.y,b.z,i.beam||i.chain?h:"#ffd9a0",i.beam?.032:i.scoped?.025:.012,i.beam?.06:i.scoped?.22:.06),_){let A=S<=i.fall[0]?1:S>=i.fall[1]?i.fall[2]:1+(i.fall[2]-1)*(S-i.fall[0])/(i.fall[1]-i.fall[0]),w=d.get(_)||{d:0,head:!1,p:b};w.d+=i.dmg*A*(this.hd?i.head:1),w.head||=this.hd,d.set(_,w),this.fx.burst(b,i.pellets>1?2:4,this.hd?"#ffe27a":"#ff8f7a",2.4,{size:.06,life:.3,grav:6})}else m&&(i.beam?this.fx.burst(b,1,h,1.5,{size:.1,life:.2,glow:2}):this.fx.impact(b,{x:p,y:v,z:g},m.mat))}for(let[u,f]of d)if(this.hurt(u,f.d,t,{head:f.head,w:e.it.w,p:f.p}),i.chain){u.slow=Math.max(u.slow,i.slow);let p=this.fighters.filter(v=>v!==u&&this.foe(t,v)&&v.alive&&Math.hypot(v.x-u.x,v.z-u.z)<5.5&&Math.abs(v.y-u.y)<3)[0];p&&(this.fx.tracer(u.x,u.y+1.1,u.z,p.x,p.y+1.1,p.z,h,.03,.18),this.hurt(p,f.d*.5,t,{w:e.it.w}),p.slow=Math.max(p.slow,i.slow))}}launch(t,e,i,s){let r=e.proj,a=this.world.ray(t.x,t.y+t.eye,t.z,s.x,s.y,s.z,90),o=this.rayFighters(t.x,t.y+t.eye,t.z,s,a,t,.1),l=Math.max(3,o?this.ht:a),c=t.x+s.x*l-i.x,h=t.y+t.eye+s.y*l-i.y,d=t.z+s.z*l-i.z,u=Math.hypot(c,h,d),f={x:i.x,y:i.y,z:i.z,vx:c/u*r.speed,vy:h/u*r.speed+(r.grav?l/r.speed*r.grav*.5:0),vz:d/u*r.speed,g:r.grav,by:t,s:e,q:r,life:4,id:e.id};if(r.model){let p=t.items[t.cur],v=Da([{name:r.model,st:p.it.skin,p:r.off||[0,0,0]}]);f.o=new le(v,t.wm[t.cur].mat),this.root.add(f.o)}this.proj.push(f)}toss(t){let e=t.items[3],i=e.s,s=i.thr,r=t.dir(new k),a=t.rightOff(.2,-.05,.4,new k),o=15.5;this.world.blocked(a.x,a.y-.1,a.z,.08,.2,0)&&a.set(t.x,t.y+t.eye,t.z);let l={x:a.x,y:a.y,z:a.z,vx:r.x*o+t.vx*.4,vy:r.y*o+3.6,vz:r.z*o+t.vz*.4,g:17,by:t,s:i,q:s,life:s.fuse||5,fuse:!!s.fuse,bounce:s.bounce,id:e.it.w,spin:9};l.o=new le(Da([{name:e.it.w,st:e.it.skin}]),t.wm[3].mat),l.o.scale.setScalar(1.5),this.root.add(l.o),this.proj.push(l),St("swish",t.me?null:t,.5)}burstAt(t,e){let{q:i,by:s,s:r}=t,a={x:t.x,y:t.y,z:t.z};if(i.smoke>1){St("smoke",a),this.zones.push({k:"fumo",x:t.x,y:t.y,z:t.z,r:i.r,life:i.smoke,t:0,by:s,e:0});return}if(i.ice)St("ice",a,.9),this.fx.burst(a,34,["#ffffff","#bfe6ff","#8fd0ff"],7,{t:3,size:.22,life:.9,grav:6,drag:2,spin:4}),this.fx.add(t.x,t.y+.2,t.z,0,0,0,.6,.4,"#cfeeff",{t:4,grow:i.r*5}),this.fx.flash(a,"#8fd0ff",60,10,.3);else if(i.fire)St("fire",a),St("ice",a,.3),this.zones.push({k:"fuoco",x:t.x,y:this.world.ground(t.x,t.z,.1,t.y+.5),z:t.z,r:i.r,life:i.fire,t:0,by:s,e:0,w:t.id}),this.fx.flash(a,"#ff8a2b",90,10,.4);else if(i.flare)St("fire",a,.7),this.fx.burst(a,20,["#ffd27a","#ff6a2b"],5,{size:.16,life:.5,grav:6,glow:2}),this.fx.flash(a,"#ff7a2b",60,8,.3);else if(St("boom",a,i.r>3?1:.6),this.fx.boom(a,i.r),this.on.shake){let o=Math.hypot(this.me.x-t.x,this.me.y-t.y,this.me.z-t.z);this.on.shake(Is(1.3-o/(i.r*3.2),0,1))}for(let o of this.fighters){if(!o.alive||o.protect>0&&o!==s||o!==s&&!this.foe(s,o))continue;let l=o.x-t.x,c=o.y+.9-t.y,h=o.z-t.z,d=Math.max(0,Math.hypot(l,c,h)-.35);if(d>i.r||o===e||!this.world.los({x:t.x,y:t.y+.1,z:t.z},{x:o.x,y:o.y+1,z:o.z})&&!this.world.los({x:t.x,y:t.y+.1,z:t.z},{x:o.x,y:o.y+1.6,z:o.z}))continue;let u=1-(d/i.r)**1.4,f=Math.hypot(l,c,h)||1;if(i.ice&&(o.freeze=Math.max(o.freeze,i.ice*(.5+.5*u))),i.splash>40){let p=(o===s?13:8)*u;o.vx+=l/f*p,o.vz+=h/f*p,o.vy=Math.max(o.vy,o.vy*.3+(c/f*.6+.5)*p),o.ground=!1}i.burn&&o!==s&&(o.burn=i.burn,o.burnBy=s,o.burnW=t.id),this.hurt(o,i.splash*u*(o===s?.35:1),s,{w:t.id})}}melee(t,e){let i=e.s,s=t.dir(new k),r={x:t.x,y:t.y+t.eye-.2,z:t.z},a=!1,o=this.fighters.filter(l=>this.foe(t,l)&&l.alive).map(l=>({t:l,dx:l.x-t.x,dy:l.y+1-r.y,dz:l.z-t.z})).map(l=>({...l,l:Math.hypot(l.dx,l.dy,l.dz)})).filter(l=>l.l<i.reach+.35&&(l.dx*s.x+l.dy*s.y+l.dz*s.z)/l.l>.55).sort((l,c)=>l.l-c.l);for(let l of i.aoe?o:o.slice(0,1)){let c=l.t;if(!this.world.los(r,{x:c.x,y:c.y+1,z:c.z}))continue;a=!0;let h=i.back&&Math.cos(c.yaw-t.yaw)>.5?i.back:1;i.knock&&(c.vx+=l.dx/l.l*i.knock,c.vz+=l.dz/l.l*i.knock,c.vy=Math.max(c.vy,i.knock*.42),c.ground=!1),i.heal&&(t.hp=Math.min(Ps,t.hp+i.heal));let d={x:c.x-l.dx/l.l*.3,y:c.y+1.2,z:c.z-l.dz/l.l*.3};this.fx.burst(d,9,h>1?"#ffe27a":"#ff8f7a",4,{size:.08,life:.35,grav:7}),this.hurt(c,i.dmg*h,t,{w:e.it.w,head:h>1,p:d})}if(a)St(i.hit||"melee",t.me?null:t,.9),t.me&&this.on.shake?.(.18);else{let l=this.world.ray(r.x,r.y,r.z,s.x,s.y,s.z,i.reach);l<i.reach&&(St("bounce",t.me?null:t,.7),this.fx.impact({x:r.x+s.x*l,y:r.y+s.y*l,z:r.z+s.z*l},{x:this.world.nx,y:this.world.ny,z:this.world.nz},this.world.rs?.mat))}}hurt(t,e,i,s={}){!t.alive||t.protect>0&&i!==t||this.phase!=="gioco"||i&&i!==t&&!this.foe(i,t)||(i&&i.bot&&(e*=t.me?vn[this.opt.diff].dmg:.72),e=Math.max(1,Math.round(e)),t.hp-=e,t.regen=0,t.flash=1,i&&i!==t&&(t.lastHurt={by:i,t:this.time},i.dmgDone+=Math.min(e,e+t.hp),t.hitters.set(i,this.time)),i?.me&&t!==i&&(this.on.hit?.(e,s.head,t,s.p,t.hp<=0),St(s.head?"crit":"hit",null,.7)),t.me&&(this.on.hurt?.(e,i),St("hurt",null,.6)),t.hp<=0&&this.kill(t,i,s))}kill(t,e,i){t.alive=!1,t.deaths++,t.dead=.001,t.gone=0,t.streak=0,t.respawn=t.me?3.2:2.6+ce()*1.4,t.killer=e&&e!==t?e:null;let s=t.killer&&t.killer.look.killfx||"coriandoli";if(this.fx.kill(s,t,t.look.style.torso.a),St("die",t.me?null:t,.6),t.killer){let r=t.killer;if(r.kills++,r.streak++,r.best=Math.max(r.best,r.streak),i.head&&r.heads++,r.me&&(St("kill",null,.8),i.w)){let a=r.items.find(o=>o.it.w===i.w);a&&(a.k=(a.k||0)+1)}}else t.kills=Math.max(0,t.kills-1);this.feed.push({a:t.killer?.name,b:t.name,w:i.w,h:i.head,me:t.me||!!t.killer?.me,t:this.time}),this.on.kill?.(t,t.killer,i),t.rig&&(t.rig.root.visible=!0,t.me&&this.place(t)),t.killer&&(this.teams?this.score(t.killer.team):t.killer.kills)>=this.opt.goal&&this.end()}end(){if(this.phase!=="fine"){if(this.phase="fine",this.teams){let t=this.score(0),e=this.score(1);this.winner=t>e?0:e>t?1:-1}this.rank=this.ranking(),this.on.end?.(this.rank)}}ranking(){return[...this.fighters].sort((t,e)=>e.kills-t.kills||t.deaths-e.deaths||e.dmgDone-t.dmgDone)}control(t,e,i){let s=t.w,r=s.s,a=t.throwT>0;t.freeze=Math.max(0,t.freeze-i),t.slow=Math.max(0,t.slow-i),t.protect=Math.max(0,t.protect-i),t.utilCd=Math.max(0,t.utilCd-i),t.slideCd-=i,t.kick=Math.max(0,t.kick-i*9),t.flash=Math.max(0,t.flash-i*7),t.bloom=Math.max(0,t.bloom-i*5),t.next-=i;let o=Math.sin(t.yaw),l=Math.cos(t.yaw),c=o*e.mz-l*e.mx,h=l*e.mz+o*e.mx,d=Math.hypot(c,h);d>1&&(c/=d,h/=d,d=1);let u=Math.hypot(t.vx,t.vz),f=6.9*r.mob*(1-t.ads*.38)*(t.freeze>0?.42:t.slow>0?.62:1);this.phase!=="gioco"&&(f=0),e.jump?t.jb=.13:t.jb-=i,t.coy=t.ground?.1:t.coy-i;let p=e.slide||t.slideT>0&&e.slideHold;if(e.slide&&t.slideT<=0&&t.slideCd<=0&&t.ground&&u>3&&this.phase==="gioco"){t.slideT=.85;let S=Math.max(u,10.8*(t.freeze>0?.5:1)),b=d>.1?[c/d,h/d]:[t.vx/u,t.vz/u];t.vx=b[0]*S,t.vz=b[1]*S,St("slide",t.me?null:t,.5)}if(t.slideT>0){if(t.slideT-=i,t.ground){let S=Math.exp(-i*(t.ice?.5:1.7));t.vx=t.vx*S+c*i*5,t.vz=t.vz*S+h*i*5}(t.slideT<=0||Math.hypot(t.vx,t.vz)<3.4)&&(t.slideT=0,t.slideCd=.3)}else if(t.ground){let S=1-Math.exp(-i*(t.ice?1.6:13));t.vx+=(c*f-t.vx)*S,t.vz+=(h*f-t.vz)*S}else if(d>.05){let S=26*i;t.vx+=c*S,t.vz+=h*S;let b=Math.hypot(t.vx,t.vz),A=Math.max(f,u);b>A&&(t.vx*=A/b,t.vz*=A/b)}if(t.jb>0&&t.coy>0&&this.phase==="gioco"){if(t.vy=7.7,t.ground=!1,t.jb=0,t.coy=0,t.slideT>0){t.slideT=0,t.slideCd=.12;let S=Math.hypot(t.vx,t.vz);S>12&&(t.vx*=12/S,t.vz*=12/S)}St("jump",t.me?null:t,.5)}t.vy-=b1*i;let v=!t.ground,g=t.vy,m=t.slideT>0||e.crouch&&t.ground;if(t.crouch+=((m||t.crouch>.3&&this.world.blocked(t.x,t.y,t.z,t.r*.9,1.72,.5)?1:0)-t.crouch)*(1-Math.exp(-i*16)),t.h=1.72-.6*t.crouch,t.eye=Np-.68*t.crouch,this.world.move(t,i),t.ground&&v&&g<-4&&(St("land",t.me?null:t,Is(-g/16,.2,.9)),t.dip=Is(-g/20,.1,.7)),t.y<-4){t.hp=0,this.kill(t,t.lastHurt&&this.time-t.lastHurt.t<6?t.lastHurt.by:null,{});return}if(u=Math.hypot(t.vx,t.vz),t.ground&&t.slideT<=0&&u>2&&(t.stepD+=u*i,t.stepD>2.5&&(t.stepD=0,(t.me||Math.hypot(t.x-this.me.x,t.z-this.me.z)<22)&&St(t.mat==="neve"?"snow":/legno|asse/.test(t.mat||"")?"wood":"step",t.me?null:t,t.me?.28:.75))),t.regen+=i,t.regen>5&&t.hp<Ps&&(t.hp=Math.min(Ps,t.hp+i*22)),t.burn>0){if(t.burn-=i,t.bt=(t.bt||0)+i,t.bt>.5&&(t.bt=0,this.hurt(t,5,t.burnBy,{w:t.burnW}),!t.alive))return;ce()<i*26&&this.fx.add(t.x+(ce()-.5)*.5,t.y+ce()*1.5,t.z+(ce()-.5)*.5,0,1.6,0,.24,.4,ce()<.5?"#ffb347":"#ff6a2b",{glow:2})}if(e.slot>=0&&e.slot<3&&e.slot!==t.cur&&!a){t.prev=t.cur,t.cur=e.slot,t.raise=0,t.reloadT=0,t.swing=0,t.burst=0,t.next=.12,t.ads=0,St("swap",t.me?null:t,.5);return}if(t.raise=Math.min(1,t.raise+i*5.5),this.phase!=="gioco")return;if(e.util&&t.utilCd<=0&&!a&&(t.throwT=.001,t.thrown=!1,t.reloadT=0,t.swing=0,t.ads=0),t.throwT>0){let S=t.items[3].s,b=S.self?S.self.time:.46;t.throwT+=i/b,!t.thrown&&t.throwT>(S.self?.85:.52)&&(t.thrown=!0,t.utilCd=S.cd,t.protect=0,S.self?(t.hp=Math.min(Ps,t.hp+S.self.heal),St("heal",t.me?null:t,.7),this.fx.burst({x:t.x,y:t.y+1,z:t.z},12,"#7dffa0",2,{size:.12,life:.7,grav:-3})):this.toss(t)),t.throwT>=1&&(t.throwT=0,t.raise=0);return}let _=e.ads&&r.slot<2&&!t.reloadT?1:0;if(t.ads=Is(t.ads+(_?1:-1)*i/Math.max(.05,r.ads||.16),0,1),r.slot===2){t.swing>0?(t.swing+=i*r.rpm/60,!t.swung&&t.swing>.36&&(t.swung=!0,this.melee(t,s)),t.swing>=1&&(t.swing=0)):e.fire&&t.raise>.5&&(t.swing=.001,t.swung=!1,t.protect=0,St(r.snd,t.me?null:t,.6),r.lunge&&d>.1&&(t.vx+=o*r.lunge*.7,t.vz+=l*r.lunge*.7));return}if(t.reloadT>0){let S=t.reloadT;t.reloadT+=i/r.reload,S<.3&&t.reloadT>=.3&&St("reload1",t.me?null:t,.5),S<.74&&t.reloadT>=.74&&St("reload2",t.me?null:t,.5),t.reloadT>=1&&(t.reloadT=0,s.ammo=r.mag);return}if(e.reload&&s.ammo<r.mag||s.ammo<=0&&t.next<=0){t.reloadT=.001,t.burst=0;return}t.raise<.7||(t.burst>0&&t.next<=0?(this.shoot(t,s),t.burst--,t.next=t.burst&&s.ammo>0?60/r.rpm:r.burstGap,s.ammo<=0&&(t.burst=0),t.me&&this.on.recoil?.(r)):e.fire&&t.next<=0&&(this.shoot(t,s),t.next=r.burst?60/r.rpm:60/r.rpm*(r.auto?1:1.04),r.burst&&(t.burst=r.burst-1),t.me&&this.on.recoil?.(r)))}tick(t,e){if(this.time+=t,this.phase==="conto"){let s=Math.ceil(this.cd);this.cd-=t,Math.ceil(this.cd)!==s&&this.cd>0&&St("tick",null,.5),this.cd<=0&&(this.phase="gioco",this.first=!1,St("go",null,.5),this.on.go?.())}else this.phase==="gioco"&&(this.left-=t,this.left<=0&&(this.left=0,this.end()));for(let s of this.fighters)s.alive?this.control(s,s.bot?s.bot.update(t):e,t):this.phase==="gioco"&&s.respawn>0&&(s.respawn-=t,s.respawn<=0&&this.spawn(s));let i=this.fighters;for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++){let a=i[s],o=i[r];if(!a.alive||!o.alive||Math.abs(a.y-o.y)>1.6)continue;let l=o.x-a.x,c=o.z-a.z,h=Math.hypot(l,c);if(h<.62&&h>.001){let d=(.62-h)*6/h;a.vx-=l*d,a.vz-=c*d,o.vx+=l*d,o.vz+=c*d}}for(let s of this.medkits)if(s.on){s.o.rotation.y=this.time*1.6,s.o.position.y=s.y+.72+Math.sin(this.time*2.4+s.x)*.08;for(let r of i)if(r.alive&&r.hp<Ps-1&&Math.hypot(r.x-s.x,r.z-s.z)<.95&&Math.abs(r.y-s.y)<1.4){s.on=!1,s.t=16,s.o.visible=!1,r.hp=Math.min(Ps,r.hp+70),r.burn=0,St("heal",r.me?null:r,.7),r.me&&this.on.heal?.();break}}else(s.t-=t)<=0&&(s.on=!0,s.o.visible=!0);this.projectiles(t),this.areas(t)}projectiles(t){let e=[];for(let i of this.proj){i.life-=t,i.vy-=i.g*t;let s=Math.hypot(i.vx,i.vy,i.vz)||.001,r=Au.set(i.vx/s,i.vy/s,i.vz/s),a=s*t,o=!1,l=this.world.ray(i.x,i.y,i.z,r.x,r.y,r.z,a+.05),c=this.world.nx,h=this.world.ny,d=this.world.nz,u=this.rayFighters(i.x,i.y,i.z,r,Math.min(l,a),i.by,.12);if(u&&!i.fuse){let f=this.hd;i.x+=r.x*this.ht,i.y+=r.y*this.ht,i.z+=r.z*this.ht,i.s.dmg&&this.hurt(u,i.s.dmg*(f?i.s.head:1),i.by,{w:i.id,head:f}),i.q.burn&&(u.burn=i.q.burn,u.burnBy=i.by,u.burnW=i.id),this.burstAt(i),o=!0}else if(l<a+.04)if(i.x+=r.x*(l-.04),i.y+=r.y*(l-.04),i.z+=r.z*(l-.04),i.bounce){let f=i.vx*c+i.vy*h+i.vz*d,p=i.bounce;i.vx=(i.vx-2*f*c)*(h>.5?.7:p+.2),i.vz=(i.vz-2*f*d)*(h>.5?.7:p+.2),i.vy=(i.vy-2*f*h)*p,i.spin*=.6,Math.abs(f)>2&&St("bounce",i,.7)}else this.burstAt(i),o=!0;else i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;if(!o&&i.life<=0&&(this.burstAt(i),o=!0),i.y<-3&&(o=!0),i.q.smoke===1||i.q.flare)for(let f=0;f<2;f++)this.fx.add(i.x,i.y,i.z,ce()-.5,ce()-.5,ce()-.5,i.q.flare?.22:.2,i.q.flare?.3:.55,i.q.flare?"#ff9a4a":f?"#ffb45a":"#8a8580",{t:i.q.flare||f?0:1,grow:.6,glow:i.q.flare||f?2:1,a:.7});(i.id==="molotov"||i.id==="palladineve")&&this.fx.add(i.x,i.y,i.z,0,.4,0,.14,.3,i.id==="molotov"?"#ff9a4a":"#dff2ff",{glow:1.5}),i.o&&(i.o.position.set(i.x,i.y,i.z),i.spin?(i.o.rotation.x+=i.spin*t,i.o.rotation.z+=i.spin*.6*t):i.o.lookAt(i.x+i.vx,i.y+i.vy,i.z+i.vz)),o?i.o&&(this.root.remove(i.o),i.o.geometry.dispose()):e.push(i)}this.proj=e}areas(t){this.zones=this.zones.filter(e=>{e.t+=t,e.e-=t;let i=Math.hypot(e.x-this.me.x,e.z-this.me.z)<45;if(e.k==="fumo"){if(e.e<=0&&i){e.e=.045;let s=ce()*6.28,r=Math.sqrt(ce())*e.r*Math.min(1,e.t*1.6),a=ce();this.fx.add(e.x+Math.cos(s)*r,e.y+.3+a*2.6,e.z+Math.sin(s)*r,0,.15,0,2.4,1.7,a>.5?"#d3d7da":"#aeb5ba",{t:1,a:.9,grow:.5})}}else{if(e.e<=0&&(e.e=.03,i)){let s=ce()*6.28,r=Math.sqrt(ce())*e.r;this.fx.add(e.x+Math.cos(s)*r,e.y+.15,e.z+Math.sin(s)*r,0,1.8+ce(),0,.34,.55,["#ffcf4a","#ff8a2b","#ff5a1f"][Math.floor(ce()*3)],{glow:2,grow:-.3})}if(e.d=(e.d||0)+t,e.d>.4){e.d=0,ce()<.4&&St("fire",e,.35);for(let s of this.fighters)s.alive&&Math.hypot(s.x-e.x,s.z-e.z)<e.r+.2&&Math.abs(s.y-e.y)<1.4&&this.hurt(s,s===e.by?5:13,e.by,{w:e.w})}}return e.t<e.life})}place(t){t.rig.root.position.set(t.x,t.y,t.z),t.rig.root.rotation.y=t.yaw}animate(t,e,i){this.fr=(this.fr||0)+1;let s=[];this.fighters.forEach((r,a)=>{if(!r.rig)return;let o=r.rig.mat.u;if(!r.alive){r.dead>0&&r.dead<1&&(r.dead=Math.min(1,r.dead+t*2.4)),r.gone+=t,r.flash=Math.max(0,r.flash-t*7),r.freeze=0;let _=Is((r.gone-.75)/.8,0,1);o.uGone.value=_,_>=1&&(r.rig.root.visible=!1)}if(r.me&&r.alive){r.rig.root.visible=!1;return}if(!r.rig.root.visible)return;let l=r.rig.root.position;this.place(r),r.alive&&s.push(r);let c=Math.hypot(r.x-e.x,r.z-e.z);Au.set(r.x,r.y+1,r.z);let h=!i||i.intersectsSphere({center:Au,radius:1.6});if(!h&&(this.fr+a)%6)return;r.adt=0;let d=Math.sin(r.yaw),u=Math.cos(r.yaw),f=r.throwT>0?3:r.cur;r.wm.forEach((_,S)=>{S!==f&&(_.visible=!1)});let p=r.wm[f],v=r.throwT>0?r.throwT:r.swing,g=(r.yaw-(r.ly??r.yaw))/Math.max(t,.001);r.ly=r.yaw,r.rig.update({vx:r.vx*u-r.vz*d,vz:r.vx*d+r.vz*u,vy:r.vy,ground:r.ground,slide:r.crouch>.5,pitch:r.pitch,W:p.W,weapon:p,kick:r.kick,swing:v,reload:r.reloadT,raise:r.raise,dead:r.dead,turn:Is(g,-6,6),emote:this.phase==="fine"&&r.alive&&(this.teams?r.team===this.winner:r===this.rank?.[0])?"vittoria":null},h?t:t*6),p.mag&&p.W.mag&&(p.mag.visible=!(r.reloadT>.28&&r.reloadT<.72)),r.tt-=t,r.tt<=0&&(r.tt=.22+ce()*.1,_r(this.M,r.x,r.y+1.1,r.z,r.tint)),o.uTint.value.lerp(r.tint,1-Math.exp(-t*7)),p.mat.u.uTint.value.copy(o.uTint.value),o.uFlash.value=r.flash*.5+(r.protect>0&&r.alive?.18+.12*Math.sin(this.time*14):0),o.uIce.value=r.freeze>0?Math.min(1,r.freeze*2):0,p.mat.u.uGone.value=o.uGone.value;let m=r.look.aura;r.alive&&m&&m!=="no"&&c<28&&Ru(this.fx,m,r,r.look.auraCol,t)}),this.fx.shadows([...s,...this.medkits.filter(r=>r.on&&Math.hypot(r.x-e.x,r.z-e.z)<25)],this.world)}dispose(){this.fighters.forEach(t=>{t.rig?.dispose(),t.wm.forEach(e=>e.dispose())}),this.proj.forEach(t=>t.o?.geometry.dispose()),this.own.forEach(t=>t.dispose()),this.scene.remove(this.root)}};function Ru(n,t,e,i,s){if(ce()>s*20)return;let r=ce()*6.28,a=.35+ce()*.25,o=e.x+Math.cos(r)*a,l=e.z+Math.sin(r)*a,c=e.y;t==="neve"?n.add(o,c+1.9,l,0,-.7,0,.08,1.6,"#ffffff",{t:3,spin:2}):t==="scintille"?n.add(o,c+.1+ce()*1.7,l,0,.5,0,.07,.6,i,{glow:3}):t==="fuoco"?n.add(o,c+.1,l,0,1.9,0,.22,.6,ce()<.5?"#ffb347":"#ff5a1f",{glow:2,grow:-.25}):t==="stelle"?n.add(o,c+ce()*1.8,l,0,.2,0,.13,.9,i,{t:3,spin:3,glow:1.6}):n.add(o,c+.1,l,0,.8,0,.26,1,"#8dff4a",{t:1,a:.35,grow:.2})}var Oe=(n,t,e)=>new k(n,t,e),Ls=new Ii(0,0,0,"YXZ"),vc=new Qe,Fa=(n,t,e)=>n+(t-n)*e,Cu=n=>n*n*(3-2*n),Oa=class{constructor(t,e){this.scene=new Ki,this.cam=new Ge(56,1,.02,6),this.rig=new Vn(t,!0);let i=new Nn("#dfe8ff","#6a5a50",1.6),s=new Un("#fff2dc",2);s.position.set(.6,1,.5),this.scene.add(i,s),this.root=new Ue,this.root.rotation.y=Math.PI,this.scene.add(this.root),this.root.add(this.rig.root),this.w=e.map(r=>{let a=os(r.it,.0045);return a.visible=!1,this.root.add(a),a}),this.sx=this.sy=0,this.ph=0,this.k=0,this.kr=0,this.dip=0,this.idx=0,this.fl=new le(new zi(1,1),new Ye({transparent:!0,depthWrite:!1,blending:ys,uniforms:{a:{value:0},r:{value:0},c:{value:new wt("#ffc46a")}},vertexShader:"varying vec2 u; void main(){ u=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float a,r; uniform vec3 c; void main(){ float l=length(u)*2., t=atan(u.x,u.y); float k=smoothstep(1.,0.,l/(.45+.55*pow(abs(cos(t*2.5+r)),3.))); gl_FragColor=vec4(mix(c,vec3(1.),k*k)*k*2.,k*a); }"})),this.fl.renderOrder=9,this.root.add(this.fl),this.fl.rotation.y=Math.PI}update(t,e,i,s){let r=t.throwT>0?3:t.cur,a=this.w[r],o=a.W,l=this.rig,c=l.id;this.w.forEach((C,F)=>C.visible=F===r),this.t=(this.t||0)+e;let h=Math.hypot(t.vx,t.vz),d=t.ground&&t.slideT<=0?Math.min(1,h/6):0,u=Cu(t.ads),f=t.crouch;this.ph+=h*e*1.55,this.sx=Fa(this.sx,Ts.clamp(i.x*1.3,-.09,.09),1-Math.exp(-e*11)),this.sy=Fa(this.sy,Ts.clamp(i.y*1.3,-.07,.07),1-Math.exp(-e*11)),this.mvs=Fa(this.mvs||0,d,1-Math.exp(-e*9)),this.air=Fa(this.air||0,t.ground?0:Ts.clamp(-t.vy*.012,-.06,.06),1-Math.exp(-e*8)),t.dip&&(this.dip=t.dip,t.dip=0),this.dip*=Math.exp(-e*9),t.kick>=.99&&(this.kr=S1()*.6-.3),this.k=Fa(this.k,t.kick,1-Math.exp(-e*40));let p=this.k*Math.min(1.4,.35+(t.w.s.recoil||0)*.35),v=1-u*.85,g,m=new Qe;if(o.melee){g=Oe(-.19,-.17,.36),Ls.set(.5,.12,.1),m.setFromEuler(Ls);let C=t.swing;if(C>0){let F=Oe(0,0,0);bu(o,C,F,m),g.add(F.multiply(Oe(1.15,.75,.7)))}}else if(o.util){g=Oe(-.18,-.16,.36);let C=t.throwT;t.items[3].s.self?g.lerp(Oe(-.02,-.12,.3),Cu(Math.min(1,C*2.5))):(g.y+=Math.sin(Math.min(1,C*1.1)*3.1)*.14,g.z+=C<.5?-.22*C:(C-.5)*.7,m.setFromEuler(Ls.set(C<.5?-C:C,0,0)),t.thrown&&(a.visible=!1))}else{let C=o.pistol?Oe(-.115,-.165,.48):o.shoulder?Oe(-.19,-.22,.36):o.short?Oe(-.13,-.185,.46):Oe(-.145,-.195,.45),F=o.pistol?.34:o.scope?.17+-o.sz+.1:.3;g=C.lerp(Oe(0,-o.sight,F),u),m.setFromEuler(Ls.set(0,.035*(1-u),0))}let _=this.mvs*v;g.x+=Math.sin(this.ph)*.011*_+this.sx*.35*v,g.y+=-Math.abs(Math.cos(this.ph))*.011*_+Math.sin(this.t*1.6)*.0025*v-this.sy*.3*v+this.air*v-this.dip*.1*v,g.z-=p*.055*(1-u*.4),g.y+=p*.004,m.multiply(vc.setFromEuler(Ls.set(-p*.075*(1-u*.7)+this.sy*v,this.sx*v+this.kr*p*.03,Math.sin(this.ph)*.012*_+this.sx*.8*v+f*-.16*v))),f&&(g.x+=.02*f*v,g.y+=.015*f*v);let S=1-Cu(t.throwT>0?Math.min(1,t.throwT*6):t.raise);if(S>0&&(g.y-=S*.24,m.multiply(vc.setFromEuler(Ls.set(S*.8,0,S*.3)))),t.reloadT>0){let C=Math.sin(Math.min(1,Math.max(0,t.reloadT))*Math.PI),F=Math.min(1,C*2);g.add(Oe(.02*F,-.012*F,-.02*F)),m.multiply(vc.setFromEuler(Ls.set(-.3*F,.1*F,.42*F))),t.reloadT>.7&&t.reloadT<.82&&(g.y+=.012*Math.sin((t.reloadT-.7)/.12*3.14))}if(a.position.copy(g),a.quaternion.copy(m),a.fold=o.melee||o.util?0:u,a.mag&&(a.mag.visible=!(t.reloadT>.28&&t.reloadT<.55)&&!(a.W.mag&&/dardo|meteora|bengala/.test(t.w.it.w)&&t.w.ammo<=0)),a.mov){let C=t.w.it.w;a.mov.position.z=C==="spillo"?-Math.max(0,t.kick)*.045:C==="tuono"?-.1*Math.max(0,Math.sin(Ts.clamp((.62-t.next)/.4,0,1)*3.14))*(t.next>0?1:0):C==="lince"?-.07*Math.max(0,Math.sin(Ts.clamp((1-t.next)/.6,0,1)*3.14))*(t.next>0?1:0):0}let b=Oe(0,-.36-.1*u,-.07-.06*u),A=l.P,w=A[c.chest];for(let C=0;C<l.bones.length;C++)l.wq[C].identity(),l.wp[C].copy(A[C]).sub(w).add(b);l.place(c.uarmL),l.place(c.uarmR);let x=t.reloadT>0&&o.mag&&!o.melee,T={W:o,reload:t.reloadT};l.holdWeapon(g,m,o,x?l.magHand(T):1)||(x?l.reloadHand(T,{p:g,q:m,a:vc.identity().clone()}):o.melee?(l.limb("uarmL","farmL","handL",Oe(.24,-.3+Math.sin(this.ph)*.02*_,.26),Oe(.6,-.8,-.2),l.L.ua,l.L.fa,Up(l)),l.wq[c.handL].copy(l.wq[c.farmL])):(l.limb("uarmL","farmL","handL",Oe(.25,-.55,.1),Oe(.6,-.8,-.2),l.L.ua,l.L.fa,Up(l)),l.wq[c.handL].copy(l.wq[c.farmL]))),l.flush(),l.mat.u.uTint.value.lerp(s,1-Math.exp(-e*7)),a.mat.u.uTint.value.copy(l.mat.u.uTint.value),l.mat.u.uIce.value=t.freeze>0?.8:0;let P=t.kick>.72&&!o.melee&&!o.util&&!t.w.s.beam&&!t.w.s.silent;if(this.fl.visible=P,P){let C=Oe(...o.muzzle).applyQuaternion(m).add(g),F=(o.pistol?.15:.2)*(t.w.s.pellets>1?1.6:1)*(1-u*.35);this.fl.position.copy(C),this.fl.scale.setScalar(F),this.fl.material.uniforms.a.value=1,this.fl.material.uniforms.r.value=this.kr*20}}dispose(){this.rig.dispose(),this.w.forEach(t=>t.dispose())}},S1=Math.random,Iu;function Up(){if(!Iu){let n=Oe(.7071,-.7071,0),t=Oe(0,0,0).crossVectors(n,Oe(0,0,1)),e=Oe(0,0,0).crossVectors(n,t).normalize(),i=Oe(0,0,0).crossVectors(e,n).normalize();Iu=new Qe().setFromRotationMatrix(new Gt().makeBasis(n,i,e)).invert()}return Iu}var _c=n=>document.querySelector(n),yc=class{constructor(t){this.i={mx:0,mz:0,jump:!1,slide:!1,slideHold:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1,crouch:!1},this.look={x:0,y:0},this.on=!1,this.touch=matchMedia("(pointer:coarse)").matches,this.k={},this.P=new Map,this.adsT=!1,this.mf=!1,this.tf=0,this.jo=null,this.cv=t,this.onPause=()=>{},this.onTab=()=>{};let e=_c("#hud");e.addEventListener("pointerdown",i=>this.down(i)),addEventListener("pointermove",i=>this.move(i));for(let i of["pointerup","pointercancel"])addEventListener(i,s=>this.up(s));e.addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("keydown",i=>{if(!this.on||i.repeat)return;let s=i.code;this.k[s]=!0,s==="Space"&&(this.i.jump=!0,i.preventDefault()),(s==="ShiftLeft"||s==="KeyC"||s==="ControlLeft")&&(this.i.slide=!0),s==="KeyR"&&(this.i.reload=!0),(s==="KeyG"||s==="KeyQ"||s==="Digit4")&&(this.i.util=!0),/^Digit[123]$/.test(s)&&(this.i.slot=+s[5]-1),s==="KeyF"&&(this.i.slot=2),s==="Tab"&&(i.preventDefault(),this.onTab(!0)),(s==="Escape"||s==="KeyP")&&this.onPause()}),addEventListener("keyup",i=>{this.k[i.code]=!1,i.code==="Tab"&&this.onTab(!1)}),addEventListener("blur",()=>{this.k={}}),addEventListener("wheel",i=>{this.on&&document.pointerLockElement&&(this.whl=Math.sign(i.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.on&&!this.touch&&this.onPause()}),document.addEventListener("mousemove",i=>{this.on&&document.pointerLockElement&&(this.look.x+=i.movementX*.0022,this.look.y+=i.movementY*.0022)}),document.addEventListener("mousedown",i=>{!this.on||!document.pointerLockElement||(i.button===0&&(this.mf=!0),i.button===2&&(this.mads=!0))}),document.addEventListener("mouseup",i=>{i.button===0&&(this.mf=!1),i.button===2&&(this.mads=!1)})}lock(){if(!this.touch)try{document.body.requestPointerLock()?.catch?.(()=>{})}catch{}}start(){this.on=!0,this.clear(),this.lock()}stop(){this.on=!1,this.clear(),document.pointerLockElement&&document.exitPointerLock()}clear(){this.P.clear(),this.k={},this.tf=0,this.mf=this.mads=this.adsT=!1,this.slH=!1,this.joy(null),this.look.x=this.look.y=0,Object.assign(this.i,{mx:0,mz:0,jump:!1,slide:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1}),document.querySelectorAll(".tb.on").forEach(t=>t.classList.remove("on"))}joy(t){this.jo=t;let e=_c("#joy");e.classList.toggle("act",!!t),t?(e.style.left=t.ox+"px",e.style.top=t.oy+"px"):(e.style.left=e.style.top="",_c("#knob").style.transform="")}down(t){if(!this.on)return;if(t.pointerType==="mouse"){if(!document.pointerLockElement&&!this.touch&&!t.target.closest("[data-hud]")&&this.lock(),!this.touch)return}else this.touch||(this.touch=!0,document.body.classList.add("touch"));t.preventDefault();let e=t.target.closest("[data-b]"),i={x:t.clientX,y:t.clientY,k:"look"};if(e){let s=e.dataset.b;i.b=e,e.classList.add("on"),s==="fire"?(i.k="fire",this.tf++):s==="ads"?(this.adsT=!this.adsT,i.k="look"):s==="jump"?this.i.jump=!0:s==="slide"?(this.i.slide=!0,this.slH=!0,i.k="slide"):s==="reload"?this.i.reload=!0:s==="util"?this.i.util=!0:s[0]==="s"&&(this.i.slot=+s[1]),Y.set.vib&&navigator.vibrate?.(8)}else if((Y.set.left?t.clientX>innerWidth*.58:t.clientX<innerWidth*.42)&&!this.jo){i.k="joy";let r=62*Y.set.btn;i.ox=Math.max(r,Math.min(innerWidth-r,t.clientX)),i.oy=Math.max(r,Math.min(innerHeight-r,t.clientY)),this.joy(i)}this.P.set(t.pointerId,i)}move(t){let e=this.P.get(t.pointerId);if(!e)return;let i=t.clientX-e.x,s=t.clientY-e.y;if(e.k==="joy"){let r=52*Y.set.btn,a=t.clientX-e.ox,o=t.clientY-e.oy,l=Math.hypot(a,o);l>r*1.5&&(e.ox+=a*(1-r*1.5/l),e.oy+=o*(1-r*1.5/l),this.joy(e),a=t.clientX-e.ox,o=t.clientY-e.oy,l=Math.hypot(a,o));let c=l<7?0:Math.min(1,l/(r*.72))/(l||1);this.i.mx=a*c,this.i.mz=-o*c;let h=Math.min(1,r/(l||1));_c("#knob").style.transform=`translate(${a*h}px,${o*h}px)`}else{let r=1.9/Math.min(innerHeight,520),a=Math.hypot(i,s),o=1+Math.min(.7,a*.014);this.look.x+=i*r*o,this.look.y+=s*r*o*.85}e.x=t.clientX,e.y=t.clientY}up(t){let e=this.P.get(t.pointerId);e&&(this.P.delete(t.pointerId),e.b?.classList.remove("on"),e.k==="joy"&&(this.joy(null),this.i.mx=this.i.mz=0),e.k==="fire"&&(this.tf=Math.max(0,this.tf-1)),e.k==="slide"&&(this.slH=!1))}poll(t){let e=this.i,i=this.k;if(!this.touch||i.KeyW||i.KeyA||i.KeyS||i.KeyD){let s=(i.KeyD||i.ArrowRight?1:0)-(i.KeyA||i.ArrowLeft?1:0),r=(i.KeyW||i.ArrowUp?1:0)-(i.KeyS||i.ArrowDown?1:0),a=Math.hypot(s,r)||1;this.jo||(e.mx=s/a,e.mz=r/a)}return e.fire=this.mf||this.tf>0,e.ads=this.mads||this.adsT,e.slideHold=this.slH||i.ShiftLeft||i.KeyC||i.ControlLeft||!1,e.crouch=!!e.slideHold,this.whl&&(e.slot=(t.cur+this.whl+3)%3,this.whl=0),t.reloadT>0&&this.touch&&this.adsT,e}done(){let t=this.i;t.jump=t.slide=t.reload=t.util=!1,t.slot=-1}};var ze=(n=0,t=0,e=0)=>new k(n,t,e),Pu=(n,t,e)=>n+(t-n)*e,Tr={borgo:{p:[0,0,8],yaw:0},porto:{p:[-20,3.5,-22.4],yaw:4.712}};function Du(n,t){let e=r=>t.wp[t.id[r]],i=e("head"),s=t.S?.[t.id.head]?.[0]||1;switch(n){case"head":case"ears":case"eyes":case"brows":case"mouth":case"beard":case"face":case"volto":return[ze(0,i.y+.1*s,i.z),.5*s,n==="ears"?.6:.3];case"hair":return[ze(0,i.y+.11*s,i.z),.66*s,.55];case"hat":return[ze(0,i.y+.19*s,i.z),.8*s,.4];case"torso":return[ze(0,e("chest").y,0),.92,.35];case"shoulders":return[ze(0,e("chest").y+.16,0),.8,.4];case"legs":return[ze(0,e("hips").y*.56,0),1.18,.35];case"shoes":return[ze(0,.12,.04),.56,.6];case"gloves":return[e("handL").clone().add(ze(0,-.05,0)),.42,.7];case"back":return[ze(0,e("chest").y,-.1),1.5,2.6];case"tail":return[ze(0,e("hips").y-.1,-.2),1.25,2.4];default:return[ze(0,i.y*.54,0),i.y*1.5,.25]}}var Mc=class{constructor(t){this.app=t,this.root=new Ue,this.spin=.25,this.ts=.25,this.cT=ze(0,.9,0),this.cS=2.3,this.slot="",this.mode="char",this.off=0,this.emT=0}look(t=Y.look){let e=as(t);this.rig?this.rig.set(e):(this.rig=new Vn(e),this.root.add(this.rig.root)),this.L=t}hold(t=!0){this.w&&(this.rig.root.remove(this.w),this.w.dispose(),this.w=null),t&&(this.w=os(Ql()[0],.003),this.rig.root.add(this.w))}weapon(t){if(this.g&&(this.root.remove(this.gp),this.g.dispose(),this.g=null),!t){this.mode="char";return}this.mode="gun",this.g=os(t,.0045);let e=new xi().setFromObject(this.g),i=e.getCenter(ze()),s=e.getSize(ze());this.g.position.copy(i).negate(),this.gp=new Ue,this.gp.add(this.g),this.root.add(this.gp),this.tall=s.y>s.z*1.6,this.len=this.tall?s.y*.85:s.z,this.gs=Math.max(this.tall?s.y:s.z,(this.tall?s.z:s.y)*1.6,.3)*.8,this.tall&&(this.g.parent.rotation.order="YXZ")}focus(t){if(this.slot=t,this.rig){let e=Du(t,this.rig);this.ts=this.spin+Math.atan2(Math.sin(e[2]-this.spin),Math.cos(e[2]-this.spin))}}emote(t){this.em=t,this.emT=4.5}update(t,e,i,s){let r=Tr[i.id],a=this.rig;if(this.root.position.set(...r.p),this.root.rotation.y=r.yaw,this.spin=Pu(this.spin,this.ts,1-Math.exp(-t*9)),this.emT-=t,a.root.visible=this.mode==="char",this.gp&&(this.gp.visible=this.mode==="gun"),this.tn||=new wt(1,1,1),(this.lt=(this.lt||0)-t)<0){this.lt=1,_r(i,r.p[0],r.p[1]+1.2,r.p[2],this.tn);let g=Math.max(this.tn.r,this.tn.g,this.tn.b);this.tn.multiplyScalar((i.night?2.1:1.9)/g).lerp(new wt(1.9,1.75,1.6),.5)}let o,l;if(this.mode==="gun")this.gt=(this.gt||0)+t,this.gp.position.y=1.4+Math.sin(this.gt*1.3)*.012,this.gp.rotation.set(0,-Math.PI/2+this.spin-.25+Math.sin(this.gt*.5)*.16,0),this.tall&&(this.gp.rotation.x=1),this.g.mat.u.uTint.value.copy(this.tn),o=ze(0,1.4,0),l=Math.max(this.gs*1.5,this.len/(s*Math.max(.3,1-2*Math.abs(this.off))));else{a.root.rotation.y=this.spin;let g=this.w&&this.slot==="";this.w&&(this.w.visible=g&&this.emT<=0);let m=this.emT>0?this.em:g||this.slot?null:Y.look.emote;a.update({vx:0,vz:0,vy:0,ground:!0,menu:!0,pitch:0,raise:1,emote:m,look:[Math.sin(a.t*.4)*.12,0],...g&&this.emT<=0?{weapon:this.w,W:this.w.W,kick:0,swing:0,reload:0}:{}},t),a.mat.u.uTint.value.copy(this.tn),this.w&&this.w.mat.u.uTint.value.copy(this.tn);let _=Du(this.slot,a);o=_[0],l=_[1]*(this.slot&&this.slot!=="full"?1.3:1),(Y.look.aura!=="no"||this.L.aura!=="no")&&this.L.aura!=="no"&&Ru(this.app.fx,this.L.aura,{x:r.p[0],y:r.p[1],z:r.p[2]},this.L.auraCol,t)}let c=1-Math.exp(-t*7);this.cT.lerp(o,c),this.cS=Pu(this.cS,l,c),this.offC=Pu(this.offC??this.off,this.off,c);let h=26,d=this.cS/2/Math.tan(h*Math.PI/360)*1.08,u=ze(0,.05,1).applyAxisAngle(ze(0,1,0),r.yaw).normalize(),f=this.cT.clone().applyAxisAngle(ze(0,1,0),r.yaw).add(this.root.position);e.position.copy(f).addScaledVector(u,d),e.lookAt(f),e.fov=h,e.aspect=s;let p=1e3,v=1e3/s;e.setViewOffset(p,v,this.offC*p,0,p,v),e.updateProjectionMatrix()}},Lu=new Uint8Array(256).map((n,t)=>{let e=t/255*1.12;return e=Math.min(1,e),Math.round(255*(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055))}),bc=class{constructor(t){this.app=t,this.c=new Map,this.q=[],this.s=new Ki,this.s.add(new Nn("#ffffff","#8a7a70",2.2));let e=new Un("#fff4e0",2.6);e.position.set(.8,1.2,1),this.s.add(e),this.cam=new Ge(22,1,.05,30),this.rt=[[192,192],[288,144]].map(([i,s])=>new gi(i,s,{samples:4}))}get(t,e){let i=document.createElement("canvas");i.className="th";let s=this.c.get(t);return[i.width,i.height]=e.w?[288,144]:[192,192],s?(i.getContext("2d").drawImage(s,0,0),i):(this.q.push({key:t,job:e,c:i}),i)}weapon(t,e=""){return this.get("w"+t.w+JSON.stringify(t.skin)+JSON.stringify(t.att||{})+e,{w:t})}piece(t,e,i){let s={...t,[e]:i};return(e==="hair"||e==="ears")&&(s.hat="no"),["eyes","brows","mouth","beard","head"].includes(e)&&(s.face="no"),(e==="eyes"||e==="mouth"||e==="brows"||e==="beard")&&(s.head="umano"),e==="torso"&&(s.shoulders="no",s.back="no"),e==="hat"&&(s.back="no"),this.get(e+i+JSON.stringify([s.style[e],s.skin,s.hairCol,s.head,s.hair,s.torso,s.legs,s.body,e==="face"||e==="hat"?s.ears:0]),{L:s,slot:e})}full(t){return this.get("f"+JSON.stringify(t),{L:t,slot:"full"})}clear(){this.q.length=0}tick(t=7){let e=performance.now();for(;this.q.length&&performance.now()-e<t;){let i=this.q.shift();if(!i.c.isConnected&&this.q.length<80&&!i.keep){if(!i.try&&(i.try=1,this.q.push(i),this.q.every(r=>r.try)))break;continue}let s=this.c.get(i.key);if(s){i.c.getContext("2d").drawImage(s,0,0);continue}this.draw(i),this.c.size>260&&this.c.delete(this.c.keys().next().value)}}draw(t){let e=this.app.renderer,i=this.rt[t.job.w?1:0],s=this.cam;this.s.environment=this.app.M?.env||null;let r;if(t.job.w){r=os(t.job.w,.014),this.s.add(r);let v=new xi().setFromObject(r).getSize(ze());v.y>v.z*1.6&&(r.rotation.x=Math.PI/2),r.updateMatrixWorld(!0);let g=new xi().setFromObject(r),m=g.getCenter(ze()),_=g.getSize(ze()),S=Math.max(_.y*1.12,_.z*.56*1.02,.12),b=S/2/Math.tan(11*Math.PI/180)+_.x/2;s.position.set(m.x-b*.96,m.y+b*.16,m.z+b*.22),s.lookAt(m),s.aspect=2}else{this.rig?this.rig.set(as(t.job.L)):this.rig=new Vn(as(t.job.L)),r=this.rig.root,this.s.add(r),this.rig.update({vx:0,vz:0,ground:!0,menu:!0,pitch:0,raise:1},.016);let v=Du(t.job.slot,this.rig),g=v[1]/2/Math.tan(11*Math.PI/180);r.rotation.y=v[2];let m=v[0].applyAxisAngle(ze(0,1,0),v[2]);s.position.set(m.x,m.y+g*.08,m.z+g),s.lookAt(m),s.aspect=1}s.updateProjectionMatrix();let a=e.getClearColor(new wt),o=e.getClearAlpha();e.setRenderTarget(i),e.setClearColor(0,0),e.clear(),e.render(this.s,s);let l=i.width,c=i.height,h=new Uint8Array(l*c*4);e.readRenderTargetPixels(i,0,0,l,c,h),e.setRenderTarget(null),e.setClearColor(a,o),this.s.remove(r),t.job.w&&r.dispose();let d=t.c.getContext("2d"),u=d.createImageData(l,c),f=u.data;for(let v=0;v<c;v++)for(let g=0;g<l;g++){let m=((c-1-v)*l+g)*4,_=(v*l+g)*4,S=h[m+3];if(!S)continue;let b=255/S;f[_]=Lu[Math.min(255,h[m]*b|0)],f[_+1]=Lu[Math.min(255,h[m+1]*b|0)],f[_+2]=Lu[Math.min(255,h[m+2]*b|0)],f[_+3]=S}d.putImageData(u,0,0);let p=document.createElement("canvas");p.width=l,p.height=c,p.getContext("2d").drawImage(t.c,0,0),this.c.set(t.key,p)}};function E(n,t,...e){let[i,...s]=n.split("."),[r,a]=i.split("#"),o=document.createElement(r||"div");a&&(o.id=a),s.length&&(o.className=s.join(" ")),t!=null&&(typeof t!="object"||t instanceof Node||Array.isArray(t))&&(e.unshift(t),t=null);for(let l in t||{}){let c=t[l];if(!(c==null||c===!1))if(l.startsWith("on"))o.addEventListener(l.slice(2),c);else if(l==="style")for(let h in c)h.startsWith("--")?o.style.setProperty(h,c[h]):o.style[h]=c[h];else l==="html"?o.innerHTML=c:l==="value"||l==="checked"?o[l]=c:o.setAttribute(l,c===!0?"":c)}for(let l of e.flat(3))l!=null&&l!==!1&&o.append(l);return o}var w1={coin:'<circle cx="12" cy="12" r="9.5" fill="#ffb627" stroke="#8a5a00" stroke-width="1.6"/><path d="M9 7.5v9M9 7.5h3.4a2.3 2.3 0 0 1 0 4.6H9m3.4 0a2.3 2.3 0 0 1 0 4.4H9" fill="none" stroke="#8a5a00" stroke-width="1.8" stroke-linejoin="round"/>',back:'<path d="M14.5 5 7.5 12l7 7"/>',play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.6 3.6-7 8-7s7.400 2.400 8 7"/>',gun:'<path d="M2.500 7.500h18v4h-7.500l-1 3H9.500L8 20H4l1.700-8.500H2.500z"/>',shop:'<path d="M4 9.500V20h16V9.500M3 4h18l1 5.500H2zM9.500 20v-6h5v6"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',x:'<path d="M5 5l14 14M19 5 5 19"/>',check:'<path d="m4.500 12.500 5 5 10-11"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.700" cy="8.700" r="1.200" fill="currentColor"/><circle cx="15.300" cy="15.300" r="1.200" fill="currentColor"/><circle cx="12" cy="12" r="1.200" fill="currentColor"/>',lock:'<rect x="5" y="11" width="14" height="9.500" rx="1.500"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>',aim:'<circle cx="12" cy="12" r="7"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>',jump:'<path d="M12 20V5M5.500 11 12 4.500 18.500 11"/>',slide:'<path d="M12 4v13M5.500 11.500 12 18l6.500-6.500M5 21h14"/>',reload:'<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M20 3v5h-5"/>',fire:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="3.500" fill="currentColor"/>',heart:'<path d="M12 20.500S3.500 15 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6-8.500 11.500-8.500 11.500z" fill="currentColor"/>',head:'<circle cx="12" cy="11" r="7"/><path d="M12 1v5M12 16v6M2 11h5M17 11h5"/>',up:'<path d="m5 16 5-5 3 3 6-7M14 7h5v5"/>',down:'<path d="m5 7 5 5 3-3 6 7M14 16h5v-5"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.300 3 4 3s3-1 4-3M9 9.500v.1M15 9.500v.1"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',save:'<path d="M6 3.500h12V21l-6-4.500L6 21z"/>',share:'<path d="M12 15V3.500M7.500 8 12 3.500 16.500 8M5 13v7.500h14V13"/>'},yi=(n,t="")=>{let e=document.createElement("span");return e.className="ic "+t,e.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${w1[n]||""}</svg>`,e},Me=n=>Math.round(n).toLocaleString("it-IT"),Vi=n=>E("span.coins",yi("coin"),E("b",Me(n)));var T1=n=>document.querySelector(n),Sn=new k,E1=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),Sc=class{constructor(t){this.app=t;let e=(i,s,r="")=>E("button.tb."+i+r,{"data-b":i,"data-hud":1,"aria-label":{fire:"Spara",ads:"Mira",jump:"Salta",slide:"Scivola",reload:"Ricarica",util:"Utilit\xE0"}[i]},yi(s));this.r=T1("#hud"),this.r.append(this.vig=E("div.vig"),this.scope=E("div.scope",E("i"),E("i")),this.dirs=E("div.dirs"),this.cross=E("div.cross",E("i"),E("i"),E("i"),E("i"),E("b")),this.hm=E("div.hm",E("i"),E("i"),E("i"),E("i")),this.nm=E("div.nm"),this.nums=E("div.nums"),this.tags=E("div.tags"),E("div.top",this.lead=E("div.lead"),E("div.clock",this.clk=E("b"),this.goal=E("span")),E("div.feedw",this.feed=E("div.feed"))),this.pbtn=E("button.pbtn",{"data-hud":1,"aria-label":"Pausa",onclick:()=>t.pause(!0)},yi("pause")),this.ban=E("div.ban"),this.big=E("div.big"),this.death=E("div.death"),E("div#joy",E("div#knob")),E("div.btns",this.fire=e("fire","fire"),e("ads","aim"),e("jump","jump"),e("slide","slide"),e("reload","reload"),this.util=e("util","fire")),E("button.tb.fire2",{"data-b":"fire","data-hud":1,"aria-label":"Spara"},yi("fire")),E("div.bot",E("div.hp",yi("heart"),E("div.bar",this.hg=E("u"),this.hb=E("i")),this.hn=E("b")),this.slots=E("div.slots")),this.am=E("div.ammo",this.amn=E("b"),this.amt=E("span")),this.fps=E("div.fps"),this.tab=E("div.tab")),this.dn=[],this.stop()}start(t){this.G=t,document.body.classList.add("ingame"),document.body.classList.toggle("lefty",Y.set.left),this.r.style.setProperty("--k",Y.set.btn),this.feed.replaceChildren(),this.nums.replaceChildren(),this.dirs.replaceChildren(),this.dn=[],this.ban.className="ban",this.death.classList.remove("on"),this.big.className="big",this.last={},this.hd=1,this.shown=0,this.slots.replaceChildren(...t.me.items.slice(0,3).map((e,i)=>E("button",{"data-b":"s"+i,"data-hud":1,"aria-label":e.s.name},this.app.thumbs.weapon(e.it),E("em",String(i+1))))),this.util.replaceChildren(this.app.thumbs.weapon(t.me.items[3].it),this.ucd=E("u"),E("em","4")),this.app.thumbs.q.forEach(e=>{e.keep=!0}),this.app.thumbs.tick(400),this.goal.textContent="a "+t.opt.goal,this.r.classList.toggle("teams",t.teams),this.marks=t.teams?t.fighters.filter(e=>e!==t.me).map(e=>({f:e,e:E("span"+(e.team?".foe":""),e.team?null:E("b",e.name),E("i"))})):[],this.tags.replaceChildren(...this.marks.map(e=>e.e))}stop(){document.body.classList.remove("ingame"),this.tab.classList.remove("on"),this.G=null}set(t,e,i){this.last[t]!==e&&(this.last[t]=e,i(e))}re(t,e){t.className=t.className.replace(/ ?\bgo\b/,""),t.offsetWidth,t.className+=" go"+(e?" "+e:"")}hit(t,e,i,s,r){this.hm.className="hm"+(r?" dead":e?" crit":""),this.re(this.hm);let a=this.G.time,o=this.dn.find(l=>l.t===i&&a-l.at<.45&&l.n<400);o||(o={t:i,n:0,e:E("span"),at:a,dx:(Math.random()-.5)*36},o.w=new k(i.x,i.y+i.eye+.35,i.z),this.nums.append(o.e),this.dn.push(o)),o.n+=t,o.at=a,o.w.set(i.x,i.y+i.eye+.35,i.z),o.e.textContent=o.n,o.e.className=e?"c":""}hurt(t,e,i){if(!e||e===i.me)return;let s=E("i");s.f=e,s.a=1,this.dirs.append(s),this.dirs.children.length>5&&this.dirs.firstChild.remove()}kill(t,e,i,s){let r=i.w&&ae[i.w],a=l=>s.teams?l.team?".foe":".ally":"";for(this.feed.prepend(E("div"+(t.me||e?.me?".me":""),e?E("b"+a(e),e.name):null,E("span",e?r?r.name:"botto":"fuori gioco"),i.head?yi("head"):null,E("b"+a(t),t.name)));this.feed.children.length>4;)this.feed.lastChild.remove();let o=this.feed.firstChild;if(setTimeout(()=>o.remove(),5200),e?.me&&!t.me){let l=e.streak,c=l>=7?"INARRESTABILE":l===5?"CINQUE DI FILA":l===3?"TRE DI FILA":i.head?"IN TESTA!":["STESO","SISTEMATO","A NANNA","BUONANOTTE"][Math.floor(Math.random()*4)];this.ban.replaceChildren(E("b",c),E("span",t.name)),this.ban.className="ban"+(i.head?" c":""),this.re(this.ban)}t.me&&(this.death.replaceChildren(E("b",e?"STESO":"AHIA"),e?E("span","da ",E("strong",e.name),r?" con "+r.name:"",` \xB7 gli restano ${Math.max(0,Math.round(e.hp))}`):E("span",r?"Ti sei colpito con "+r.name:"Sei caduto"),this.dt=E("em")),this.death.classList.add("on"))}toast(t,e=""){this.ban.replaceChildren(E("b",t)),this.ban.className="ban small "+e,this.re(this.ban)}go(){this.big.textContent="BARUFFA!",this.big.className="big",this.re(this.big,"last")}end(t,e){this.big.textContent=e?{win:"VITTORIA!",lose:"SCONFITTA",draw:"PAREGGIO"}[e]:t===1?"HAI VINTO!":"FINE",this.tags.replaceChildren(),this.marks=[],this.big.className="big stay",this.death.classList.remove("on")}board(t){let e=this.G;e&&(this.tab.classList.toggle("on",t),t&&this.tab.replaceChildren(Nu(e.ranking())))}update(t,e,i){let s=e.me,r=s.w,a=this.last;this.set("clk",E1(Math.ceil(e.left)),u=>{this.clk.textContent=u,this.clk.classList.toggle("low",e.left<31)});let o=Math.max(0,Math.ceil(s.hp));this.hd+=(o/150-this.hd)*Math.min(1,t*4),this.set("hp",o,u=>{this.hn.textContent=u,this.hb.style.transform=`scaleX(${u/150})`,this.hb.parentNode.parentNode.classList.toggle("low",u<50),this.vig.style.opacity=s.alive?Math.max(0,1-u/70):0}),this.hg.style.transform=`scaleX(${this.hd})`,this.set("am",r.s.slot===2?"":r.ammo+(s.reloadT>0?"r":""),()=>{this.am.style.visibility=r.s.slot===2?"hidden":"",this.amn.textContent=s.reloadT>0?"\xB7\xB7\xB7":r.ammo,this.amt.textContent="/"+r.s.mag,this.am.classList.toggle("low",r.ammo<=r.s.mag*.25)}),this.set("cur",s.cur,u=>[...this.slots.children].forEach((f,p)=>f.classList.toggle("on",p===u)));let l=Math.ceil(s.utilCd*10)/10;this.set("cd",l,u=>{this.ucd.textContent=u>0?Math.ceil(u):"",this.util.classList.toggle("cd",u>0)});let c=r.s,h=s.alive&&c.scoped&&s.ads>.82;this.set("sc",h,u=>this.scope.classList.toggle("on",u));let d=Math.max(3,(c.spread?.[0]||1)*(1-s.ads*.8)*5+s.bloom*7+Math.hypot(s.vx,s.vz)*.5*(1-s.ads)+(s.ground?0:5));if(this.cross.style.setProperty("--g",d.toFixed(1)+"px"),this.set("cr",!s.alive||h?0:s.ads>.75&&c.slot<2?3:c.slot===2?2:1,u=>{this.cross.className="cross c"+u}),this.set("tg",s.alive&&s.onT?s.onT.name:"",u=>{this.nm.textContent=u,this.cross.classList.toggle("en",!!u)}),this.cross.classList.toggle("en",!!s.onT),this.shown-=t,this.shown<=0){this.shown=.35;let u=e.ranking(),f=u.indexOf(s),p=u.slice(0,3);f>2&&p.push(s),this.lead.replaceChildren(...e.teams?["La tua squadra","Avversari"].map((v,g)=>E("div.side"+(g?".foe":".ally"),E("span",v),E("b",e.score(g)))):p.map(v=>E("div"+(v.me?".me":""),E("i",u.indexOf(v)+1+"\xB0"),E("span",v.name),E("b",v.kills)))),Y.set.fps?this.fps.textContent=Math.round(this.app.fps||0)+" fps":this.fps.textContent="",this.tab.classList.contains("on")&&this.board(!0)}e.phase==="conto"&&this.set("cnt",Math.ceil(e.cd),u=>{u>0&&u<4&&(this.big.textContent=u,this.big.className="big",this.re(this.big))}),this.set("al",s.alive,u=>{u&&this.death.classList.remove("on"),this.r.classList.toggle("dead",!u)}),!s.alive&&this.dt&&this.set("rt",Math.ceil(s.respawn),u=>{this.dt.textContent=u>0?"Rientri tra "+u:""});for(let{f:u,e:f}of this.marks){let p=u.alive;p&&(Sn.set(u.x,u.y+u.eye+.42,u.z).project(i),p=Sn.z<1&&Math.abs(Sn.x)<1.05&&Math.abs(Sn.y)<1.1&&(!u.team||!e.smoked(i.position,u)&&e.world.los(i.position,{x:u.x,y:u.y+u.eye,z:u.z}))),f.style.display=p?"":"none",p&&(f.style.transform=`translate(${((Sn.x+1)/2*innerWidth).toFixed(1)}px,${((1-Sn.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-100%)`)}for(let u of[...this.dirs.children]){if(u.a-=t*.8,u.a<=0){u.remove();continue}let f=Math.atan2(u.f.x-s.x,u.f.z-s.z)-s.yaw;u.style.transform=`rotate(${-f}rad)`,u.style.opacity=Math.min(1,u.a*1.6)}this.dn=this.dn.filter(u=>{let f=e.time-u.at;return f>.8?(u.e.remove(),!1):(Sn.copy(u.w).project(i),u.e.style.display=Sn.z>1?"none":"",u.e.style.transform=`translate(${((Sn.x+1)/2*innerWidth+u.dx).toFixed(1)}px,${((1-Sn.y)/2*innerHeight-f*46).toFixed(1)}px) translate(-50%,-100%)`,u.e.style.opacity=f>.5?1-(f-.5)/.3:1,!0)})}},Nu=n=>{let t=n[0]?.game.teams;return t&&(n=[...n].sort((e,i)=>e.team-i.team)),E("table.rank",E("thead",E("tr",E("th",""),E("th.l","Giocatore"),E("th","Stesi"),E("th","Morti"),E("th","Danni"))),E("tbody",n.map((e,i)=>E("tr"+(e.me?".me":"")+(t?e.team?".foe":".ally":""),E("td",(t?n.filter(s=>s.team===e.team).indexOf(e):i)+1+"\xB0"),E("td.l",e.name),E("td",E("b",e.kills)),E("td",e.deaths),E("td",Me(e.dmgDone))))))};var Er=null,Uu=()=>{},Fu=matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Er=n,Fu=!1,Uu()});addEventListener("appinstalled",()=>{Er=null,Fu=!0,Uu()});var Fp=n=>{Uu=n},Ou=()=>!Fu&&(!!Er||matchMedia("(pointer:coarse)").matches),Op=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;async function zp(){if(!Er)return!1;let n=Er;Er=null;try{await n.prompt()}catch{return!1}return!0}var Bp=n=>document.querySelector(n),R1=n=>gp.filter(t=>t[0]<=n).pop()[1],C1=n=>JSON.parse(JSON.stringify(n)),Vp=/^#[0-9a-f]{6}$/i,kp={borgo:["Borgo di Natale","Neve, mercatini, tetti ghiacciati"],porto:["Porto Vecchio","Container, gru e tramonto"]};function Hp(n){let t=Rs();if(!n||typeof n!="object")return null;let e=(r,a)=>r.some(o=>o[0]===a),i=r=>typeof r=="string"&&Vp.test(r),s=(r,a,o)=>typeof r=="number"&&isFinite(r)?Math.min(o,Math.max(a,r)):null;for(let r in ns){let a=ns[r].o.find(o=>o[0]===n[r]);a&&(t[r]=a[0])}for(let r of["skin","skin2","hair2","iris","lip","brow","paintCol","hairCol","auraCol"])i(n[r])&&(t[r]=n[r]);t.hairCol||="#3b2417";for(let r of["skinFin","hairFin"])Object.hasOwn(Li,n[r])&&(t[r]=n[r]);for(let[r,a]of[["hairPat",As.length],["tattoo",As.length],["paint",ru.length]]){let o=s(n[r],0,a-1);o!==null&&(t[r]=Math.floor(o))}e(Ra,n.killfx)&&(t.killfx=n.killfx),e(Jl,n.aura)&&(t.aura=n.aura),e(Ca,n.emote)&&(t.emote=n.emote),t.body={};for(let[r,,a,o]of Zl){let l=s(n.body?.[r],a,o);l!==null&&(t.body[r]=l)}t.face3={};for(let[r]of lu){let a=s(n.face3?.[r],-1,1);a!==null&&(t.face3[r]=a)}for(let r in t.style){let a=n.style?.[r];if(!a)continue;for(let l of"abcgp")i(a[l])&&(t.style[r][l]=a[l]);let o=s(a.pat,0,As.length-1);o!==null&&(t.style[r].pat=Math.floor(o)),Object.hasOwn(Li,a.fin)&&(t.style[r].fin=a.fin)}return t}var zu=(n,t)=>(n==="killfx"?Ra:n==="aura"?Jl:n==="emote"?Ca:ns[n].o).find(e=>e[0]===t)?.[2]||0,I1=[["corpo","Corpo"],["volto","Volto"],["hair","Capelli"],["hat","Copricapo"],["face","Maschera"],["torso","Busto"],["legs","Gambe"],["shoes","Scarpe"],["gloves","Mani"],["shoulders","Spalle"],["back","Schiena"],["tail","Coda"],["effetti","Effetti"],["salvati","Look salvati"]],wc=class{constructor(t){this.app=t,this.r=Bp("#ui"),this.scr="",this.cat="torso",this.sub="head",this.w=0,this.sel=null,this.mk="negozio",Fp(()=>{this.scr==="home"&&!this.r.querySelector(".dlgw")&&this.home()})}off(){return{char:.22,arma:.28,result:.22,home:-.05}[this.scr]||0}show(t,...e){this.scr=t,this.r.className="s-"+t,this.r.replaceChildren(...e),this.r.hidden=!1}hide(){this.scr="",this.r.hidden=!0,this.r.replaceChildren(),this.app.thumbs.clear()}loading(t,e){this.scr!=="load"&&this.show("load",E("div.logo","BARUFFA"),E("div.lbar",this.lb=E("i")),this.lt=E("p")),t&&(this.lt.textContent=t),this.lb.style.transform=`scaleX(${Math.min(1,e)})`}fail(t){this.show("load",E("div.logo","BARUFFA"),E("p",t),E("button.btn.red",{onclick:()=>location.reload()},"Ricarica"))}btn(t,e,i,s="ui"){return E("button.btn"+(t?"."+t:""),{onclick:r=>{St(s),i(r)}},e)}bar(t,e=()=>this.home()){return E("header.bar",E("button.ib",{"aria-label":"Indietro",onclick:()=>{St("back"),e()}},yi("back")),E("h1",t),E("span.sp"),this.cn=E("div.cn",Vi(Y.coins)))}money(){this.cn?.replaceChildren(Vi(Y.coins))}toast(t,e=""){let i=E("div.toast"+(e?"."+e:""),t);Bp("#toasts").append(i),setTimeout(()=>i.classList.add("out"),2300),setTimeout(()=>i.remove(),2700)}dialog(...t){let e=E("div.dlgw",{onclick:i=>{i.target===e&&e.remove()}},E("div.dlg",...t));return this.r.append(e),e}ask(t,e,i,s){let r=this.dialog(E("h2",t),e?E("p",e):null,E("div.row",this.btn("","Annulla",()=>r.remove(),"back"),this.btn("red",i,()=>{r.remove(),s()})))}tick(t){for(let e of t)e.sold?(St("sell"),this.toast(`${e.buyer} ha comprato ${ae[e.item.w].name}: ${Me(e.sold)} monete da ritirare`,"ok")):this.toast(`Offerta per ${ae[e.item.w].name}: ${Me(e.offer)} monete`);if(this.scr==="home"&&this.dot(),t.length&&this.scr==="mercato"&&this.mk==="vendite"&&this.market(),this.scr==="mercato"&&this.mk==="annunci"&&this.nx){let e=xu(),i=Math.floor(e.next/1e3);this.nx.textContent=`Nuovi annunci tra ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,e.next>478e3&&!this.r.querySelector(".dlgw")&&this.market()}}dot(){let t=Y.sales.filter(e=>e.sold||e.offers.length).length;this.dt?.classList.toggle("on",t>0)}home(){let t=this.app,e=t.stage;e.weapon(null),e.focus(""),e.look(),e.hold();let i=Pa(),s=(a,o,l,c)=>E("button.nav",{onclick:()=>{St("ui"),l()}},yi(a),E("span",o),c);this.dt=E("u.dot");let r=vn[Y.opt.diff];this.show("home",E("div.hl",E("div.logo","BARUFFA"),s("user","Personaggio",()=>this.char()),s("gun","Arsenale",()=>this.arms()),s("shop","Mercato",()=>this.market(),this.dt),s("gear","Impostazioni",()=>this.settings())),E("div.ht",E("button.me",{onclick:()=>this.rename()},E("b",Y.name),E("span",`Liv. ${i.l} \xB7 ${R1(i.l)}`),E("i.xp",E("u",{style:{transform:`scaleX(${i.cur/i.need})`}}))),E("div.cn",Vi(Y.coins)),Ou()?this.btn("red.inst","Installa",()=>this.install()):null),E("div.hr",E("button.mapc.m-"+Y.opt.map,{onclick:()=>{St("ui"),this.match()}},E("b",kp[Y.opt.map][0]),E("span",Y.opt.mode==="tutti"?`Tutti contro tutti \xB7 ${Y.opt.bots} bot \xB7 ${r.n}`:`Squadre ${Y.opt.mode} contro ${Y.opt.mode} \xB7 ${r.n}`),E("em","Cambia")),E("button.playb",{onclick:()=>{St("buy"),t.play()}},"GIOCA"))),this.dot()}install(){zp().then(t=>{t||this.howInstall()})}howInstall(){let t=Op()?["Apri il gioco in Safari.","Tocca il pulsante Condividi (il quadrato con la freccia in su).","Scegli \u201CAggiungi alla schermata Home\u201D e conferma."]:["Apri il gioco in Chrome.","Tocca il menu \u22EE in alto a destra.","Scegli \u201CInstalla app\u201D o \u201CAggiungi a schermata Home\u201D."],e=this.dialog(E("h2","Come installare"),E("ol.steps",t.map(i=>E("li",i))),E("div.row",this.btn("red","Ho capito",()=>e.remove())))}offerInstall(){if(Y.askedInstall||!Ou())return;Y.askedInstall=!0,ie();let t=this.dialog(E("h2","Installa BARUFFA"),E("p","Mettila sulla schermata Home: si apre a tutto schermo, come un\u2019app."),E("div.row",this.btn("","Pi\xF9 tardi",()=>t.remove(),"back"),this.btn("red","Installa",()=>{t.remove(),this.install()})))}rename(){let t,e=()=>{let i=t.value.trim().slice(0,14);i&&(Y.name=i,ie()),this.home()};this.dialog(E("h2","Come ti chiami?"),t=E("input.txt",{maxlength:14,value:Y.name,onkeydown:i=>{i.key==="Enter"&&e()}}),E("div.stats",[["Stesi",Y.stats.k],["Partite",Y.stats.games],["Vittorie",Y.stats.win],["Serie migliore",Y.stats.best]].map(([i,s])=>E("div",E("b",Me(s)),E("span",i)))),E("div.row",this.btn("red","Salva",e)))}seg(t,e,i){let s=E("div.seg",t.map(([r,a])=>E("button"+(r===e?".on":""),{onclick:o=>{St("ui"),[...s.children].forEach(l=>l.classList.toggle("on",l===o.currentTarget)),i(r)}},a)));return s}match(){let t=Y.opt,e=()=>t.mode!=="tutti",i=()=>[10,20,30,50].map(o=>[o,o+" stesi"]),s,r,a=this.dialog(E("div.dh",E("h2","Partita"),E("div.row",this.btn("","Fatto",()=>this.home()),this.btn("red","Gioca",()=>this.app.play()))),E("div.maps",Object.entries(kp).map(([o,[l,c]])=>E("button.mapc.m-"+o+(t.map===o?".on":""),{onclick:async h=>{St("ui"),t.map=o,ie(),a.querySelectorAll(".mapc").forEach(d=>d.classList.toggle("on",d===h.currentTarget));try{await this.app.setMap(o)}catch{this.toast("Mappa non disponibile, riprova","no")}}},E("b",l),E("span",c)))),E("div.f",E("span","Modalit\xE0"),this.seg(xp,t.mode,o=>{t.mode=o,ie(),s.hidden=e(),r.textContent=e()?"Di squadra":"Obiettivo"})),E("div.f",E("span","Bot"),this.seg(Object.entries(vn).map(([o,l])=>[o,l.n]),t.diff,o=>{t.diff=o,ie()})),s=E("div.f",E("span","Avversari"),this.seg([3,5,7,9,11].map(o=>[o,o]),t.bots,o=>{t.bots=o,ie()})),E("div.f",E("span","Durata"),this.seg([3,5,8,12].map(o=>[o,o+" min"]),t.time,o=>{t.time=o,ie()})),E("div.f",r=E("span",e()?"Di squadra":"Obiettivo"),this.seg(i(),t.goal,o=>{t.goal=o,ie()})),E("p.hint",`Pi\xF9 i bot sono forti, pi\xF9 monete guadagni: \xD7${Object.values(vn).map(o=>String(o.m).replace(".",",")).join(", \xD7")}.`));s.hidden=e(),a.firstChild.classList.add("wide")}char(t=this.cat){this.cat=t;let e=this.app.stage;e.weapon(null),this.tr||={},this.tr={},this.show("char",this.bar("Personaggio",()=>{e.look(),this.home()}),E("div.rot",{onpointerdown:i=>this.drag(i)}),E("div.under",this.ib("dice","A caso",()=>{Y.look={...Kl(Math.random,Y.owned)},ie(),this.tr={},this.refresh(!0)}),this.ib("smile","Mossa",()=>{this.app.stage.focus("full"),this.app.stage.emote(Y.look.emote==="braccia"?"saluto":Y.look.emote)})),this.buy=E("div.buy"),E("div.panel",this.tabs=E("nav.tabs",I1.map(([i,s])=>E("button"+(i===t?".on":""),{onclick:r=>{St("ui"),this.cat=i,this.tr={},[...this.tabs.children].forEach(a=>a.classList.toggle("on",a===r.currentTarget)),this.refresh(!0)}},s))),this.body=E("div.body"))),this.refresh(!0),this.tabs.querySelector(".on")?.scrollIntoView({inline:"center",block:"nearest"})}ib(t,e,i){return E("button.sb",{onclick:()=>{St("ui"),i()}},yi(t),e)}drag(t){let e=this.app.stage,i=t.clientX,s=a=>{e.ts+=(a.clientX-i)*.012,e.spin=e.ts,i=a.clientX},r=()=>{removeEventListener("pointermove",s),removeEventListener("pointerup",r),removeEventListener("pointercancel",r)};addEventListener("pointermove",s),addEventListener("pointerup",r),addEventListener("pointercancel",r)}cur(){return{...Y.look,...this.tr}}apply(){clearTimeout(this.at),this.at=setTimeout(()=>this.app.stage.look(this.cur()),25),ie()}refresh(t){let e=this.cat,i=t?0:this.body.scrollTop;this.app.thumbs.clear(),this.app.stage.look(this.cur());let s=e==="volto"?"volto":e==="corpo"||e==="effetti"||e==="salvati"?"full":e;t&&this.app.stage.focus(s),this.body.replaceChildren(...e==="corpo"?this.pCorpo():e==="volto"?this.pVolto():e==="effetti"?this.pFx():e==="salvati"?this.pSave():this.pSlot(e)),this.body.scrollTop=i,this.buyBar()}buyBar(){let t=Object.entries(this.tr),e=t.reduce((i,[s,r])=>i+zu(s,r),0);this.buy.classList.toggle("on",e>0),e&&this.buy.replaceChildren(this.btn("","Togli",()=>{this.tr={},this.refresh()},"back"),E("button.btn.red",{onclick:()=>{if(!Ia(e))return St("no"),this.toast("Monete insufficienti: vinci partite o vendi un\u2019arma","no");St("buy");for(let[i,s]of t)Y.owned.push(i+":"+s),Y.look[i]=s;this.tr={},ie(),this.money(),this.refresh()}},"Compra ",Vi(e)))}choose(t,e){if(tc(t,e,zu(t,e))?(St("ui"),Y.look[t]=e,delete this.tr[t]):(St("swap"),this.tr[t]=e),ie(),this.refresh(),t==="emote"&&(this.app.stage.focus("full"),this.app.stage.emote(e)),t==="killfx"){let i=this.app.stage.root.position;St("kill"),this.app.fx.kill(e,{x:i.x,y:i.y,z:i.z},Y.look.style.torso.a)}}tile(t,[e,i,s],r){let a=this.cur(),o=tc(t,e,s);return E("button.tile"+(a[t]===e?".on":"")+(r?"":".t"),{onclick:()=>this.choose(t,e)},r,E("span",i),o?null:E("i.pr",yi("coin"),Me(s)))}grid(t){let e=this.cur();return E("div.grid",ns[t].o.map(i=>this.tile(t,i,this.app.thumbs.piece(e,t,i[0]))))}sec(t,...e){return E("section",t?E("h3",t):null,...e)}sw(t,e,i,s="Colore"){let r=o=>{i(o),a.querySelectorAll("button").forEach(l=>l.classList.toggle("on",l.dataset.c===o))},a=E("div.sw",t.map(o=>E("button"+(o.toLowerCase()===String(e).toLowerCase()?".on":""),{"data-c":o,"aria-label":s+" "+o,style:{background:o},onclick:()=>{St("ui"),r(o)}})),E("label.cust",{"aria-label":"Colore personalizzato"},E("input",{type:"color",value:Vp.test(e)?e:"#ffffff",oninput:o=>r(o.target.value),onchange:()=>this.refresh()})));return a}chips(t,e,i){let s=E("div.chips",t.map(([r,a])=>E("button"+(r===e?".on":""),{onclick:o=>{St("ui"),[...s.children].forEach(l=>l.classList.toggle("on",l===o.currentTarget)),i(r)}},a)));return s}sl(t,e,i,s,r,a){let o=E("output",a?a(e):"");return E("label.sl",E("span",t),E("input",{type:"range",min:i,max:s,step:(s-i)/100,value:e,oninput:l=>{let c=+l.target.value;a&&(o.textContent=a(c)),r(c)}}),a?o:null)}style(t,e,i,s){let r="a",a=E("div"),o=()=>a.replaceChildren(this.sw(xn,t[r],c=>{t[r]=c,i()}));o();let l=[["a",e[0]],["b",e[1]],["c",e[2]],["p","Fantasia"],...s?[["g","Luci"]]:[]];return[this.sec("Colori",this.chips(l,"a",c=>{r=c,o()}),a),this.sec("Fantasia",this.chips(As.map((c,h)=>[h,c]),t.pat,c=>{t.pat=c,i()})),this.sec("Finitura",this.chips(Object.entries(Li).map(([c,h])=>[c,h[0]]),t.fin,c=>{t.fin=c,i()}))]}pSlot(t){let e=Y.look;if(t==="hair")return[this.sec("",this.grid("hair")),this.sec("Colore",this.sw(["#1b120c","#3b2417","#6b3f22","#a8713f","#e2c08d","#f6f1e7","#c9ced1","#c04a22",...xn.slice(8)],e.hairCol,r=>{e.hairCol=r,this.apply()})),this.sec("M\xE8ches",this.chips(As.map((r,a)=>[a,r]),e.hairPat,r=>{e.hairPat=r,this.apply()}),this.sw(xn,e.hair2,r=>{e.hair2=r,this.apply()})),this.sec("Finitura",this.chips(Object.entries(Li).map(([r,a])=>[r,a[0]]),e.hairFin,r=>{e.hairFin=r,this.apply()})),this.sec("",this.sl("Volume",e.body.hairVol??1,.9,1.5,r=>{e.body.hairVol=r,this.apply()}))];let i={hat:"hatSize",face:"faceSize",back:"wings",tail:"tail"}[t],s=i&&Zl.find(r=>r[0]===i);return[this.sec("",this.grid(t)),s?this.sec("",this.sl(s[1],e.body[i]??1,s[2],s[3],r=>{e.body[i]=r,this.apply()})):null,...this.style(e.style[t],["Principale","Secondario","Dettagli"],()=>this.apply(),!0)].filter(Boolean)}pCorpo(){let t=Y.look;return[this.sec("Pelle",this.sw(cu,t.skin,e=>{t.skin=e,this.apply()})),this.sec("Finitura della pelle",this.chips(Object.entries(Li).map(([e,i])=>[e,i[0]]),t.skinFin,e=>{t.skinFin=e,this.apply()})),this.sec("Proporzioni",E("div.sls",Zl.slice(0,16).map(([e,i,s,r])=>this.sl(i,t.body[e]??1,s,r,a=>{t.body[e]=a,this.apply()}))),E("div.row",this.btn("","Azzera",()=>{t.body={},ie(),this.refresh()}))),this.sec("Tatuaggi",this.chips(As.map((e,i)=>[i,i?e:"Nessuno"]),t.tattoo,e=>{t.tattoo=e,e&&(t.paint=0),this.apply()}),E("p.hint","Il colore \xE8 lo stesso della pittura sul viso."),this.sw(xn,t.paintCol,e=>{t.paintCol=e,this.apply()}))]}pVolto(){let t=Y.look,e=this.sub,i=[["head","Testa"],["eyes","Occhi"],["brows","Sopracciglia"],["mouth","Bocca"],["beard","Barba"],["ears","Orecchie"],["forma","Forma"],["pittura","Pittura"]],s=[E("div.stick",this.chips(i,e,a=>{this.sub=a,this.refresh()}))],r=(a,o,l=xn)=>this.sec(a,this.sw(l,t[o],c=>{t[o]=c,this.apply()}));return e==="forma"?s.push(this.sec("",E("div.sls",lu.map(([a,o])=>this.sl(o,t.face3[a]??0,-1,1,l=>{t.face3[a]=l,this.apply()}))),E("div.row",this.btn("","Azzera",()=>{t.face3={},ie(),this.refresh()})))):e==="pittura"?s.push(this.sec("Disegno",this.chips(ru.map((a,o)=>[o,a]),t.paint,a=>{t.paint=a,a&&(t.tattoo=0),this.apply()})),r("Colore","paintCol")):(s.push(this.sec("",this.grid(e))),e==="eyes"&&s.push(r("Iride","iris"),this.sec("Luce (laser e demone)",this.sw(xn,t.style.eyes.g,a=>{t.style.eyes.g=a,this.apply()}))),e==="brows"&&s.push(r("Colore","brow")),e==="mouth"&&s.push(r("Labbra","lip")),e==="beard"&&s.push(this.sec("Colore dei capelli e della barba",this.sw(xn,t.hairCol,a=>{t.hairCol=a,this.apply()}))),(e==="ears"||e==="head")&&s.push(...this.style(t.style[e],["Principale","Secondario","Dettagli"],()=>this.apply(),!0)),e==="head"&&s.push(r("Secondo colore della pelle","skin2"))),s}pFx(){let t=Y.look;return[this.sec("Aura",E("div.grid.txtg",Jl.map(e=>this.tile("aura",e))),this.sw(xn,t.auraCol,e=>{t.auraCol=e,this.apply()})),this.sec("Quando stendi qualcuno",E("div.grid.txtg",Ra.map(e=>this.tile("killfx",e)))),this.sec("Mossa",E("div.grid.txtg",Ca.map(e=>this.tile("emote",e))))]}pSave(){let t=this.app.thumbs;return[this.sec("I tuoi look",E("div.grid",Y.presets.map((e,i)=>E("div.tile.pre",e?t.full(e):E("div.empty","Vuoto"),E("div.row",e?this.btn("red","Usa",()=>{Y.look=Hp(e),ie(),this.refresh(!0)}):null,this.btn("",e?"Sovrascrivi":"Salva qui",()=>{let s=()=>{Y.presets[i]=C1(Y.look),ie(),this.refresh(),this.toast("Look salvato","ok")};e?this.ask("Sovrascrivere questo look?","Quello salvato qui andr\xE0 perso.","Sovrascrivi",s):s()})))))),this.sec("Codice da condividere",E("p.hint","Mandalo a un amico: potr\xE0 copiare il tuo look."),E("div.row",this.btn("","Copia il mio codice",async()=>{let e="BAR1"+btoa(JSON.stringify(Y.look));try{await navigator.clipboard.writeText(e),this.toast("Codice copiato","ok")}catch{this.dialog(E("h2","Il tuo codice"),E("textarea.txt",{readonly:!0,value:e}))}}),this.btn("","Inserisci un codice",()=>{let e,i=this.dialog(E("h2","Incolla il codice"),e=E("textarea.txt",{placeholder:"BAR1\u2026"}),E("div.row",this.btn("red","Applica",()=>{let s=null;try{s=Hp(JSON.parse(atob(e.value.trim().replace(/^BAR1/,""))))}catch{}if(!s)return St("no"),this.toast("Codice non valido","no");let r=Rs(),a=0;for(let o of[...Object.keys(ns),"aura","killfx","emote"])tc(o,s[o],zu(o,s[o]))||(this.tr[o]=s[o],s[o]=Y.look[o]??r[o],a++);Y.look=s,ie(),i.remove(),this.refresh(!0),this.toast(a?`Look applicato. Ti mancano ${a} pezzi: puoi comprarli`:"Look applicato","ok")})))})),E("div.row",this.btn("","Torna al look iniziale",()=>this.ask("Tornare al look iniziale?","Se vuoi tenere quello attuale, salvalo prima.","Torna",()=>{Y.look={...Rs(),hairCol:"#3b2417"},ie(),this.refresh(!0)}))))]}arms(t=this.w,e){this.w=t;let i=this.app.stage,s=Y.inv.filter(o=>ae[o.w].slot===t).sort((o,l)=>l.q-o.q||ae[l.w].price-ae[o.w].price),r=this.sel=s.find(o=>o.u===e)||fu(Y.load[t])||s[0];i.weapon(r),i.ts=i.spin=.25,this.app.thumbs.clear();let a=this.scr==="arma"&&this.lastU===r.u&&this.body?.scrollTop||0;this.lastU=r.u,this.show("arma",this.bar("Arsenale",()=>{i.weapon(null),this.home()}),E("div.rot",{onpointerdown:o=>this.drag(o)}),E("div.panel",E("nav.tabs",$l.map((o,l)=>E("button"+(l===t?".on":""),{onclick:()=>{St("ui"),this.arms(l)}},o))),this.body=E("div.body",E("div.grid.wg",s.map(o=>this.wt(o,o===r,()=>{St("ui"),this.arms(t,o.u)},Y.load[t]===o.u?"In uso":""))),this.detail(r)))),this.body.scrollTop=a}wt(t,e,i,s,r){let a=ae[t.w],o=On[t.q];return E("button.wt"+(e?".on":""),{style:{"--q":o.c},onclick:i},this.app.thumbs.weapon(t),E("span",a.name),s?E("i.tg",s):null,r)}statRows(t){let e=ss(t),i=ae[t.w],s=[],r=(o,l,c,h)=>s.push(E("div.st",E("span",o),E("i",E("u",{style:{transform:`scaleX(${Math.max(.03,Math.min(1,l/c))})`}})),E("b",h))),a=(o,l=0)=>o.toLocaleString("it-IT",{maximumFractionDigits:l});if(i.slot<2){let o=(e.dmg+(e.proj?.splash||0))*e.pellets;r("Danno",o,135,e.pellets>1?`${a(e.dmg)}\xD7${e.pellets}`:a(o)),r("Cadenza",e.rpm,1200,a(e.rpm)),r("Caricatore",e.mag,90,a(e.mag)),r("Ricarica",4.5-e.reload,4,a(e.reload,1)+" s"),r("Precisione",6-e.spread[0],6,a(Math.max(0,100-e.spread[0]*15))+"%"),e.proj||r("Gittata",e.fall[1],90,a(Math.min(200,e.fall[1]))+" m")}else i.slot===2?(r("Danno",e.dmg,110,a(e.dmg)),r("Velocit\xE0",e.rpm,130,a(e.rpm)),r("Portata",e.reach,3.4,a(e.reach,1)+" m"),r("Agilit\xE0",e.mob-.85,.35,"+"+a((e.mob-1)*100)+"%")):(e.thr?.splash&&r("Danno",e.thr.splash,110,a(e.thr.splash)),e.thr&&r("Raggio",e.thr.r,5.5,a(e.thr.r,1)+" m"),e.self&&r("Cura",e.self.heal,100,a(e.self.heal)),r("Attesa",20-e.cd,18,e.cd+" s"));return E("div.sts",s)}detail(t){let e=ae[t.w],i=On[t.q],s=Y.load[e.slot]===t.u,r=yn(t);t.ao||=[],t.att||={};let a=()=>this.arms(this.w,t.u);return E("div.det",E("div.dh",E("div",E("h2",e.name),E("p.q",{style:{"--q":i.c}},`${i.n} \xB7 ${e.kind}`+(t.k?` \xB7 ${Me(t.k)} stesi`:""))),E("div.row",s?E("span.used",yi("check"),"In uso"):this.btn("red","Equipaggia",()=>{Y.load[e.slot]=t.u,ie(),a()},"swap"),this.btn("","Vendi",()=>this.sell(t)))),E("p.hint",e.d+` Vale ${Me(r)} monete.`),this.statRows(t),e.slot<2?Object.entries(Aa).filter(([o])=>fp(t.w,o)).map(([o,l])=>this.sec(l.n,E("div.chips",E("button"+(t.att[o]?"":".on"),{onclick:()=>{St("swap"),delete t.att[o],ie(),a()}},"Nessuno"),Object.entries(l.o).map(([c,[h,d]])=>{let u=t.ao.includes(c);return E("button"+(t.att[o]===c?".on":""),{onclick:()=>{if(u)St("swap");else{if(!Ia(d))return St("no"),this.toast(`Servono ${Me(d)} monete`,"no");t.ao.push(c),St("buy")}t.att[o]=c,ie(),a()}},h,u?null:E("i.pr",yi("coin"),Me(d)))})))):null,this.sec("Livrea",this.chips([["o","Originale"],...br.map((o,l)=>[l,o.n])],t.skin.n==="Originale"?"o":br.findIndex(o=>o.n===t.skin.n),o=>{t.skin=o==="o"?rs(t.w):{...br[o]},ie(),a()})),...this.style(t.skin,["Corpo","Struttura","Dettagli"],()=>{t.skin.n="Su misura",ie(),clearTimeout(this.at),this.at=setTimeout(()=>this.app.stage.weapon(t),40)},!0))}sell(t){if(!ic(t))return St("no"),this.toast(`\xC8 la tua unica arma per lo slot ${$l[ae[t.w].slot].toLowerCase()}: compra un\u2019altra prima di venderla`,"no");let e=yn(t),i=gu(t),s=Math.round(e*1.05/5)*5,r=E("b.bp"),a=E("p.hint"),o=()=>{r.replaceChildren(Vi(s));let c=s/e;a.textContent=c<.85?"Affare: andr\xE0 via in un attimo.":c<1.05?"Prezzo giusto: un paio di minuti.":c<1.3?"Un po\u2019 alto: serve pazienza.":"Caro: potresti aspettare parecchio."};o();let l=this.dialog(E("h2","Vendi "+ae[t.w].name),E("p",`Valore di mercato: ${Me(e)} monete`),E("div.sellrow",E("div",E("h3","Metti in vendita"),r,E("input",{type:"range",min:.5,max:2,step:.01,value:1.05,oninput:c=>{s=Math.round(e*c.target.value/5)*5,o()}}),a,this.btn("red","Pubblica annuncio",()=>{if(Y.sales.length>=4)return St("no"),this.toast("Hai gi\xE0 4 annunci: ritirane uno","no");Ep(t,s),l.remove(),this.toast("Annuncio pubblicato: gli acquirenti arrivano anche mentre giochi","ok"),this.scr==="arma"?this.arms(this.w):this.market()},"buy")),E("div",E("h3","Subito al mercante"),E("b.bp",Vi(i)),E("p.hint","Paga il 70% del valore, all\u2019istante."),this.btn("","Vendi subito",()=>{let c=Sp(t);St("sell"),l.remove(),this.toast(`+${Me(c)} monete`,"ok"),this.scr==="arma"?this.arms(this.w):this.market()}))));l.firstChild.classList.add("wide")}market(t=this.mk){this.mk=t;let e=this.app.thumbs,i=this.mkT===t&&this.scr==="mercato"?this.body.scrollTop:0;this.mkT=t,e.clear(),this.app.stage.weapon(null),this.app.stage.focus("");let s=Y.sales.filter(o=>o.sold||o.offers.length).length;this.nx=null;let r,a=(o,l,c)=>E("div.mr",{style:{"--q":On[o.q].c}},e.weapon(o),E("div.mi",E("b",ae[o.w].name),...l),E("div.me2",...c));if(t==="negozio")r=$l.map((o,l)=>this.sec(o,E("div.ml",Object.keys(ae).filter(c=>ae[c].slot===l).map(c=>{let h=mu(c),d=yp(c),u=d[39]-d[19],f=Y.inv.filter(v=>v.w===c).length,p={w:c,q:0,skin:rs(c),att:{}};return a(p,[E("span",ae[c].kind+(f?` \xB7 ne hai ${f}`:"")),E("div.tr"+(u>0?".up":".dn"),P1(d),yi(u>0?"up":"down"),`${u>0?"+":"\u2212"}${Math.abs(u*100).toFixed(0)}%`)],[E("button.btn.red",{onclick:()=>this.inspect(p,h,()=>Mp(c))},Vi(h))])}))));else if(t==="annunci"){let l=(this.ls&&Math.floor(Date.now()/48e4)===this.lsT?this.ls:(this.lsT=Math.floor(Date.now()/48e4),this.ls=xu().list)).filter(c=>!Y.bought.includes(c.item.u));r=[this.nx=E("p.hint",""),E("div.ml",l.map(c=>{let h=c.price/c.val-1;return a(c.item,[E("span",E("em",{style:{color:"var(--qt)"}},On[c.item.q].n),` \xB7 da ${c.seller}`),E("span.dv"+(h<-.03?".g":h>.08?".b":""),Math.abs(h)<.03?"Prezzo giusto":`${Math.abs(h*100).toFixed(0)}% ${h<0?"sotto":"sopra"} il valore`)],[E("button.btn.red",{onclick:()=>this.inspect(c.item,c.price,()=>wp(c),c)},Vi(c.price))])})),l.length?null:E("p","Hai svuotato la bacheca: torna tra qualche minuto.")]}else r=[Y.sales.length?E("div.ml",Y.sales.map(o=>a(o.item,[E("span",o.sold?`Venduta a ${o.buyer}`:`In vendita a ${Me(o.price)} (vale ${Me(yn(o.item))})`),...o.offers.map(l=>o.sold?null:E("div.of",`${l.n} offre ${Me(l.p)}`,this.btn("mini","Accetta",()=>{Rp(o,l),this.market()},"sell"),this.btn("mini","No",()=>{Cp(o,l),this.market()},"back")))],[o.sold?this.btn("red",["Ritira ",Vi(o.sold)],()=>{nc(o),this.market()},"sell"):this.btn("","Ritira annuncio",()=>{nc(o),this.market()},"back")]))):E("p","Nessun annuncio attivo. Scegli un\u2019arma qui sotto e decidi il prezzo."),this.sec("Le tue armi",E("div.grid.wg.six",Y.inv.map(o=>this.wt(o,!1,()=>{St("ui"),this.sell(o)},Me(yn(o))))))];this.show("mercato",this.bar("Mercato"),E("nav.tabs",[["negozio","Mercante"],["annunci","Annunci"],["vendite","Le mie vendite"+(s?` (${s})`:"")]].map(([o,l])=>E("button"+(o===t?".on":""),{onclick:()=>{St("ui"),this.market(o)}},l))),this.body=E("div.body.mk",...r)),this.body.scrollTop=i}inspect(t,e,i,s){St("ui");let r=ae[t.w],a=On[t.q],o=E("span"),l=()=>o.replaceChildren("Compra ",Vi(s?s.price:e));l();let c=E("p.say",s?`${s.seller}: \u201C${["\xC8 come nuova, giuro.","Mi serve spazio in cantina.","L\u2019ho usata solo la domenica.","Prezzo da amici."][t.u.length%4]}\u201D`:r.d),h=s?Math.round(s.price*.88/5)*5:0,d=E("b",Me(h)),u=this.dialog(E("div.ins",E("div",this.app.thumbs.weapon(t),E("h2",r.name),E("p.q",{style:{"--q":a.c}},`${a.n} \xB7 ${r.kind}`),c),E("div",this.statRows(t),s?E("div.hag",E("button.ib",{"aria-label":"Offri meno",onclick:()=>{h=Math.max(5,h-Math.max(5,Math.round(s.price*.03/5)*5)),d.textContent=Me(h),St("ui")}},"\u2212"),d,E("button.ib",{"aria-label":"Offri di pi\xF9",onclick:()=>{h=Math.min(s.price,h+Math.max(5,Math.round(s.price*.03/5)*5)),d.textContent=Me(h),St("ui")}},"+"),this.btn("","Offri",()=>{let f=Tp(s,h);c.textContent=f.t==="ok"?`${s.seller}: \u201CAffare fatto a ${Me(h)}!\u201D`:f.t==="contro"?`${s.seller}: \u201CFacciamo ${Me(f.p)} e non se ne parla pi\xF9.\u201D`:`${s.seller}: \u201CBasta trattare. ${Me(s.price)}, prendere o lasciare.\u201D`,f.t==="no"&&St("no"),l()})):null,E("div.row",this.btn("","Chiudi",()=>{u.remove(),s&&this.market()},"back"),E("button.btn.red",{onclick:()=>{let f=i();if(!f)return St("no"),this.toast("Monete insufficienti","no");St("buy"),u.remove(),this.market(),this.got(f)}},o)))));u.firstChild.classList.add("wide")}got(t){let e=ae[t.w],i=this.dialog(E("div.gotw",this.app.thumbs.weapon(t),E("h2",e.name+" \xE8 tua"),E("div.row",this.btn("","Pi\xF9 tardi",()=>i.remove(),"back"),this.btn("red","Equipaggia ora",()=>{Y.load[e.slot]=t.u,ie(),i.remove(),this.toast("Equipaggiata","ok")},"swap"))))}setBody(){let t=Y.set,e=()=>{ie(),this.app.applyAudio(),this.app.size()},i=(r,a,o)=>E("label.tg",E("span",a,o?E("small",o):null),E("input",{type:"checkbox",checked:t[r],onchange:l=>{St("ui"),t[r]=l.target.checked,e()}})),s=r=>Math.round(r*100)+"%";return[this.sec("Comandi",E("div.sls",this.sl("Sensibilit\xE0",t.sens,.3,2.5,r=>{t.sens=r,e()},s),this.sl("Sensibilit\xE0 in mira",t.adsSens,.3,1.5,r=>{t.adsSens=r,e()},s),this.sl("Grandezza pulsanti",t.btn,.8,1.3,r=>{t.btn=r,e()},s),this.sl("Campo visivo",t.fov,80,120,r=>{t.fov=r,e()},r=>Math.round(r)+"\xB0")),i("assist","Aiuto alla mira","Solo con il touch"),i("autofire","Fuoco automatico","Spara da solo quando inquadri un nemico"),i("left","Comandi per mancini"),i("invert","Inverti asse verticale"),i("vib","Vibrazione")),this.sec("Audio e video",E("div.sls",this.sl("Effetti",t.vol,0,1,r=>{t.vol=r,e()},s),this.sl("Musica",t.music,0,1,r=>{t.music=r,e()},s)),E("label.f",E("span","Qualit\xE0"),this.seg([["auto","Auto"],["bassa","Bassa"],["media","Media"],["alta","Alta"]],t.quality,r=>{t.quality=r,e()})),i("fps","Mostra fotogrammi al secondo")),E("p.hint","Con tastiera: WASD muovi, mouse mira, Spazio salta, Maiusc scivola, R ricarica, 1-2-3 armi, G utilit\xE0, Tab classifica.")]}secret(){let t,e=()=>{let i=t.value.trim().toLowerCase();if(i){if(i!=="agatapietro!")return St("no"),this.toast("Codice non valido","no");Y.coins+=1e4,ie(!0),t.value="",St("sell"),this.money(),this.toast(`+${Me(1e4)} monete`,"ok")}};return this.sec("Codice segreto",t=E("input.txt",{type:"text","aria-label":"Codice segreto",autocapitalize:"none",autocomplete:"off",spellcheck:"false",onkeydown:i=>{i.key==="Enter"&&e()}}),E("div.row",this.btn("","Riscatta",e)))}settings(){this.show("set",this.bar("Impostazioni"),E("div.body",...this.setBody(),this.secret(),this.sec("Salvataggio",E("p.hint","Monete, armi e look restano solo su questo dispositivo."),this.btn("","Cancella tutto e ricomincia",()=>this.ask("Ricominciare da zero?","Perderai monete, armi, look e livello. Non si pu\xF2 annullare.","Cancella tutto",()=>_p())))))}pause(){this.show("pausa",E("div.dlg.wide",E("div.dh",E("h2","Pausa"),E("div.row",this.btn("","Abbandona",()=>this.ask("Abbandonare la partita?","Non riceverai la ricompensa.","Abbandona",()=>this.app.menu()),"back"),this.btn("red","Riprendi",()=>{this.app.full(),this.app.pause(!1)}))),E("div.body",...this.setBody())))}result(t,e){this.show("result",E("div.panel.res",E("h1",t.outcome?`${{win:"Vittoria!",lose:"Sconfitta",draw:"Pareggio"}[t.outcome]} ${t.score[0]} \u2013 ${t.score[1]}`:t.pos===1?"Hai vinto!":`${t.pos}\xB0 posto`),E("div.gain",E("div",Vi(t.coins),E("span","monete")),E("div",E("b","+"+Me(t.xp)),E("span","esperienza")),t.lvl?E("div.lv",E("b","Livello "+t.l1.l),E("span",`premio ${Me(t.lvl)} monete`)):null),E("div.body",Nu(t.rank)),E("div.row",this.btn("","Menu",()=>this.app.menu(),"back"),this.btn("red","Rigioca",()=>this.app.play()))))}};function P1(n){let t=Math.min(...n),e=Math.max(...n),i=e-t||1,s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 80 22"),s.setAttribute("class","spk");let r=document.createElementNS("http://www.w3.org/2000/svg","polyline");return r.setAttribute("points",n.map((a,o)=>`${(o/(n.length-1)*78+1).toFixed(1)},${(20-(a-t)/i*18).toFixed(1)}`).join(" ")),s.append(r),s}var L1=n=>document.querySelector(n),Vu=(n,t,e)=>Math.min(e,Math.max(t,n)),Tc=()=>new Promise(n=>{let t=setTimeout(n,60);requestAnimationFrame(()=>{clearTimeout(t),n()})}),et=window.__app={mode:"carico",S:Y},Jp=L1("#cv");matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch");var ii=et.renderer=new Ol({canvas:Jp,antialias:devicePixelRatio<2.5,powerPreference:"high-performance"});ii.toneMapping=ua;ii.toneMappingExposure=1.12;ii.autoClear=!1;ii.info.autoReset=!1;var Ni=et.scene=new Ki,ge=et.cam=new Ge(60,1,.06,900),Hu=new Nn("#ffffff","#8c8078",1.5),Cc=new Un("#ffffff",1.9);Ni.add(Hu,Cc,Cc.target);var wn=et.fx=new Yl(Ni),De=et.input=new yc(Jp),Gi=et.stage=new Mc(et);et.thumbs=new bc(et);Ni.add(Gi.root);var fi=null,Yt=null,Gn=1,Bu=1,Ds=1,A2=new wt(1,1,1),Gp=new dn,Wp=new Gt;et.audio=Eu;et.STAGE=Tr;var D1={bassa:1,media:1.5,alta:2};function Rr(){let n=innerWidth,t=innerHeight;Gn=n/t,Bu=Math.min(devicePixelRatio,Y.set.quality==="auto"?1.75:D1[Y.set.quality])*(Y.set.quality==="auto"?Ds:1),ii.setPixelRatio(Bu),ii.setSize(n,t,!1),et.M?.wx.material?.uniforms?.uH&&(et.M.wx.material.uniforms.uH.value=t*Bu)}addEventListener("resize",Rr);et.size=Rr;et.setMap=async n=>{let t=await lp(n,ii);return et.M===t||(et.M&&Ni.remove(et.M.group),et.M=t,Ni.add(t.group),Ni.fog=t.fog,Ni.environment=t.env,Ni.environmentIntensity=.55,Hu.color.set(t.night?"#c4d2ff":"#ffe9d2"),Hu.groundColor.set(t.night?"#7a6a72":"#94786a"),Cc.color.set(t.night?"#e4e6ff":"#ffd9a8"),Cc.position.copy(t.sun).multiplyScalar(40),Rr()),t};et.applyAudio=()=>mc(Y.set.vol,Y.set.music);et.full=()=>{let n=document.documentElement;De.touch&&!document.fullscreenElement&&n.requestFullscreen&&n.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})};var za=0,Ic=0,nn=0,Ac=0,N1=9,ku=1,Ns={x:0,y:0},qp=n=>{Y.set.vib&&navigator.userActivation?.hasBeenActive!==!1&&navigator.vibrate?.(n)},U1={hit:(n,t,e,i,s)=>{sn.hit(n,t,e,i,s),N1=0,qp(s?30:8)},hurt:(n,t)=>{sn.hurt(n,t,Yt),nn=Math.min(1,nn+.12+n*.006),qp(18)},kill:(n,t,e)=>{sn.kill(n,t,e,Yt),n.me&&(Ac=0,De.i.fire=!1,De.adsT=!1)},heal:()=>sn.toast("+70 salute","ok"),go:()=>sn.go(),shake:n=>{nn=Math.min(1.2,nn+n)},recoil:n=>{let t=n.recoil*(1-Yt.me.ads*.35)*(Yt.me.crouch>.5?.8:1);za+=t*.0135,Ic+=(Math.random()-.5)*t*.008,nn=Math.min(1,nn+n.recoil*.025)},end:n=>F1(n)};et.play=async()=>{if(et.mode!=="carico"){et.mode="carico",Na(),et.applyAudio(),et.full(),ni.loading("Si prepara la baruffa\u2026",.1),await Tc();try{await et.setMap(Y.opt.map),ni.loading("Si prepara la baruffa\u2026",.4),await Tc(),wn.clear(),Gi.root.visible=!1,Yt&&Yt.dispose(),fi?.dispose();let n=as(Y.look),t=Ql();Yt=et.G=new xc({M:et.M,scene:Ni,fx:wn,opt:{...Y.opt},look:n,items:t,name:Y.name,on:U1}),Yt.assist=Y.set.assist;let e=Yt.fighters.length,i=0;for(let s of Yt.build())ni.loading("Arrivano gli sfidanti\u2026",.4+.5*++i/e),await Tc();fi=et.vm=new Oa(n,Yt.me.items),fi.scene.environment=et.M.env,fi.scene.environmentIntensity=.6,await Tc(),sn.start(Yt),ni.hide(),De.start(),Ua(!1),za=Ic=nn=0,et.mode="gioco",et.paused=!1;for(let s of Yt.fighters)s.rig.root.visible=!0;ge.clearViewOffset(),ii.compile(Ni,ge)}catch(n){console.error(n),et.mode="menu",Gi.root.visible=!0,ni.fail("La partita non \xE8 partita. Controlla la connessione e riprova.")}}};function F1(n){De.stop();let t=Yt.me,e=n.indexOf(t)+1,i=vn[Y.opt.diff],s=n.length,r=Yt.teams?Yt.winner===0?"win":Yt.winner===1?"lose":"draw":null,a=r?r==="win":e===1,o=r?{win:150,draw:80,lose:15}[r]:e===1?150:e===2?90:e===3?50:15,l=Math.min(1,(s-1)/5),c=Math.round((t.kills*18+t.heads*6+o*l)*i.m),h=Math.round((t.kills*18+o*l+30)*i.m),d=Pa();Y.coins+=c,Y.xp+=h;let u=Pa(),f=0;for(let v=d.l+1;v<=u.l;v++)f+=100+v*20;Y.coins+=f;let p=Y.stats;p.k+=t.kills,p.d+=t.deaths,p.games++,a&&p.win++,p.best=Math.max(p.best,t.best);for(let v of t.items)v.k&&(v.it.k=(v.it.k||0)+v.k);ie(!0),St((r?r!=="lose":e<=3)?"win":"lose",null,.7),et.res={rank:n,pos:e,outcome:r,score:r&&[Yt.score(0),Yt.score(1)],coins:c,xp:h,lvl:f,l0:d,l1:u,bonus:Math.round(o*l)},et.endT=1.6,sn.end(e,r)}et.rearm=(n,t)=>{let e=Yt.me;e.items[t]={it:n,s:ss(n),ammo:ss(n).mag||0},fi.dispose(),fi=et.vm=new Oa(e.look,e.items),fi.scene.environment=et.M.env,fi.scene.environmentIntensity=.6,e.cur=t<3?t:e.cur,e.raise=1,e.reloadT=0,e.next=0};et.podium=()=>{let n=Yt;et.mode="podio",sn.stop(),wn.clear(),n.proj.forEach(s=>{s.o&&n.root.remove(s.o)}),n.proj=[],n.zones=[];let t=Tr[et.M.id],e=Math.sin(t.yaw),i=Math.cos(t.yaw);n.fighters.forEach(s=>{s.rig.root.visible=!1}),n.medkits.forEach(s=>s.o.visible=!1),et.pod=(n.teams&&n.winner>=0?n.rank.filter(s=>s.team===n.winner):n.rank).slice(0,3).map((s,r)=>{let a=[0,.98,-.98][r],o=[0,-.35,-.35][r];return s.rig.root.visible=!0,s.rig.mat.u.uGone.value=0,s.rig.mat.u.uFlash.value=0,s.rig.mat.u.uIce.value=0,s.rig.mat.u.uTint.value.setRGB(1.12,1.06,1),s.wm.forEach(l=>l.visible=!1),s.rig.root.position.set(t.p[0]+a*i+o*e,t.p[1],t.p[2]-a*e+o*i),s.rig.root.rotation.y=t.yaw-a*.12,s.dead=0,{f:s,e:r?[s.look.emote==="inchino"?"braccia":s.look.emote||"saluto","braccia"][0]:"vittoria"}}),ni.result(et.res,n)};et.menu=async()=>{sn.stop(),De.stop(),et.mode="menu",et.paused=!1,Yt&&(Yt.dispose(),Yt=et.G=null),fi?.dispose(),fi=null,wn.clear(),Gi.root.visible=!0,Gi.look(),Gi.hold(),await et.setMap(Y.opt.map),ni.home(),Ua(!0)};et.pause=n=>{et.mode!=="gioco"||Yt.phase==="fine"||(et.paused=n,n?(De.stop(),ni.pause()):(ni.hide(),De.start()))};De.onPause=()=>{et.paused||et.pause(!0)};De.onTab=n=>sn.board(n);document.addEventListener("visibilitychange",()=>{document.hidden&&(et.mode==="gioco"&&et.pause(!0),ie(!0))});var Rc=new k,Ec=new k,Kp=n=>Math.atan2(Math.sin(n),Math.cos(n));function O1(n,t){let e=Yt.me;e.onT=null;let i=e.dir(Rc),s=Yt.world.ray(e.x,e.y+e.eye,e.z,i.x,i.y,i.z,90),r=Yt.rayFighters(e.x,e.y+e.eye,e.z,i,s,e,.06);if(r&&!Yt.smoked(e,r)&&(e.onT=r),!Y.set.assist||!De.touch)return 1;let a=null,o=.13;for(let l of Yt.fighters){if(!Yt.foe(e,l)||!l.alive)continue;let c=l.x-e.x,h=l.z-e.z,d=Math.hypot(c,h);if(d>45||d<1)continue;let u=Kp(Math.atan2(c,h)-e.yaw),f=Math.atan2(l.y+1.2-e.y-e.eye,d)-e.pitch,p=Math.hypot(u,f*.8),v=Math.min(o,.045+1.1/d);p<v&&Yt.world.los({x:e.x,y:e.y+e.eye,z:e.z},{x:l.x,y:l.y+1.2,z:l.z})&&!Yt.smoked(e,l)&&(o=p,a={a:u,ay:f,f:l,D:d})}if(!a)return 1;if(e.w.s.slot<2&&(t||De.i.fire||Math.hypot(e.vx,e.vz)>1)){let l=(De.i.fire?3.4:1.7)*n,c=Math.min(.04,.28/a.D);Math.abs(a.a)>c&&(e.yaw+=(a.a-Math.sign(a.a)*c)*l),Math.abs(a.ay)>.5/a.D&&(e.pitch+=(a.ay-Math.sign(a.ay)*.5/a.D)*l*.7)}return .62}function z1(n){let t=Yt.me,e=t.w.s,i=De.poll(t);if(Ns.x=Ns.y=0,t.alive){let s=De.look.x||De.look.y,r=O1(n,s),a=1+(e.zoom-1)*t.ads;ku=Y.set.sens*r*(1-t.ads*(1-Y.set.adsSens))/Math.pow(a,.75),Ns.x=De.look.x*ku,Ns.y=De.look.y*ku*(Y.set.invert?-1:1),t.yaw=Kp(t.yaw-Ns.x),t.pitch=Vu(t.pitch-Ns.y,-1.5,1.5);let o=1-Math.exp(-n*26);if(t.pitch=Math.min(1.5,t.pitch+za*o),t.yaw+=Ic*o,et.rb=(et.rb||0)+za*o*.55,za*=1-o,Ic*=1-o,!i.fire){let l=Math.min(et.rb,et.rb*n*9+4e-4);t.pitch-=l,et.rb=Math.max(0,et.rb-l)}if(Y.set.autofire&&De.touch&&t.onT&&t.onT.protect<=0){let l=Math.hypot(t.onT.x-t.x,t.onT.z-t.z);(e.slot!==2||l<e.reach)&&(i.fire=!0)}}return De.look.x=De.look.y=0,Yt.tick(n,i),De.done(),i}function B1(n){let t=Yt.me;if(t.alive){let o=Rc.set(t.x,t.y+t.eye,t.z);et.cy=et.cy===void 0||Math.abs(et.cy-o.y)>1.2?o.y:et.cy+(o.y-et.cy)*(1-Math.exp(-n*(t.ground?22:60))),ge.position.set(o.x,et.cy,o.z),ge.rotation.order="YXZ";let l=Ti.value*38,c=nn*nn*.035;ge.rotation.set(t.pitch+Math.sin(l)*c,t.yaw+Math.PI+Math.cos(l*1.13)*c,t.crouch*-.035+Math.sin(l*.7)*c)}else{Ac+=n;let o=t.killer,l=o?Math.atan2(o.x-t.x,o.z-t.z):t.yaw,c=Math.min(3.4,1+Ac*3),h=Ec.set(-Math.sin(l),.62,-Math.cos(l)).normalize(),d=Math.min(c,Yt.world.ray(t.x,t.y+1,t.z,h.x,h.y,h.z,c+.3)-.3);Rc.set(t.x,t.y+1,t.z).addScaledVector(h,Math.max(.3,d)),ge.position.lerp(Rc,1-Math.exp(-n*8));let u=o&&o.alive&&Ac>.5?o:t;Ec.set(u.x,u.y+1,u.z),et.lt||=Ec.clone(),et.lt.lerp(Ec,1-Math.exp(-n*6)),ge.up.set(0,1,0),ge.lookAt(et.lt),et.cy=void 0}t.alive&&(et.lt=null),nn=Math.max(0,nn-n*2.6);let e=t.alive?t.ads*t.ads*(3-2*t.ads):0,i=1+(t.w.s.zoom-1||0)*e,s=2*Math.atan(Math.tan(Y.set.fov*Math.PI/360)/Gn),r=Vu(s,.8,1.35),a=t.slideT>0?1.05:1;et.sl=(et.sl||1)+(a-(et.sl||1))*(1-Math.exp(-n*8)),ge.fov=2*Math.atan(Math.tan(r/2)*et.sl/i)*180/Math.PI,ge.aspect=Gn,ge.updateProjectionMatrix(),ge.updateMatrixWorld()}var Xp=performance.now(),ls=0,Ar=0,Yp=0,$p=0,Zp=new wt(1,1,1);function jp(n){requestAnimationFrame(jp);let t=(n-Xp)/1e3;Xp=n;let e=Math.min(.05,t);!et.M||et.mode==="carico"||et.frame(e,t)}et.frame=(n,t=n)=>{if(innerWidth<innerHeight&&De.touch&&et.mode==="gioco"&&!et.paused&&et.pause(!0),Ti.value+=n,et.M.wx.update?.(),ii.info.reset(),et.mode==="gioco"){if(!et.paused){let s=n>.026?2:1;for(let a=0;a<s;a++)z1(n/s);B1(n),Tu(ge.position.x,ge.position.z,Yt.me.yaw),Wp.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),Gp.setFromProjectionMatrix(Wp),Yt.animate(n,ge.position,Gp),wn.update(n);let r=Yt.me;if((Yp-=n)<0&&(Yp=.18,_r(et.M,r.x,r.y+1.3,r.z,Zp)),r.alive&&fi.update(r,n,Ns,Zp),sn.update(n,Yt,ge),Yt.phase==="fine"&&(et.endT-=n)<0){et.podium();return}}ii.clear(),ii.render(Ni,ge);let e=Yt.me,i=e.alive&&e.w.s.scoped&&e.ads>.82;e.alive&&!i&&(fi.cam.aspect=Gn,fi.cam.fov=Vu(56*1.6/Math.max(Gn,1.2),44,62),fi.cam.updateProjectionMatrix(),ii.clearDepth(),ii.render(fi.scene,fi.cam))}else if(et.mode==="podio"){for(let{f:e,e:i}of et.pod)e.rig.update({vx:0,vz:0,vy:0,ground:!0,menu:!0,pitch:0,raise:1,emote:i},n);if(Math.random()<n*14){let e=Tr[et.M.id].p;wn.add(e[0]+(Math.random()-.5)*5,e[1]+3.6,e[2]+(Math.random()-.5)*3,0,-1.2,0,.1,3.2,["#ffb627","#e5383b","#5fc9e8","#fff3dc"][Math.floor(Math.random()*4)],{t:2,spin:5})}wn.shadows(et.pod.map(e=>e.f.rig.root.position),et.M.world),wn.update(n),k1(),ii.clear(),ii.render(Ni,ge)}else if(Gi.off=ni.off(),Gi.update(n,ge,et.M,Gn),wn.shadows(Gi.mode==="char"?[Gi.root.position]:[],et.M.world),wn.update(n),et.thumbs.tick(),ii.clear(),ii.render(Ni,ge),($p-=n)<0){$p=1;let e=Ap();ni.tick(e)}if(Y.set.quality==="auto"&&et.mode==="gioco"&&!et.paused&&t<.2){if(ls+=t,Ar++,ls>2.5){let e=Ar/ls;et.fps=e,ls=Ar=0,e<44&&Ds>.5?(Ds=Math.max(.5,Ds-.13),Rr()):e>57&&Ds<1&&!et.hold&&(Ds=Math.min(1,Ds+.06),Rr(),et.hold=!0,setTimeout(()=>et.hold=!1,15e3))}}else et.mode==="gioco"&&(ls+=t,Ar++,ls>1&&(et.fps=Ar/ls,ls=Ar=0))};function k1(){let n=Tr[et.M.id],t=6.6,e=Math.sin(n.yaw),i=Math.cos(n.yaw);ge.position.set(n.p[0]+e*t,n.p[1]+1.35,n.p[2]+i*t),ge.up.set(0,1,0),ge.lookAt(n.p[0],n.p[1]+1,n.p[2]),ge.fov=34,ge.aspect=Gn,ge.setViewOffset(1e3,1e3/Gn,ni.off()*1e3,0,1e3,1e3/Gn),ge.updateProjectionMatrix()}var sn=et.hud=new Sc(et),ni=et.ui=new wc(et);(async()=>{try{Rr(),ni.loading("Affilo i bastoncini di zucchero\u2026",.08);let n=.1,t=()=>ni.loading(null,n+=.28);await Promise.all([wa("chars").then(t),wa("weapons").then(t),et.setMap(Y.opt.map).then(t),document.fonts.ready]),Gi.look(),Gi.hold(),et.mode="menu",ni.home(),ni.offerInstall(),requestAnimationFrame(jp);let e=()=>{Na(),et.applyAudio(),et.mode==="menu"&&Ua(!0)};addEventListener("pointerup",e,{once:!0}),addEventListener("keydown",e,{once:!0})}catch(n){console.error(n),ni.fail("Caricamento non riuscito. Controlla la connessione e ricarica la pagina.")}})();addEventListener("pointerdown",()=>Na());
/*! For license information please see game.js.LEGAL.txt */
