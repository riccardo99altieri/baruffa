var s0=Object.defineProperty;var r0=(n,t)=>{for(var e in t)s0(n,e,{get:t[e],enumerable:!0})};var pe={"arena.bin":"523e473d","arena.json":"72c392c9","borgo.bin":"401c6e2f","borgo.json":"eef66d10","caserma.bin":"413b3503","caserma.json":"e7a13eb8","chars.bin":"ad3a7ad0","chars.json":"65a9c366","fabbrica.bin":"f4f04b06","fabbrica.json":"1f15629d","lido.bin":"f9bedfa9","lido.json":"625af92d","porto.bin":"9662a53a","porto.json":"5a0cea25","prev-arena.webp":"a4b08f21","prev-borgo.webp":"0de471fe","prev-caserma.webp":"2c2ee31c","prev-fabbrica.webp":"b3421493","prev-lido.webp":"c1abd857","prev-porto.webp":"12b41da1","prev-rocca.webp":"631f4466","prev-serra.webp":"29034dbd","prev-villa.webp":"cea8c551","rocca.bin":"c8b5196c","rocca.json":"a364d52a","serra.bin":"c01b83fa","serra.json":"3f227ac9","villa.bin":"8d919e25","villa.json":"34ab72c3","weapons.bin":"6e0bdd87","weapons.json":"30d0d8aa"};var Ef=0,Xh=1,Tf=2;var Ca=1,Af=2,Tr=3,fs=0,je=1,Ti=2,Ns=0,ps=1,Ds=2,$h=3,Yh=4,Cf=5;var Fs=100,Rf=101,If=102,Pf=103,Lf=104,Nf=200,Df=201,Ff=202,Uf=203,Zh=204,Jh=205,zf=206,Of=207,kf=208,Bf=209,Hf=210,Vf=211,Gf=212,Wf=213,qf=214,qo=0,Xo=1,$o=2,dr=3,Yo=4,Zo=5,Jo=6,Ko=7,Kh=0,Xf=1,$f=2,Sn=0,jh=1,Qh=2,tu=3,Ra=4,eu=5,iu=6,nu=7,Uh="attached",Yf="detached",su=300,$n=301,ms=302,Ia=303,Pa=304,fr=1e3,vn=1001,jo=1002,Fe=1003,yl=1004;var ru=1005;var ri=1006,Zf=1007;var Us=1008;var Ai=1009,au=1010,ou=1011,Ar=1012,_l=1013,ln=1014,Ci=1015,cn=1016,bl=1017,Ml=1018,zs=1020,lu=35902,cu=35899,hu=1021,uu=1022,Xi=1023,_n=1026,wn=1027,Sl=1028,wl=1029,gs=1030,El=1031;var Tl=1033,La=33776,Na=33777,Da=33778,Fa=33779,Al=35840,Cl=35841,Rl=35842,Il=35843,Pl=36196,Ll=37492,Nl=37496,Dl=37488,Fl=37489,Ua=37490,Ul=37491,zl=37808,Ol=37809,kl=37810,Bl=37811,Hl=37812,Vl=37813,Gl=37814,Wl=37815,ql=37816,Xl=37817,$l=37818,Yl=37819,Zl=37820,Jl=37821,Kl=36492,jl=36494,Ql=36495,tc=36283,ec=36284,za=36285,ic=36286;var sa=2300,Qo=2301,Vo=2302,zh=2303,Oh=2400,kh=2401,Bh=2402;var Jf=3200;var nc=0,Kf=1,hn="",si="srgb",ra="srgb-linear",aa="linear",be="srgb";var Go=7680;var jf=519,Qf=512,tp=513,ep=514,du=515,ip=516,np=517,fu=518,pu=519,sp=35044;var mu="300 es",qi=2e3,pr=2001;function o0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var l0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(l0.Float16Array=Float16Array);function c0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rp(){let n=mr("canvas");return n.style.display="block",n}var Hd={},gr=null;function gu(...n){let t="THREE."+n.shift();gr?gr("log",t,...n):console.log(t,...n)}function ap(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Bt(...n){n=ap(n);let t="THREE."+n.shift();if(gr)gr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=ap(n);let t="THREE."+n.shift();if(gr)gr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function yn(...n){let t=n.join(" ");t in Hd||(Hd[t]=!0,Bt(...n))}function op(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var lp={[qo]:qo,[$o]:Jo,[Yo]:Yo,[dr]:Zo,[Xo]:Xo,[Jo]:$o,[Ko]:Ko,[Zo]:dr},bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vd=1234567,ia=Math.PI/180,xr=180/Math.PI;function Os(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[n&255]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function le(n,t,e){return Math.max(t,Math.min(e,n))}function xu(n,t){return(n%t+t)%t}function h0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function u0(n,t,e){return n!==t?(e-n)/(t-n):0}function na(n,t,e){return(1-e)*n+e*t}function d0(n,t,e,i){return na(n,t,1-Math.exp(-e*i))}function f0(n,t=1){return t-Math.abs(xu(n,t*2)-t)}function p0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function m0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function g0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function x0(n,t){return n+Math.random()*(t-n)}function v0(n){return n*(.5-Math.random())}function y0(n){n!==void 0&&(Vd=n);let t=Vd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _0(n){return n*ia}function b0(n){return n*xr}function M0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function S0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Oa(n){return Math.pow(2,Math.floor(Math.log2(n)))}function w0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),d=a((t+i)/2),p=r((t-i)/2),h=a((t-i)/2),u=r((i-t)/2),f=a((i-t)/2);switch(s){case"XYX":n.set(o*d,l*p,l*h,o*c);break;case"YZY":n.set(l*h,o*d,l*p,o*c);break;case"ZXZ":n.set(l*p,l*h,o*d,o*c);break;case"XZX":n.set(o*d,l*f,l*u,o*c);break;case"YXY":n.set(l*u,o*d,l*f,o*c);break;case"ZYZ":n.set(l*f,l*u,o*d,o*c);break;default:Bt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function hp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=vu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ks={DEG2RAD:ia,RAD2DEG:xr,generateUUID:Os,clamp:le,euclideanModulo:xu,mapLinear:h0,inverseLerp:u0,lerp:na,damp:d0,pingpong:f0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:x0,randFloatSpread:v0,seededRandom:y0,degToRad:_0,radToDeg:b0,isPowerOfTwo:M0,ceilPowerOfTwo:S0,floorPowerOfTwo:Oa,setQuaternionFromProperEuler:w0,normalize:hp,denormalize:cp},ie=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],d=i[s+2],p=i[s+3],h=r[a+0],u=r[a+1],f=r[a+2],x=r[a+3];if(p!==x||l!==h||c!==u||d!==f){let m=l*h+c*u+d*f+p*x;m<0&&(h=-h,u=-u,f=-f,x=-x,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+h*o,c=c*g+u*o,d=d*g+f*o,p=p*g+x*o}else{l=l*g+h*o,c=c*g+u*o,d=d*g+f*o,p=p*g+x*o;let y=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=y,c*=y,d*=y,p*=y}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],d=i[s+3],p=r[a],h=r[a+1],u=r[a+2],f=r[a+3];return t[e]=o*f+d*p+l*u-c*h,t[e+1]=l*f+d*h+c*p-o*u,t[e+2]=c*f+d*u+o*h-l*p,t[e+3]=d*f-o*p-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(s/2),p=o(r/2),h=l(i/2),u=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=h*d*p+c*u*f,this._y=c*u*p-h*d*f,this._z=c*d*f+h*u*p,this._w=c*d*p-h*u*f;break;case"YXZ":this._x=h*d*p+c*u*f,this._y=c*u*p-h*d*f,this._z=c*d*f-h*u*p,this._w=c*d*p+h*u*f;break;case"ZXY":this._x=h*d*p-c*u*f,this._y=c*u*p+h*d*f,this._z=c*d*f+h*u*p,this._w=c*d*p-h*u*f;break;case"ZYX":this._x=h*d*p-c*u*f,this._y=c*u*p+h*d*f,this._z=c*d*f-h*u*p,this._w=c*d*p+h*u*f;break;case"YZX":this._x=h*d*p+c*u*f,this._y=c*u*p+h*d*f,this._z=c*d*f-h*u*p,this._w=c*d*p-h*u*f;break;case"XZY":this._x=h*d*p-c*u*f,this._y=c*u*p-h*d*f,this._z=c*d*f+h*u*p,this._w=c*d*p+h*u*f;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],p=e[10],h=i+o+p;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>p){let u=2*Math.sqrt(1+i-o-p);this._w=(d-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-i-p);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+d)/u}else{let u=2*Math.sqrt(1+p-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-i*c,this._z=r*d+a*c+i*l-s*o,this._w=a*d-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),d=2*(o*e-r*s),p=2*(r*i-a*e);return this.x=e+l*c+a*p-o*d,this.y=i+l*d+o*c-r*p,this.z=s+l*p+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dh.copy(this).projectOnVector(t),this.sub(dh)}reflect(t){return this.sub(dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new H,Gd=new Je,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],p=i[7],h=i[2],u=i[5],f=i[8],x=s[0],m=s[3],g=s[6],y=s[1],M=s[4],b=s[7],A=s[2],E=s[5],v=s[8];return r[0]=a*x+o*y+l*A,r[3]=a*m+o*M+l*E,r[6]=a*g+o*b+l*v,r[1]=c*x+d*y+p*A,r[4]=c*m+d*M+p*E,r[7]=c*g+d*b+p*v,r[2]=h*x+u*y+f*A,r[5]=h*m+u*M+f*E,r[8]=h*g+u*b+f*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-i*r*d+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=d*a-o*c,h=o*l-d*r,u=c*r-a*l,f=e*p+i*h+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return t[0]=p*x,t[1]=(s*c-d*i)*x,t[2]=(o*i-s*a)*x,t[3]=h*x,t[4]=(d*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fh.makeScale(t,e)),this}rotate(t){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fh.makeRotation(-t)),this}translate(t,e){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fh=new Zt,Wd=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qd=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E0(){let n={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hn?aa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ra]:{primaries:t,whitePoint:i,transfer:aa,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:i,transfer:be,toXYZ:Wd,fromXYZ:qd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),n}var ue=E0();function Hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Js,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Js===void 0&&(Js=mr("canvas")),Js.width=t.width,Js.height=t.height;let s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hn(e[i]/255)*255):e[i]=Hn(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},T0=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ph(s[a].image)):r.push(ph(s[a]))}else r=ph(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var A0=0,mh=new H,Mi=class n extends bn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=vn,s=vn,r=ri,a=Us,o=Xi,l=Ai,c=n.DEFAULT_ANISOTROPY,d=hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Os(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fr:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fr:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=su;Mi.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],d=l[4],p=l[8],h=l[1],u=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(d-h)<.01&&Math.abs(p-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(p+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(u+1)/2,A=(g+1)/2,E=(d+h)/4,v=(p+x)/4,T=(f+m)/4;return M>b&&M>A?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=v/i):b>A?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=E/s,r=T/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=v/r,s=T/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-f)*(m-f)+(p-x)*(p-x)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(m-f)/y,this.y=(p-x)/y,this.z=(h-d)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends bn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends el{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},oa=class extends Mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Yt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,d,p,h,u,f,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,d,p,h,u,f,x,m)}set(t,e,i,s,r,a,o,l,c,d,p,h,u,f,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=p,g[14]=h,g[3]=u,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ks.setFromMatrixColumn(t,0).length(),r=1/Ks.setFromMatrixColumn(t,1).length(),a=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let h=a*d,u=a*p,f=o*d,x=o*p;e[0]=l*d,e[4]=-l*p,e[8]=c,e[1]=u+f*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=f+u*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*d,u=l*p,f=c*d,x=c*p;e[0]=h+x*o,e[4]=f*o-u,e[8]=a*c,e[1]=a*p,e[5]=a*d,e[9]=-o,e[2]=u*o-f,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*d,u=l*p,f=c*d,x=c*p;e[0]=h-x*o,e[4]=-a*p,e[8]=f+u*o,e[1]=u+f*o,e[5]=a*d,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*d,u=a*p,f=o*d,x=o*p;e[0]=l*d,e[4]=f*c-u,e[8]=h*c+x,e[1]=l*p,e[5]=x*c+h,e[9]=u*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,u=a*c,f=o*l,x=o*c;e[0]=l*d,e[4]=x-h*p,e[8]=f*p+u,e[1]=p,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=u*p+f,e[10]=h-x*p}else if(t.order==="XZY"){let h=a*l,u=a*c,f=o*l,x=o*c;e[0]=l*d,e[4]=-p,e[8]=c*d,e[1]=h*p+x,e[5]=a*d,e[9]=u*p-f,e[2]=f*p-u,e[6]=o*d,e[10]=x*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C0,t,R0)}lookAt(t,e,i){let s=this.elements;return Ni.subVectors(t,e),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),ss.crossVectors(i,Ni),ss.lengthSq()===0&&(Math.abs(i.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),ss.crossVectors(i,Ni)),ss.normalize(),fo.crossVectors(Ni,ss),s[0]=ss.x,s[4]=fo.x,s[8]=Ni.x,s[1]=ss.y,s[5]=fo.y,s[9]=Ni.y,s[2]=ss.z,s[6]=fo.z,s[10]=Ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],p=i[5],h=i[9],u=i[13],f=i[2],x=i[6],m=i[10],g=i[14],y=i[3],M=i[7],b=i[11],A=i[15],E=s[0],v=s[4],T=s[8],L=s[12],C=s[1],D=s[5],O=s[9],P=s[13],k=s[2],X=s[6],J=s[10],U=s[14],N=s[3],z=s[7],Z=s[11],st=s[15];return r[0]=a*E+o*C+l*k+c*N,r[4]=a*v+o*D+l*X+c*z,r[8]=a*T+o*O+l*J+c*Z,r[12]=a*L+o*P+l*U+c*st,r[1]=d*E+p*C+h*k+u*N,r[5]=d*v+p*D+h*X+u*z,r[9]=d*T+p*O+h*J+u*Z,r[13]=d*L+p*P+h*U+u*st,r[2]=f*E+x*C+m*k+g*N,r[6]=f*v+x*D+m*X+g*z,r[10]=f*T+x*O+m*J+g*Z,r[14]=f*L+x*P+m*U+g*st,r[3]=y*E+M*C+b*k+A*N,r[7]=y*v+M*D+b*X+A*z,r[11]=y*T+M*O+b*J+A*Z,r[15]=y*L+M*P+b*U+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],p=t[6],h=t[10],u=t[14],f=t[3],x=t[7],m=t[11],g=t[15],y=l*u-c*h,M=o*u-c*p,b=o*h-l*p,A=a*u-c*d,E=a*h-l*d,v=a*p-o*d;return e*(x*y-m*M+g*b)-i*(f*y-m*A+g*E)+s*(f*M-x*A+g*v)-r*(f*b-x*E+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-i*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=t[9],h=t[10],u=t[11],f=t[12],x=t[13],m=t[14],g=t[15],y=e*o-i*a,M=e*l-s*a,b=e*c-r*a,A=i*l-s*o,E=i*c-r*o,v=s*c-r*l,T=d*x-p*f,L=d*m-h*f,C=d*g-u*f,D=p*m-h*x,O=p*g-u*x,P=h*g-u*m,k=y*P-M*O+b*D+A*C-E*L+v*T;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/k;return t[0]=(o*P-l*O+c*D)*X,t[1]=(s*O-i*P-r*D)*X,t[2]=(x*v-m*E+g*A)*X,t[3]=(h*E-p*v-u*A)*X,t[4]=(l*C-a*P-c*L)*X,t[5]=(e*P-s*C+r*L)*X,t[6]=(m*b-f*v-g*M)*X,t[7]=(d*v-h*b+u*M)*X,t[8]=(a*O-o*C+c*T)*X,t[9]=(i*C-e*O-r*T)*X,t[10]=(f*E-x*b+g*y)*X,t[11]=(p*b-d*E-u*y)*X,t[12]=(o*L-a*D-l*T)*X,t[13]=(e*D-i*L+s*T)*X,t[14]=(x*M-f*A-m*y)*X,t[15]=(d*A-p*M+h*y)*X,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+i,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,p=o+o,h=r*c,u=r*d,f=r*p,x=a*d,m=a*p,g=o*p,y=l*c,M=l*d,b=l*p,A=i.x,E=i.y,v=i.z;return s[0]=(1-(x+g))*A,s[1]=(u+b)*A,s[2]=(f-M)*A,s[3]=0,s[4]=(u-b)*E,s[5]=(1-(h+g))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(f+M)*v,s[9]=(m-y)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ks.set(s[0],s[1],s[2]).length(),o=Ks.set(s[4],s[5],s[6]).length(),l=Ks.set(s[8],s[9],s[10]).length();r<0&&(a=-a),en.copy(this);let c=1/a,d=1/o,p=1/l;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=d,en.elements[5]*=d,en.elements[6]*=d,en.elements[8]*=p,en.elements[9]*=p,en.elements[10]*=p,e.setFromRotationMatrix(en),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=qi,l=!1){let c=this.elements,d=2*r/(e-t),p=2*r/(i-s),h=(e+t)/(e-t),u=(i+s)/(i-s),f,x;if(l)f=r/(a-r),x=a*r/(a-r);else if(o===qi)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===pr)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=qi,l=!1){let c=this.elements,d=2/(e-t),p=2/(i-s),h=-(e+t)/(e-t),u=-(i+s)/(i-s),f,x;if(l)f=1/(a-r),x=a/(a-r);else if(o===qi)f=-2/(a-r),x=-(a+r)/(a-r);else if(o===pr)f=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ks=new H,en=new Yt,C0=new H(0,0,0),R0=new H(1,1,1),ss=new H,fo=new H,Ni=new H,Xd=new Yt,$d=new Je,Fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],p=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $d.setFromEuler(this),this.setFromQuaternion($d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I0=0,Yd=new H,js=new Je,Un=new Yt,po=new H,Yr=new H,P0=new H,L0=new Je,Zd=new H(1,0,0),Jd=new H(0,1,0),Kd=new H(0,0,1),jd={type:"added"},N0={type:"removed"},Qs={type:"childadded",child:null},gh={type:"childremoved",child:null},xh=!0,vh=!0,fi=class n extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new Fi,i=new Je,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Zt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=xh,this.matrixWorldAutoUpdate=vh,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(Zd,t)}rotateY(t){return this.rotateOnAxis(Jd,t)}rotateZ(t){return this.rotateOnAxis(Kd,t)}translateOnAxis(t,e){return Yd.copy(t).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zd,t)}translateY(t){return this.translateOnAxis(Jd,t)}translateZ(t){return this.translateOnAxis(Kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?po.copy(t):po.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Yr,po,this.up):Un.lookAt(po,Yr,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Un),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jd),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),gh.child=t,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jd),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,P0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,L0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),p=a(t.shapes),h=a(t.skeletons),u=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh=t}};fi.DEFAULT_UP=new H(0,1,0);var De=class extends fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=d.position.distanceTo(p.position),u=.02,f=.005;c.inputState.pinching&&h>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nn={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function yh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=xu(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yh(a,r,t+1/3),this.g=yh(a,r,t),this.b=yh(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=si){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let i=up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return ue.workingToColorSpace(di.copy(this),t),Math.round(le(di.r*255,0,255))*65536+Math.round(le(di.g*255,0,255))*256+Math.round(le(di.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(di.copy(this),e);let i=di.r,s=di.g,r=di.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=d<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=si){ue.workingToColorSpace(di.copy(this),t);let e=di.r,i=di.g,s=di.b;return t!==si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(nn),this.setHSL(nn.h+t,nn.s+e,nn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(nn),t.getHSL(Ts),nn.s===0&&(nn.h=Ts.h),Ts.s===0&&(Ts.h=nn.h);let i=na(nn.h,Ts.h,e),s=na(nn.s,Ts.s,e),r=na(nn.l,Ts.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Tt;Tt.NAMES=up;var ca=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},on=class extends fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},sn=new H,zn=new H,_h=new H,On=new H,tr=new H,er=new H,Qd=new H,bh=new H,Mh=new H,Sh=new H,wh=new xe,Eh=new xe,Th=new xe,ha=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),sn.subVectors(t,e),s.cross(sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){sn.subVectors(s,e),zn.subVectors(i,e),_h.subVectors(t,e);let a=sn.dot(sn),o=sn.dot(zn),l=sn.dot(_h),c=zn.dot(zn),d=zn.dot(_h),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let h=1/p,u=(c*l-o*d)*h,f=(a*d-o*l)*h;return r.set(1-u-f,f,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return wh.setScalar(0),Eh.setScalar(0),Th.setScalar(0),wh.fromBufferAttribute(t,e),Eh.fromBufferAttribute(t,i),Th.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(wh,r.x),a.addScaledVector(Eh,r.y),a.addScaledVector(Th,r.z),a}static isFrontFacing(t,e,i,s){return sn.subVectors(i,e),zn.subVectors(t,e),sn.cross(zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return sn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),sn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;tr.subVectors(s,i),er.subVectors(r,i),bh.subVectors(t,i);let l=tr.dot(bh),c=er.dot(bh);if(l<=0&&c<=0)return e.copy(i);Mh.subVectors(t,s);let d=tr.dot(Mh),p=er.dot(Mh);if(d>=0&&p<=d)return e.copy(s);let h=l*p-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(i).addScaledVector(tr,a);Sh.subVectors(t,r);let u=tr.dot(Sh),f=er.dot(Sh);if(f>=0&&u<=f)return e.copy(r);let x=u*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(er,o);let m=d*f-u*p;if(m<=0&&p-d>=0&&u-f>=0)return Qd.subVectors(r,s),o=(p-d)/(p-d+(u-f)),e.copy(s).addScaledVector(Qd,o);let g=1/(m+x+h);return a=x*g,o=h*g,e.copy(i).addScaledVector(tr,a).addScaledVector(er,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mo.copy(i.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zr),go.subVectors(this.max,Zr),ir.subVectors(t.a,Zr),nr.subVectors(t.b,Zr),sr.subVectors(t.c,Zr),!Ah(F0,ir,nr,sr,go)))return!1;rs.subVectors(nr,ir),as.subVectors(sr,nr),As.subVectors(ir,sr);let e=[0,-rs.z,rs.y,0,-as.z,as.y,0,-As.z,As.y,rs.z,0,-rs.x,as.z,0,-as.x,As.z,0,-As.x,-rs.y,rs.x,0,-as.y,as.x,0,-As.y,As.x,0];return Ah(e,ir,nr,sr,go)?(xo.crossVectors(rs,as),e=[xo.x,xo.y,xo.z],Ah(e,ir,nr,sr,go)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},kn=[new H,new H,new H,new H,new H,new H,new H,new H],rn=new H,mo=new wi,ir=new H,nr=new H,sr=new H,rs=new H,as=new H,As=new H,Zr=new H,go=new H,xo=new H,Cs=new H,F0=[1,0,0,0,1,0,0,0,1];function Ah(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Cs.fromArray(n,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),d=i.dot(Cs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var qe=new H,vo=new ie,U0=0,Ee=class extends bn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sp,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=t!==void 0?vu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hp(t,this.array)}};var ua=class extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var da=class extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ve=class extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},z0=new wi,Jr=new H,Ch=new H,pi=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):z0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ch.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(Ch)),this.expandByPoint(Jr.copy(t.center).sub(Ch))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},O0=0,Wi=new Yt,Rh=new fi,rr=new H,Di=new wi,Kr=new wi,gn=new H,yo=new H,_o=new H,ke=class n extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(o0(t)?da:ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wi.makeRotationFromQuaternion(t),this.applyMatrix4(Wi),this}rotateX(t){return Wi.makeRotationX(t),this.applyMatrix4(Wi),this}rotateY(t){return Wi.makeRotationY(t),this.applyMatrix4(Wi),this}rotateZ(t){return Wi.makeRotationZ(t),this.applyMatrix4(Wi),this}translate(t,e,i){return Wi.makeTranslation(t,e,i),this.applyMatrix4(Wi),this}scale(t,e,i){return Wi.makeScale(t,e,i),this.applyMatrix4(Wi),this}lookAt(t){return Rh.lookAt(t),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Di.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,Di.min),_o.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(Di.min,Kr.min),_o.addVectors(Di.max,Kr.max),Di.expandByPoint(yo),Di.expandByPoint(_o)):(Di.expandByPoint(Kr.min),Di.expandByPoint(Kr.max))}Di.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(gn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)gn.fromBufferAttribute(o,c),l&&(rr.fromBufferAttribute(t,c),gn.add(rr)),s=Math.max(s,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ee(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new H,l[L]=new H;let d=new H,p=new H,h=new H,u=new ie,f=new ie,x=new ie,m=new H,g=new H;function y(L,C,D){c[L]=c[C]=c[D]=1,d.fromBufferAttribute(i,L),p.fromBufferAttribute(i,C),h.fromBufferAttribute(i,D),u.fromBufferAttribute(r,L),f.fromBufferAttribute(r,C),x.fromBufferAttribute(r,D),p.sub(d),h.sub(d),f.sub(u),x.sub(u);let O=1/(f.x*x.y-x.x*f.y);isFinite(O)&&(m.copy(p).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(O),g.copy(h).multiplyScalar(f.x).addScaledVector(p,-x.x).multiplyScalar(O),o[L].add(m),o[C].add(m),o[D].add(m),l[L].add(g),l[C].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let L=0,C=M.length;L<C;++L){let D=M[L],O=D.start,P=D.count;for(let k=O,X=Math.min(t.count,O+P);k<X;k+=3)y(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new H,A=new H,E=new H,v=new H;function T(L){E.fromBufferAttribute(s,L),v.copy(E);let C=o[L];b.copy(C),b.sub(E.multiplyScalar(E.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),A.crossVectors(v,C);let O=A.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,O)}for(let L=0,C=i.count;L<C;++L)c[L]&&T(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,d=new H,p=new H;if(t)for(let h=0,u=t.count;h<u;h+=3){let f=t.getX(h+0),x=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,p=o.normalized,h=new c.constructor(l.length*d),u=0,f=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*d;for(let g=0;g<d;g++)h[f++]=c[u++]}return new Ee(h,d,p)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,p=c.length;d<p;d++){let h=c[d],u=t(h,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,h=c.length;p<h;p++){let u=c[p];d.push(u.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],p=r[c];for(let h=0,u=p.length;h<u;h++)d.push(p[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ih=new H,k0=new H,B0=new Zt,an=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ih.subVectors(i,e).cross(k0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||B0.getNormalMatrix(t),s=this.coplanarPoint(Ih).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},H0=0,Vn=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=ps,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zh,this.blendDst=Jh,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new an().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ie().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bn=new H,Ph=new H,bo=new H,Mo=new H,_r=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ph.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),Mo.copy(this.origin).sub(Ph);let r=t.distanceTo(e)*.5,a=-this.direction.dot(bo),o=Mo.dot(this.direction),l=-Mo.dot(bo),c=Mo.lengthSq(),d=Math.abs(1-a*a),p,h,u,f;if(d>0)if(p=a*l-o,h=a*o-l,f=r*d,p>=0)if(h>=-f)if(h<=f){let x=1/d;p*=x,h*=x,u=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=r,p=Math.max(0,-(a*h+o)),u=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(a*h+o)),u=-p*p+h*(h+2*l)+c;else h<=-f?(p=Math.max(0,-(-a*r+o)),h=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+h*(h+2*l)+c):h<=f?(p=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(p=Math.max(0,-(a*r+o)),h=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+h*(h+2*l)+c);else h=a>0?-r:r,p=Math.max(0,-(a*h+o)),u=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ph).addScaledVector(bo,h),u}intersectSphere(t,e){if(t.radius<0)return null;Bn.subVectors(t.center,this.origin);let i=Bn.dot(this.direction),s=Bn.dot(Bn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,a=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,a=(t.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-h.z)*p,l=(t.max.z-h.z)*p):(o=(t.max.z-h.z)*p,l=(t.min.z-h.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=t.x-a.x,h=t.y-a.y,u=t.z-a.z,f=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,y=i.y-a.y,M=i.z-a.z,b=Math.abs(l),A=Math.abs(c),E=Math.abs(d),v,T,L,C,D,O,P,k,X,J,U,N;if(b>=A&&b>=E?(L=l,O=p,X=f,N=g,l>=0?(v=c,T=d,C=h,D=u,P=x,k=m,J=y,U=M):(v=d,T=c,C=u,D=h,P=m,k=x,J=M,U=y)):A>=E?(L=c,O=h,X=x,N=y,c>=0?(v=d,T=l,C=u,D=p,P=m,k=f,J=M,U=g):(v=l,T=d,C=p,D=u,P=f,k=m,J=g,U=M)):(L=d,O=u,X=m,N=M,d>=0?(v=l,T=c,C=p,D=h,P=f,k=x,J=g,U=y):(v=c,T=l,C=h,D=p,P=x,k=f,J=y,U=g)),L===0)return null;let z=v/L,Z=T/L,st=1/L,ut=C-z*O,kt=D-Z*O,$=P-z*X,it=k-Z*X,ct=J-z*N,mt=U-Z*N,rt=ct*it-mt*$,Ht=ut*mt-kt*ct,ae=$*kt-it*ut;if(s){if(rt<0||Ht<0||ae<0)return null}else if((rt<0||Ht<0||ae<0)&&(rt>0||Ht>0||ae>0))return null;let Dt=rt+Ht+ae;if(Dt===0)return null;let de=st*(rt*O+Ht*X+ae*N);return(Dt>0?de<0:de>0)?null:this.at(de/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mi=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tf=new Yt,Rs=new _r,So=new pi,ef=new H,wo=new H,Eo=new H,To=new H,nf=new H,sf=new H,rf=new H,Ao=new ie,Co=new ie,Ro=new ie,Lh=new xe,Io=new xe,af=new H,Po=new H,re=class extends fi{constructor(t=new ke,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Io.setScalar(0);for(let c=0,d=a.length;c<d;c++){let p=l[c];p!==0&&(Lh.fromBufferAttribute(a[c],e),o?Io.addScaledVector(Lh,p):Io.addScaledVector(Lh.sub(i),p))}i.add(Io)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(So.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(So,ef)===null||Rs.origin.distanceToSquared(ef)>(t.far-t.near)**2))&&(tf.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(tf),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=h.length;f<x;f++){let m=h[f],g=a[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let b=y,A=M;b<A;b+=3){let E=o.getX(b),v=o.getX(b+1),T=o.getX(b+2);s=Lo(this,g,t,i,c,d,p,E,v,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=f,g=x;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);s=Lo(this,a,t,i,c,d,p,y,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=h.length;f<x;f++){let m=h[f],g=a[m.materialIndex],y=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let b=y,A=M;b<A;b+=3){let E=b,v=b+1,T=b+2;s=Lo(this,g,t,i,c,d,p,E,v,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=f,g=x;m<g;m+=3){let y=m,M=m+1,b=m+2;s=Lo(this,a,t,i,c,d,p,y,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function V0(n,t,e,i,s,r,a,o){let l;if(t.side===je?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===fs,o),l===null)return null;Po.copy(o),Po.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:n}}function Lo(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,wo),n.getVertexAttribute("position",l,Eo),n.getVertexAttribute("position",c,To);let d=V0(n,t,e,i,wo,Eo,To,af);if(d){let p=new H;ha.getBarycoord(af,wo,Eo,To,p),s&&(n.getVertexAttribute("uv",o,Ao),n.getVertexAttribute("uv",l,Co),n.getVertexAttribute("uv",c,Ro),d.uv=new ie().addScaledVector(Ao,p.x).addScaledVector(Co,p.y).addScaledVector(Ro,p.z)),r&&(n.getVertexAttribute("uv1",o,Ao),n.getVertexAttribute("uv1",l,Co),n.getVertexAttribute("uv1",c,Ro),d.uv1=new ie().addScaledVector(Ao,p.x).addScaledVector(Co,p.y).addScaledVector(Ro,p.z)),a&&(n.getVertexAttribute("normal",o,nf),n.getVertexAttribute("normal",l,sf),n.getVertexAttribute("normal",c,rf),d.normal=new H().addScaledVector(nf,p.x).addScaledVector(sf,p.y).addScaledVector(rf,p.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new H,materialIndex:0};ha.getNormal(wo,Eo,To,h.normal),d.face=h,d.barycoord=p}return d}var jr=new xe,of=new xe,lf=new xe,cf=new xe,Qr=new xe,No=new H,Nh=new pi,hf=new Yt,Dh=new _r,fa=class extends re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uh,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new wi),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,No),this.boundingSphere.expandByPoint(No)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nh.copy(this.boundingSphere),Nh.applyMatrix4(s),t.ray.intersectsSphere(Nh)!==!1&&(hf.copy(s).invert(),Dh.copy(t.ray).applyMatrix4(hf),!(this.boundingBox!==null&&Dh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Dh)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(Qr.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,Qr),i.x=Qr.x,i.y=Qr.y,i.z=Qr.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xe,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Yf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Bt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;of.fromBufferAttribute(s.attributes.skinIndex,t),lf.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(jr.copy(e),e.set(0,0,0,0)):(jr.set(e.x,e.y,e.z,1),e.set(0,0,0)),jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=lf.getComponent(r);if(a!==0){let o=of.getComponent(r);cf.copy(jr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(cf,a)}}return e.isVector4&&(e.w=jr.w),e.applyMatrix4(this.bindMatrixInverse)}},br=class extends fi{constructor(){super(),this.isBone=!0,this.type="Bone"}},Mr=class extends Mi{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Fe,d=Fe,p,h){super(null,a,o,l,c,d,s,r,p,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},uf=new Yt,G0=new Yt,pa=class n{constructor(t=[],e=[]){this.uuid=Os(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Bt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Yt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:G0;uf.multiplyMatrices(o,e[r]),uf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Mr(e,t,t,Xi,Ci);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(Bt("Skeleton: No bone found with UUID:",r),a=new br),this.bones.push(a),this.boneInverses.push(new Yt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Gn=class extends Ee{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new Yt,df=new Yt,Do=[],ff=new wi,W0=new Yt,ta=new re,ea=new pi,Ps=class extends re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,W0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ar),ff.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(ff)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ar),ea.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(ea)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),t.ray.intersectsSphere(ea)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),df.multiplyMatrices(i,ar),ta.matrixWorld=df,ta.raycast(t,Do);for(let a=0,o=Do.length;a<o;a++){let l=Do[a];l.instanceId=r,l.object=this,e.push(l)}Do.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mr(new Float32Array(s*this.count),s,this.count,Sl,Ci));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Is=new pi,q0=new ie(.5,.5),Fo=new H,Mn=class{constructor(t=new an,e=new an,i=new an,s=new an,r=new an,a=new an){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],p=r[5],h=r[6],u=r[7],f=r[8],x=r[9],m=r[10],g=r[11],y=r[12],M=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,u-d,g-f,A-y).normalize(),s[1].setComponents(c+a,u+d,g+f,A+y).normalize(),s[2].setComponents(c+o,u+p,g+x,A+M).normalize(),s[3].setComponents(c-o,u-p,g-x,A-M).normalize(),i)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,u-h,g-m,A-b).normalize();else if(s[4].setComponents(c-l,u-h,g-m,A-b).normalize(),e===qi)s[5].setComponents(c+l,u+h,g+m,A+b).normalize();else if(e===pr)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){Is.center.set(0,0,0);let e=q0.distanceTo(t.center);return Is.radius=.7071067811865476+e,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pf=new Yt,nl=class n{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Mn),i[s].setFromProjectionMatrix(pf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Mn),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var sl=class extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},mf=new Yt,Hh=new _r,Uo=new pi,zo=new H,ma=class extends fi{constructor(t=new ke,e=new sl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uo.copy(i.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;mf.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(mf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let f=h,x=u;f<x;f++){let m=c.getX(f);zo.fromBufferAttribute(p,m),gf(zo,m,l,s,t,e,this)}}else{let h=Math.max(0,a.start),u=Math.min(p.count,a.start+a.count);for(let f=h,x=u;f<x;f++)zo.fromBufferAttribute(p,f),gf(zo,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gf(n,t,e,i,s,r,a){let o=Hh.distanceSqToPoint(n);if(o<e){let l=new H;Hh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ga=class extends Mi{constructor(t=[],e=$n,i,s,r,a,o,l,c,d){super(t,e,i,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Wn=class extends Mi{constructor(t,e,i=ln,s,r,a,o=Fe,l=Fe,c,d=_n,p=1){if(d!==_n&&d!==wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:p};super(h,s,r,a,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},xa=class extends Wn{constructor(t,e=ln,i=$n,s,r,a=Fe,o=Fe,l,c=_n){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,e,i,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},va=class extends Mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ls=class n extends ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],p=[],h=0,u=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,s,a,2),f("x","z","y",1,-1,t,i,-e,s,a,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(p,2));function f(x,m,g,y,M,b,A,E,v,T,L){let C=b/v,D=A/T,O=b/2,P=A/2,k=E/2,X=v+1,J=T+1,U=0,N=0,z=new H;for(let Z=0;Z<J;Z++){let st=Z*D-P;for(let ut=0;ut<X;ut++){let kt=ut*C-O;z[x]=kt*y,z[m]=st*M,z[g]=k,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[g]=E>0?1:-1,d.push(z.x,z.y,z.z),p.push(ut/v),p.push(1-Z/T),U+=1}}for(let Z=0;Z<T;Z++)for(let st=0;st<v;st++){let ut=h+st+X*Z,kt=h+st+X*(Z+1),$=h+(st+1)+X*(Z+1),it=h+(st+1)+X*Z;l.push(ut,kt,it),l.push(kt,$,it),N+=6}o.addGroup(u,N,L),u+=N,h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var cs=class n extends ke{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new H,d=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=e;p++,h+=3){let u=i+p/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/t+1)/2,d.y=(a[h+1]/t+1)/2,l.push(d.x,d.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ya=class n extends ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],h=[],u=[],f=0,x=[],m=i/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Ve(p,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function y(){let b=new H,A=new H,E=0,v=(e-t)/i;for(let T=0;T<=r;T++){let L=[],C=T/r,D=C*(e-t)+t;for(let O=0;O<=s;O++){let P=O/s,k=P*l+o,X=Math.sin(k),J=Math.cos(k);A.x=D*X,A.y=-C*i+m,A.z=D*J,p.push(A.x,A.y,A.z),b.set(X,v,J).normalize(),h.push(b.x,b.y,b.z),u.push(P,1-C),L.push(f++)}x.push(L)}for(let T=0;T<s;T++)for(let L=0;L<r;L++){let C=x[L][T],D=x[L+1][T],O=x[L+1][T+1],P=x[L][T+1];(t>0||L!==0)&&(d.push(C,D,P),E+=3),(e>0||L!==r-1)&&(d.push(D,O,P),E+=3)}c.addGroup(g,E,0),g+=E}function M(b){let A=f,E=new ie,v=new H,T=0,L=b===!0?t:e,C=b===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,m*C,0),h.push(0,C,0),u.push(.5,.5),f++;let D=f;for(let O=0;O<=s;O++){let k=O/s*l+o,X=Math.cos(k),J=Math.sin(k);v.x=L*J,v.y=m*C,v.z=L*X,p.push(v.x,v.y,v.z),h.push(0,C,0),E.x=X*.5+.5,E.y=J*.5*C+.5,u.push(E.x,E.y),f++}for(let O=0;O<s;O++){let P=A+O,k=D+O;b===!0?d.push(k,k+1,P):d.push(k+1,k,P),T+=3}c.addGroup(g,T,b===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ui=class n extends ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,d=l+1,p=t/o,h=e/l,u=[],f=[],x=[],m=[];for(let g=0;g<d;g++){let y=g*h-a;for(let M=0;M<c;M++){let b=M*p-r;f.push(b,-y,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,b=y+c*(g+1),A=y+1+c*(g+1),E=y+1+c*g;u.push(M,b,E),u.push(b,A,E)}this.setIndex(u),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ls=class n extends ke{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,d=[],p=new H,h=new H,u=[],f=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],M=g/i,b=a+M*o,A=t*Math.cos(b),E=Math.sqrt(t*t-A*A),v=0;g===0&&a===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let L=T/e,C=s+L*r;p.x=-E*Math.cos(C),p.y=A,p.z=E*Math.sin(C),f.push(p.x,p.y,p.z),h.copy(p).normalize(),x.push(h.x,h.y,h.z),m.push(L+v,1-M),y.push(c++)}d.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let M=d[g][y+1],b=d[g][y],A=d[g+1][y],E=d[g+1][y+1];(g!==0||a>0)&&u.push(M,b,E),(g!==i-1||l<Math.PI)&&u.push(b,A,E)}this.setIndex(u),this.setAttribute("position",new Ve(f,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Bs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(xf(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(xf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function gi(n){let t={};for(let e=0;e<n.length;e++){let i=Bs(n[e]);for(let s in i)t[s]=i[s]}return t}function xf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function X0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function yu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var dp={clone:Bs,merge:gi},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bs(t.uniforms),this.uniformsGroups=X0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rl=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_a=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var al=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Oo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var hs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ll=class extends hs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kh:r=t,o=2*e-i;break;case Bh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case kh:a=t,l=2*i-e;break;case Bh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,u=this._weightNext,f=(i-e)/(s-e),x=f*f,m=x*f,g=-h*m+2*h*x-h*f,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*f+1,M=(-1-u)*m+(1.5+u)*x+.5*f,b=u*m-u*x;for(let A=0;A!==o;++A)r[A]=g*a[d+A]+y*a[c+A]+M*a[l+A]+b*a[p+A];return r}},cl=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(i-e)/(s-e),p=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*p+a[l+h]*d;return r}},hl=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ul=class extends hs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let f=(i-e)/(s-e),x=1-f;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*f;return r}let h=o*2,u=t-1;for(let f=0;f!==o;++f){let x=a[c+f],m=a[l+f],g=u*h+f*2,y=p[g],M=p[g+1],b=t*h+f*2,A=d[b],E=d[b+1],v=J0(i,e,y,A,s);r[f]=fp(v,x,M,E,m)}return r}};function fp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Z0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function J0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=fp(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Z0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Oo(t.settings)&&(i.settings={inTangents:or(t.settings.inTangents,Array),outTangents:or(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ul(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case zh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return zh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Oo(this.settings)&&(vf(this.settings.inTangents,t),vf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Oo(this.settings)&&(yf(this.settings.inTangents,t),yf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&c0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,h=p-i,u=p+i;for(let f=0;f!==i;++f){let x=e[p+f];if(x!==e[h+f]||x!==e[u+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*i,h=a*i;for(let u=0;u!==i;++u)e[h+u]=e[p+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function yf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Qo;var us=class extends zi{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=sa;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}};dl.prototype.ValueTypeName="color";var fl=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}};fl.prototype.ValueTypeName="number";var pl=class extends hs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},ba=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}};ba.prototype.ValueTypeName="quaternion";ba.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends zi{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=sa;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}};ml.prototype.ValueTypeName="vector";var Wo={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(_f(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!_f(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function _f(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var gl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,h=c.length;p<h;p+=2){let u=c[p],f=c[p+1];if(u.global&&(u.lastIndex=0),u.test(d))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pp=new gl,Sr=class{constructor(t){this.manager=t!==void 0?t:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=new WeakMap,xl=class extends Sr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Wo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=lr.get(a);p===void 0&&(p=[],lr.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=mr("img");function l(){d(),e&&e(this);let p=lr.get(this)||[];for(let h=0;h<p.length;h++){let u=p[h];u.onLoad&&u.onLoad(this)}lr.delete(this),r.manager.itemEnd(t)}function c(p){d(),s&&s(p),Wo.remove(`image:${t}`);let h=lr.get(this)||[];for(let u=0;u<h.length;u++){let f=h[u];f.onError&&f.onError(p)}lr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ma=class extends Sr{constructor(t){super(t)}load(t,e,i,s){let r=new Mi,a=new xl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},wr=class extends fi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qn=class extends wr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fh=new Yt,bf=new H,Mf=new H,Sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=Ai,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mn,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(bf),Mf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===pr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ko=new H,Bo=new Je,xn=new H,wa=class extends fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,Bo,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Bo,xn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ko,Bo,xn),xn.x===1&&xn.y===1&&xn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Bo,xn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},os=new H,Sf=new ie,wf=new ie,Xe=class extends wa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,Sf,wf),e.subVectors(wf,Sf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ia*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vh=class extends Sa{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0}},Ea=class extends wr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Vh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ta=class extends wa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gh=class extends Sa{constructor(){super(new Ta(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xn=class extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fi.DEFAULT_UP),this.updateMatrix(),this.target=new fi,this.shadow=new Gh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Aa=class extends ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var cr=-90,hr=1,Er=class extends fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(cr,hr,t,e);s.layers=this.layers,this.add(s);let r=new Xe(cr,hr,t,e);r.layers=this.layers,this.add(r);let a=new Xe(cr,hr,t,e);a.layers=this.layers,this.add(a);let o=new Xe(cr,hr,t,e);o.layers=this.layers,this.add(o);let l=new Xe(cr,hr,t,e);l.layers=this.layers,this.add(l);let c=new Xe(cr,hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(p,h,u),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},vl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _u="\\[\\]\\.:\\/",K0=new RegExp("["+_u+"]","g"),bu="[^"+_u+"]",j0="[^"+_u.replace("\\.","")+"]",Q0=/((?:WC+[\/:])*)/.source.replace("WC",bu),tg=/(WCOD+)?/.source.replace("WCOD",j0),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),ig=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),ng=new RegExp("^"+Q0+tg+eg+ig+"$"),sg=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],Wh=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(t){let e=ng.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(i)||Ho.includes(e.objectIndex)||Ho.includes(s)||Ho.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Wh;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p_=new Float32Array(1);var qh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Mu(n,t,e,i){let s=rg(i);switch(e){case hu:return n*t;case Sl:return n*t/s.components*s.byteLength;case wl:return n*t/s.components*s.byteLength;case gs:return n*t*2/s.components*s.byteLength;case El:return n*t*2/s.components*s.byteLength;case uu:return n*t*3/s.components*s.byteLength;case Xi:return n*t*4/s.components*s.byteLength;case Tl:return n*t*4/s.components*s.byteLength;case La:case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Da:case Fa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Il:return Math.max(n,16)*Math.max(t,8)/4;case Al:case Rl:return Math.max(n,8)*Math.max(t,8)/2;case Pl:case Ll:case Dl:case Fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Nl:case Ua:case Ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ol:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Kl:case jl:case Ql:return Math.ceil(n/4)*Math.ceil(t/4)*16;case tc:case ec:return Math.ceil(n/4)*Math.ceil(t/4)*8;case za:case ic:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rg(n){switch(n){case Ai:case au:return{byteLength:1,components:1};case Ar:case ou:case cn:return{byteLength:2,components:1};case bl:case Ml:return{byteLength:2,components:4};case ln:case _l:case Ci:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Up(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function og(n){let t=new WeakMap;function e(l,c){let d=l.array,p=l.usage,h=d.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,d,p),l.onUploadCallback();let f;if(d instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=n.HALF_FLOAT;else if(d instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=n.SHORT;else if(d instanceof Uint32Array)f=n.UNSIGNED_INT;else if(d instanceof Int32Array)f=n.INT;else if(d instanceof Int8Array)f=n.BYTE;else if(d instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,d){let p=c.array,h=c.updateRanges;if(n.bindBuffer(d,l),h.length===0)n.bufferSubData(d,0,p);else{h.sort(s);let u=0;for(let f=1;f<h.length;f++){let x=h[u],m=h[f];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++u,h[u]=m)}h.length=u+1;for(let f=0,x=h.length;f<x;f++){let m=h[f];n.bufferSubData(d,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:a,update:o}}var lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ug=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pg=`#define PI 3.141592653589793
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
} // validated`,Lg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yg=`#ifdef USE_GRADIENTMAP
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
}`,Zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qg=`#ifdef USE_ANISOTROPY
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
#endif`,t1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,s1=`PhysicalMaterial material;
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
#endif`,r1=`uniform sampler2D dfgLUT;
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
}`,a1=`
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
#endif`,o1=`#if defined( RE_IndirectDiffuse )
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,h1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,p1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,m1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,g1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x1=`#if defined( USE_POINTS_UV )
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
#endif`,v1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b1=`#if defined( USE_MORPHCOLORS )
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
#endif`,M1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S1=`#ifdef USE_MORPHTARGETS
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
#endif`,w1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I1=`#ifdef USE_NORMALMAP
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
#endif`,P1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,U1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,K1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lx=`uniform sampler2D t2D;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform float backgroundBlurriness;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,px=`#if DEPTH_PACKING == 3200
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
}`,mx=`#define DISTANCE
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
}`,gx=`#define DISTANCE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`uniform float scale;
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
}`,bx=`#include <common>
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
}`,Sx=`#define LAMBERT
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
}`,wx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Ax=`#define NORMAL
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
}`,Cx=`#define NORMAL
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
}`,Ix=`#define PHONG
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define STANDARD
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
}`,Nx=`#define TOON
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
}`,Fx=`uniform float size;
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
}`,zx=`#include <common>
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
}`,kx=`uniform float rotation;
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
}`,ne={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:hg,alphamap_pars_fragment:ug,alphatest_fragment:dg,alphatest_pars_fragment:fg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:xg,begin_vertex:vg,beginnormal_vertex:yg,bsdfs:_g,iridescence_fragment:bg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Eg,clipping_planes_vertex:Tg,color_fragment:Ag,color_pars_fragment:Cg,color_pars_vertex:Rg,color_vertex:Ig,common:Pg,defaultnormal_vertex:Lg,displacementmap_pars_vertex:Ng,displacementmap_vertex:Dg,emissivemap_fragment:Fg,emissivemap_pars_fragment:Ug,colorspace_fragment:zg,colorspace_pars_fragment:Og,envmap_fragment:kg,envmap_common_pars_fragment:Bg,envmap_pars_fragment:Hg,envmap_pars_vertex:Vg,envmap_physical_pars_fragment:Qg,envmap_vertex:Gg,fog_vertex:Wg,fog_pars_vertex:qg,fog_fragment:Xg,fog_pars_fragment:$g,gradientmap_pars_fragment:Yg,lightmap_pars_fragment:Zg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:Kg,lights_pars_begin:jg,lights_toon_fragment:t1,lights_toon_pars_fragment:e1,lights_phong_fragment:i1,lights_phong_pars_fragment:n1,lights_physical_fragment:s1,lights_physical_pars_fragment:r1,lights_fragment_begin:a1,lights_fragment_maps:o1,lights_fragment_end:l1,lightprobes_pars_fragment:c1,logdepthbuf_fragment:h1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:d1,logdepthbuf_vertex:f1,map_fragment:p1,map_pars_fragment:m1,map_particle_fragment:g1,map_particle_pars_fragment:x1,metalnessmap_fragment:v1,metalnessmap_pars_fragment:y1,morphinstance_vertex:_1,morphcolor_vertex:b1,morphnormal_vertex:M1,morphtarget_pars_vertex:S1,morphtarget_vertex:w1,normal_fragment_begin:E1,normal_fragment_maps:T1,normal_pars_fragment:A1,normal_pars_vertex:C1,normal_vertex:R1,normalmap_pars_fragment:I1,clearcoat_normal_fragment_begin:P1,clearcoat_normal_fragment_maps:L1,clearcoat_pars_fragment:N1,iridescence_pars_fragment:D1,opaque_fragment:F1,packing:U1,premultiplied_alpha_fragment:z1,project_vertex:O1,dithering_fragment:k1,dithering_pars_fragment:B1,roughnessmap_fragment:H1,roughnessmap_pars_fragment:V1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:W1,shadowmap_vertex:q1,shadowmask_pars_fragment:X1,skinbase_vertex:$1,skinning_pars_vertex:Y1,skinning_vertex:Z1,skinnormal_vertex:J1,specularmap_fragment:K1,specularmap_pars_fragment:j1,tonemapping_fragment:Q1,tonemapping_pars_fragment:tx,transmission_fragment:ex,transmission_pars_fragment:ix,uv_pars_fragment:nx,uv_pars_vertex:sx,uv_vertex:rx,worldpos_vertex:ax,background_vert:ox,background_frag:lx,backgroundCube_vert:cx,backgroundCube_frag:hx,cube_vert:ux,cube_frag:dx,depth_vert:fx,depth_frag:px,distance_vert:mx,distance_frag:gx,equirect_vert:xx,equirect_frag:vx,linedashed_vert:yx,linedashed_frag:_x,meshbasic_vert:bx,meshbasic_frag:Mx,meshlambert_vert:Sx,meshlambert_frag:wx,meshmatcap_vert:Ex,meshmatcap_frag:Tx,meshnormal_vert:Ax,meshnormal_frag:Cx,meshphong_vert:Rx,meshphong_frag:Ix,meshphysical_vert:Px,meshphysical_frag:Lx,meshtoon_vert:Nx,meshtoon_frag:Dx,points_vert:Fx,points_frag:Ux,shadow_vert:zx,shadow_frag:Ox,sprite_vert:kx,sprite_frag:Bx},Ha=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ga(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Ns});r.uniforms.tEquirect.value=e;let a=new re(s,r),o=e.minFilter;return e.minFilter===Us&&(e.minFilter=ri),new Er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ac=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new re(new ls(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===$n||t.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oc(n,t,e){return new Ha(n,{minFilter:Us,generateMipmaps:t,type:cn,colorSpace:ra,depthBuffer:e})}function Ir(n,t,e){return new Ke({name:n,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:je,blending:Ns,depthTest:!1,depthWrite:!1})}function mp(n){return Ir(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gp(n){return Ir(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hx=256,xp=256,Vx=512,Eu=class{constructor(t){this._cubeMapGenerator=new ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oa(6/r),16),Hx),o=Math.min(2*a,xp),l=2/o,c=2/a,d=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=oc(a,!1,!1),i.texture.minFilter=ri);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gx());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(d*d),h.level.value=Math.log2(p.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$n||t.mapping===ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Oa(s),xp),Vx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gx(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var St={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Tn={basic:{uniforms:gi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:gi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:gi([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:gi([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:gi([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:gi([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:gi([St.points,St.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:gi([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:gi([St.common,St.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:gi([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:gi([St.sprite,St.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:gi([St.common,St.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:gi([St.lights,St.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Tn.physical={uniforms:gi([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var sc={r:0,b:0,g:0},Wx=new Yt,zp=new Zt;zp.set(-1,0,0,0,1,0,0,0,1);function qx(n,t,e,i,s,r){let a=new Tt(0),o=s===!0?0:1,l,c,d=null,p=0,h=null,u=new WeakMap,f=null;function x(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let v=E.mapping;(v===$n||v===ms||v===Ia||v===Pa)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(A):E=t.get(E)}return E}function m(A){let E=A.background,v=u.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(A,v));let T=A.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==T){let L=E.image;if(!(L&&(E.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;f===null&&(f=new Eu(n)),v.renderTarget=f.fromTexture(E,T,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function g(A){let E=!1,v=x(A);v===null?M(a,o):v&&v.isColor&&(M(v,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(A,E){let v=x(E);v&&v.isCubeTexture?(c===void 0&&(c=new re(new ls(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Bs(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zp),c.material.toneMapped=ue.getTransfer(v.colorSpace)!==be,(d!==v||p!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,p=v.version,h=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new re(new Ui(2,2),new Ke({name:"BackgroundMaterial",uniforms:Bs(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ue.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||p!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,p=v.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function M(A,E){A.getRGB(sc,yu(n)),e.buffers.color.setClear(sc.r,sc.g,sc.b,E,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(A,E=1){a.set(A),o=E,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,M(a,o)},render:g,addToRenderList:y,dispose:b}}function Xx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(D,O,P,k,X){let J=!1,U=p(D,k,P,O);r!==U&&(r=U,c(r.object)),J=u(D,k,P,X),J&&f(D,k,P,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(D,O,P,k),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function d(D){return n.deleteVertexArray(D)}function p(D,O,P,k){let X=k.wireframe===!0,J=i[O.id];J===void 0&&(J={},i[O.id]=J);let U=D.isInstancedMesh===!0?D.id:0,N=J[U];N===void 0&&(N={},J[U]=N);let z=N[P.id];z===void 0&&(z={},N[P.id]=z);let Z=z[X];return Z===void 0&&(Z=h(l()),z[X]=Z),Z}function h(D){let O=[],P=[],k=[];for(let X=0;X<e;X++)O[X]=0,P[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:k,object:D,attributes:{},index:null}}function u(D,O,P,k){let X=r.attributes,J=O.attributes,U=0,N=P.getAttributes();for(let z in N)if(N[z].location>=0){let st=X[z],ut=J[z];if(ut===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(ut=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(ut=D.instanceColor)),st===void 0||st.attribute!==ut||ut&&st.data!==ut.data)return!0;U++}return r.attributesNum!==U||r.index!==k}function f(D,O,P,k){let X={},J=O.attributes,U=0,N=P.getAttributes();for(let z in N)if(N[z].location>=0){let st=J[z];st===void 0&&(z==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),z==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let ut={};ut.attribute=st,st&&st.data&&(ut.data=st.data),X[z]=ut,U++}r.attributes=X,r.attributesNum=U,r.index=k}function x(){let D=r.newAttributes;for(let O=0,P=D.length;O<P;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let P=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;P[D]=1,k[D]===0&&(n.enableVertexAttribArray(D),k[D]=1),X[D]!==O&&(n.vertexAttribDivisor(D,O),X[D]=O)}function y(){let D=r.newAttributes,O=r.enabledAttributes;for(let P=0,k=O.length;P<k;P++)O[P]!==D[P]&&(n.disableVertexAttribArray(P),O[P]=0)}function M(D,O,P,k,X,J,U){U===!0?n.vertexAttribIPointer(D,O,P,X,J):n.vertexAttribPointer(D,O,P,k,X,J)}function b(D,O,P,k){x();let X=k.attributes,J=P.getAttributes(),U=O.defaultAttributeValues;for(let N in J){let z=J[N];if(z.location>=0){let Z=X[N];if(Z===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let st=Z.normalized,ut=Z.itemSize,kt=t.get(Z);if(kt===void 0)continue;let $=kt.buffer,it=kt.type,ct=kt.bytesPerElement,mt=it===n.INT||it===n.UNSIGNED_INT||Z.gpuType===_l;if(Z.isInterleavedBufferAttribute){let rt=Z.data,Ht=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,ae=Z.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Dt=0;Dt<z.locationSize;Dt++)g(z.location+Dt,rt.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Dt=0;Dt<z.locationSize;Dt++)m(z.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let Dt=0;Dt<z.locationSize;Dt++)M(z.location+Dt,ut/z.locationSize,it,st,Ht*ct,(ae+ut/z.locationSize*Dt)*ct,mt)}else{if(Z.isInstancedBufferAttribute){for(let rt=0;rt<z.locationSize;rt++)g(z.location+rt,Z.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let rt=0;rt<z.locationSize;rt++)m(z.location+rt);n.bindBuffer(n.ARRAY_BUFFER,$);for(let rt=0;rt<z.locationSize;rt++)M(z.location+rt,ut/z.locationSize,it,st,ut*ct,ut/z.locationSize*rt*ct,mt)}}else if(U!==void 0){let st=U[N];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(z.location,st);break;case 3:n.vertexAttrib3fv(z.location,st);break;case 4:n.vertexAttrib4fv(z.location,st);break;default:n.vertexAttrib1fv(z.location,st)}}}}y()}function A(){L();for(let D in i){let O=i[D];for(let P in O){let k=O[P];for(let X in k){let J=k[X];for(let U in J)d(J[U].object),delete J[U];delete k[X]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let P in O){let k=O[P];for(let X in k){let J=k[X];for(let U in J)d(J[U].object),delete J[U];delete k[X]}}delete i[D.id]}function v(D){for(let O in i){let P=i[O];for(let k in P){let X=P[k];if(X[D.id]===void 0)continue;let J=X[D.id];for(let U in J)d(J[U].object),delete J[U];delete X[D.id]}}}function T(D){for(let O in i){let P=i[O],k=D.isInstancedMesh===!0?D.id:0,X=P[k];if(X!==void 0){for(let J in X){let U=X[J];for(let N in U)d(U[N].object),delete U[N];delete X[J]}delete P[k],Object.keys(P).length===0&&delete i[O]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function $x(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,d){d!==0&&(n.drawArraysInstanced(i,l,c,d),e.update(c,i,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let h=0;for(let u=0;u<d;u++)h+=c[u];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Xi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ai&&v!==Ci&&!T&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(Bt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,maxSamples:A,samples:E}}function Zx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new an,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let u=p.length!==0||h||i!==0||s;return s=h,i=p.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){e=d(p,h,0)},this.setState=function(p,h,u){let f=p.clippingPlanes,x=p.clipIntersection,m=p.clipShadows,g=n.get(p);if(!s||f===null||f.length===0||r&&!m)r?d(null):c();else{let y=r?0:i,M=y*4,b=g.clippingState||null;l.value=b,b=d(f,h,M,u);for(let A=0;A!==M;++A)b[A]=e[A];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(p,h,u,f){let x=p!==null?p.length:0,m=null;if(x!==0){if(m=l.value,f!==!0||m===null){let g=u+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=u;M!==x;++M,b+=4)a.copy(p[M]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var vp=256,Jx=3,Kx=20,Op=256,kp=16,jx=3,Qx=new H,tv=new Tt,Rr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Qx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(tv));let m=new Er(i,s,d);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=f,t.background=x,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vp,Oa(t))}_fromTexture(t,e){t.mapping===$n||t.mapping===ms?this._setSize(t.image.length===0?vp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=oc(t,!1,!1),i=Math.log2(t)-Jx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=oc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ev(),this._integrationMaterial=iv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/kp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-jx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Op*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=nv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function ev(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Op}u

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
	`)}function iv(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kp}},`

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
	`)}function nv(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kx}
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
	`)}function sv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,u=!1){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Ia||u===Pa)if(t.has(h)){let f=t.get(h).texture;return o(f,h.mapping)}else{let f=h.image;if(f&&f.height>0){let x=new Ha(f.height);return x.fromEquirectangularTexture(n,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,f=u===Ia||u===Pa,x=u===$n||u===ms;if(f||x){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Rr(n)),m=f?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return f&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Rr(n)),m=f?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,u){return u===Ia?h.mapping=$n:u===Pa&&(h.mapping=ms),h}function l(h){let u=0,f=6;for(let x=0;x<f;x++)h[x]!==void 0&&u++;return u===f}function c(h){let u=h.target;u.removeEventListener("dispose",c);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function d(h){let u=h.target;u.removeEventListener("dispose",d);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function p(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function rv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&yn("WebGLRenderer: "+i+" extension not supported."),s}}}function av(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let x=r.get(f);x&&(t.remove(x),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function d(f){let x=f.attributes;for(let m in x)t.update(x[m],n.ARRAY_BUFFER)}function p(f){let x=f.index,m=f.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,M=m.count>=65535?da:ua,b=new M(Math.ceil(y/3)*6,1),A=b.array;if(x!==null){let v=x.array;g=x.version;for(let T=0,L=0;T<y;T+=3){let C=v[T+0],D=v[T+1],O=v[T+2];A[L++]=C,A[L++]=D,A[L++]=D,A[L++]=O,A[L++]=O,A[L++]=C}}else{g=m.version;for(let v=0,T=0;v<y;v+=3){let L=v+0,C=v+1,D=v+2;A[T++]=L,A[T++]=C,A[T++]=C,A[T++]=D,A[T++]=D,A[T++]=L}}b.version=g;let E=r.get(f);E&&t.remove(E),r.set(f,b)}function h(f){let x=r.get(f);if(x){let m=f.index;m!==null&&x.version<m.version&&p(f)}else p(f);return r.get(f)}function u(){for(let f in s){let x=s[f].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:h,dispose:u}}function ov(n,t,e){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,h){n.drawElements(i,h,r,p*a),e.update(h,i,1)}function c(p,h,u){u!==0&&(n.drawElementsInstanced(i,h,r,p*a,u),e.update(h,i,u))}function d(p,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,p,0,u);let x=0;for(let m=0;m<u;m++)x+=h[m];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function lv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function cv(n,t,e){let i=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,h=i.get(o);if(h===void 0||h.count!==p){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;u===!0&&(M=1),f===!0&&(M=2),x===!0&&(M=3);let b=o.attributes.position.count*M,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let E=new Float32Array(b*A*4*p),v=new oa(E,b,A,p);v.type=Ci,v.needsUpdate=!0;let T=M*4;for(let C=0;C<p;C++){let D=m[C],O=g[C],P=y[C],k=b*A*4*C;for(let X=0;X<D.count;X++){let J=X*T;u===!0&&(s.fromBufferAttribute(D,X),E[k+J+0]=s.x,E[k+J+1]=s.y,E[k+J+2]=s.z,E[k+J+3]=0),f===!0&&(s.fromBufferAttribute(O,X),E[k+J+4]=s.x,E[k+J+5]=s.y,E[k+J+6]=s.z,E[k+J+7]=0),x===!0&&(s.fromBufferAttribute(P,X),E[k+J+8]=s.x,E[k+J+9]=s.y,E[k+J+10]=s.z,E[k+J+11]=P.itemSize===4?s.w:1)}}h={count:p,texture:v,size:new ie(b,A)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let f=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function hv(n,t,e,i,s){let r=new WeakMap;function a(c){let d=s.render.frame,p=c.geometry,h=t.get(c,p);if(r.get(h)!==d&&(t.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return h}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var uv={[jh]:"LINEAR_TONE_MAPPING",[Qh]:"REINHARD_TONE_MAPPING",[tu]:"CINEON_TONE_MAPPING",[Ra]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[nu]:"NEUTRAL_TONE_MAPPING",[eu]:"CUSTOM_TONE_MAPPING"};function dv(n,t,e,i,s,r){let a=new Si(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new ke;d.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let p=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new re(d,p),u=new Ta(-1,1,1,-1,0,1),f=null,x=null,m=!1,g,y=null,M=[],b=!1,A=performance.now();this.setSize=function(E,v){a.setSize(E,v),o!==null&&o.setSize(E,v),l!==null&&l.setSize(E,v);for(let T=0;T<M.length;T++){let L=M[T];L.setSize&&L.setSize(E,v)}},this.setEffects=function(E){M=E,b=M.length>0&&M[0].isRenderPass===!0;let v=a.width,T=a.height;M.length>0&&o===null&&(o=new Si(v,T,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new Si(v,T,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&M.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Wn(v,T),r===!0&&(c.format=wn,c.type=zs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<M.length;C++){let D=M[C];D.setSize&&D.setSize(v,T),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(E,v){if(m||E.toneMapping===Sn&&M.length===0)return!1;if(y=v,v!==null){let T=v.width,L=v.height;(a.width!==T||a.height!==L)&&this.setSize(T,L)}return b===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Sn,!0},this.hasRenderPass=function(){return b},this.end=function(E){E.toneMapping=g,m=!0;let v=performance.now(),T=(v-A)/1e3;A=v;let L=a,C=o;for(let D=0;D<M.length;D++){let O=M[D];O.enabled!==!1&&(O.render(E,C,L,T),O.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(f!==E.outputColorSpace||x!==E.toneMapping){f=E.outputColorSpace,x=E.toneMapping,p.defines={},ue.getTransfer(f)===be&&(p.defines.SRGB_TRANSFER="");let D=uv[x];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=L.texture,E.setRenderTarget(y),E.render(h,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),d.dispose(),p.dispose()}}var Bp=new Mi,Hp=new Wn(1,1),Vp=new xa(1),Gp=new oa,Wp=new il,qp=new ga,yp=[],_p=[],bp=new Float32Array(16),Mp=new Float32Array(9),Sp=new Float32Array(4);function Pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=yp[s];if(r===void 0&&(r=new Float32Array(s),yp[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ti(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cc(n,t){let e=_p[t];e===void 0&&(e=new Int32Array(t),_p[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),ti(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),ti(e,t)}}function gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),ti(e,t)}}function xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Sp.set(i),n.uniformMatrix2fv(this.addr,!1,Sp),ti(e,i)}}function vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;Mp.set(i),n.uniformMatrix3fv(this.addr,!1,Mp),ti(e,i)}}function yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ti(e,t)}else{if(Qe(e,i))return;bp.set(i),n.uniformMatrix4fv(this.addr,!1,bp),ti(e,i)}}function _v(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),ti(e,t)}}function Mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),ti(e,t)}}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),ti(e,t)}}function wv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),ti(e,t)}}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),ti(e,t)}}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),ti(e,t)}}function hc(n){return n.version===0&&(n.compareFunction=pu,n.needsUpdate=!0),n}function Cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=hc(Hp):r=Bp,e.setTexture2D(t||r,s)}function Rv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Wp,s)}function Iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hc(Vp):r=qp,e.setTextureCube(t||r,s)}function Pv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Gp,s)}function Lv(n){switch(n){case 5126:return fv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return xv;case 35675:return vv;case 35676:return yv;case 5124:case 35670:return _v;case 35667:case 35671:return bv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return wv;case 36294:return Ev;case 36295:return Tv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Nv(n,t){n.uniform1fv(this.addr,t)}function Dv(n,t){let e=Pr(t,this.size,2);n.uniform2fv(this.addr,e)}function Fv(n,t){let e=Pr(t,this.size,3);n.uniform3fv(this.addr,e)}function Uv(n,t){let e=Pr(t,this.size,4);n.uniform4fv(this.addr,e)}function zv(n,t){let e=Pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ov(n,t){let e=Pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function kv(n,t){let e=Pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Bv(n,t){n.uniform1iv(this.addr,t)}function Hv(n,t){n.uniform2iv(this.addr,t)}function Vv(n,t){n.uniform3iv(this.addr,t)}function Gv(n,t){n.uniform4iv(this.addr,t)}function Wv(n,t){n.uniform1uiv(this.addr,t)}function qv(n,t){n.uniform2uiv(this.addr,t)}function Xv(n,t){n.uniform3uiv(this.addr,t)}function $v(n,t){n.uniform4uiv(this.addr,t)}function Yv(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=hc(Hp):a=Bp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Zv(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wp,r[a])}function Jv(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=hc(Vp):a=qp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Kv(n,t,e){let i=this.cache,s=t.length,r=cc(e,s);Qe(i,r)||(n.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gp,r[a])}function jv(n){switch(n){case 5126:return Nv;case 35664:return Dv;case 35665:return Fv;case 35666:return Uv;case 35674:return zv;case 35675:return Ov;case 35676:return kv;case 5124:case 35670:return Bv;case 35667:case 35671:return Hv;case 35668:case 35672:return Vv;case 35669:case 35673:return Gv;case 5125:return Wv;case 36294:return qv;case 36295:return Xv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return Kv}}var Tu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lv(e.type)}},Au=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jv(e.type)}},Cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Su=/(\w+)(\])?(\[|\.)?/g;function wp(n,t){n.seq.push(t),n.map[t.id]=t}function Qv(n,t,e){let i=n.name,s=i.length;for(Su.lastIndex=0;;){let r=Su.exec(i),a=Su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wp(e,c===void 0?new Tu(o,n,t):new Au(o,n,t));break}else{let p=e.map[o];p===void 0&&(p=new Cu(o),wp(e,p)),e=p}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Qv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Ep(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ty=37297,ey=0;function iy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Tp=new Zt;function ny(n){ue._getMatrix(Tp,ue.workingColorSpace,n);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case aa:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ap(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+iy(n.getShaderSource(t),o)}else return r}function sy(n,t){let e=ny(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ry={[jh]:"Linear",[Qh]:"Reinhard",[tu]:"Cineon",[Ra]:"ACESFilmic",[iu]:"AgX",[nu]:"Neutral",[eu]:"Custom"};function ay(n,t){let e=ry[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rc=new H;function oy(){ue.getLuminanceCoefficients(rc);let n=rc.x.toFixed(4),t=rc.y.toFixed(4),e=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ly(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function cy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function hy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ba(n){return n!==""}function Cp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ru(n){return n.replace(uy,dy)}function dy(n,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ru(e)}var fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ip(n){return n.replace(fy,py)}function py(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var my={[Ca]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function gy(n){return my[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xy={[ms]:"ENVMAP_MODE_REFRACTION"};function vy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":xy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yy={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[Xf]:"ENVMAP_BLENDING_MIX",[$f]:"ENVMAP_BLENDING_ADD"};function _y(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":yy[n.combine]||"ENVMAP_BLENDING_NONE"}function by(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=vy(e),p=_y(e),h=ly(e),u=cy(r),f=s.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ba).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ba).join(`
`),m.length>0&&(m+=`
`)):(x=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),m=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?ne.tonemapping_pars_fragment:"",e.toneMapping!==Sn?ay("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,sy("linearToOutputTexel",e.outputColorSpace),oy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),a=Ru(a),a=Cp(a,e),a=Rp(a,e),o=Ru(o),o=Cp(o,e),o=Rp(o,e),a=Ip(a),o=Ip(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+a,M=g+m+o,b=Ep(s,s.VERTEX_SHADER,y),A=Ep(s,s.FRAGMENT_SHADER,M);s.attachShader(f,b),s.attachShader(f,A),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function E(C){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(f)||"",O=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(A)||"",k=D.trim(),X=O.trim(),J=P.trim(),U=!0,N=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,b,A);else{let z=Ap(s,b,"vertex"),Z=Ap(s,A,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+z+`
`+Z)}else k!==""?Bt("WebGLProgram: Program Info Log:",k):(X===""||J==="")&&(N=!1);N&&(C.diagnostics={runnable:U,programLog:k,vertexShader:{log:X,prefix:x},fragmentShader:{log:J,prefix:m}})}s.deleteShader(b),s.deleteShader(A),v=new Cr(s,f),T=hy(s,f)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(f,ty)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ey++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=A,this}var My=0,Iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pu(t),e.set(t,i)),i}},Pu=class{constructor(t){this.id=My++,this.code=t,this.usedTimes=0}};function Sy(n){return n===gs||n===Ua||n===za}function wy(n,t,e,i,s,r){let a=new la,o=new Iu,l=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function f(v,T,L,C,D,O){let P=C.fog,k=D.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,U=t.get(v.envMap||X,J),N=h[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&Bt("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let Z=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,st=Z!==void 0?Z.length:0,ut=0;k.morphAttributes.position!==void 0&&(ut=1),k.morphAttributes.normal!==void 0&&(ut=2),k.morphAttributes.color!==void 0&&(ut=3);let kt,$,it,ct;if(N){let Mt=Tn[N];kt=Mt.vertexShader,$=Mt.fragmentShader}else{kt=v.vertexShader,$=v.fragmentShader;let Mt=o.getVertexShaderStage(v),ee=o.getFragmentShaderStage(v);o.update(v,Mt,ee),it=Mt.id,ct=ee.id}let mt=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),Ht=D.isInstancedMesh===!0,ae=D.isBatchedMesh===!0,Dt=!!v.map,de=!!v.matcap,fe=!!U,Qt=fe&&U.isPMREMTexture===!0,Vt=!!v.aoMap,$t=!!v.lightMap,_e=!!v.bumpMap&&v.wireframe===!1,ce=!!v.normalMap,ge=!!v.displacementMap,Ne=!!v.emissiveMap,_i=!!v.metalnessMap,li=!!v.roughnessMap,Vi=v.anisotropy>0,B=v.clearcoat>0,Gi=v.diffuseRoughness>0,Pe=v.dispersion>0,Le=v.retroreflectivity>0,gt=v.iridescence>0,Ye=v.sheen>0,Gt=v.transmission>0,Kt=Vi&&!!v.anisotropyMap,R=B&&!!v.clearcoatMap,S=B&&!!v.clearcoatNormalMap,G=B&&!!v.clearcoatRoughnessMap,at=Gi&&!!v.diffuseRoughnessMap,et=gt&&!!v.iridescenceMap,ft=gt&&!!v.iridescenceThicknessMap,xt=Ye&&!!v.sheenColorMap,Q=Ye&&!!v.sheenRoughnessMap,tt=!!v.specularMap,pt=!!v.specularColorMap,At=!!v.specularIntensityMap,I=Gt&&!!v.transmissionMap,j=Gt&&!!v.thicknessMap,ot=!!v.gradientMap,ht=!!v.alphaMap,_t=v.alphaTest>0,bt=!!v.alphaHash,Wt=!!v.extensions,lt=Sn;v.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(lt=n.toneMapping);let te=Qt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Pt={shaderID:N,shaderType:v.type,shaderName:v.name,vertexShader:kt,fragmentShader:$,defines:v.defines,customVertexShaderID:it,customFragmentShaderID:ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:ae,batchingColor:ae&&D._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&D.instanceColor!==null,instancingMorph:Ht&&D.morphTexture!==null,outputColorSpace:mt===null?n.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:de,envMap:fe,envMapMode:fe&&U.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?te.length-1:null,envMapSize:Qt?te[0].width:null,aoMap:Vt,lightMap:$t,bumpMap:_e,normalMap:ce,displacementMap:ge,emissiveMap:Ne,normalMapObjectSpace:ce&&v.normalMapType===Kf,normalMapTangentSpace:ce&&v.normalMapType===nc,packedNormalMap:ce&&v.normalMapType===nc&&Sy(v.normalMap.format),metalnessMap:_i,roughnessMap:li,anisotropy:Vi,anisotropyMap:Kt,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:Gi,diffuseRoughnessMap:at,dispersion:Pe,retroreflection:Le,iridescence:gt,iridescenceMap:et,iridescenceThicknessMap:ft,sheen:Ye,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:pt,specularIntensityMap:At,transmission:Gt,transmissionMap:I,thicknessMap:j,gradientMap:ot,opaque:v.transparent===!1&&v.blending===ps&&v.alphaToCoverage===!1,alphaMap:ht,alphaTest:_t,alphaHash:bt,combine:v.combine,mapUv:Dt&&u(v.map.channel),aoMapUv:Vt&&u(v.aoMap.channel),lightMapUv:$t&&u(v.lightMap.channel),bumpMapUv:_e&&u(v.bumpMap.channel),normalMapUv:ce&&u(v.normalMap.channel),displacementMapUv:ge&&u(v.displacementMap.channel),emissiveMapUv:Ne&&u(v.emissiveMap.channel),metalnessMapUv:_i&&u(v.metalnessMap.channel),roughnessMapUv:li&&u(v.roughnessMap.channel),anisotropyMapUv:Kt&&u(v.anisotropyMap.channel),clearcoatMapUv:R&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&u(v.sheenRoughnessMap.channel),specularMapUv:tt&&u(v.specularMap.channel),specularColorMapUv:pt&&u(v.specularColorMap.channel),specularIntensityMapUv:At&&u(v.specularIntensityMap.channel),transmissionMapUv:I&&u(v.transmissionMap.channel),thicknessMapUv:j&&u(v.thicknessMap.channel),alphaMapUv:ht&&u(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ce||Vi),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(Dt||ht),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&ce===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:rt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ut,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:lt,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&ue.getTransfer(v.map.colorSpace)===be,decodeVideoTextureEmissive:Ne&&v.emissiveMap.isVideoTexture===!0&&ue.getTransfer(v.emissiveMap.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ti,flipSided:v.side===je,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Wt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&v.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pt.vertexUv1s=l.has(1),Pt.vertexUv2s=l.has(2),Pt.vertexUv3s=l.has(3),l.clear(),Pt}function x(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)T.push(L),T.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(T,v),g(T,v)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function g(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let T=h[v.type],L;if(T){let C=Tn[T];L=dp.clone(C.uniforms)}else L=v.uniforms;return L}function M(v,T){let L=d.get(T);return L!==void 0?++L.usedTimes:(L=new by(n,T,v,s),c.push(L),d.set(T,L)),L}function b(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function E(){o.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:E}}function Ey(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ty(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Lp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Np(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,f,x,m,g){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:u,material:f,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},n[t]=y):(y.id=h.id,y.object=h,y.geometry=u,y.material=f,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=g),t++,y}function l(h,u,f,x,m,g,y){y.reversedDepth===!0&&(m=-m);let M=o(h,u,f,x,m,g);f.transmission>0?i.push(M):f.transparent===!0?s.push(M):e.push(M)}function c(h,u,f,x,m,g){let y=o(h,u,f,x,m,g);f.transmission>0?i.unshift(y):f.transparent===!0?s.unshift(y):e.unshift(y)}function d(h,u){e.length>1&&e.sort(h||Ty),i.length>1&&i.sort(u||Lp),s.length>1&&s.sort(u||Lp)}function p(){for(let h=t,u=n.length;h<u;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:p,sort:d}}function Ay(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Np,n.set(i,[a])):s>=r.length?(a=new Np,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Cy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new Tt};break;case"SpotLight":e={position:new H,direction:new H,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function Ry(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Iy=0;function Py(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ly(n){let t=new Cy,e=Ry(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Yt,a=new Yt;function o(c){let d=0,p=0,h=0,u=0,f=0,x=0,m=0,g=0,y=0,M=0,b=0,A=0,E=0,v=0,T=0,L=0;c.sort(Py);for(let D=0,O=c.length;D<O;D++){let P=c[D],k=P.color,X=P.intensity,J=P.distance,U=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===gs?U=P.shadow.map.texture:U=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=k.r*X,p+=k.g*X,h+=k.b*X;else if(P.isSunLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[f]=Z,i.sunShadowMap[f]=U;let st=z.getViewportCount();for(let ut=0;ut<st;ut++)i.sunShadowMatrix[x+ut]=z.getMatrix(ut),i.sunShadowCascade[x+ut]=z._cascadeData[ut];x+=st,f++}i.sun[u]=N,u++}else if(P.isDirectionalLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=P.shadow.matrix,A++}i.directional[m]=N,m++}else if(P.isSpotLight){let N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(k).multiplyScalar(X),N.distance=J,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,i.spot[y]=N;let z=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,z.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[y]=z.matrix,P.castShadow){let Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.spotShadow[y]=Z,i.spotShadowMap[y]=U,v++}y++}else if(P.isRectAreaLight){let N=t.get(P);N.color.copy(k).multiplyScalar(X),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=N,M++}else if(P.isPointLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){let z=P.shadow,Z=e.get(P);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=P.shadow.matrix,E++}i.point[g]=N,g++}else if(P.isHemisphereLight){let N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(X),N.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[b]=N,b++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=St.LTC_FLOAT_1,i.rectAreaLTC2=St.LTC_FLOAT_2):(i.rectAreaLTC1=St.LTC_HALF_1,i.rectAreaLTC2=St.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=h;let C=i.hash;(C.sunLength!==u||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==M||C.hemiLength!==b||C.numSunShadows!==f||C.numDirectionalShadows!==A||C.numPointShadows!==E||C.numSpotShadows!==v||C.numSpotMaps!==T)&&(i.sun.length=u,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,C.sunLength=u,C.directionalLength=m,C.pointLength=g,C.spotLength=y,C.rectAreaLength=M,C.hemiLength=b,C.numSunShadows=f,C.numDirectionalShadows=A,C.numPointShadows=E,C.numSpotShadows=v,C.numSpotMaps=T,i.version=Iy++)}function l(c,d){let p=0,h=0,u=0,f=0,x=0,m=0,g=d.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let b=c[y];if(b.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),p++}else if(b.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),h++}else if(b.isSpotLight){let A=i.spot[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=i.point[u];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Dp(n){let t=new Ly(n),e=[],i=[],s=[];function r(p){d.camera=p,e.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){i.push(p)}function l(){t.setup(e),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ny(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Dp(n),t.set(s,[o])):r>=a.length?(o=new Dp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fy=`uniform sampler2D shadow_pass;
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
}`,Uy=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],zy=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Fp=new Yt,ka=new H,wu=new H;function Oy(n,t,e){let i=new Mn,s=new ie,r=new ie,a=new xe,o=new al,l=new ol,c={},d=e.maxTextureSize,p={[fs]:je,[je]:fs,[Ti]:Ti},h=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Dy,fragmentShader:Fy}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let f=new ke;f.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(f,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let g=this.type;this.render=function(E,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Af&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ca);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ns),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=g!==this.type;P&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(X=>X.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,X=E.length;k<X;k++){let J=E[k],U=J.shadow;if(U===void 0){Bt("WebGLShadowMap:",J,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let N=U.getFrameExtents();s.multiply(N),r.copy(U.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/N.x),s.x=r.x*N.x,U.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/N.y),s.y=r.y*N.y,U.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=z,U.map===null||P===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Tr){if(J.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Si(s.x,s.y,{format:gs,type:cn,minFilter:ri,magFilter:ri,generateMipmaps:!1}),U.map.texture.name=J.name+".shadowMap",U.map.depthTexture=new Wn(s.x,s.y,Ci),U.map.depthTexture.name=J.name+".shadowMapDepth",U.map.depthTexture.format=_n,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Fe,U.map.depthTexture.magFilter=Fe}else J.isPointLight?(U.map=new Ha(s.x),U.map.depthTexture=new xa(s.x,ln)):(U.map=new Si(s.x,s.y),U.map.depthTexture=new Wn(s.x,s.y,ln)),U.map.depthTexture.name=J.name+".shadowMap",U.map.depthTexture.format=_n,this.type===Ca?(U.map.depthTexture.compareFunction=z?fu:du,U.map.depthTexture.minFilter=ri,U.map.depthTexture.magFilter=ri):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Fe,U.map.depthTexture.magFilter=Fe);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();J.isPointLight!==!0&&U.updateMatrices(J,T);let st=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:T.layers;for(let ut=0;ut<Z;ut++){let kt=U.getCamera(ut);if(J.isPointLight){let $=U.camera,it=U.matrix,ct=J.distance||$.far;ct!==$.far&&($.far=ct,$.updateProjectionMatrix()),ka.setFromMatrixPosition(J.matrixWorld),$.position.copy(ka),wu.copy($.position),wu.add(Uy[ut]),$.up.copy(zy[ut]),$.lookAt(wu),$.updateMatrixWorld(),it.makeTranslation(-ka.x,-ka.y,-ka.z),Fp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Fp,$.coordinateSystem,$.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(U.map),n.clear());let $=U.getViewport(ut);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(a)}i=U.getFrustum(ut),b(v,T,kt,J,st,this.type)}U.isPointLightShadow!==!0&&this.type===Tr&&y(U,T),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(L,C,D)};function y(E,v){let T=t.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new Si(s.x,s.y,{format:gs,type:cn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,T,h,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,T,u,x,null)}function M(E,v,T,L){let C=null,D=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)C=D;else if(C=T.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=C.uuid,P=v.uuid,k=c[O];k===void 0&&(k={},c[O]=k);let X=k[P];X===void 0&&(X=C.clone(),k[P]=X,v.addEventListener("dispose",A)),C=X}if(C.visible=v.visible,C.wireframe=v.wireframe,L===Tr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=n.properties.get(C);O.light=T}return C}function b(E,v,T,L,C,D){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Tr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let k=t.update(E),X=E.material;if(Array.isArray(X)){let J=k.groups;for(let U=0,N=J.length;U<N;U++){let z=J[U],Z=X[z.materialIndex];if(Z&&Z.visible){let st=M(E,Z,L,D);E.onBeforeShadow(n,E,v,T,k,st,z),n.renderBufferDirect(T,null,k,st,E,z),E.onAfterShadow(n,E,v,T,k,st,z)}}}else if(X.visible){let J=M(E,X,L,D);E.onBeforeShadow(n,E,v,T,k,J,null),n.renderBufferDirect(T,null,k,J,E,null),E.onAfterShadow(n,E,v,T,k,J,null)}}let P=E.children;for(let k=0,X=P.length;k<X;k++)b(P[k],v,T,L,C,D)}function A(E){E.target.removeEventListener("dispose",A);for(let T in c){let L=c[T],C=E.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function ky(n,t){function e(){let I=!1,j=new xe,ot=null,ht=new xe(0,0,0,0);return{setMask:function(_t){ot!==_t&&!I&&(n.colorMask(_t,_t,_t,_t),ot=_t)},setLocked:function(_t){I=_t},setClear:function(_t,bt,Wt,lt,te){te===!0&&(_t*=lt,bt*=lt,Wt*=lt),j.set(_t,bt,Wt,lt),ht.equals(j)===!1&&(n.clearColor(_t,bt,Wt,lt),ht.copy(j))},reset:function(){I=!1,ot=null,ht.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,ot=null,ht=null,_t=null;return{setReversed:function(bt){if(j!==bt){let Wt=t.get("EXT_clip_control");bt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),j=bt;let lt=_t;_t=null,this.setClear(lt)}},getReversed:function(){return j},setTest:function(bt){bt?rt(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(bt){ot!==bt&&!I&&(n.depthMask(bt),ot=bt)},setFunc:function(bt){if(j&&(bt=lp[bt]),ht!==bt){switch(bt){case qo:n.depthFunc(n.NEVER);break;case Xo:n.depthFunc(n.ALWAYS);break;case $o:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case Yo:n.depthFunc(n.EQUAL);break;case Zo:n.depthFunc(n.GEQUAL);break;case Jo:n.depthFunc(n.GREATER);break;case Ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=bt}},setLocked:function(bt){I=bt},setClear:function(bt){_t!==bt&&(_t=bt,j&&(bt=1-bt),n.clearDepth(bt))},reset:function(){I=!1,ot=null,ht=null,_t=null,j=!1}}}function s(){let I=!1,j=null,ot=null,ht=null,_t=null,bt=null,Wt=null,lt=null,te=null;return{setTest:function(Pt){I||(Pt?rt(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Pt){j!==Pt&&!I&&(n.stencilMask(Pt),j=Pt)},setFunc:function(Pt,Mt,ee){(ot!==Pt||ht!==Mt||_t!==ee)&&(n.stencilFunc(Pt,Mt,ee),ot=Pt,ht=Mt,_t=ee)},setOp:function(Pt,Mt,ee){(bt!==Pt||Wt!==Mt||lt!==ee)&&(n.stencilOp(Pt,Mt,ee),bt=Pt,Wt=Mt,lt=ee)},setLocked:function(Pt){I=Pt},setClear:function(Pt){te!==Pt&&(n.clearStencil(Pt),te=Pt)},reset:function(){I=!1,j=null,ot=null,ht=null,_t=null,bt=null,Wt=null,lt=null,te=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,d={},p={},h={},u=new WeakMap,f=[],x=null,m=!1,g=null,y=null,M=null,b=null,A=null,E=null,v=null,T=new Tt(0,0,0),L=0,C=!1,D=null,O=null,P=null,k=null,X=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,N=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=N>=1):z.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=N>=2);let Z=null,st={},ut=n.getParameter(n.SCISSOR_BOX),kt=n.getParameter(n.VIEWPORT),$=new xe().fromArray(ut),it=new xe().fromArray(kt);function ct(I,j,ot,ht){let _t=new Uint8Array(4),bt=n.createTexture();n.bindTexture(I,bt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<ot;Wt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(j+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return bt}let mt={};mt[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),mt[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),mt[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(dr),ce(!1),ge(Xh),rt(n.CULL_FACE),$t(Ns);function rt(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function Ht(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function ae(I,j){return I===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===j&&h[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),h[n.DRAW_FRAMEBUFFER]=j,h[n.READ_FRAMEBUFFER]=j,!0):h[I]===j?!1:(n.bindFramebuffer(I,j),h[I]=j,!0)}function Dt(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),h[I]||null}function de(I,j){let ot=f,ht=!1;if(I){ot=u.get(j),ot===void 0&&(ot=[],u.set(j,ot));let _t=I.textures;if(ot.length!==_t.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Wt=_t.length;bt<Wt;bt++)ot[bt]=n.COLOR_ATTACHMENT0+bt;ot.length=_t.length,ht=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,ht=!0);ht&&n.drawBuffers(ot)}function fe(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let Qt={[Fs]:n.FUNC_ADD,[Rf]:n.FUNC_SUBTRACT,[If]:n.FUNC_REVERSE_SUBTRACT};Qt[Pf]=n.MIN,Qt[Lf]=n.MAX;let Vt={[Nf]:n.ZERO,[Df]:n.ONE,[Ff]:n.SRC_COLOR,[Zh]:n.SRC_ALPHA,[Hf]:n.SRC_ALPHA_SATURATE,[kf]:n.DST_COLOR,[zf]:n.DST_ALPHA,[Uf]:n.ONE_MINUS_SRC_COLOR,[Jh]:n.ONE_MINUS_SRC_ALPHA,[Bf]:n.ONE_MINUS_DST_COLOR,[Of]:n.ONE_MINUS_DST_ALPHA,[Vf]:n.CONSTANT_COLOR,[Gf]:n.ONE_MINUS_CONSTANT_COLOR,[Wf]:n.CONSTANT_ALPHA,[qf]:n.ONE_MINUS_CONSTANT_ALPHA};function $t(I,j,ot,ht,_t,bt,Wt,lt,te,Pt){if(I===Ns){m===!0&&(Ht(n.BLEND),m=!1);return}if(m===!1&&(rt(n.BLEND),m=!0),I!==Cf){if(I!==g||Pt!==C){if((y!==Fs||A!==Fs)&&(n.blendEquation(n.FUNC_ADD),y=Fs,A=Fs),Pt)switch(I){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFunc(n.ONE,n.ONE);break;case $h:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",I);break}else switch(I){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $h:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",I);break}M=null,b=null,E=null,v=null,T.set(0,0,0),L=0,g=I,C=Pt}return}_t=_t||j,bt=bt||ot,Wt=Wt||ht,(j!==y||_t!==A)&&(n.blendEquationSeparate(Qt[j],Qt[_t]),y=j,A=_t),(ot!==M||ht!==b||bt!==E||Wt!==v)&&(n.blendFuncSeparate(Vt[ot],Vt[ht],Vt[bt],Vt[Wt]),M=ot,b=ht,E=bt,v=Wt),(lt.equals(T)===!1||te!==L)&&(n.blendColor(lt.r,lt.g,lt.b,te),T.copy(lt),L=te),g=I,C=!1}function _e(I,j){I.side===Ti?Ht(n.CULL_FACE):rt(n.CULL_FACE);let ot=I.side===je;j&&(ot=!ot),ce(ot),I.blending===ps&&I.transparent===!1?$t(Ns):$t(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ht=I.stencilWrite;o.setTest(ht),ht&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),_i(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function ce(I){D!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),D=I)}function ge(I){I!==Ef?(rt(n.CULL_FACE),I!==O&&(I===Xh?n.cullFace(n.BACK):I===Tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),O=I}function Ne(I){I!==P&&(U&&n.lineWidth(I),P=I)}function _i(I,j,ot){I?(rt(n.POLYGON_OFFSET_FILL),(k!==j||X!==ot)&&(k=j,X=ot,a.getReversed()&&(j=-j,ot=-ot),n.polygonOffset(j,ot))):Ht(n.POLYGON_OFFSET_FILL)}function li(I){I?rt(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function Vi(I){I===void 0&&(I=n.TEXTURE0+J-1),Z!==I&&(n.activeTexture(I),Z=I)}function B(I,j,ot){ot===void 0&&(Z===null?ot=n.TEXTURE0+J-1:ot=Z);let ht=st[ot];ht===void 0&&(ht={type:void 0,texture:void 0},st[ot]=ht),(ht.type!==I||ht.texture!==j)&&(Z!==ot&&(n.activeTexture(ot),Z=ot),n.bindTexture(I,j||mt[I]),ht.type=I,ht.texture=j)}function Gi(){let I=st[Z];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Pe(){try{n.compressedTexImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function Le(){try{n.compressedTexImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function gt(){try{n.texSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function Ye(){try{n.texSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function Gt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function R(){try{n.texStorage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function S(){try{n.texStorage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function G(){try{n.texImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function at(){try{n.texImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function et(I){return p[I]!==void 0?p[I]:n.getParameter(I)}function ft(I,j){p[I]!==j&&(n.pixelStorei(I,j),p[I]=j)}function xt(I){$.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function Q(I){it.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),it.copy(I))}function tt(I,j){let ot=c.get(j);ot===void 0&&(ot=new WeakMap,c.set(j,ot));let ht=ot.get(I);ht===void 0&&(ht=n.getUniformBlockIndex(j,I.name),n.uniformBlockBinding(j,ht,ht),ot.set(I,ht))}function pt(I,j,ot){let _t=c.get(j).get(I);l[_t]!==ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,_t,ot),l[_t]=ot)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},Z=null,st={},h={},l={},u=new WeakMap,f=[],x=null,m=!1,g=null,y=null,M=null,b=null,A=null,E=null,v=null,T=new Tt(0,0,0),L=0,C=!1,D=null,O=null,P=null,k=null,X=null,$.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Ht,bindFramebuffer:ae,getBoundFramebuffer:Dt,drawBuffers:de,useProgram:fe,setBlending:$t,setMaterial:_e,setFlipSided:ce,setCullFace:ge,setLineWidth:Ne,setPolygonOffset:_i,setScissorTest:li,activeTexture:Vi,bindTexture:B,unbindTexture:Gi,compressedTexImage2D:Pe,compressedTexImage3D:Le,texImage2D:G,texImage3D:at,pixelStorei:ft,getParameter:et,updateUBOMapping:tt,uniformBlockBinding:pt,texStorage2D:R,texStorage3D:S,texSubImage2D:gt,texSubImage3D:Ye,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Kt,scissor:xt,viewport:Q,reset:At}}function By(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,d=new WeakMap,p=new Set,h,u=new WeakMap,f=new Set,x=new FinalizationRegistry(R=>f.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return m?new OffscreenCanvas(R,S):mr("canvas")}function y(R,S,G){let at=1,et=Kt(R);if((et.width>G||et.height>G)&&(at=G/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ft=Math.floor(at*et.width),xt=Math.floor(at*et.height);h===void 0&&(h=g(ft,xt));let Q=S?g(ft,xt):h;return Q.width=ft,Q.height=xt,Q.getContext("2d").drawImage(R,0,0,ft,xt),Bt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ft+"x"+xt+")."),Q}else return"data"in R&&Bt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function M(R){return R.type===Ci&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function b(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(R,S,G,at,et,ft=!1){if(R!==null){if(n[R]!==void 0)return n[R];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;at&&(xt=t.get("EXT_texture_norm16"),xt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),G===n.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),S===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),G===n.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&(G===n.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),G===n.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),S===n.RGBA){let tt=ft?aa:ue.getTransfer(et);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=tt===be?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),G===n.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(R,S){let G;return R?S===null||S===ln||S===zs?G=n.DEPTH24_STENCIL8:S===Ci?G=n.DEPTH32F_STENCIL8:S===Ar&&(G=n.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ln||S===zs?G=n.DEPTH_COMPONENT24:S===Ci?G=n.DEPTH_COMPONENT32F:S===Ar&&(G=n.DEPTH_COMPONENT16),G}function T(R,S){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==ri?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function L(R){let S=new WeakRef(R);i.get(R).__ref=S,f.add(S),x.register(R,S,S)}function C(R){let S=i.get(R).__ref;S!==void 0&&(f.delete(S),x.unregister(S))}function D(R){P(R.target)}function O(R){k(R.target)}function P(R){R.removeEventListener("dispose",D),C(R),J(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&p.delete(R)}function k(R){R.removeEventListener("dispose",O),C(R),N(R)}function X(){for(let R of f){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?k(S):P(S))}f.clear(),p.clear()}function J(R){let S=i.get(R);if(S.__webglInit===void 0)return;let G=R.source,at=u.get(G);if(at){let et=at[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&U(R),Object.keys(at).length===0&&u.delete(G)}i.remove(R)}function U(R){let S=i.get(R);n.deleteTexture(S.__webglTexture);let G=R.source,at=u.get(G);delete at[S.__cacheKey],a.memory.textures--}function N(R){let S=i.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&P(G),R.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let ft=0;ft<S.__webglFramebuffer[et].length;ft++)n.deleteFramebuffer(S.__webglFramebuffer[et][ft]);else n.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)n.deleteFramebuffer(S.__webglFramebuffer[et]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=R.textures;for(let et=0,ft=at.length;et<ft;et++){let xt=i.get(at[et]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(at[et])}i.remove(R)}let z=0;function Z(){z=0}function st(){return z}function ut(R){z=R}function kt(){let R=z;return R>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,R}function $(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function it(R,S){let G=i.get(R);if(R.isVideoTexture&&Ye(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let at=R.image;if(at===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(G,R,S);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+S)}function ct(R,S){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){$t(G,R,S);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+S)}function mt(R,S){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){$t(G,R,S);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+S)}function rt(R,S){let G=i.get(R);if(R.version>0&&G.__version!==R.version){_e(G,R,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+S)}let Ht={[fr]:n.REPEAT,[vn]:n.CLAMP_TO_EDGE,[jo]:n.MIRRORED_REPEAT},ae={[Fe]:n.NEAREST,[yl]:n.NEAREST_MIPMAP_NEAREST,[ru]:n.NEAREST_MIPMAP_LINEAR,[ri]:n.LINEAR,[Zf]:n.LINEAR_MIPMAP_NEAREST,[Us]:n.LINEAR_MIPMAP_LINEAR},Dt={[Qf]:n.NEVER,[pu]:n.ALWAYS,[tp]:n.LESS,[du]:n.LEQUAL,[ep]:n.EQUAL,[fu]:n.GEQUAL,[ip]:n.GREATER,[np]:n.NOTEQUAL};function de(R,S){let G=S.magFilter,at=S.minFilter;if(S.type===Ci&&S.format!==_n&&S.format!==wn&&t.has("OES_texture_float_linear")===!1&&((G!==Fe||at!==Fe&&at!==yl)&&yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Fe,at=at!==Fe&&at!==ri&&S.mipmaps.length>0?yl:Fe),n.texParameteri(R,n.TEXTURE_WRAP_S,Ht[S.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ht[S.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ht[S.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ae[G]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ae[at]),S.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Dt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Fe||S.minFilter!==ru&&S.minFilter!==Us||S.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function fe(R,S){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),L(S));let at=S.source,et=u.get(at);et===void 0&&(et={},u.set(at,et));let ft=$(S);if(ft!==R.__cacheKey){et[ft]===void 0&&(et[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),et[ft].usedTimes++;let xt=et[R.__cacheKey];xt!==void 0&&(et[R.__cacheKey].usedTimes--,xt.usedTimes===0&&U(S)),R.__cacheKey=ft,R.__webglTexture=et[ft].texture}return G}function Qt(R,S,G){return Math.floor(Math.floor(R/G)/S)}function Vt(R,S,G,at){let ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,G,at,S.data);else{ft.sort((At,I)=>At.start-I.start);let xt=0;for(let At=1;At<ft.length;At++){let I=ft[xt],j=ft[At],ot=I.start+I.count,ht=Qt(j.start,S.width,4),_t=Qt(I.start,S.width,4);j.start<=ot+1&&ht===_t&&Qt(j.start+j.count-1,S.width,4)===ht?I.count=Math.max(I.count,j.start+j.count-I.start):(++xt,ft[xt]=j)}ft.length=xt+1;let Q=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let At=0,I=ft.length;At<I;At++){let j=ft[At],ot=Math.floor(j.start/4),ht=Math.ceil(j.count/4),_t=ot%S.width,bt=Math.floor(ot/S.width),Wt=ht,lt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,_t,bt,Wt,lt,G,at,S.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Q),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function $t(R,S,G){let at=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=n.TEXTURE_3D);let et=fe(R,S),ft=S.source;e.bindTexture(at,R.__webglTexture,n.TEXTURE0+G);let xt=i.get(ft);if(ft.version!==xt.__version||et===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let lt=ue.getPrimaries(ue.workingColorSpace),te=S.colorSpace===hn?null:ue.getPrimaries(S.colorSpace),Pt=S.colorSpace===hn||lt===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let tt=y(S.image,!1,s.maxTextureSize);tt=Gt(S,tt);let pt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),I=E(S.internalFormat,pt,At,S.normalized,S.colorSpace,S.isVideoTexture);de(at,S);let j,ot=S.mipmaps,ht=S.isVideoTexture!==!0,_t=xt.__version===void 0||et===!0,bt=ft.dataReady,Wt=T(S,tt);if(S.isDepthTexture)I=v(S.format===wn,S.type),_t&&(ht?e.texStorage2D(n.TEXTURE_2D,1,I,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,I,tt.width,tt.height,0,pt,At,null));else if(S.isDataTexture)if(ot.length>0){ht&&_t&&e.texStorage2D(n.TEXTURE_2D,Wt,I,ot[0].width,ot[0].height);for(let lt=0,te=ot.length;lt<te;lt++)j=ot[lt],ht?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,pt,At,j.data):e.texImage2D(n.TEXTURE_2D,lt,I,j.width,j.height,0,pt,At,j.data);S.generateMipmaps=!1}else ht?(_t&&e.texStorage2D(n.TEXTURE_2D,Wt,I,tt.width,tt.height),bt&&Vt(S,tt,pt,At)):e.texImage2D(n.TEXTURE_2D,0,I,tt.width,tt.height,0,pt,At,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ht&&_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,I,ot[0].width,ot[0].height,tt.depth);for(let lt=0,te=ot.length;lt<te;lt++)if(j=ot[lt],S.format!==Xi)if(pt!==null)if(ht){if(bt)if(S.layerUpdates.size>0){let Pt=Mu(j.width,j.height,S.format,S.type);for(let Mt of S.layerUpdates){let ee=j.data.subarray(Mt*Pt/j.data.BYTES_PER_ELEMENT,(Mt+1)*Pt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,Mt,j.width,j.height,1,pt,ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,tt.depth,pt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,I,j.width,j.height,tt.depth,0,j.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,tt.depth,pt,At,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,I,j.width,j.height,tt.depth,0,pt,At,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ht&&_t&&e.texStorage2D(n.TEXTURE_2D,Wt,I,ot[0].width,ot[0].height);for(let lt=0,te=ot.length;lt<te;lt++)j=ot[lt],S.format!==Xi?pt!==null?ht?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,pt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,I,j.width,j.height,0,j.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,j.width,j.height,pt,At,j.data):e.texImage2D(n.TEXTURE_2D,lt,I,j.width,j.height,0,pt,At,j.data)}else if(S.isDataArrayTexture)if(ht){if(_t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Wt,I,tt.width,tt.height,tt.depth),bt)if(S.layerUpdates.size>0){let lt=Mu(tt.width,tt.height,S.format,S.type);for(let te of S.layerUpdates){let Pt=tt.data.subarray(te*lt/tt.data.BYTES_PER_ELEMENT,(te+1)*lt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,tt.width,tt.height,1,pt,At,Pt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,pt,At,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,I,tt.width,tt.height,tt.depth,0,pt,At,tt.data);else if(S.isData3DTexture)ht?(_t&&e.texStorage3D(n.TEXTURE_3D,Wt,I,tt.width,tt.height,tt.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,pt,At,tt.data)):e.texImage3D(n.TEXTURE_3D,0,I,tt.width,tt.height,tt.depth,0,pt,At,tt.data);else if(S.isFramebufferTexture){if(_t)if(ht)e.texStorage2D(n.TEXTURE_2D,Wt,I,tt.width,tt.height);else{let lt=tt.width,te=tt.height;for(let Pt=0;Pt<Wt;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,I,lt,te,0,pt,At,null),lt>>=1,te>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let lt=n.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==lt){lt.appendChild(tt),p.add(S),lt.onpaint=ee=>{let We=ee.changedElements;for(let Qi of p)We.includes(Qi.image)&&(Qi.needsUpdate=!0)},lt.requestPaint();return}let te;try{te=lt.getElementImageDefaultSize(tt)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;lt.requestPaint();return}let Pt=Math.ceil(te.width),Mt=Math.ceil(te.height);if(Pt===0||Mt===0)return;(_t||R.__width!==Pt||R.__height!==Mt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Pt,Mt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Pt,R.__height=Mt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:Pt,height:Mt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ht&&_t){let lt=Kt(ot[0]);e.texStorage2D(n.TEXTURE_2D,Wt,I,lt.width,lt.height)}for(let lt=0,te=ot.length;lt<te;lt++)j=ot[lt],ht?bt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,pt,At,j):e.texImage2D(n.TEXTURE_2D,lt,I,pt,At,j);S.generateMipmaps=!1}else if(ht){if(_t){let lt=Kt(tt);e.texStorage2D(n.TEXTURE_2D,Wt,I,lt.width,lt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,At,tt)}else e.texImage2D(n.TEXTURE_2D,0,I,pt,At,tt);M(S)&&S.mipmapsAutoUpdate===!0&&b(at),xt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function _e(R,S,G){if(S.image.length!==6)return;let at=fe(R,S),et=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let ft=i.get(et);if(et.version!==ft.__version||at===!0){e.activeTexture(n.TEXTURE0+G);let xt=ue.getPrimaries(ue.workingColorSpace),Q=S.colorSpace===hn?null:ue.getPrimaries(S.colorSpace),tt=S.colorSpace===hn||xt===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let pt=S.isCompressedTexture||S.image[0].isCompressedTexture,At=S.image[0]&&S.image[0].isDataTexture,I=[];for(let Mt=0;Mt<6;Mt++)!pt&&!At?I[Mt]=y(S.image[Mt],!0,s.maxCubemapSize):I[Mt]=At?S.image[Mt].image:S.image[Mt],I[Mt]=Gt(S,I[Mt]);let j=I[0],ot=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),_t=E(S.internalFormat,ot,ht,S.normalized,S.colorSpace),bt=S.isVideoTexture!==!0,Wt=ft.__version===void 0||at===!0,lt=et.dataReady,te=T(S,j);de(n.TEXTURE_CUBE_MAP,S);let Pt;if(S.isDepthTexture){if(_t=v(S.format===wn,S.type),Wt)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,_t,j.width,j.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,_t,j.width,j.height,0,ot,ht,null)}else if(pt){bt&&Wt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,_t,j.width,j.height);for(let Mt=0;Mt<6;Mt++){Pt=I[Mt].mipmaps;for(let ee=0;ee<Pt.length;ee++){let We=Pt[ee];S.format!==Xi?ot!==null?bt?lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,We.width,We.height,ot,We.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,_t,We.width,We.height,0,We.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,0,0,We.width,We.height,ot,ht,We.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee,_t,We.width,We.height,0,ot,ht,We.data)}}}else{if(Pt=S.mipmaps,bt&&Wt){Pt.length>0&&te++;let Mt=Kt(I[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,_t,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(At){bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,I[Mt].width,I[Mt].height,ot,ht,I[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,_t,I[Mt].width,I[Mt].height,0,ot,ht,I[Mt].data);for(let ee=0;ee<Pt.length;ee++){let Qi=Pt[ee].image[Mt].image;bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,Qi.width,Qi.height,ot,ht,Qi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,_t,Qi.width,Qi.height,0,ot,ht,Qi.data)}}else{bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,ot,ht,I[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,_t,ot,ht,I[Mt]);for(let ee=0;ee<Pt.length;ee++){let We=Pt[ee];bt?lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,0,0,ot,ht,We.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,ee+1,_t,ot,ht,We.image[Mt])}}}M(S)&&S.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ft.__version=et.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function ce(R,S,G,at,et,ft){let xt=r.convert(G.format,G.colorSpace),Q=r.convert(G.type),tt=E(G.internalFormat,xt,Q,G.normalized,G.colorSpace),pt=i.get(S),At=i.get(G);if(At.__renderTarget=S,!pt.__hasExternalTextures){let I=Math.max(1,S.width>>ft),j=Math.max(1,S.height>>ft);et===n.TEXTURE_3D||et===n.TEXTURE_2D_ARRAY?e.texImage3D(et,ft,tt,I,j,S.depth,0,xt,Q,null):e.texImage2D(et,ft,tt,I,j,0,xt,Q,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,et,At.__webglTexture,0,Le(S)):(et===n.TEXTURE_2D||et>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,et,At.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(R,S,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),S.depthBuffer){let at=S.depthTexture,et=at&&at.isDepthTexture?at.type:null,ft=v(S.stencilBuffer,et),xt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(S),ft,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(S),ft,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ft,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,R)}else{let at=S.textures;for(let et=0;et<at.length;et++){let ft=at[et],xt=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),tt=E(ft.internalFormat,xt,Q,ft.normalized,ft.colorSpace);gt(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le(S),tt,S.width,S.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le(S),tt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,tt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(R,S,G){let at=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(S.depthTexture);et.__renderTarget=S;let ft=at?S.depthTexture.image[0]:S.depthTexture.image;(!et.__webglTexture||ft.width!==S.width||ft.height!==S.height)&&(ft.width=S.width,ft.height=S.height,S.depthTexture.needsUpdate=!0),at?rt(S.depthTexture,0):it(S.depthTexture,0);let xt=et.__webglTexture,Q=Le(S),tt=at?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,pt=S.depthTexture.format===wn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===_n)gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,tt,xt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,pt,tt,xt,0);else if(S.depthTexture.format===wn)gt(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,tt,xt,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,pt,tt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _i(R){let S=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){let et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=at}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let at=0;at<6;at++)Ne(S.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?Ne(S.__webglFramebuffer[0],R,0):Ne(S.__webglFramebuffer,R,0);else if(G){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=n.createRenderbuffer(),ge(S.__webglDepthbuffer[at],R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ge(S.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,et,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function li(R,S,G){let at=i.get(R);S!==void 0&&ce(at.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&_i(R)}function Vi(R){let S=R.texture,G=i.get(R),at=i.get(S);R.addEventListener("dispose",O),L(R);let et=R.textures,ft=R.isWebGLCubeRenderTarget===!0,xt=et.length>1;if(xt||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=S.version,a.memory.textures++),ft){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let tt=0;tt<S.mipmaps.length;tt++)G.__webglFramebuffer[Q][tt]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(xt)for(let Q=0,tt=et.length;Q<tt;Q++){let pt=i.get(et[Q]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&gt(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<et.length;Q++){let tt=et[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let pt=r.convert(tt.format,tt.colorSpace),At=r.convert(tt.type),I=E(tt.internalFormat,pt,At,tt.normalized,tt.colorSpace,R.isXRRenderTarget===!0),j=Le(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,I,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(G.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),de(n.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)ce(G.__webglFramebuffer[Q][tt],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else ce(G.__webglFramebuffer[Q],R,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(S)?b(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Q=0,tt=et.length;Q<tt;Q++){let pt=et[Q],At=i.get(pt),I=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(I,At.__webglTexture),de(I,pt),ce(G.__webglFramebuffer,R,pt,n.COLOR_ATTACHMENT0+Q,I,0),M(pt)&&b(I)}e.unbindTexture()}else{let Q=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,at.__webglTexture),de(Q,S),S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)ce(G.__webglFramebuffer[tt],R,S,n.COLOR_ATTACHMENT0,Q,tt);else ce(G.__webglFramebuffer,R,S,n.COLOR_ATTACHMENT0,Q,0);M(S)?b(Q):S.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&_i(R)}function B(R){let S=R.textures;for(let G=0,at=S.length;G<at;G++){let et=S[G];if(M(et)&&et.mipmapsAutoUpdate===!0){let ft=A(R),xt=i.get(et).__webglTexture;e.bindTexture(ft,xt),b(ft),e.unbindTexture()}}}let Gi=[];function Pe(R){if(R.samples>0){if(gt(R)===!1){let S=R.textures,G=R.width,at=R.height,et=n.COLOR_BUFFER_BIT,ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(R),Q=S.length>1;if(Q)for(let pt=0;pt<S.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let At=i.get(S[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,G,at,0,0,G,at,et,n.NEAREST),l===!0&&(Gi.length=0,Gi.push(n.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Gi.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gi))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let pt=0;pt<S.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let At=i.get(S[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Le(R){return Math.min(s.maxSamples,R.samples)}function gt(R){let S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ye(R){let S=a.render.frame;d.get(R)!==S&&(d.set(R,S),R.update())}function Gt(R,S){let G=R.colorSpace,at=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ra&&G!==hn&&(ue.getTransfer(G)===be?(at!==Xi||et!==Ai)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",G)),S}function Kt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=Z,this.getTextureUnits=st,this.setTextureUnits=ut,this.setTexture2D=it,this.setTexture2DArray=ct,this.setTexture3D=mt,this.setTextureCube=rt,this.rebindTextures=li,this.setupRenderTarget=Vi,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=gt,this.dispose=X}function Hy(n,t){function e(i,s=hn){let r,a=ue.getTransfer(s);if(i===Ai)return n.UNSIGNED_BYTE;if(i===bl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===au)return n.BYTE;if(i===ou)return n.SHORT;if(i===Ar)return n.UNSIGNED_SHORT;if(i===_l)return n.INT;if(i===ln)return n.UNSIGNED_INT;if(i===Ci)return n.FLOAT;if(i===cn)return n.HALF_FLOAT;if(i===hu)return n.ALPHA;if(i===uu)return n.RGB;if(i===Xi)return n.RGBA;if(i===_n)return n.DEPTH_COMPONENT;if(i===wn)return n.DEPTH_STENCIL;if(i===Sl)return n.RED;if(i===wl)return n.RED_INTEGER;if(i===gs)return n.RG;if(i===El)return n.RG_INTEGER;if(i===Tl)return n.RGBA_INTEGER;if(i===La||i===Na||i===Da||i===Fa)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Al||i===Cl||i===Rl||i===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pl||i===Ll||i===Nl||i===Dl||i===Fl||i===Ua||i===Ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Pl||i===Ll)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Nl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dl)return r.COMPRESSED_R11_EAC;if(i===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ua)return r.COMPRESSED_RG11_EAC;if(i===Ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zl||i===Ol||i===kl||i===Bl||i===Hl||i===Vl||i===Gl||i===Wl||i===ql||i===Xl||i===$l||i===Yl||i===Zl||i===Jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ol)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$l)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kl||i===jl||i===Ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Kl)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tc||i===ec||i===za||i===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gy=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ke({vertexShader:Vy,fragmentShader:Gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends bn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,p=null,h=null,u=null,f=null,x=typeof XRWebGLBinding<"u",m=new Lu,g={},y=e.getContextAttributes(),M=null,b=null,A=[],E=[],v=new ie,T=null,L=null,C=new Xe;C.viewport=new xe;let D=new Xe;D.viewport=new xe;let O=[C,D],P=new vl,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let it=A[$];return it===void 0&&(it=new yr,A[$]=it),it.getTargetRaySpace()},this.getControllerGrip=function($){let it=A[$];return it===void 0&&(it=new yr,A[$]=it),it.getGripSpace()},this.getHand=function($){let it=A[$];return it===void 0&&(it=new yr,A[$]=it),it.getHandSpace()};function J($){let it=E.indexOf($.inputSource);if(it===-1)return;let ct=A[it];ct!==void 0&&(ct.update($.inputSource,$.frame,c||a),ct.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",N);for(let $=0;$<A.length;$++){let it=E[$];it!==null&&(E[$]=null,A[$].disconnect(it))}k=null,X=null,m.reset();for(let $ in g)delete g[$];if(t.setRenderTarget(M),u=null,h=null,p=null,s=null,b=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),L!==null){let $=L.camera;$.fov=L.fov,$.zoom=L.zoom,$.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return p===null&&x&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",U),s.addEventListener("inputsourceschange",N),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,mt=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=y.stencil?wn:_n,mt=y.stencil?zs:ln);let Ht={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(Ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Si(h.textureWidth,h.textureHeight,{format:Xi,type:Ai,depthTexture:new Wn(h.textureWidth,h.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ct={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new Si(u.framebufferWidth,u.framebufferHeight,{format:Xi,type:Ai,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N($){for(let it=0;it<$.removed.length;it++){let ct=$.removed[it],mt=E.indexOf(ct);mt>=0&&(E[mt]=null,A[mt].disconnect(ct))}for(let it=0;it<$.added.length;it++){let ct=$.added[it],mt=E.indexOf(ct);if(mt===-1){for(let Ht=0;Ht<A.length;Ht++)if(Ht>=E.length){E.push(ct),mt=Ht;break}else if(E[Ht]===null){E[Ht]=ct,mt=Ht;break}if(mt===-1)break}let rt=A[mt];rt&&rt.connect(ct)}}function z($,it){it===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(it.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let it=$.near,ct=$.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),P.near=D.near=C.near=it,P.far=D.far=C.far=ct,(k!==P.near||X!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,X=P.far),P.layers.mask=$.layers.mask|6,C.layers.mask=P.layers.mask&-5,D.layers.mask=P.layers.mask&-3;let mt=$.parent,rt=P.cameras;z(P,mt);for(let Ht=0;Ht<rt.length;Ht++)z(rt[Ht],mt);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&$.isPerspectiveCamera&&(L={camera:$,fov:$.fov,zoom:$.zoom}),Z($,P,mt)};function Z($,it,ct){ct===null?$.matrix.copy(it.matrixWorld):($.matrix.copy(ct.matrixWorld),$.matrix.invert(),$.matrix.multiply(it.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(it.projectionMatrix),$.projectionMatrixInverse.copy(it.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=xr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function($){return g[$]};let st=null;function ut($,it){if(d=it.getViewerPose(c||a),f=it,d!==null){let ct=d.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let mt=!1;ct.length!==P.cameras.length&&(P.cameras.length=0,mt=!0);for(let Dt=0;Dt<ct.length;Dt++){let de=ct[Dt],fe=null;if(u!==null)fe=u.getViewport(de);else{let Vt=p.getViewSubImage(h,de);fe=Vt.viewport,Dt===0&&(t.setRenderTargetTextures(b,Vt.colorTexture,Vt.depthStencilTexture),t.setRenderTarget(b))}let Qt=O[Dt];Qt===void 0&&(Qt=new Xe,Qt.layers.enable(Dt),Qt.viewport=new xe,O[Dt]=Qt),Qt.matrix.fromArray(de.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(de.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(fe.x,fe.y,fe.width,fe.height),Dt===0&&(P.matrix.copy(Qt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),mt===!0&&P.cameras.push(Qt)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){p=i.getBinding();let Dt=p.getDepthInformation(ct[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,s.renderState)}if(rt&&rt.includes("camera-access")&&x){t.state.unbindTexture(),p=i.getBinding();for(let Dt=0;Dt<ct.length;Dt++){let de=ct[Dt].camera;if(de){let fe=g[de];fe||(fe=new va,g[de]=fe);let Qt=p.getCameraImage(de);fe.sourceTexture=Qt}}}}for(let ct=0;ct<A.length;ct++){let mt=E[ct],rt=A[ct];mt!==null&&rt!==void 0&&rt.update(mt,it,c||a)}st&&st($,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),f=null}let kt=new Up;kt.setAnimationLoop(ut),this.setAnimationLoop=function($){st=$},this.dispose=function(){}}},Wy=new Yt,Xp=new Zt;Xp.set(-1,0,0,0,1,0,0,0,1);function qy(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,yu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),d(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&u(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),f(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===je&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===je&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,b=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function d(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===je&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xy(n,t,e,i){let s={},r={};function a(y,M){let b=M.program;i.uniformBlockBinding(y,b,s[y.id])}function o(y,M){let b=s[y.id];b===void 0&&(f(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let A=M.program;i.updateUBOMapping(y,A);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let M=n.createBuffer(),b=y.__size,A=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],b=y.uniforms,A=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,v=b.length;E<v;E++){let T=b[E];if(Array.isArray(T))for(let L=0,C=T.length;L<C;L++)d(T[L],E,L,A);else d(T,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,M,b,A){if(h(y,M,b,A)===!0){let E=y.__offset,v=y.value;if(Array.isArray(v)){let T=0;for(let L=0;L<v.length;L++){let C=v[L],D=x(C,!0);p(C,y.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,y.__data)}}function p(y,M,b){typeof y=="number"||typeof y=="boolean"?M[b]=y:y.isMatrix3?(M[b]=y.elements[0],M[b+1]=y.elements[1],M[b+2]=y.elements[2],M[b+3]=0,M[b+4]=y.elements[3],M[b+5]=y.elements[4],M[b+6]=y.elements[5],M[b+7]=0,M[b+8]=y.elements[6],M[b+9]=y.elements[7],M[b+10]=y.elements[8],M[b+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-b),b):y.toArray(M,b)}function h(y,M,b,A){let E=y.value,v=M+"_"+b;if(Array.isArray(E)){A[v]===void 0&&(A[v]=[]);let T=A[v],L=!1;for(let C=0;C<E.length;C++)u(E[C],T,C)===!0&&(L=!0);return L}return u(E,A,v)}function u(y,M,b){if(M[b]===void 0)return typeof y=="number"||typeof y=="boolean"?M[b]=y:ArrayBuffer.isView(y)?M[b]=y.slice():M[b]=y.clone(),!0;{let A=M[b];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return M[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function f(y){let M=y.uniforms,b=0,A=16;for(let v=0,T=M.length;v<T;v++){let L=Array.isArray(M[v])?M[v]:[M[v]];for(let C=0,D=L.length;C<D;C++){let O=L[C],P=Array.isArray(O.value)?O.value:[O.value],k=Array.isArray(M[v])||Array.isArray(O.value),X=b;for(let U=0,N=P.length;U<N;U++){let z=P[U],Z=x(z,k),st=b%A,ut=st%Z.boundary,kt=st+ut;b+=ut,kt!==0&&A-kt<Z.storage&&(b+=A-kt),U===0&&(X=b),b+=Z.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((b-X)/Float32Array.BYTES_PER_ELEMENT),O.__offset=X}}let E=b%A;return E>0&&(b+=A-E),y.__size=b,y.__cache={},this}function x(y,M){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let M=y.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var $y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),En=null;function Yy(){return En===null&&(En=new Mr($y,16,16,gs,cn),En.name="DFG_LUT",En.minFilter=ri,En.magFilter=ri,En.wrapS=vn,En.wrapT=vn,En.generateMipmaps=!1,En.needsUpdate=!0),En}var lc=class{constructor(t={}){let{canvas:e=rp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:u=Ai}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=u,m=new Set([Tl,El,wl]),g=new Set([Ai,ln,Ar,zs,bl,Ml]),y=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,v=[],T=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,O=null,P=null,k=null,X=null;this._outputColorSpace=si;let J=0,U=0,N=null,z=-1,Z=null,st=new xe,ut=new xe,kt=null,$=new Tt(0),it=0,ct=e.width,mt=e.height,rt=1,Ht=null,ae=null,Dt=new xe(0,0,ct,mt),de=new xe(0,0,ct,mt),fe=!1,Qt=new Mn,Vt=new nl,$t=!1,_e=!1,ce=new Yt,ge=new H,Ne=new xe,_i={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},li=!1;function Vi(){return N===null?rt:1}let B=i;function Gi(w,F){return e.getContext(w,F)}let Pe,Le,gt,Ye,Gt,Kt,R,S,G,at,et,ft,xt,Q,tt,pt,At,I,j,ot,ht,_t,bt;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),B===null){let F="webgl2";if(B=Gi(F,w),B===null)throw Gi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(w){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),qt("WebGLRenderer: "+w.message),w}function Wt(){Pe=new rv(B),Pe.init(),ht=new Hy(B,Pe),Le=new Yx(B,Pe,t,ht),gt=new ky(B,Pe),Le.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),P=B.createFramebuffer(),k=B.createFramebuffer(),X=B.createFramebuffer(),Ye=new lv(B),Gt=new Ey,Kt=new By(B,Pe,gt,Gt,Le,ht,Ye),R=new sv(C),S=new og(B),_t=new Xx(B,S),G=new av(B,S,Ye,_t),at=new hv(B,G,S,_t,Ye),I=new cv(B,Le,Kt),tt=new Zx(Gt),et=new wy(C,R,Pe,Le,_t,tt),ft=new qy(C,Gt),xt=new Ay,Q=new Ny(Pe),At=new qx(C,R,gt,at,f,l),pt=new Oy(C,at,Le),bt=new Xy(B,Ye,Le,gt),j=new $x(B,Pe,Ye),ot=new ov(B,Pe,Ye),Ye.programs=et.programs,C.capabilities=Le,C.extensions=Pe,C.properties=Gt,C.renderLists=xt,C.shadowMap=pt,C.state=gt,C.info=Ye}x!==Ai&&(L=new dv(x,e.width,e.height,o,s,r));let lt=new Nu(C,B);this.xr=lt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(w){w===void 0||w===rt||(rt=w,this.setSize(ct,mt,!1))},this.getSize=function(w){return w.set(ct,mt)},this.setSize=function(w,F,Y=!0){if(lt.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=w,mt=F,e.width=Math.floor(w*rt),e.height=Math.floor(F*rt),Y===!0&&(e.style.width=w+"px",e.style.height=F+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(ct*rt,mt*rt).floor()},this.setDrawingBufferSize=function(w,F,Y){ct=w,mt=F,rt=Y,e.width=Math.floor(w*Y),e.height=Math.floor(F*Y),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(x===Ai){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(st)},this.getViewport=function(w){return w.copy(Dt)},this.setViewport=function(w,F,Y,W){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,F,Y,W),gt.viewport(st.copy(Dt).multiplyScalar(Vi()).round())},this.getScissor=function(w){return w.copy(de)},this.setScissor=function(w,F,Y,W){w.isVector4?de.set(w.x,w.y,w.z,w.w):de.set(w,F,Y,W),gt.scissor(ut.copy(de).multiplyScalar(Vi()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){gt.setScissorTest(fe=w)},this.setOpaqueSort=function(w){Ht=w},this.setTransparentSort=function(w){ae=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,Y=!0){let W=0;if(w){let q=!1;if(N!==null){let vt=N.texture.format;q=m.has(vt)}if(q){let vt=N.texture.type,Ct=g.has(vt),yt=At.getClearColor(),Et=At.getClearAlpha(),Ut=yt.r,Xt=yt.g,he=yt.b;Ct?(y[0]=Ut,y[1]=Xt,y[2]=he,y[3]=Et,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=Ut,M[1]=Xt,M[2]=he,M[3]=Et,B.clearBufferiv(B.COLOR,0,M))}else W|=B.COLOR_BUFFER_BIT}F&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),L!==null&&L.dispose(),At.dispose(),xt.dispose(),Q.dispose(),Kt.dispose(),Gt.dispose(),R.dispose(),at.dispose(),G.dispose(),_t.dispose(),bt.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Pd),lt.removeEventListener("sessionend",Ld),Ss.stop()};function te(w){w.preventDefault(),gu("WebGLRenderer: Context Lost."),D=!0}function Pt(){gu("WebGLRenderer: Context Restored."),D=!1;let w=Ye.autoReset,F=pt.enabled,Y=pt.autoUpdate,W=pt.needsUpdate,q=pt.type;Wt(),Ye.autoReset=w,pt.enabled=F,pt.autoUpdate=Y,pt.needsUpdate=W,pt.type=q}function Mt(w){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){let F=w.target;F.removeEventListener("dispose",ee),We(F)}function We(w){Qi(w),Gt.remove(w)}function Qi(w){let F=Gt.get(w).programs;F!==void 0&&(F.forEach(function(Y){et.releaseProgram(Y)}),(w.isShaderMaterial||w.isNodeMaterial)&&et.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,Y,W,q,vt){F===null&&(F=_i);let Ct=q.isMesh&&q.matrixWorld.determinantAffine()<0,yt=e0(w,F,Y,W,q);gt.setMaterial(W,Ct);let Et=Y.index,Ut=1;if(W.wireframe===!0){if(Et=G.getWireframeAttribute(Y),Et===void 0)return;Ut=2}let Xt=Y.drawRange,he=Y.attributes.position,It=Xt.start*Ut,oe=(Xt.start+Xt.count)*Ut;vt!==null&&(It=Math.max(It,vt.start*Ut),oe=Math.min(oe,(vt.start+vt.count)*Ut)),Et!==null?(It=Math.max(It,0),oe=Math.min(oe,Et.count)):he!=null&&(It=Math.max(It,0),oe=Math.min(oe,he.count));let Oe=oe-It;if(Oe<0||Oe===1/0)return;_t.setup(q,W,yt,Y,Et);let Ae,we=j;if(Et!==null&&(Ae=S.get(Et),we=ot,we.setIndex(Ae)),q.isMesh)W.wireframe===!0?(gt.setLineWidth(W.wireframeLinewidth*Vi()),we.setMode(B.LINES)):we.setMode(B.TRIANGLES);else if(q.isLine){let ci=W.linewidth;ci===void 0&&(ci=1),gt.setLineWidth(ci*Vi()),q.isLineSegments?we.setMode(B.LINES):q.isLineLoop?we.setMode(B.LINE_LOOP):we.setMode(B.LINE_STRIP)}else q.isPoints?we.setMode(B.POINTS):q.isSprite&&we.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))we.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ci=q._multiDrawStarts,Rt=q._multiDrawCounts,bi=q._multiDrawCount,ve=Et?S.get(Et).bytesPerElement:1,ws=Gt.get(W).currentProgram.getUniforms();for(let hi=0;hi<bi;hi++)ws.setValue(B,"_gl_DrawID",hi),we.render(ci[hi]/ve,Rt[hi])}else if(q.isInstancedMesh)we.renderInstances(It,Oe,q.count);else if(Y.isInstancedBufferGeometry){let ci=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Rt=Math.min(Y.instanceCount,ci);we.renderInstances(It,Oe,Rt)}else we.render(It,Oe)};function Id(w,F,Y,W){O!==null&&w.isNodeMaterial&&O.setObject(W,w),$t===!0&&tt.setState(w,Y,!1),w.transparent===!0&&w.side===Ti&&w.forceSinglePass===!1?(w.side=je,w.needsUpdate=!0,$r(w,F,W),w.side=fs,w.needsUpdate=!0,$r(w,F,W),w.side=Ti):$r(w,F,W)}this.compile=function(w,F,Y=null){Y===null&&(Y=w),O!==null&&O.renderStart(w,F,Y),E=Q.get(Y),E.init(F),T.push(E),Y.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),w!==Y&&w.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),_e=this.localClippingEnabled,$t=tt.init(this.clippingPlanes,_e),$t===!0&&tt.setGlobalState(this.clippingPlanes,F),O!==null&&pt.render(E.state.shadowsArray,Y,F);let W=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let vt=q.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){let yt=vt[Ct];Id(yt,Y,F,q),W.add(yt)}else Id(vt,Y,F,q),W.add(vt)}),E=T.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(w,F,Y=null){let W=this.compile(w,F,Y);return new Promise(q=>{function vt(){if(W.forEach(function(Ct){let Et=Gt.get(Ct).currentProgram;(Et===void 0||Et.isReady())&&W.delete(Ct)}),W.size===0){q(w);return}setTimeout(vt,10)}Pe.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let hh=null;function Qm(w){hh&&hh(w)}function Pd(){Ss.stop()}function Ld(){Ss.start()}let Ss=new Up;Ss.setAnimationLoop(Qm),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(w){hh=w,lt.setAnimationLoop(w),w===null?Ss.stop():Ss.start()},lt.addEventListener("sessionstart",Pd),lt.addEventListener("sessionend",Ld),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(w,F);let Y=lt.enabled===!0&&lt.isPresenting===!0,W=L!==null&&(N===null||Y)&&L.begin(C,N);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,F,N),E=Q.get(w,T.length),E.init(F),E.state.textureUnits=Kt.getTextureUnits(),T.push(E),ce.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Vt.setFromArrayCamera(F):Qt.setFromProjectionMatrix(ce,qi,F.reversedDepth),_e=this.localClippingEnabled,$t=tt.init(this.clippingPlanes,_e),A=xt.get(w,v.length),A.init(),v.push(A),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Ct=C.xr.getDepthSensingMesh();Ct!==null&&uh(Ct,F,-1/0,C.sortObjects)}uh(w,F,0,C.sortObjects),A.finish(),O!==null&&O.updateLights(E.state.lightsArray),C.sortObjects===!0&&A.sort(Ht,ae),li=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,li&&At.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),$t===!0&&tt.beginShadows();let q=E.state.shadowsArray;if(pt.render(q,w,F),$t===!0&&tt.endShadows(),(W&&L.hasRenderPass())===!1){let Ct=A.opaque,yt=A.transmissive;if(E.setupLights(),F.isArrayCamera){let Et=F.cameras;if(yt.length>0)for(let Ut=0,Xt=Et.length;Ut<Xt;Ut++){let he=Et[Ut];Dd(Ct,yt,w,he)}li&&At.render(w);for(let Ut=0,Xt=Et.length;Ut<Xt;Ut++){let he=Et[Ut];Nd(A,w,he,he.viewport)}}else yt.length>0&&Dd(Ct,yt,w,F),li&&At.render(w),Nd(A,w,F)}N!==null&&U===0&&(Kt.updateMultisampleRenderTarget(N),Kt.updateRenderTargetMipmap(N)),W&&L.end(C),w.isScene===!0&&w.onAfterRender(C,w,F),_t.resetDefaultState(),z=-1,Z=null,T.pop(),T.length>0?(E=T[T.length-1],Kt.setTextureUnits(E.state.textureUnits),$t===!0&&tt.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,O!==null&&O.renderEnd()};function uh(w,F,Y,W){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ct=F.isArrayCamera?Vt:Qt;if(!w.frustumCulled||w.intersectsFrustum(Ct)){W&&Ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ce);let yt=at.update(w),Et=w.material;Et.visible&&A.push(w,yt,Et,Y,Ne.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ct=F.isArrayCamera?Vt:Qt;if(!w.frustumCulled||w.intersectsFrustum(Ct)){let yt=at.update(w),Et=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ne.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ne.copy(yt.boundingSphere.center)),Ne.applyMatrix4(w.matrixWorld).applyMatrix4(ce)),Array.isArray(Et)){let Ut=yt.groups;for(let Xt=0,he=Ut.length;Xt<he;Xt++){let It=Ut[Xt],oe=Et[It.materialIndex];oe&&oe.visible&&A.push(w,yt,oe,Y,Ne.z,It,F)}}else Et.visible&&A.push(w,yt,Et,Y,Ne.z,null,F)}}}let vt=w.children;for(let Ct=0,yt=vt.length;Ct<yt;Ct++)uh(vt[Ct],F,Y,W)}function Nd(w,F,Y,W){let{opaque:q,transmissive:vt,transparent:Ct}=w;E.setupLightsView(Y),$t===!0&&tt.setGlobalState(C.clippingPlanes,Y),W&&gt.viewport(st.copy(W)),q.length>0&&ho(q,F,Y),vt.length>0&&ho(vt,F,Y),Ct.length>0&&ho(Ct,F,Y),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Dd(w,F,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let It=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Si(1,1,{generateMipmaps:!0,type:It?cn:Ai,minFilter:Us,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let vt=E.state.transmissionRenderTarget[W.id],Ct=W.viewport||st;vt.setSize(Ct.z*C.transmissionResolutionScale,Ct.w*C.transmissionResolutionScale);let yt=C.getRenderTarget(),Et=C.getActiveCubeFace(),Ut=C.getActiveMipmapLevel();C.setRenderTarget(vt),C.getClearColor($),it=C.getClearAlpha(),it<1&&C.setClearColor(16777215,.5),C.clear(),li&&At.render(Y);let Xt=C.toneMapping;C.toneMapping=Sn;let he=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),$t===!0&&tt.setGlobalState(C.clippingPlanes,W),ho(w,Y,W),Kt.updateMultisampleRenderTarget(vt),Kt.updateRenderTargetMipmap(vt),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let oe=0,Oe=F.length;oe<Oe;oe++){let Ae=F[oe],{object:we,geometry:ci,material:Rt,group:bi}=Ae;if(Rt.side===Ti&&we.layers.test(W.layers)){let ve=Rt.side;Rt.side=je,Rt.needsUpdate=!0,Fd(we,Y,W,ci,Rt,bi),Rt.side=ve,Rt.needsUpdate=!0,It=!0}}It===!0&&(Kt.updateMultisampleRenderTarget(vt),Kt.updateRenderTargetMipmap(vt))}C.setRenderTarget(yt,Et,Ut),C.setClearColor($,it),he!==void 0&&(W.viewport=he),C.toneMapping=Xt}function ho(w,F,Y){let W=F.isScene===!0?F.overrideMaterial:null;for(let q=0,vt=w.length;q<vt;q++){let Ct=w[q],{object:yt,geometry:Et,group:Ut}=Ct,Xt=Ct.material;Xt.allowOverride===!0&&W!==null&&(Xt=W),yt.layers.test(Y.layers)&&Fd(yt,F,Y,Et,Xt,Ut)}}function Fd(w,F,Y,W,q,vt){O!==null&&q.isNodeMaterial&&O.setObject(w,q),w.onBeforeRender(C,F,Y,W,q,vt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(C,F,Y,W,w,vt),q.transparent===!0&&q.side===Ti&&q.forceSinglePass===!1?(q.side=je,q.needsUpdate=!0,C.renderBufferDirect(Y,F,W,q,w,vt),q.side=fs,q.needsUpdate=!0,C.renderBufferDirect(Y,F,W,q,w,vt),q.side=Ti):C.renderBufferDirect(Y,F,W,q,w,vt),w.onAfterRender(C,F,Y,W,q,vt)}function Ud(w){let F=0;for(let Y of w)Y.texture!==null&&F++;return F}function $r(w,F,Y){F.isScene!==!0&&(F=_i);let W=Gt.get(w),q=E.state.lights,vt=E.state.shadowsArray,Ct=q.state.version,yt=et.getParameters(w,q.state,vt,F,Y,E.state.lightProbeGridArray),Et=et.getProgramCacheKey(yt),Ut=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;let Xt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=R.get(w.envMap||W.environment,Xt),W.envMapRotation=W.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ut===void 0&&(w.addEventListener("dispose",ee),Ut=new Map,W.programs=Ut,W.programVariants=new Map);let he=Ut.get(Et);if(he!==void 0){if(W.currentProgram===he&&W.lightsStateVersion===Ct)return Od(w,yt),he}else yt.uniforms=et.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,Y,yt),w.onBeforeCompile(yt,C),he=et.acquireProgram(yt,Et),Ut.set(Et,he),W.uniforms=yt.uniforms;let It=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(It.clippingPlanes=tt.uniform),Od(w,yt),W.needsLights=n0(w),W.lightsStateVersion=Ct,W.needsLights&&(It.ambientLightColor.value=q.state.ambient,It.sunLights.value=q.state.sun,It.sunLightShadows.value=q.state.sunShadow,It.directionalLights.value=q.state.directional,It.directionalLightShadows.value=q.state.directionalShadow,It.spotLights.value=q.state.spot,It.spotLightShadows.value=q.state.spotShadow,It.rectAreaLights.value=q.state.rectArea,It.ltc_1.value=q.state.rectAreaLTC1,It.ltc_2.value=q.state.rectAreaLTC2,It.pointLights.value=q.state.point,It.pointLightShadows.value=q.state.pointShadow,It.hemisphereLights.value=q.state.hemi,It.sunShadowMatrix.value=q.state.sunShadowMatrix,It.sunShadowCascade.value=q.state.sunShadowCascade,It.directionalShadowMatrix.value=q.state.directionalShadowMatrix,It.spotLightMatrix.value=q.state.spotLightMatrix,It.spotLightMap.value=q.state.spotLightMap,It.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Ud(E.state.lightProbeGridArray),W.currentProgram=he,W.uniformsList=null,he}function t0(w,F,Y,W,q){let vt=Gt.get(w),Ct=vt.currentProgram.id+","+W+","+q,yt=vt.programVariants.get(Ct);return yt===void 0?(yt=$r(w,F,Y),vt.programVariants.set(Ct,yt)):(vt.currentProgram=yt,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=q),yt}function zd(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=Cr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Od(w,F){let Y=Gt.get(w);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function e0(w,F,Y,W,q){F.isScene!==!0&&(F=_i),Kt.resetTextureUnits();let vt=F.fog,Ct=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,yt=N===null?C.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ue.workingColorSpace,Et=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ut=R.get(W.envMap||Ct,Et),Xt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,he=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),It=!!Y.morphAttributes.position,oe=!!Y.morphAttributes.normal,Oe=!!Y.morphAttributes.color,Ae=Sn;W.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ae=C.toneMapping);let we=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ci=we!==void 0?we.length:0,Rt=Gt.get(W),bi=E.state.lights;if($t===!0&&(_e===!0||w!==Z)){let Ce=w===Z&&W.id===z;tt.setState(W,w,Ce)}let ve=!1,ws=!1;W.version===Rt.__version?Rt.needsLights&&Rt.lightsStateVersion!==bi.state.version||q.isBatchedMesh&&Rt.batching===!1||!q.isBatchedMesh&&Rt.batching===!0||q.isBatchedMesh&&Rt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Rt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Rt.instancing===!1||!q.isInstancedMesh&&Rt.instancing===!0||q.isSkinnedMesh&&Rt.skinning===!1||!q.isSkinnedMesh&&Rt.skinning===!0||q.isInstancedMesh&&Rt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Rt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Rt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Rt.instancingMorph===!1&&q.morphTexture!==null||Rt.envMap!==Ut||W.fog===!0&&Rt.fog!==vt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==tt.numPlanes||Rt.numIntersection!==tt.numIntersection)||Rt.vertexAlphas!==Xt||Rt.vertexTangents!==he||Rt.morphTargets!==It||Rt.morphNormals!==oe||Rt.morphColors!==Oe||Rt.morphTargetsCount!==ci||Rt.numLightProbeGrids!==Ud(E.state.lightProbeGridArray)?ve=!0:(Rt.outputColorSpace!==yt||Rt.toneMapping!==Ae)&&(ws=!0):(ve=!0,Rt.__version=W.version);let hi=Rt.currentProgram;(ve===!0||ws===!0)&&(hi=ws===!0?t0(W,F,q,yt,Ae):$r(W,F,q),O&&W.isNodeMaterial&&O.onUpdateProgram(W,hi,Rt));let uo=!1,ns=!1,Es=!1,me=hi.getUniforms(),ni=Rt.uniforms;if(gt.useProgram(hi.program)&&(uo=!0,ns=!0,Es=!0),W.id!==z&&(z=W.id,ns=!0),uo||Z!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),me.setValue(B,"projectionMatrix",w.projectionMatrix),me.setValue(B,"viewMatrix",w.matrixWorldInverse);let Ze=me.map.cameraPosition;Ze!==void 0&&Ze.setValue(B,ge.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&me.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&me.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,ns=!0,Es=!0)}if(Rt.needsLights&&(bi.state.sunShadowMap.length>0&&me.setValue(B,"sunShadowMap",bi.state.sunShadowMap,Kt),bi.state.directionalShadowMap.length>0&&me.setValue(B,"directionalShadowMap",bi.state.directionalShadowMap,Kt),bi.state.spotShadowMap.length>0&&me.setValue(B,"spotShadowMap",bi.state.spotShadowMap,Kt),bi.state.pointShadowMap.length>0&&me.setValue(B,"pointShadowMap",bi.state.pointShadowMap,Kt)),q.isSkinnedMesh){me.setOptional(B,q,"bindMatrix"),me.setOptional(B,q,"bindMatrixInverse");let Ce=q.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),me.setValue(B,"boneTexture",Ce.boneTexture,Kt))}q.isBatchedMesh&&(me.setOptional(B,q,"batchingTexture"),me.setValue(B,"batchingTexture",q._matricesTexture,Kt),me.setOptional(B,q,"batchingIdTexture"),me.setValue(B,"batchingIdTexture",q._indirectTexture,Kt),me.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&me.setValue(B,"batchingColorTexture",q._colorsTexture,Kt));let tn=Y.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&I.update(q,Y,hi),(ns||Rt.receiveShadow!==q.receiveShadow)&&(Rt.receiveShadow=q.receiveShadow,me.setValue(B,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(ni.envMapIntensity.value=F.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=Yy()),ns){if(me.setValue(B,"toneMappingExposure",C.toneMappingExposure),Rt.needsLights&&i0(ni,Es),vt&&W.fog===!0&&ft.refreshFogUniforms(ni,vt),ft.refreshMaterialUniforms(ni,W,rt,mt,E.state.transmissionRenderTarget[w.id]),Rt.needsLights&&Rt.numLightProbeGrids>0){let Ce=b,Ze=0;for(let mn of E.state.lightProbeGridArray)mn.texture!==null&&(Ce.textures[Ze]=mn.texture,Ce.min[Ze]=mn.boundingBox.min,Ce.max[Ze]=mn.boundingBox.max,Ce.resolution[Ze]=mn.resolution,Ce.intensity[Ze]=mn.intensity,Ze++);for(let mn in Ce)Ce[mn].length=Ze;ni.probesSH.value=Ce.textures,ni.probesMin.value=Ce.min,ni.probesMax.value=Ce.max,ni.probesResolution.value=Ce.resolution,ni.probesIntensity.value=Ce.intensity}Cr.upload(B,zd(Rt),ni,Kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Cr.upload(B,zd(Rt),ni,Kt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&me.setValue(B,"center",q.center),me.setValue(B,"modelViewMatrix",q.modelViewMatrix),me.setValue(B,"normalMatrix",q.normalMatrix),me.setValue(B,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ce=W.uniformsGroups;for(let Ze=0,mn=Ce.length;Ze<mn;Ze++){let Bd=Ce[Ze];bt.update(Bd,hi),bt.bind(Bd,hi)}}return hi}function i0(w,F){w.ambientLightColor.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function n0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(w,F,Y){let W=Gt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Gt.get(w.texture).__webglTexture=F,Gt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let Y=Gt.get(w);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,Y=0){N=w,J=F,U=Y;let W=null,q=!1,vt=!1;if(w){let yt=Gt.get(w);if(yt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(B.FRAMEBUFFER,yt.__webglFramebuffer),st.copy(w.viewport),ut.copy(w.scissor),kt=w.scissorTest,gt.viewport(st),gt.scissor(ut),gt.setScissorTest(kt),z=-1;return}else if(yt.__webglFramebuffer===void 0)Kt.setupRenderTarget(w);else if(yt.__hasExternalTextures)Kt.rebindTextures(w,Gt.get(w.texture).__webglTexture,Gt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xt=w.depthTexture;if(yt.__boundDepthTexture!==Xt){if(Xt!==null&&Gt.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(w)}}let Et=w.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let Ut=Gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ut[F])?W=Ut[F][Y]:W=Ut[F],q=!0):w.samples>0&&Kt.useMultisampledRTT(w)===!1?W=Gt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ut)?W=Ut[Y]:W=Ut,st.copy(w.viewport),ut.copy(w.scissor),kt=w.scissorTest}else st.copy(Dt).multiplyScalar(rt).round(),ut.copy(de).multiplyScalar(rt).round(),kt=fe;if(Y!==0&&(W=P),gt.bindFramebuffer(B.FRAMEBUFFER,W)&&gt.drawBuffers(w,W),gt.viewport(st),gt.scissor(ut),gt.setScissorTest(kt),q){let yt=Gt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,yt.__webglTexture,Y)}else if(vt){let yt=F;for(let Et=0;Et<w.textures.length;Et++){let Ut=Gt.get(w.textures[Et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Et,Ut.__webglTexture,Y,yt)}}else if(w!==null&&Y!==0){let yt=Gt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yt.__webglTexture,Y)}z=-1};function kd(w){let F=Gt.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Le.textureFormatReadable(w.format),F.__typeReadable=Le.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,Y,W,q,vt,Ct,yt=0){if(!(w&&w.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct]),Array.isArray(Et)&&(Et=Et[0]),Et){let Ut=gt.getBoundFramebuffer(B.READ_FRAMEBUFFER);gt.bindFramebuffer(B.READ_FRAMEBUFFER,Et);try{let Xt=w.textures[yt],he=Xt.format,It=Xt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let oe=kd(Xt);if(oe.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-W&&Y>=0&&Y<=w.height-q&&B.readPixels(F,Y,W,q,ht.convert(he),ht.convert(It),vt)}finally{gt.bindFramebuffer(B.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(w,F,Y,W,q,vt,Ct,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ct!==void 0&&(Et=Et[Ct]),Array.isArray(Et)&&(Et=Et[0]),Et)if(F>=0&&F<=w.width-W&&Y>=0&&Y<=w.height-q){let Ut=gt.getBoundFramebuffer(B.READ_FRAMEBUFFER);gt.bindFramebuffer(B.READ_FRAMEBUFFER,Et);let Xt=w.textures[yt],he=Xt.format,It=Xt.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+yt);let oe=kd(Xt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Oe),B.bufferData(B.PIXEL_PACK_BUFFER,vt.byteLength,B.STREAM_READ),B.readPixels(F,Y,W,q,ht.convert(he),ht.convert(It),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(B.READ_FRAMEBUFFER,Ut);let Ae=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await op(B,Ae,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Oe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,vt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Oe),B.deleteSync(Ae),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,Y=0){let W=Math.pow(2,-Y),q=Math.floor(w.image.width*W),vt=Math.floor(w.image.height*W),Ct=F!==null?F.x:0,yt=F!==null?F.y:0;Kt.setTexture2D(w,0),gt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Ct,yt,q,vt),gt.unbindTexture()},this.copyTextureToTexture=function(w,F,Y=null,W=null,q=0,vt=0){let Ct,yt,Et,Ut,Xt,he,It,oe,Oe,Ae=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(Y!==null)Ct=Y.max.x-Y.min.x,yt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,Ut=Y.min.x,Xt=Y.min.y,he=Y.isBox3?Y.min.z:0;else{let me=Math.pow(2,-q);Ct=Math.floor(w.width*me),yt=Math.floor(w.height*me),w.isDataArrayTexture?Et=Ae.depth:w.isData3DTexture?Et=Math.floor(Ae.depth*me):Et=1,Ut=0,Xt=0,he=0}W!==null?(It=W.x,oe=W.y,Oe=W.z):(It=0,oe=0,Oe=0);let we=ht.convert(F.format),ci=ht.convert(F.type),Rt;F.isData3DTexture?(Kt.setTexture3D(F,0),Rt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Kt.setTexture2DArray(F,0),Rt=B.TEXTURE_2D_ARRAY):(Kt.setTexture2D(F,0),Rt=B.TEXTURE_2D),gt.activeTexture(B.TEXTURE0),gt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),gt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),gt.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let bi=gt.getParameter(B.UNPACK_ROW_LENGTH),ve=gt.getParameter(B.UNPACK_IMAGE_HEIGHT),ws=gt.getParameter(B.UNPACK_SKIP_PIXELS),hi=gt.getParameter(B.UNPACK_SKIP_ROWS),uo=gt.getParameter(B.UNPACK_SKIP_IMAGES);gt.pixelStorei(B.UNPACK_ROW_LENGTH,Ae.width),gt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ae.height),gt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ut),gt.pixelStorei(B.UNPACK_SKIP_ROWS,Xt),gt.pixelStorei(B.UNPACK_SKIP_IMAGES,he);let ns=w.isDataArrayTexture||w.isData3DTexture,Es=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let me=Gt.get(w),ni=Gt.get(F),tn=Gt.get(me.__renderTarget),Ce=Gt.get(ni.__renderTarget);gt.bindFramebuffer(B.READ_FRAMEBUFFER,tn.__webglFramebuffer),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ze=0;Ze<Et;Ze++)ns&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(w).__webglTexture,q,he+Ze),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(F).__webglTexture,vt,Oe+Ze)),B.blitFramebuffer(Ut,Xt,Ut+Ct,Xt+yt,It,oe,It+Ct,oe+yt,B.DEPTH_BUFFER_BIT,B.NEAREST);gt.bindFramebuffer(B.READ_FRAMEBUFFER,null),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Gt.has(w)){let me=Gt.get(w),ni=Gt.get(F);gt.bindFramebuffer(B.READ_FRAMEBUFFER,k),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,X);for(let tn=0;tn<Et;tn++)ns?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,me.__webglTexture,q,he+tn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,me.__webglTexture,q),Es?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ni.__webglTexture,vt,Oe+tn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ni.__webglTexture,vt),q!==0?B.blitFramebuffer(Ut,Xt,Ut+Ct,Xt+yt,It,oe,It+Ct,oe+yt,B.COLOR_BUFFER_BIT,B.NEAREST):Es?B.copyTexSubImage3D(Rt,vt,It,oe,Oe+tn,Ut,Xt,Ct,yt):B.copyTexSubImage2D(Rt,vt,It,oe,Ut,Xt,Ct,yt);gt.bindFramebuffer(B.READ_FRAMEBUFFER,null),gt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Es?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Rt,vt,It,oe,Oe,Ct,yt,Et,we,ci,Ae.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Rt,vt,It,oe,Oe,Ae.width,Ae.height,Et,we,Ae.data):B.texSubImage3D(Rt,vt,It,oe,Oe,Ct,yt,Et,we,ci,Ae):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,vt,It,oe,Ct,yt,we,ci,Ae.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,vt,It,oe,Ae.width,Ae.height,we,Ae.data):B.texSubImage2D(B.TEXTURE_2D,vt,It,oe,Ct,yt,we,ci,Ae);gt.pixelStorei(B.UNPACK_ROW_LENGTH,bi),gt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve),gt.pixelStorei(B.UNPACK_SKIP_PIXELS,ws),gt.pixelStorei(B.UNPACK_SKIP_ROWS,hi),gt.pixelStorei(B.UNPACK_SKIP_IMAGES,uo),vt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Rt),gt.unbindTexture()},this.initRenderTarget=function(w){Gt.get(w).__webglFramebuffer===void 0&&Kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Kt.setTextureCube(w,0):w.isData3DTexture?Kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Kt.setTexture2DArray(w,0):Kt.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){J=0,U=0,N=null,gt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Ri={},Fu={},Zy=typeof pe>"u"?{}:pe,uc=n=>`assets/${n}?v=${Zy[n]||0}`;async function Jy(n){let[t,e]=await Promise.all([fetch(uc(n+".json")).then(i=>i.json()),fetch(uc(n+".bin")).then(i=>i.arrayBuffer())]);return t.buf=e,Ri[n]=t}var Va=n=>Fu[n]||=Jy(n).catch(t=>{throw delete Fu[n],t}),Du={pos:[Int16Array,3],nor:[Int8Array,3],sn:[Int8Array,3],zone:[Uint8Array,1],ao:[Uint8Array,1],jo:[Uint8Array,4],we:[Uint8Array,4],reg:[Uint8Array,1]};function dc(n,t){let e=Ri[n],i=e.pieces[t];if(!i)return null;if(i.d)return i.d;let s={n:i.n,meta:i,scale:1/(e.scale||16e3)};for(let r in Du)i[r]!==void 0&&(s[r]=new Du[r][0](e.buf,i[r],i.n*Du[r][1]));return s.idx=new Uint16Array(e.buf,i.idx,i.i),i.d=s}var Ky=new Ma,Uu=(n,t=!0)=>Fu[n]||=Ky.loadAsync(n).then(e=>(e.colorSpace=t?si:hn,e));var xi=[-1,1],zu=xi.flatMap(n=>xi.map(t=>[n,t])),Ga=(n,t,e,i=5)=>({t:n,s:i,c:t,rects:[[-200,-200,200,-e],[-200,e,200,200],[-200,-e,-e,e],[e,-e,200,e]]}),$p=n=>{let t=(h,u,f,x,m,g=.8)=>{for(let y of xi)h.box(-u,0,y*u,u,f,y*(u-g),x).box(y*u,0,-u+g,y*(u-g),f,u-g,x),m&&h.deco(-u-.08,f,y*(u+.08),u+.08,f+.16,y*(u-g-.08),m).deco(y*(u+.08),f,-u+g+.08,y*(u-g-.08),f+.16,u-g-.08,m)},e=(h,u,f,x,m,g)=>u.forEach(([y,M])=>h.box(y-m,f,M-m,y+m,x,M+m,g)),i=(h,u,f,x,m,g,y=!1)=>{for(let M=0;M<f;M++){let b=M/f*6.283+.2,A=x+M*37%9;h.prop(u,Math.cos(b)*A,0,Math.sin(b)*A,u==="casetta"?270-b*57.3:M*50,m*(1+M%3*.15),g?g[M%g.length]:null,y)}},s=(h,u,f,x=-3)=>[0,.9,1.9,2.7,3.7,4.6,5.5].forEach((m,g)=>h.prop(u,Math.cos(m)*f,x,Math.sin(m)*f,g*60,1.9+g%3*.25,null,!1));function r(){let h=new n("caserma","Caserma Civetta",24,{bake:2.2,sky:"notte",fog:[1910600,.01],sun:{dir:[.5,.6,.4],c:[.6,.7,1],w:1},amb:[.18,.21,.38],weather:"niente",apron:Ga("ciottoli",3423064,24,3.2)});h.box(-24,-1,-24,24,0,24,"lastricato").bounds(),t(h,24,5,"pietra","tegole"),h.house(-22,-23,22,-12,3.4,[{s:[["d",-15],["d",0],["d",15],["w",-19.5],["w",-10.5],["w",-5.5],["w",5.5],["w",10.5],["w",19.5]]},{s:[["d",-19.5],["d",19.5],["w",-14],["w",-9],["w",-4],["w",4],["w",9],["w",14]]}],"ocra","salvia",{floor:"cotto"});for(let u of xi){h.wall("z",u*8,-22.7,-12.3,.06,3.18,.25,"crema",[[-14.8,1.7,0,2.4]],"salvia").wall("z",u*8,-22.7,-12.3,3.4,6.58,.25,"crema",[[-17,1.7,0,2.4]],"salvia");let f=u<0?-21:15.6,x=u<0?-15.6:21;h.slab(u<0?-21.7:0,-22.7,u<0?0:21.7,-12.3,3.4,.22,"legno",[f,-22.7,x,-21.1]).ramp(f,.06,-22.7,x,3.4,-21.1,u<0?"+x":"-x","pietra",{stairs:1}).rail("x",-21.05,f+(u>0?.1:0),x-(u<0?.1:0),3.4,"salvia"),h.box(u*22,3.18,-12,u*17,3.4,12,"legno").rail("z",u*17.08,-12,12,3.4,"salvia"),e(h,[-9,-3,3,9].map(g=>[u*17.4,g]),0,3.18,.28,"crema"),h.box(u*23.2,0,-12,u*22,5,12,"ocra").light(u*19.5,2.7,0,void 0,45).light(u*19.5,2.7,9,void 0,25),h.box(u*17,3.4,12,u*2,4.3,12.35,"ocra").box(u*22,3.4,12,u*21.65,4.3,22.65,"ocra");let m=[6,11.2,16.4,21.7];h.wall("z",u*6,12.3,22.7,.06,3.18,.25,"crema",[[14.8,1.8,0,2.4]],"salvia");for(let g=0;g<3;g++){let y=m[g],M=m[g+1];g&&h.box(u*(y-.12),.06,17.4,u*(y+.12),3.18,22.7,"crema");let b=y+.9,A=y+2.7;for(let E=y+.3;E<M;E+=.32)(E<b||E>A)&&h.deco(u*E-.04,.06,17.38,u*E+.04,3.18,17.46,"legnoscuro");h.clip(u*y,.06,17.36,u*b,3.18,17.48).clip(u*A,.06,17.36,u*M,3.18,17.48).deco(u*y,2.5,17.34,u*M,2.62,17.5,"legnoscuro").prop("panchina",u*(y+M)/2,.06,21.9,180).light(u*(y+M)/2,2.7,19.8,void 0,22)}h.light(u*13,2.7,14.8,void 0,45).light(u*14.5,2.8,-17,void 0,70).light(u*14.5,6,-17,void 0,70),h.prop("scrivania",u*12.5,.06,-17.5,0).prop("scaffale",u*21.2,.06,-17,90).prop("scrivania",u*13.5,3.4,-15,180).prop("scaffale",u*11.5,3.4,-22.2).prop("cassa",u*20.8,3.4,-13.4,0,.9)}h.slab(-21.7,-22.7,21.7,-12.3,6.8,.22,"legnoscuro").gable(-22,-23,22,-12,6.8,2.6,"x","tegole").light(0,2.8,-17,void 0,70).light(0,6,-17,void 0,70),h.prop("scrivania",-3,.06,-18.5,0).prop("scrivania",3,.06,-18.5,0).prop("vaso",6.8,.06,-13.2).prop("vaso",-6.8,.06,-13.2).prop("tavolo",0,3.4,-17).prop("scaffale",-5,3.4,-22.2).prop("scaffale",5,3.4,-22.2),h.house(-22,12,22,23,3.4,[{n:[["d",-13],["d",13],["w",-19.5],["w",-8.5],["w",8.5],["w",19.5]]}],"ocra","salvia",{floor:"cemento"}).slab(-21.7,12.3,21.7,22.7,3.4,.22,"cotto").box(-22,3.4,22.65,22,4.3,23,"ocra").ramp(-2,0,6,2,3.4,12,"+z","pietra",{stairs:1}).light(0,2.7,18,void 0,60),h.prop("scrivania",0,.06,19,180).prop("scaffale",-4.6,.06,22.2).prop("scaffale",4.6,.06,22.2).prop("cassa",-9,3.4,18).prop("cassa",9,3.4,18).prop("cassa",10.2,3.4,18.2,0,.8).prop("vaso",-3,3.4,13).prop("vaso",3,3.4,13).box(-3,3.4,18,3,4.5,18.5,"crema"),h.box(-2.4,0,-4.4,2.4,9,.4,"mattoni").deco(-2.7,0,-4.7,2.7,.5,.7,"pietra").deco(-2.7,8.8,-4.7,2.7,9.3,.7,"salvia").deco(-2.6,5,-4.6,2.6,5.2,.6,"salvia").prop("civetta",0,9.3,-2,0,1.3,null,!1);for(let[u,f]of[[.4,1],[-4.4,-1]])h.deco(-1.3,5.8,u,1.3,8.4,u+f*.08,"crema").deco(-.06,7.05,u+f*.08,.06,8.1,u+f*.14,"legnoscuro").deco(-.06,7.05,u+f*.08,.8,7.17,u+f*.14,"legnoscuro").light(0,7,u+f*2.2,void 0,30);return h.prop("auto",-9.5,0,-4.5,35,1,["#e9dcc0","#2f7d6d"]).prop("auto",9.5,0,2,0,1,["#e9dcc0","#2f7d6d"]).box(-13,0,4.2,-6,1.1,5.2,"muschio").box(6.5,0,-8,13,1.1,-7,"muschio").box(-6.4,0,-8.6,-5.4,1.1,-5,"muschio").box(5.4,0,6,6.4,1.1,9.4,"muschio").prop("pozzo",-10,0,9).prop("panchina",9.6,0,9.6,180).prop("cassa",14.4,0,-3).prop("cassa",-14.6,0,1.4).prop("botte",14.6,0,6.8).prop("botte",-14.8,0,-8.6),[[-14,-10],[14,-10],[-4.4,8],[4.4,4]].forEach(([u,f])=>h.lamp(u,0,f)),h.wires.push([[-17,4.6,-10],[-2.4,6,-2]],[[17,4.6,-10],[2.4,6,-2]],[[-17,4.6,10],[-2.4,6,-2]],[[17,4.6,10],[2.4,6,-2]]),i(h,"casetta",14,40,1.3,[["#a07a4a","#3a2618","sole"],["#7d8a6a","#3a2618","sole"],["#9a5a40","#3a2618","sole"]]),[[-15,.06,-18.8],[15,.06,-18.8],[0,.06,-14.5],[-13,3.4,-18.5],[13,3.4,-18.5],[0,3.4,-14],[-19.5,3.4,0],[19.5,3.4,0],[-19.5,0,6],[19.5,0,-6],[-12,3.4,15],[12,3.4,15],[-13,.06,15],[13,.06,15],[0,.06,15.5],[-8,0,0],[8,0,-4],[0,0,-8.5],[-19,.06,19.6],[19,.06,19.6]].forEach(u=>h.spawn(...u)),[[0,3.4,-19.5],[0,3.4,20.5],[-19.5,0,-6],[19.5,0,6],[-8.6,.06,19.6],[8.6,.06,19.6],[0,0,3.4]].forEach(u=>h.medkit(...u)),h}function a(){let h=new n("rocca","Rocca Brina",25,{bake:4,sky:"alba",fog:[14202063,.006],sun:{dir:[-.6,.5,.45],c:[1,.78,.72],w:3.4},amb:[.52,.54,.82],weather:"neve",apron:Ga("neve",13616354,25)});h.box(-25,-1,-25,25,0,25,"neve").bounds(),t(h,25,6.2,"brina","neve");for(let u of xi)for(let f=-23.6;f<24;f+=3.4)h.deco(f,6.36,u*25,f+1.6,7.3,u*24.4,"lilla").deco(u*25,6.36,f,u*24.4,7.3,f+1.6,"lilla");for(let[u,f]of zu){let x={},m={};x[u<0?"e":"w"]=[["d",f*18]],x[f<0?"s":"n"]=[["d",u*18]],m[u<0?"e":"w"]=[["d",f*20.7],["w",f*17]],m[f<0?"s":"n"]=[["d",u*20.7],["w",u*17]];let g=Math.min(u*15,u*24.1),y=Math.min(f*15,f*24.1),M=g+9.1,b=y+9.1,A=[u*17,u*22.2].sort((T,L)=>T-L),E=[f*22.2,f*23.8].sort((T,L)=>T-L),v=u*f>0?"rosatetto":"lilla";h.house(g,y,M,b,3.4,[x,m],"brina","lilla",{floor:"legno"}).slab(g+.3,y+.3,M-.3,b-.3,3.4,.22,"legno",[A[0],E[0],A[1],E[1]]).ramp(A[0],.06,E[0],A[1],3.4,E[1],u>0?"+x":"-x","brina",{stairs:1}).rail("x",f*22.15,u>0?A[0]:A[0]+.1,u>0?A[1]-.1:A[1],3.4,"legnoscuro"),h.slab(g+.3,y+.3,M-.3,b-.3,6.8,.22,"legnoscuro").gable(g,y,M,b,6.8,5,u*f>0?"x":"z",v,.4).light(u*19.5,2.8,f*19.5,void 0,60).light(u*19.5,6,f*19.5,void 0,60),h.prop(["tavolo","botte","scaffale","cassa"][u+1+(f+1)/2],u*22,.06,f*17.2,90).prop("cassa",u*16.2,3.4,f*23,0,.9),h.box(u*8,1.6,f*8,u*3.4,2.55,f*7.6,"brina").box(u*8,1.6,f*7.6,u*7.6,2.55,f*3.4,"brina").deco(u*8.05,2.55,f*8.05,u*3.35,2.65,f*7.55,"neve").deco(u*8.05,2.55,f*7.55,u*7.55,2.65,f*3.35,"neve").box(u*5,1.6,f*5,u*4.2,5.4,f*4.2,"lilla").deco(u*5.2,1.6,f*5.2,u*4,2,f*4,"brina"),h.prop("abete",u*9.8,0,f*13.2,u*40,1).lamp(u*5,0,f*12.6)}for(let u of xi)h.box(-15,3.18,u*19,15,3.4,u*24.2,"legno").box(u*19,3.18,-15,u*24.2,3.4,15,"legno").rail("x",u*19.08,-15,-1.6,3.4).rail("x",u*19.08,1.6,15,3.4).rail("z",u*19.08,-15,15,3.4),e(h,[-12,-6.5,6.5,12].flatMap(f=>[[f,u*19.35],[u*19.35,f]]).concat([[u*19.35,0]]),0,3.18,.32,"brina"),h.ramp(-1.6,0,u*13.4,1.6,3.4,u*19,u>0?"+z":"-z","brina",{stairs:1}),h.light(-8,2.7,u*21.5,void 0,35).light(8,2.7,u*21.5,void 0,35).light(u*21.5,2.7,-8,void 0,35).light(u*21.5,2.7,8,void 0,35).prop("cassa",u*8.6,3.4,u*23.3).prop("botte",u*23.4,3.4,u*6).prop("regalo",-u*23,3.4,u*3,0,1,["#7a5fb0","#f3e6f0"]),h.box(u*10.6,0,-10.5,u*18.4,.03,10.5,"ghiaccio").box(u*13.2,0,-7.2,u*14.4,1.3,-3.2,"neve").box(u*15.4,0,3,u*16.6,1.3,7.4,"neve").prop("cristallo",u*16.2,.03,-1.4,20,1,null).prop("cristallo",u*12.6,.03,8,70,.8,null).box(u*9,0,u*15.6,u*13,1.1,u*16.6,"neve");return h.box(-8,0,-8,8,1.6,8,"brina").ramp(-2.2,0,-11.2,2.2,1.6,-8,"+z","pietra",{stairs:1}).ramp(-2.2,0,8,2.2,1.6,11.2,"-z","pietra",{stairs:1}).ramp(-11.2,0,-2.2,-8,1.6,2.2,"+x","pietra",{stairs:1}).ramp(8,0,-2.2,11.2,1.6,2.2,"-x","pietra",{stairs:1}),h.box(-5.6,5.4,-5.6,5.6,5.8,5.6,"lilla").gable(-5.6,-5.6,5.6,5.6,5.8,3.4,"x","rosatetto",.3).prop("cristallo",0,1.6,0,0,1.5,null).light(1.8,3.2,1.8,[.7,.75,1],50).light(-1.8,3.2,-1.8,[1,.7,.85],50).prop("pupazzo",-10,0,-15.4,30),s(h,"monte",92,-2),i(h,"abete",24,40,1.8),[[-18,.06,-18],[18,.06,-18],[-18,.06,18],[18,.06,18],[-18,3.4,-18],[18,3.4,-18],[-18,3.4,18],[18,3.4,18],[0,3.4,-22],[0,3.4,22],[-21.5,3.4,0],[21.5,3.4,0],[-21.5,0,3],[21.5,0,-3],[-6,0,-22],[6,0,22],[-13,0,0],[13,0,0],[6,1.6,-3],[-6,1.6,3]].forEach(u=>h.spawn(...u)),[[0,1.6,3.4],[0,1.6,-3.4],[-21.5,3.4,-10],[21.5,3.4,10],[0,0,22],[0,0,-22],[-13,.03,-9],[13,.03,9]].forEach(u=>h.medkit(...u)),h}function o(){let h=new n("serra","Serra Zero",23,{bake:1.5,sky:"notte",fog:[2760784,.01],sun:{dir:[-.3,.7,.5],c:[.62,.62,1],w:1.1},amb:[.22,.19,.4],weather:"spore",apron:Ga("neve",2371644,23)}),u=[.78,.42,1],f=[1,.72,.4];h.box(-23,-1,-23,23,0,23,"muschio").bounds(),t(h,23,5,"pannello","viola"),h.box(-11,0,-1.6,11,.05,1.6,"piastrelle").box(-1.6,0,-13,1.6,.05,-1.6,"piastrelle").box(-1.6,0,1.6,1.6,.05,13,"piastrelle");for(let x of xi){let m=x<0?"e":"w",g=x<0?"s":"n",y=x<0?"n":"s",M=(P,k)=>x<0?[P,k]:[-k,-P],[b,A]=M(-22,-11),E={};E[m]=[["g",-x*5],["b",x*4.6]],E[g]=[["d",x*14]],E[y]=[["d",x*17]],h.house(b,-9,A,9,3.6,[E],"pannello","viola",{floor:"menta"}).slab(b+.3,-8.7,A-.3,8.7,3.6,.22,"pannello");let v=M(-21.6,-19.2),T=-x;h.ramp(v[0],0,T*9,v[1],3.6,T*15,T>0?"-z":"+z","acciaio",{stairs:1});let L=M(-19.1,-11);h.rail("x",T*8.92,L[0],L[1],3.6,"viola").rail("x",-T*8.92,b,A,3.6,"viola").rail("z",x*11.08,-8.9,-1.4,3.6,"viola").rail("z",x*11.08,1.4,8.9,3.6,"viola"),h.light(x*16.5,3,-5,f,70).light(x*16.5,3,5,u,70).light(x*16.5,6,0,u,50).prop("scrivania",x*18.6,.06,0,90).prop("scaffale",x*21.2,.06,-5,90).prop("scaffale",x*21.2,.06,5,90).prop("aiuola",x*14.2,.06,x*-.4).prop("aiuola",x*17.4,3.6,4.4).prop("aiuola",x*16,3.6,-4.6).prop("cassa",x*20.6,3.6,0).box(x*15,.06,-3.4,x*18,1.5,-3.1,"viola");let C={};C[x<0?"s":"n"]=[["g",0],["w",-5],["w",5]],C.w=[["d",x*19.6]],C.e=[["d",x*19.6]];let D=x<0?-22:13;h.house(-8,D,8,D+9,3.6,[C],"pannello","arancio",{floor:"menta"}).slab(-7.7,D+.3,7.7,D+8.7,3.6,.22,"pannello");let O=x<0?[8,14]:[-14,-8];h.ramp(O[0],0,x*14,O[1],3.6,x*16.2,x<0?"-x":"+x","acciaio",{stairs:1}).rail("x",x*13.08,-8,8,3.6,"arancio").rail("z",x*7.92,x<0?-22:13,x<0?-13:22,3.6,"arancio"),h.light(0,3,x*17.5,f,80).light(0,6,x*17.5,u,40).prop("scrivania",-4.4,.06,x*18).prop("scrivania",4.4,.06,x*18).prop("aiuola",0,.06,x*20.4).prop("scaffale",-4,3.6,x*20).prop("cassa",4,3.6,x*18).prop("aiuola",0,3.6,x*17),h.prop("fungone",x*5.4,0,-6.4,30,1.1,["#8a4fd0","#f0d8ff"]).prop("fungone",x*6,0,6.6,70,1,["#e8813a","#ffe6c8"]).prop("fungone",x*18,0,x*18,10,1.3,["#8a4fd0","#f0d8ff"]).prop("aiuola",x*9.4,0,9.8).prop("aiuola",x*9.2,0,-9.8).light(x*5.4,1.9,-4.6,u,35).light(x*6,1.8,8.4,f,35).light(x*16,2.4,x*17,u,45),h.prop("roccia",x*14.5,0,x*20,20).prop("roccia",x*18,0,-x*19.8,70,1.2).box(x*11.4,0,-x*12,x*14.6,1.1,-x*11.2,"viola").prop("centina",0,0,x*4.4,0,1,null,!1).prop("centina",0,0,x*9.4,0,1,null,!1)}return h.box(-11,3.38,-1.3,11,3.6,1.3,"acciaio").rail("x",-1.24,-11,11,3.6,"viola").rail("x",1.24,-11,11,3.6,"viola"),e(h,[[-3.4,-1],[-3.4,1],[3.4,-1],[3.4,1]],0,3.38,.16,"viola"),h.prop("aiuola",0,.05,0).light(0,2.6,0,u,50),s(h,"collina",100),i(h,"fungone",12,32,3.2,[["#8a4fd0","#f0d8ff"],["#e8813a","#ffe6c8"]]),[[-16.5,.06,6.6],[16.5,.06,-6.6],[-14,3.6,0],[14,3.6,0],[-18,3.6,7],[18,3.6,-7],[-6,.06,-15],[6,.06,15],[5,3.6,-15.6],[-5,3.6,15.6],[0,.05,-7],[0,.05,7],[-9,0,4.4],[9,0,-4.4],[-16,0,-12.6],[16,0,12.6],[-19.6,0,-17],[19.6,0,15],[0,3.6,0],[-11,0,19.6],[11,0,-19.6]].forEach(x=>h.spawn(...x)),[[-6.5,0,0],[6.5,0,0],[0,3.6,-20],[0,3.6,20],[-13,3.6,7],[13,3.6,-7],[-16.5,.06,-6],[16.5,.06,6]].forEach(x=>h.medkit(...x)),h}function l(){let h=new n("villa","Villa Girasole",23,{bake:4.5,sky:"giorno",fog:[12902638,.005],sun:{dir:[.45,.8,.5],c:[1,.93,.78],w:4.6},amb:[.5,.62,.82],weather:"niente",apron:Ga("neve",8364114,23)});for(let u of[[-23,-23,23,2],[-23,10,23,23],[-23,2,-6,10],[6,2,23,10]])h.box(u[0],-1,u[1],u[2],0,u[3],"prato");h.bounds(),t(h,23,3,"panna","tegole",.6),h.box(-6,-1,2,6,-.55,10,"menta").box(-6,-.55,2,6,-.27,2.7,"menta").box(-6,-.55,9.3,6,-.27,10,"menta").box(-6,-.55,2.7,-5.3,-.27,9.3,"menta").box(5.3,-.55,2.7,6,-.27,9.3,"menta").deco(-6,-.5,2,6,-.2,10,"acqua"),h.box(-8,0,0,8,.05,2,"cotto").box(-8,0,10,8,.05,12,"cotto").box(-8,0,2,-6,.05,10,"cotto").box(6,0,2,8,.05,10,"cotto").box(-16,0,-10,16,.05,-6.4,"cotto").box(-1.6,0,-6.4,1.6,.05,0,"cotto").box(-1.6,0,12,1.6,.05,22.4,"cotto"),h.house(-16,-22,16,-10,3.3,[{s:[["g",0],["d",-11],["d",11],["w",-7],["w",7],["w",-14],["w",14]],w:[["d",-16]],e:[["d",-16]]},{s:[["d",-9],["d",9],["w",-3],["w",3],["w",-13],["w",13]],w:[["w",-16]],e:[["w",-16]]}],"giallo","panna",{floor:"cotto"}),h.slab(-15.7,-21.7,15.7,-10.3,3.3,.22,"legno",[-4.5,-21.7,1.2,-20.1]).ramp(-4.5,.06,-21.7,1.2,3.3,-20.1,"+x","legnoscuro",{stairs:1}).rail("x",-20.05,-4.5,1.1,3.3,"panna").slab(-15.7,-21.7,15.7,-10.3,6.6,.22,"panna").gable(-16,-22,16,-10,6.6,2.6,"x","tegole");for(let u of xi)h.wall("z",u*5,-21.7,-10.3,.06,3.08,.25,"celeste",[[-14,2.2,0,2.5]],"panna").wall("z",u*5,-21.7,-10.3,3.3,6.38,.25,"celeste",[[-13.4,1.7,0,2.4]],"panna").light(u*10.5,2.7,-16,[1,.85,.6],60).light(u*10.5,5.9,-16,[1,.85,.6],60);h.light(0,2.7,-15,[1,.85,.6],60).light(0,5.9,-15,[1,.85,.6],50),h.prop("divano",-10.4,.06,-18.4,0,1,["#d8683e","#f3d9a0"]).prop("divano",-13.8,.06,-14.4,90,1,["#d8683e","#f3d9a0"]).prop("tavolo",-10.2,.06,-15.4,0,.7).prop("scaffale",-8,.06,-21.2).prop("tavolo",10.4,.06,-15.6).prop("scaffale",14.9,.06,-19.4,90).box(6.4,.06,-21.6,13,1,-20.8,"turchese").deco(6.3,1,-21.65,13.1,1.08,-20.7,"panna").prop("vaso",3.9,.06,-11.2).prop("vaso",-3.9,.06,-11.2),h.prop("letto",-11.6,3.3,-19.6,0,1,["#3f8fa0","#f6efe0"]).prop("letto",11.6,3.3,-19.6,0,1,["#e0a030","#f6efe0"]).prop("scaffale",-14.9,3.3,-13,90).prop("scaffale",6,3.3,-18.4,90).prop("divano",2.6,3.3,-16.6,180,.9,["#4f8a6a","#f3e6c8"]),h.box(-16,3.08,-10,16.6,3.3,-7,"cotto").box(14,3.08,-7,16.6,3.3,-4,"cotto").rail("x",-7.08,-16,14,3.3,"panna").rail("z",16.52,-10,-4,3.3,"panna").rail("z",14.08,-7,-4,3.3,"panna").ramp(-22.2,0,-9.6,-16,3.3,-7.2,"+x","cotto",{stairs:1}),e(h,[[-12.6,-7.3],[-5,-7.3],[5,-7.3],[12.6,-7.3],[16.3,-7.3]],0,3.08,.22,"panna"),h.house(14,-4,22,8,3.3,[{w:[["d",2],["w",-2],["w",6]],s:[["d",20.4]],n:[["d",19.4]]}],"rosa","panna",{floor:"cotto"}).slab(14.3,-3.7,21.7,7.7,3.3,.22,"cotto").box(16.6,3.3,-4,22,4.1,-3.7,"rosa").box(21.7,3.3,-3.7,22,4.1,8,"rosa").box(14,3.3,-4,14.3,4.1,8,"rosa").box(17.4,3.3,7.7,21.7,4.1,8,"rosa").ramp(14.4,0,8,17.4,3.3,14,"-z","cotto",{stairs:1}),h.prop("divano",18,.06,5.4,180,1,["#3f8fa0","#f3e6c8"]).prop("scaffale",18,.06,-3.2).prop("ombrellone",19.6,3.3,4,0,1,["#e0a030","#f6efe0"]).prop("tavolo",19.4,3.3,1.4,0,.8).prop("vaso",15,3.3,6.6).light(18,2.7,2,[1,.85,.6],60),h.box(-21.4,0,-4.4,-11.4,.1,7,"legno"),e(h,[-21,-16.4,-11.8].flatMap(u=>[[u,-4],[u,6.6]]),0,3,.16,"legnoscuro");for(let u=-4.6;u<7.4;u+=1.2)h.deco(-21.8,3.1,u,-11,3.24,u+.18,"legnoscuro");for(let u of[-21,-16.4,-11.8])h.deco(u-.1,2.96,-4.6,u+.1,3.12,7.2,"legnoscuro");h.box(-19.8,3.24,-3,-13.4,3.4,5.4,"muschio").prop("tavolo",-16.4,.1,1.2).prop("tavolo",-16.4,.1,-2).prop("panchina",-20.4,.1,2,90).prop("vaso",-12.4,.1,5.6);for(let u=0;u<5;u++)for(let f=0;f<2;f++)h.prop("girasole",-11.8+u*1.25,.35,13.5+f*1.1,u*40+f*70,1+u%2*.15,null,!1).prop("girasole",4.6+u*1.25,.35,19+f*1.1,u*60+f*30,1+u%2*.15,null,!1);return h.box(-12.6,0,13,-6,.4,15.2,"cotto").clip(-12.6,.4,13,-6,2.1,15.2).box(3.8,0,18.5,10.4,.4,20.7,"cotto").clip(3.8,.4,18.5,10.4,2.1,20.7),h.box(-20.6,0,11.6,-15,.4,21,"cotto").box(-20.6,.4,11.6,-20.2,1.3,21,"panna").box(-20.2,.4,20.6,-15,1.3,21,"panna").box(3,0,14,10.6,1.15,15,"muschio").box(-9.6,0,18.4,-3,1.15,19.4,"muschio").box(12,0,16.6,13,1.15,21,"muschio").prop("auto",18.4,0,18.4,20,1,["#e0683a","#f3e6c8"]),e(h,[[-20.4,11.8],[-15.2,11.8],[-20.4,20.8],[-15.2,20.8]],.4,3,.18,"panna"),h.box(-21,3,11.2,-14.6,3.16,21.4,"panna").gable(-20.8,11.4,-14.8,21.2,3.16,1.4,"z","tegole",.2).prop("divano",-18.8,.4,16.4,90,1,["#e0a030","#f6efe0"]),h.prop("ombrellone",-9.6,0,3.4,0,1.1,["#3f8fa0","#f6efe0"]).prop("ombrellone",9.8,0,8.6,0,1.1,["#e0683a","#f6efe0"]).prop("panchina",-9.8,0,6.6,90).prop("panchina",9.6,0,4,270).prop("cassa",11.6,0,-4.4).prop("vaso",-8.6,0,-5.8).prop("vaso",8.4,0,-5.8).prop("cipresso",-10.2,0,-4.6).prop("cipresso",10.4,0,12.4).prop("cipresso",-2.8,0,15.2).prop("cipresso",21.4,0,11).prop("cipresso",-21.8,0,9.6),s(h,"collina",96),i(h,"cipresso",22,30,1.6),i(h,"casetta",5,52,1.2,[["#e8b07a","#b5573f","sole"],["#ecd08a","#b5573f","sole"]]),[[-10,.06,-12],[8,.06,-13],[0,.06,-13],[-8,3.3,-14.6],[8,3.3,-14],[0,3.3,-12],[-12,3.3,-8.6],[6,3.3,-8.6],[17,3.3,0],[18,.06,1],[-19,.1,5],[-13.6,.1,-3],[-18,0,-12.4],[19,0,-12],[20,0,13.6],[0,.05,20],[-12,0,20],[8,0,17],[-10.6,0,10],[3,.05,-3]].forEach(u=>h.spawn(...u)),[[0,-.55,6],[0,3.3,-18.6],[19.4,3.3,6.6],[-16.4,.4,14],[8,0,21.6],[-18,.1,-.4],[18,0,-18]].forEach(u=>h.medkit(...u)),h}function c(){let h=new n("fabbrica","Fabbrica di Panettoni",22,{bake:3.2,sky:"giorno",fog:[15257518,.005],sun:{dir:[.3,.9,.25],c:[1,.92,.8],w:4},amb:[.55,.62,.78],weather:"niente"}),u=[1,.8,.52];h.box(-22,-1,-22,22,0,22,"piastrelle").bounds(),t(h,22,8.5,"panna",null);for(let f of xi)h.deco(-21.2,0,f*21.2,21.2,1.2,f*21.12,"ciliegia").deco(f*21.2,0,-21.1,f*21.12,1.2,21.1,"ciliegia").deco(-21.2,3.2,f*21.2,21.2,4.2,f*21.12,"menta").deco(f*21.2,3.2,-21.1,f*21.12,4.2,21.1,"menta");h.slab(-22,-22,22,22,8.8,.3,"panna",[-7,-7,7,7]);for(let f of[-14,-7,7,14])h.deco(-21.2,7.9,f-.15,21.2,8.5,f+.15,"ciliegia");for(let f of[-3.5,0,3.5])h.deco(f-.08,8.55,-7,f+.08,8.75,7,"ciliegia");for(let f of xi){h.box(-21.2,2.98,f*21.2,21.2,3.2,f*16.6,"legno").box(f*21.2,2.98,-16.6,f*16.6,3.2,16.6,"legno"),e(h,[-16.8,-8.4,0,8.4,16.8].map(g=>[g,f*16.8]).concat([[f*16.8,-10.6],[f*16.8,10.6]]),0,2.98,.22,"ciliegia");let x=f<0?[[-16.6,-13.2],[-10.4,16.6]]:[[-16.6,10.4],[13.2,16.6]];for(let[g,y]of x)h.rail("x",f*16.68,g,y,3.2,"ciliegia");let m=f<0?[[-16.6,-1.6],[1.6,5.8],[8.6,16.6]]:[[-16.6,-8.6],[-5.8,-1.6],[1.6,16.6]];for(let[g,y]of m)h.rail("z",f*16.68,g,y,3.2,"ciliegia");h.ramp(f*13.2,0,f*11,f*10.4,3.2,f*16.6,f>0?"+z":"-z","acciaio",{stairs:1}).ramp(f*11,0,-f*8.6,f*16.6,3.2,-f*5.8,f>0?"+x":"-x","acciaio",{stairs:1}),h.rail("x",f*1.52,-16.6,16.6,3.2,"ciliegia");for(let g of[-13,-4.5,4.5,13])h.prop("forno",g,0,f*20.1,f<0?0:180,1,g*f>0?["#c8433a"]:["#3f8f86"]).light(g,1.8,f*17.6,[1,.62,.32],28);h.box(-9,0,f*9.6,-1.4,.95,f*8.4,"acciaio").box(1.4,0,f*9.6,9,.95,f*8.4,"acciaio").deco(-9.05,.95,f*9.5,-1.35,1.02,f*8.5,"legnoscuro").deco(1.35,.95,f*9.5,9.05,1.02,f*8.5,"legnoscuro");for(let g of[-7.8,-5.6,-3.2,3.2,5.6,7.8])h.prop("panettone",g,1.02,f*9,g*30,.85,null,!1).clip(g-.35,1.02,f*9-.35,g+.35,1.75,f*9+.35);h.prop("impastatrice",f*7.4,0,f*4.4,f*90,1,["#3f8f86"]).prop("panettone",-f*6.6,0,f*4.4,0,2.6).prop("cassa",f*13.8,0,f*3).prop("cassa",f*13.8,0,f*4.3).prop("cassa",f*13.8,1.2,f*3.6,0,.9).prop("pallet",-f*13.6,0,f*10.4).prop("muletto",-f*13.4,0,f*13.6,90,1,["#d9a02b","#7a2b2b"]).prop("scaffale",f*20.6,0,-11,90).prop("scaffale",f*20.6,0,11,90).prop("scaffale",f*20.6,0,3.4,90).prop("botte",f*20.4,0,0).prop("regalo",f*19.8,0,-4,0,1,["#c8433a","#f3e6c8"]),h.prop("regalo",f*19.8,3.2,f*19.6,0,1.1,["#c8433a","#f3e6c8"]).prop("regalo",f*18.4,3.2,f*20,0,.8,["#3f8f86","#f0c860"]).prop("scrivania",-f*18.8,3.2,f*18.8,0).prop("tavolo",-f*5,3.2,f*19.4).prop("cassa",f*6,3.2,f*20).prop("cassa",f*20,3.2,f*8).prop("panettone",-f*20,3.2,f*9,0,1.3).prop("scaffale",f*1,3.2,f*20.7).box(-2.6,0,f*5.8,2.6,1.15,f*5.3,"ciliegia").box(-f*11.6,0,f*1.2,-f*11,2.2,-f*3,"menta");for(let g of[-11,0,11])h.light(g,6.4,f*11,u,190,.4);h.light(f*13,6.4,0,u,190,.4).light(f*19,2.5,-8,u,35).light(f*19,2.5,8,u,35).light(f*19,5.8,f*19,u,70).light(-f*19,5.8,f*19,u,70)}return h.box(-16.6,2.98,-1.6,16.6,3.2,1.6,"legno"),e(h,[[-8.4,0],[8.4,0]],0,2.98,.3,"ciliegia"),h.prop("cassa",0,0,0,0,1.1).light(0,2.4,2.4,u,22).light(0,2.4,-2.4,u,22),[[-18,0,-14],[18,0,14],[-9,0,-18],[9,0,18],[0,0,-18],[0,0,18],[-18,0,7],[18,0,-7.4],[-18.6,3.2,-6],[18.6,3.2,5.6],[10,3.2,-18.6],[-10,3.2,18.6],[0,3.2,0],[18.6,3.2,-17],[-18.6,3.2,16],[0,0,-11.6],[0,0,11.6],[-10.6,0,6.8],[10.6,0,-11.6],[-3,0,3]].forEach(f=>h.spawn(...f)),[[0,0,-7],[0,0,7],[-7,3.2,0],[7,3.2,0],[-18.6,0,-8],[18.6,0,8],[0,3.2,-18.4],[0,3.2,18.4]].forEach(f=>h.medkit(...f)),h}function d(){let h=new n("arena","Arena Coriandoli",24,{bake:4,sky:"giorno",fog:[15785152,.005],sun:{dir:[-.5,.75,.4],c:[1,.92,.76],w:4.6},amb:[.52,.62,.82],weather:"coriandoli",apron:Ga("neve",13218428,24)});h.box(-24,-1,-24,24,0,24,"sabbia").bounds();let u=["turchese","panna","arancio","panna"];for(let f=0;f<16;f++)for(let x of xi){let m=-24+f*3;h.box(m,0,x*24,m+3,4,x*23.2,u[f%4]);let g=Math.max(-23.2,m),y=Math.min(23.2,m+3);h.box(x*24,0,g,x*23.2,4,y,u[(f+2)%4])}for(let f of xi)h.deco(-24.1,4,f*24.1,24.1,4.2,f*23.1,"viola").deco(f*24.1,4,-23.1,f*23.1,4.2,23.1,"viola");h.box(-5.4,0,-5.4,5.4,1.2,5.4,"turchese").deco(-5.5,1.08,-5.5,5.5,1.22,5.5,"panna").box(-2.8,1.2,-2.8,2.8,2.4,2.8,"arancio").deco(-2.9,2.28,-2.9,2.9,2.42,2.9,"panna").prop("tamburo",0,2.42,0,0,1,["#7a4fb0","#f3e6c8"]),h.ramp(-1.6,0,-9,1.6,1.2,-5.4,"+z","legno").ramp(-1.6,0,5.4,1.6,1.2,9,"-z","legno").ramp(-9,0,-1.6,-5.4,1.2,1.6,"+x","legno").ramp(5.4,0,-1.6,9,1.2,1.6,"-x","legno").ramp(2.8,1.2,-2.6,5.3,2.4,-1,"-x","legno").ramp(-5.3,1.2,1,-2.8,2.4,2.6,"+x","legno");for(let f of xi){for(let x=0;x<6;x++)h.box(-11,0,f*(17.2+x),11,.45*(x+1),x<5?f*(18.2+x):f*23.2,x%2?"panna":f>0?"viola":"ciliegia");h.box(-4.4,2.7,f*22.4,4.4,3.8,f*22.1,"legno").prop("palloncini",-10,2.7,f*22.8,0,1,null,!1).prop("palloncini",10,2.7,f*22.8,60,1,null,!1),h.box(f*23.2,2.6,-5.5,f*17.8,2.8,5.5,"legno").rail("z",f*17.88,-5.5,5.5,2.8,"viola").ramp(f*23.2,0,5.5,f*20.6,2.8,11,"-z","legno").ramp(f*23.2,0,-11,f*20.6,2.8,-5.5,"+z","legno").rail("x",5.42,f<0?-20.6:17.8,f<0?-17.8:20.6,2.8,"viola").rail("x",-5.42,f<0?-20.6:17.8,f<0?-17.8:20.6,2.8,"viola"),e(h,[-5.2,0,5.2].map(x=>[f*18.1,x]),0,2.6,.2,"legnoscuro"),h.prop("balla",f*21.6,2.8,0,90).prop("balla",f*21.6,0,1.6,90),h.box(f*12,0,-3,f*12.8,2.3,3,"viola").deco(f*11.95,2.3,-3.05,f*12.85,2.42,3.05,"panna").box(-3,0,f*12.2,3,2.3,f*13,"ciliegia").deco(-3.05,2.3,f*12.15,3.05,2.42,f*13.05,"panna")}return zu.forEach(([f,x],m)=>{let g={},y=["turchese","arancio","ciliegia","viola"][m];g[f<0?"e":"w"]=[["g",x*18.6]],g[x<0?"s":"n"]=[["g",f*18.6]];let M=Math.min(f*14.2,f*23.1),b=Math.min(x*14.2,x*23.1);h.house(M,b,M+8.9,b+8.9,3.4,[g],"panna",y,{floor:"legno"}).slab(M+.3,b+.3,M+8.6,b+8.6,3.4,.2,y).gable(M,b,M+8.9,b+8.9,3.4,2.8,m%3?"x":"z",y,.5).light(f*18.6,2.8,x*18.6,[1,.85,.6],60).prop("tamburo",f*21.4,.06,x*21.4,0,1,["#d8483a","#f3e6c8"]).prop("cassa",f*21.8,.06,x*16).prop("balla",f*16.4,.06,x*21.8),h.prop("balla",f*9.6,0,x*6.4,m*90).prop("balla",f*9.6,m%2?.9:0,x*(m%2?6.4:8),m*90).prop("tamburo",f*6.6,0,x*10.4,0,1,[["#d8483a","#2f8f9a","#e08a2e","#7a4fb0"][m],"#f3e6c8"]).box(f*14.6,0,x*8.4,f*17,1.15,x*9.4,["arancio","turchese","viola","ciliegia"][m]).prop("palloncini",f*13.4,0,x*13.4,m*40,1,null,!1),h.wires.push([[f*14,4.6,x*14],[0,7,0]])}),h.box(-.12,2.42,-.12,.12,7.2,.12,"legnoscuro"),s(h,"collina",98),i(h,"cipresso",14,34,1.7),[[-18,.06,-18],[18,.06,-18],[-18,.06,18],[18,.06,18],[-20,2.8,-3],[20,2.8,3],[-8,2.25,-21.7],[8,2.25,21.7],[0,0,-15],[0,0,15],[-15,0,0],[15,0,0],[-4,1.22,-4],[4,1.22,4],[-12,0,-9],[12,0,9],[12,0,-10],[-12,0,10],[-19.4,0,-2.6],[19.4,0,-2.6]].forEach(f=>h.spawn(...f)),[[0,2.42,1.9],[-20,2.8,3.6],[20,2.8,-3.6],[0,0,10.4],[0,0,-10.4],[-16.6,.06,18.6],[16.6,.06,-18.6]].forEach(f=>h.medkit(...f)),h}function p(){let h=new n("lido","Lido Luna",25,{bake:1.7,sky:"notte",fog:[1845845,.008],sun:{dir:[.4,.55,.7],c:[.62,.72,1],w:1.2},amb:[.2,.24,.46],weather:"niente",sea:-1.6}),u=[1,.45,.6],f=[.4,.85,1];h.box(-25,-.4,-25,25,0,25,"tavolato").bounds();for(let x of xi)h.rail("x",x*24.85,-25,25,0,"panna",1.05).rail("z",x*24.85,-25,25,0,"panna",1.05);for(let x=-22;x<24;x+=7.3)for(let m of xi)h.deco(x-.3,-3,m*24.2,x+.3,-.4,m*24.8,"legnoscuro").deco(m*24.2,-3,x-.3,m*24.8,-.4,x+.3,"legnoscuro");h.house(-23,-23,-7,-12,3.3,[{s:[["g",-11],["w",-20],["w",-16]],e:[["d",-20]],w:[["d",-15]]},{e:[["d",-16]],s:[["d",-20.5],["w",-15],["w",-10]]}],"rosa","turchese",{floor:"menta"}).slab(-22.7,-22.7,-7.3,-12.3,3.3,.22,"legno",[-21.8,-22.7,-16.2,-21.1]).ramp(-21.8,.06,-22.7,-16.2,3.3,-21.1,"+x","turchese",{stairs:1}).rail("x",-21.05,-21.8,-16.3,3.3,"panna").slab(-22.7,-22.7,-7.3,-12.3,6.6,.22,"turchese").box(-23,6.6,-23,-7,7.4,-22.7,"rosa").box(-23,6.6,-12.3,-7,7.4,-12,"rosa").box(-23,6.6,-22.7,-22.7,7.4,-12.3,"rosa").box(-7.3,6.6,-22.7,-7,7.4,-12.3,"rosa");for(let[x,m]of[[-20.6,-18.2],[-18,-18.2],[-15.4,-18.2],[-12.8,-18.2]])h.prop("cabinato",x,.06,m,0,1,[["#d8486a","#2f8f9a","#e0a030","#7a4fb0"][Math.round(-x)%4]]);h.prop("cabinato",-9,3.3,-21.8,0,1,["#2f8f9a"]).prop("cabinato",-10.6,3.3,-21.8,0,1,["#d8486a"]).prop("divano",-14,3.3,-16.6,180,1,["#2f8f9a","#f3e6c8"]).prop("tavolo",-20,3.3,-17).light(-15,2.7,-15,u,60).light(-12,2.7,-20.6,f,50).light(-15,5.8,-17.5,void 0,70),h.box(-23,3.08,-12,-18,3.3,-8,"tavolato").rail("z",-18.08,-12,-8,3.3,"panna").rail("z",-22.92,-12,-8,3.3,"panna").ramp(-22.8,0,-8,-20,3.3,-2,"-z","turchese",{stairs:1}).rail("x",-8.08,-20,-18,3.3,"panna"),e(h,[[-18.3,-8.3]],0,3.08,.2,"panna"),h.house(7,-23,21,-13,3.3,[{s:[["b",10],["d",18.8]],w:[["d",-20]],e:[["d",-18]]}],"menta","ciliegia",{floor:"piastrelle"}).slab(7.3,-22.7,20.7,-13.3,3.3,.22,"tavolato").box(7,3.3,-23,21,4.1,-22.7,"menta").box(20.7,3.3,-22.7,21,4.1,-13,"menta").box(7,3.3,-22.7,7.3,4.1,-17.6,"menta").box(7,3.3,-14.4,7.3,4.1,-13,"menta").box(7.3,3.3,-13.3,13,4.1,-13,"menta").box(16,3.3,-13.3,20.7,4.1,-13,"menta").ramp(13,0,-13,16,3.3,-7,"-z","ciliegia",{stairs:1}),h.box(-7,3.08,-17.6,7,3.3,-14.4,"tavolato").rail("x",-17.52,-7,7,3.3,"panna").rail("x",-14.48,-7,7,3.3,"panna"),e(h,[[-2.6,-17.3],[2.6,-17.3],[-2.6,-14.7],[2.6,-14.7]],0,3.08,.2,"panna"),h.box(8.4,.06,-17,13.4,1.1,-16.2,"ciliegia").deco(8.3,1.1,-17.1,13.5,1.18,-16.1,"panna").prop("scaffale",11,.06,-22.2).prop("scaffale",15,.06,-22.2).prop("tavolo",18,.06,-20.4).prop("ombrellone",11,3.3,-19,0,1,["#d8486a","#f3e6c8"]).prop("tavolo",11,3.3,-19,0,.8).prop("ombrellone",18,3.3,-18,0,1,["#2f8f9a","#f3e6c8"]).prop("tavolo",18,3.3,-18,0,.8).light(14,2.7,-18,void 0,80).light(14,5.6,-18.4,void 0,40),h.prop("giostra",0,0,0,0,1,["#d8486a","#f3e6c8","#2f8f9a"],!1).clip(-3.2,0,-1.6,3.2,.4,1.6).clip(-1.6,0,-3.2,1.6,.4,3.2).clip(-2.5,0,-2.5,2.5,.4,2.5).clip(-.8,.4,-.8,.8,3.8,.8);for(let[x,m]of zu)h.light(x*2.2,3,m*2.2,[1,.75,.45],28);[[-22.4,1,0],[-22.4,3.6,1],[-22.4,6.2,2],[-13.6,-4.4,1],[-13.6,-1.8,0],[-13.6,4.4,2],[-13.6,7,1]].forEach(([x,m,g])=>h.prop("capanno",x,0,m,x<-20?90:270,1,[["#d8486a","#2f8f9a","#e0a030"][g],"#f6efe0"])),h.box(-24.4,0,10.4,-7.6,.14,24.4,"sabbia").prop("ombrellone",-20,.14,14,0,1.1,["#d8486a","#f3e6c8"]).prop("ombrellone",-13,.14,20.6,0,1.1,["#2f8f9a","#f3e6c8"]).prop("ombrellone",-10.4,.14,14,0,1.1,["#e0a030","#f3e6c8"]).box(-18.4,.14,16.6,-14,1.2,17.6,"sabbia").box(-12,.14,16,-11,1.2,18.6,"sabbia").prop("roccia",-22,.14,21.6,0,1.2).prop("roccia",-9.4,.14,22,70,1).prop("palma",-23,.14,17.4,40).prop("palma",-9,0,9,100,1.1).prop("palma",9,0,9.4,10,1.1),h.box(-1.8,0,14.2,1.8,1.1,17.8,"turchese").deco(-2,1,14,2,1.12,18,"panna").prop("pesceluna",0,1.12,16,0,1,null,!1).clip(-1.4,1.1,15.6,1.4,4.4,16.4).light(0,3,18.4,f,40).light(0,3,13.6,f,40),h.box(10,0,13,23.4,1.1,23.4,"legno").ramp(12,0,10.4,15,1.1,13,"+z","panna",{stairs:1}).ramp(7.4,0,19,10,1.1,22,"+x","panna",{stairs:1}).prop("conchiglia",17.4,1.1,22.6,180,1,["#e58aa4","#f6e2e0"]).prop("cassa",12,1.1,21.6).prop("cassa",21.6,1.1,15).prop("tamburo",15.4,1.1,18,0,1,["#2f8f9a","#f3e6c8"]).prop("tamburo",19.4,1.1,18.4,0,.8,["#d8486a","#f3e6c8"]).light(17.4,4,18.6,u,80).light(21.6,3.4,20.6,f,30);for(let x of xi)h.box(10,0,2+x*6,14.4,.75,2+x*5.6,"ciliegia").box(17.6,0,2+x*6,23,.75,2+x*5.6,"ciliegia");return h.box(10,0,-3.6,10.4,.75,.4,"ciliegia").box(10,0,3.6,10.4,.75,7.6,"ciliegia").box(22.6,0,-3.6,23,.75,7.6,"ciliegia").box(10.4,0,-3.6,22.6,.04,7.6,"acciaio").prop("auto",13,.04,4.6,40,.62,["#d8486a","#f3e6c8"]).prop("auto",19.4,.04,5,100,.62,["#2f8f9a","#f3e6c8"]).prop("auto",16.4,.04,.4,200,.62,["#e0a030","#7a2b2b"]).prop("auto",20.4,.04,-1.4,320,.62,["#7a4fb0","#f3e6c8"]),e(h,[[10.2,-3.8],[22.8,-3.8],[10.2,7.8],[22.8,7.8]],0,4,.14,"panna"),h.wires.push([[10.2,4,-3.8],[22.8,4,7.8]],[[22.8,4,-3.8],[10.2,4,7.8]],[[-7,5.6,-13],[0,5.6,0]],[[7,4.4,-13],[0,5.6,0]],[[-6,3.2,8],[0,5.6,0]],[[6,3.2,8],[0,5.6,0]]),h.light(16.4,3.6,2,void 0,70),[[-6,8],[6,8],[-6,-8],[6,-8.6],[-18,9.4],[23.6,10],[-4.4,22],[6,23.4]].forEach(([x,m])=>h.lamp(x,0,m)),h.prop("bancarella",-8.2,0,0,90,1,["#d8486a","#f3e6c8"]).prop("bancarella",6.8,0,3.4,270,1,["#2f8f9a","#f3e6c8"]).light(-8.2,1.95,0,void 0,28,.1).light(6.8,1.95,3.4,void 0,28,.1).prop("panchina",0,0,9).prop("panchina",0,0,-9,180).prop("cassa",3,0,-20).prop("cassa",-3.4,0,-21).prop("cassa",22.8,0,-10).prop("botte",7,0,-10.6).prop("palloncini",-5,0,4.6,0,1,null,!1).prop("palloncini",5,0,-5,50,1,null,!1).prop("cassa",5,0,19.4).prop("cassa",-17.4,0,-4.6),h.prop("vela",-50,-1.4,40,40,1.4,["#f3ead8","#7a3b2a"],!1).prop("vela",44,-1.4,60,100,1.6,["#d8486a","#2b2b30"],!1).prop("vela",62,-1.4,-20,10,1.5,["#2f8f9a","#f0e6d2"],!1),[[-80,-120],[-20,-130],[50,-125],[110,-90],[-125,-50]].forEach(([x,m],g)=>h.prop("collina",x,-4,m,g*60,2.1,null,!1)),[[-20,.06,-16],[-9,.06,-14],[-12,3.3,-14],[-19,3.3,-14.4],[-20,3.3,-10],[0,3.3,-16],[18,3.3,-15],[18,.06,-15],[0,0,-22],[23,0,-17],[-18,0,2],[-20,.14,18],[-11,.14,22.8],[0,0,21],[18,1.1,15.4],[16.4,.04,6],[21,.04,2],[8.4,0,12],[-4,0,11],[-10.6,0,-8]].forEach(x=>h.spawn(...x)),[[-20.6,3.3,-14.2],[14,3.3,-21],[0,0,-12],[-18,0,6],[-15.6,.14,22],[16.4,.04,3],[20,1.1,21],[0,0,12]].forEach(x=>h.medkit(...x)),h}return{caserma:r,rocca:a,serra:o,villa:l,fabbrica:c,arena:d,lido:p}};var Ou={neve:{t:"neve",s:5,c:[.93,.96,1]},ghiaccio:{t:"ghiaccio",s:6,c:[.62,.82,.95]},lastricato:{t:"ciottoli",s:3.2,c:[.62,.6,.62]},pietra:{t:"pietra",s:3,c:[.66,.64,.66]},intonaco:{t:"intonaco",s:4,c:[.92,.8,.6]},rosso:{t:"intonaco",s:4,c:[.72,.27,.2]},verde:{t:"intonaco",s:4,c:[.36,.55,.45]},crema:{t:"intonaco",s:4,c:[.95,.9,.78]},mattoni:{t:"mattoni",s:2.4,c:[.74,.36,.27]},legno:{t:"legno",s:2.4,c:[.62,.42,.26]},legnoscuro:{t:"legno",s:2.4,c:[.33,.2,.13]},tegole:{t:"tegole",s:2.6,c:[.7,.3,.22]},cemento:{t:"cemento",s:5,c:[.74,.71,.66]},lamiera:{t:"lamiera",s:2.4,c:[.6,.66,.68]},lamierablu:{t:"lamiera",s:2.4,c:[.2,.42,.58]},rosa:{t:"intonaco",s:4,c:[.93,.58,.48]},giallo:{t:"intonaco",s:4,c:[.96,.76,.38]},celeste:{t:"intonaco",s:4,c:[.5,.74,.8]},piastrelle:{t:"piastrelle",s:2,c:[.86,.78,.66]},asse:{t:"legno",s:2,c:[.78,.62,.44]},ocra:{t:"intonaco",s:4,c:[.86,.62,.34]},salvia:{t:"legno",s:2.4,c:[.42,.56,.46]},cotto:{t:"piastrelle",s:2,c:[.8,.46,.33]},muschio:{t:"neve",s:3,c:[.3,.46,.26]},prato:{t:"neve",s:4,c:[.47,.65,.3]},sabbia:{t:"neve",s:4,c:[.9,.78,.54]},brina:{t:"pietra",s:3,c:[.8,.79,.95]},lilla:{t:"intonaco",s:4,c:[.68,.58,.84]},rosatetto:{t:"tegole",s:2.6,c:[.86,.48,.6]},pannello:{t:"cemento",s:4,c:[.86,.87,.92]},viola:{t:"intonaco",s:4,c:[.48,.31,.66]},menta:{t:"piastrelle",s:2,c:[.66,.86,.78]},acciaio:{t:"lamiera",s:2.4,c:[.74,.77,.82]},arancio:{t:"intonaco",s:4,c:[.93,.53,.22]},panna:{t:"intonaco",s:4,c:[.96,.91,.8]},ciliegia:{t:"intonaco",s:4,c:[.76,.2,.24]},turchese:{t:"intonaco",s:4,c:[.2,.6,.64]},acqua:{t:"ghiaccio",s:4,c:[.28,.72,.84]},tavolato:{t:"legno",s:2.6,c:[.72,.54,.38]}},jy={abete:[.5,3,.5],alberone:[1,9,1],lampione:[.24,3.4,.24],panchina:[1.7,.5,.6],botte:[.8,1,.8],cassa:[1.2,1.2,1.2],regalo:[1,.9,1],pupazzo:[1,1.7,1],slitta:[1.8,1.2,3.6],bancarella:[2.6,1.05,1.2],roccia:[1.5,1.1,1.4],legnaia:[2.4,1.2,.9],staccionata:[2.4,1,.12],camino:[.9,1.6,.9],tavolo:[2.4,.9,1],scaffale:[2.6,2.3,.7],pozzo:[1.9,1,1.9],container:[6.1,2.6,2.44],bidone:[.62,.92,.62],pallet:[1.2,.5,1.2],palma:[.4,4,.4],bitta:[.5,.55,.5],peschereccio:[3.4,1,9],cabina:[2,2.4,2.2],ombrellone:[.1,2.2,.1],muletto:[1.3,1.9,2.5],vaso:[.7,.8,.7],faro:[4.6,14,4.6],auto:[1.9,1.5,3.8],scrivania:[2,.8,.9],cristallo:[1.5,2.6,1.5],fungone:[.8,2.3,.8],aiuola:[1.5,.8,1.5],divano:[2.2,.85,.95],letto:[1.8,.7,2.2],forno:[2.4,2.4,1.7],impastatrice:[2.4,2,2.4],panettone:[.95,1,.95],tamburo:[1.3,1.1,1.3],balla:[1.7,.9,1],capanno:[2,2.7,2],cabinato:[.9,1.9,.9],cipresso:[.7,4.4,.7],conchiglia:[6.4,4,.8]},Wa=class{constructor(t,e,i,s){Object.assign(this,{id:t,name:e,half:i,env:s,boxes:[],ramps:[],props:[],lights:[],spawns:[],medkits:[],wires:[]})}box(t,e,i,s,r,a,o,l={}){return this.boxes.push({a:[Math.min(t,s),Math.min(e,r),Math.min(i,a)],b:[Math.max(t,s),Math.max(e,r),Math.max(i,a)],mat:o,solid:l.solid!==!1,draw:l.draw!==!1&&!!o,ice:o==="ghiaccio"}),this}deco(...t){return this.box(...t,{solid:!1})}clip(...t){return this.box(...t,null)}ramp(t,e,i,s,r,a,o,l,c={}){return this.ramps.push({a:[Math.min(t,s),e,Math.min(i,a)],b:[Math.max(t,s),r,Math.max(i,a)],dir:o,mat:l,stairs:!!c.stairs,solid:c.solid!==!1}),this}prop(t,e,i,s,r=0,a=1,o=null,l=!0){this.env.weather!=="neve"&&["lampione","pozzo","bancarella","roccia"].includes(t)&&(o=[...o||[],"asciutto"]),this.props.push({t,p:[e,i,s],r,s:a,col:o});let c=jy[t];if(!c||!l)return this;let d=Math.round(r/90)%2,p=(d?c[2]:c[0])*a/2,h=(d?c[0]:c[2])*a/2;if(this.clip(e-p,i,s-h,e+p,i+c[1]*a,s+h),t==="bancarella"){let u=(d?.75:1.45)*a,f=(d?1.45:.75)*a;this.clip(e-u,i+2.25*a,s-f,e+u,i+2.4*a,s+f)}return t==="fungone"&&this.clip(e-1.3*a,i+2.3*a,s-1.3*a,e+1.3*a,i+2.95*a,s+1.3*a),this}light(t,e,i,s=[1,.62,.28],r=60,a=.15){return this.lights.push({p:[t,e,i],c:s,w:r,r:a}),this}lamp(t,e,i,s=0){return this.prop("lampione",t,e,i,s).light(t,e+2.95,i,void 0,75,.2)}spawn(...t){return this.spawns.push(t),this}medkit(...t){return this.medkits.push(t),this}wall(t,e,i,s,r,a,o,l,c=[],d=null){let p=(u,f,x,m,g=l,y=o,M)=>{f-u>.01&&m-x>.01&&(t==="x"?this.box(u,x,e-y/2,f,m,e+y/2,g,M):this.box(e-y/2,x,u,e+y/2,m,f,g,M))},h=i;for(let[u,f,x,m]of[...c].sort((g,y)=>g[0]-y[0])){if(p(h,u-f/2,r,a),p(u-f/2,u+f/2,r,r+x),p(u-f/2,u+f/2,r+m,a),d){let g={solid:!1},y=o+.1;p(u-f/2-.12,u-f/2,r+x,r+m+.14,d,y,g),p(u+f/2,u+f/2+.12,r+x,r+m+.14,d,y,g),p(u-f/2,u+f/2,r+m,r+m+.14,d,y,g),x>0&&p(u-f/2-.18,u+f/2+.18,r+x-.1,r+x+.02,d,o+.26,g)}h=u+f/2}return p(h,s,r,a),this}house(t,e,i,s,r,a,o,l,c={}){let p={d:[1.7,0,2.45],w:[1.5,1,2.25],g:[3.2,0,3.1],b:[2.4,.95,2.4]},h=u=>(u||[]).map(([f,x,m=0])=>[x,p[f][0],p[f][1]+m,p[f][2]+m]);if(a.forEach((u,f)=>{let x=f*r,m=x+r;this.wall("x",e+.3/2,t,i,x,m,.3,o,h(u.n),l).wall("x",s-.3/2,t,i,x,m,.3,o,h(u.s),l).wall("z",t+.3/2,e+.3,s-.3,x,m,.3,o,h(u.w),l).wall("z",i-.3/2,e+.3,s-.3,x,m,.3,o,h(u.e),l)}),this.box(t+.3,0,e+.3,i-.3,.06,s-.3,c.floor||"legno"),l)for(let[u,f]of[[t,e],[i,e],[t,s],[i,s]])this.deco(u-.12,0,f-.12,u+.12,a.length*r-.01,f+.12,l);if(l)for(let u=1;u<=a.length;u++){let f=u*r;this.deco(t-.06,f-.22,e-.06,i+.06,f-.03,e+.02,l).deco(t-.06,f-.22,s-.02,i+.06,f-.03,s+.06,l).deco(t-.06,f-.22,e+.02,t+.02,f-.03,s-.02,l).deco(i-.02,f-.22,e+.02,i+.06,f-.03,s-.02,l)}return this}slab(t,e,i,s,r,a,o,l){if(!l)return this.box(t,r-a,e,i,r,s,o);let[c,d,p,h]=l;return d>e&&this.box(t,r-a,e,i,r,d,o),h<s&&this.box(t,r-a,h,i,r,s,o),c>t&&this.box(t,r-a,Math.max(d,e),c,r,Math.min(h,s),o),p<i&&this.box(p,r-a,Math.max(d,e),i,r,Math.min(h,s),o),this}gable(t,e,i,s,r,a,o,l,c=.5){if(o==="x"){let p=(e+s)/2;return this.ramp(t-c,r,e-c,i+c,r+a,p,"+z",l).ramp(t-c,r,p,i+c,r+a,s+c,"-z",l)}let d=(t+i)/2;return this.ramp(t-c,r,e-c,d,r+a,s+c,"+x",l).ramp(d,r,e-c,i+c,r+a,s+c,"-x",l)}rail(t,e,i,s,r,a="legnoscuro",o=.95){let l=Math.max(1,Math.round((s-i)/1.6)),c=(d,p,h,u,f,x)=>t==="x"?this.box(d,h,e-f,p,u,e+f,a,{solid:x}):this.box(e-f,h,d,e+f,u,p,a,{solid:x});c(i,s,r+o-.1,r+o,.07,!1),c(i,s,r+o*.45,r+o*.45+.08,.035,!1);for(let d=0;d<=l;d++){let p=i+(s-i-.12)*d/l;c(p,p+.12,r,r+o,.06,!1)}return t==="x"?this.clip(i,r,e-.08,s,r+o,e+.08):this.clip(e-.08,r,i,e+.08,r+o,s),this}bounds(t=40){let e=this.half;return this.clip(-e-3,-2,-e-3,e+3,t,-e).clip(-e-3,-2,e,e+3,t,e+3).clip(-e-3,-2,-e,-e,t,e).clip(e,-2,-e,e+3,t,e)}};function Qy(){let n=new Wa("borgo","Borgo di Natale",28,{sky:"notte",fog:[2372700,.0105],sun:{dir:[-.45,.62,-.55],c:[.55,.7,1],w:1.05},amb:[.16,.23,.46],weather:"neve",apron:{t:"neve",s:5,c:4873356,rects:[[-200,-200,200,-28],[-200,28,200,200],[-200,-28,-28,28],[28,-28,200,28]]}});n.box(-28,-1,-28,28,0,28,"neve").bounds(),n.box(-11,0,-11,11,.05,11,"lastricato").box(-2.4,0,-16,2.4,.04,-11,"lastricato").box(-2.2,0,11,2.2,.04,17,"lastricato").box(11,0,-2,26,.04,2,"lastricato").box(-14.5,0,-2,-11,.04,2,"lastricato");for(let e of[-1,1]){n.box(-28,0,e*28,28,4.2,e*27.2,"pietra").box(e*28,0,-27.2,e*27.2,4.2,27.2,"pietra");for(let i=-27;i<28;i+=2.4)n.deco(i,4.2,e*28,i+1.3,4.9,e*27.3,"pietra").deco(i-.04,4.9,e*28.05,i+1.34,5.02,e*27.24,"neve").deco(e*28,4.2,i,e*27.3,4.9,i+1.3,"pietra").deco(e*28.05,4.9,i-.04,e*27.24,5.02,i+1.34,"neve")}n.house(-25,-25,-13,-15,3.2,[{s:[["d",-19],["w",-23],["w",-15.2]],e:[["d",-20]],n:[["w",-15.5]]},{e:[["d",-17.6]],s:[["w",-22.4],["w",-19],["w",-15.4]],w:[["w",-20]]}],"intonaco","legnoscuro"),n.slab(-24.7,-24.7,-13.3,-15.3,3.2,.22,"legno",[-23.6,-24.7,-18.6,-23.1]).ramp(-23.6,.06,-24.7,-18.6,3.2,-23.1,"+x","legnoscuro",{stairs:1}).rail("x",-23.05,-23.6,-18.7,3.2),n.slab(-24.7,-24.7,-13.3,-15.3,6.4,.22,"legnoscuro").gable(-25,-25,-13,-15,6.4,3.3,"x","neve").prop("camino",-22,7.6,-18.5,0,1,null,!1),n.prop("tavolo",-16,.06,-17.4,90).prop("scaffale",-24.2,.06,-18.5,90).prop("botte",-14.2,.06,-23.8).prop("cassa",-23.9,3.2,-16.3,0,.9).prop("tavolo",-15.6,3.2,-23.8,0).light(-19,2.6,-19.5,void 0,70).light(-18,5.8,-19.5,void 0,70),n.box(-13,2.95,-19.3,12,3.2,-16,"legno");for(let e of[-9,-4.2,4.2,9])n.box(e-.3,0,-19.1,e+.3,2.95,-18.5,"legnoscuro").box(e-.3,0,-16.8,e+.3,2.95,-16.2,"legnoscuro");n.rail("x",-19.2,-13,12,3.2).rail("x",-16.08,-13,-1.5,3.2).rail("x",-16.08,1.5,12,3.2).ramp(-1.5,.04,-16,1.5,3.2,-10.8,"-z","pietra",{stairs:1}),n.box(-6.5,3.2,-18.1,-5.3,4.3,-17.1,"legnoscuro").box(5.2,3.2,-18.1,6.4,4.3,-17.1,"legnoscuro"),n.house(12,-25,25,-13,3.2,[{s:[["d",15.2],["w",18.6]],w:[["d",-21.5]],e:[["w",-19]],n:[["w",18.5]]}],"rosso","legnoscuro").slab(12.3,-24.7,24.7,-13.3,3.2,.22,"legno").box(12,3.2,-25,25,4.1,-24.6,"rosso").box(24.6,3.2,-24.6,25,4.1,-13,"rosso").box(12,3.2,-24.6,12.4,4.1,-19.4,"rosso").box(12,3.2,-15.9,12.4,4.1,-13.4,"rosso").box(12,3.2,-13.4,20.8,4.1,-13,"rosso").box(23.2,3.2,-13.4,24.6,4.1,-13,"rosso");for(let e of[[11.95,-25.05,25.05,-24.55],[24.55,-24.55,25.05,-12.95],[11.95,-13.45,20.8,-12.95]])n.deco(e[0],4.1,e[1],e[2],4.2,e[3],"neve");n.ramp(20.8,0,-13,23.2,3.2,-7.6,"-z","pietra",{stairs:1}).box(16.6,3.2,-20,19.8,4.4,-18.8,"legno").deco(16.5,4.4,-20.1,19.9,4.5,-18.7,"neve").prop("camino",23.4,3.2,-23.4).prop("cassa",14,3.2,-23.4).prop("cassa",23.6,3.2,-15,0,.9),n.prop("scaffale",18,.06,-24.2).prop("tavolo",18,.06,-18).prop("regalo",22,.06,-23,0,1,["#c8303a","#f3d27a"]).prop("regalo",23.5,.06,-21.6,0,.8,["#2e7d5b","#f2f0e8"]).light(18.5,2.6,-19,void 0,80).light(18,5.5,-16,void 0,30),n.house(-25,13,-13,25,3.2,[{n:[["d",-19],["w",-22.8],["w",-15.2]],e:[["d",19],["w",15.6],["w",22.4]]},{n:[["d",-19],["w",-22.8],["w",-15.2]],e:[["w",16],["w",21.5]],s:[["w",-15.5]]}],"verde","legnoscuro"),n.slab(-24.7,13.3,-13.3,24.7,3.2,.22,"legno",[-23.6,23.1,-18.6,24.7]).ramp(-23.6,.06,23.1,-18.6,3.2,24.7,"+x","legnoscuro",{stairs:1}).rail("x",23.05,-23.6,-18.7,3.2).slab(-24.7,13.3,-13.3,24.7,6.4,.22,"legnoscuro").gable(-25,13,-13,25,6.4,3.6,"z","neve").prop("camino",-22.4,7.4,21,0,1,null,!1),n.box(-23.5,2.98,11.2,-14.5,3.2,13,"legno").rail("x",11.3,-23.5,-14.5,3.2).rail("z",-23.42,11.3,13,3.2).rail("z",-14.58,11.3,13,3.2);for(let e of[-23.2,-19-1.6,-19+1.6,-14.8])n.box(e-.12,0,11.3,e+.12,2.98,11.54,"legnoscuro");n.prop("tavolo",-21.5,.06,17).prop("tavolo",-17,.06,21.4).prop("botte",-24,.06,14.2).prop("botte",-23.1,.06,14.1).prop("cassa",-14.2,3.2,18.8,0,1).prop("scaffale",-24.2,3.2,17,90).light(-19,2.6,18.5,void 0,80).light(-18,5.8,18.5,void 0,70),n.house(12,12,25,25,5.6,[{n:[["g",16.2],["b",22.4,2.8]],w:[["g",18.5]],e:[["w",15,2.8],["w",21,2.8]]}],"mattoni","legnoscuro",{floor:"lastricato"}).box(20.4,2.55,12.3,24.7,2.8,24.7,"legno").ramp(15.2,.06,23,20.4,2.8,24.7,"+x","legnoscuro",{stairs:1}).rail("z",20.45,12.3,22.9,2.8).box(20.5,0,17.8,20.9,2.55,18.2,"legnoscuro").box(20.5,0,12.5,20.9,2.55,12.9,"legnoscuro"),n.slab(12.3,12.3,24.7,24.7,5.6,.22,"legnoscuro").gable(12,12,25,25,5.6,3.4,"z","neve").prop("tavolo",16,.06,17.4).prop("tavolo",16,.06,20.4).prop("regalo",16.4,.96,17.4,0,.5,["#d9a02b","#b3202c"]).prop("regalo",15.4,.96,20.4,0,.45,["#3a6ea5","#f3f0e6"]).prop("scaffale",24.1,.06,15,90).prop("scaffale",24.1,.06,19,90).prop("regalo",13.2,.06,24,0,1.1,["#b3202c","#f3f0e6"]).prop("regalo",13.1,.06,22.7,0,.8,["#2e7d5b","#d9a02b"]).prop("cassa",23.8,2.8,23.6).prop("regalo",23.9,2.8,14,0,.9,["#3a6ea5","#d9a02b"]).light(16.5,4.4,18.5,void 0,150,.3).light(22.6,2.1,17,void 0,45).light(22.6,5,20,void 0,60),n.box(-2.7,.05,-2.7,2.7,.45,2.7,"pietra").box(-1.9,.45,-1.9,1.9,.85,1.9,"pietra").prop("alberone",0,.85,0).light(2.6,2.2,2.6,[1,.75,.4],45,.3).light(-2.6,2.2,-2.6,[1,.75,.4],45,.3).light(0,7.5,3.4,[1,.7,.4],40,.3).light(0,7.5,-3.4,[1,.7,.4],40,.3);let t=[["#b3202c","#f3f0e6"],["#2e7d5b","#d9a02b"],["#d9a02b","#b3202c"],["#3a6ea5","#f3f0e6"]];[[2.1,1],[-2.2,.6],[.8,-2.25],[-1,2.2]].forEach(([e,i],s)=>n.prop("regalo",e,.45,i,20*s,.6,t[s])),[[-7.4,-5.6,90,"#b3202c"],[7.4,-5.6,90,"#2e7d5b"],[-7.4,5.6,90,"#d08a1e"],[7.4,5.6,90,"#2f5d8c"]].forEach(([e,i,s,r])=>n.prop("bancarella",e,.05,i,s,1,[r,"#f3ead8"]).light(e,1.95,i,void 0,28,.1)),[[-10.4,-10.4],[10.4,-10.4],[-10.4,10.4],[10.4,10.4],[13,-3],[-13.4,3],[3.4,18.4],[-3.4,18.4],[26,6],[-26.4,-10]].forEach(([e,i])=>n.lamp(e,0,i)),n.prop("panchina",-4.6,.05,9.6).prop("panchina",4.6,.05,9.6).prop("panchina",-4.6,.05,-9.2,180).prop("panchina",4.6,.05,-9.2,180).prop("botte",9.6,.05,-3).prop("botte",-9.7,.05,-3.1).prop("cassa",9.8,.05,9).prop("cassa",-9.7,.05,8.8),n.wires.push([[-10.4,3.2,-10.4],[0,8.3,0]],[[10.4,3.2,-10.4],[0,8.3,0]],[[-10.4,3.2,10.4],[0,8.3,0]],[[10.4,3.2,10.4],[0,8.3,0]],[[-10.4,3.2,10.4],[-3.4,3.2,18.4]],[[10.4,3.2,10.4],[3.4,3.2,18.4]],[[-13,5.6,-17.6],[12,4.4,-17.6]]),n.box(-7.5,0,19,7.5,1.2,27.2,"pietra").deco(-7.5,1.2,19.5,7.5,1.26,27.2,"neve").ramp(-2.2,0,16.6,2.2,1.2,19,"+z","pietra",{stairs:1}).box(-7.5,1.2,19,-2.4,2.1,19.4,"pietra").box(2.4,1.2,19,7.5,2.1,19.4,"pietra").deco(-7.5,2.1,18.95,-2.4,2.2,19.45,"neve").deco(2.4,2.1,18.95,7.5,2.2,19.45,"neve").prop("slitta",0,1.26,23.2,90).prop("regalo",-5.6,1.26,25.6,0,1.2,t[0]).prop("regalo",-4.2,1.26,26.2,0,.8,t[2]).prop("regalo",5.4,1.26,25.8,0,1.1,t[1]).prop("regalo",5.5,2.25,25.8,15,.7,t[3]).light(0,3.4,25.5,void 0,60).ramp(-10.2,0,24.6,-7.5,1.2,27.2,"+x","neve").ramp(7.5,0,24.6,10.2,1.2,27.2,"-x","neve"),n.box(-26,0,-8,-15,.03,7,"ghiaccio").prop("pupazzo",-20.5,.03,-.4,90).box(-18,0,4.4,-15.6,1.1,5.4,"neve").box(-25.6,0,-4.6,-23,1.1,-3.6,"neve").box(-17.8,0,-6.4,-16.8,1.1,-3.6,"neve").prop("abete",-26,0,8.8,20,1.1).prop("abete",-26.2,0,-12.4,70,1).prop("abete",-14.8,0,-11.6,0,.9).prop("roccia",-23.6,0,8.8,30).prop("staccionata",-16.6,0,7.7).prop("staccionata",-20,0,7.7).prop("cassa",-23.4,0,3.2,0,1).prop("abete",-15.6,0,9.6,0,.85),n.prop("abete",17,0,-4.4,0,1.2).prop("abete",25.4,0,-5,40,1.05).prop("abete",19,0,5.4,80,1.15).prop("abete",25.6,0,9.6,10,1.1).prop("abete",14,0,8,60,.9).prop("legnaia",22,0,4.4).prop("roccia",16.4,0,3.8,10,1).prop("roccia",23.4,0,-3.6,80,1.1).prop("cassa",25.8,0,-9.6).prop("cassa",25.8,1.2,-9.6,0,.85).prop("pozzo",20.4,.04,0).prop("pupazzo",14.8,0,-8.8,200,1).box(13,0,-7.2,16,1.05,-6.4,"neve"),[[-34,-40,1.2],[-14,-44,1.6],[8,-42,1.3],[30,-41,1.5],[44,-20,1.4],[43,6,1.7],[41,30,1.3],[18,43,1.5],[-8,42,1.3],[-31,41,1.6],[-44,18,1.4],[-43,-8,1.5]].forEach(([e,i,s],r)=>n.prop("monte",e*1.75,-2,i*1.75,r*77,s*1.5,null,!1)),[[-20,-33,0],[2,-34,1],[21,-33,2],[34,-14,1],[34,12,0],[33,26,2],[10,34,0],[-14,34,2],[-34,20,1],[-34,-2,0],[-33,-20,2]].forEach(([e,i,s],r)=>n.prop("casetta",e,0,i,[0,0,0,270,270,270,180,180,90,90,90][r],1.15,[["#a5423a","#cfa14a","#4d7565"][s],"#3a2618"],!1));for(let e=0;e<26;e++){let i=e/26*6.283+.1,s=41+e*37%9;n.prop("abete",Math.cos(i)*s,0,Math.sin(i)*s,e*50,1.6+e%3*.4,null,!1)}return[[-20,0,-12.5],[-23,.06,-20.5],[-16,3.2,-19],[0,3.2,-18],[18,3.2,-22],[22,.06,-16],[25.5,0,0],[15,0,-1],[22,.06,22],[22.5,2.8,16],[0,1.26,21],[-10,0,21],[-19,.06,21.6],[-17,3.2,15.5],[-25,0,6],[-14,0,8.6],[8.8,0,14.5],[0,0,-24],[-9,0,-23],[9,0,-23]].forEach(e=>n.spawn(...e)),[[-19,3.2,-17],[18,3.2,-16],[22.5,2.8,22],[-20.5,3.2,20],[0,.04,14.5],[-20.5,.03,2.4],[20.4,0,2.6],[0,0,-21.5]].forEach(e=>n.medkit(...e)),n}function t2(){let n=new Wa("porto","Porto Vecchio",30,{sky:"tramonto",fog:[15776138,.0062],sun:{dir:[.62,.42,.52],c:[1,.74,.46],w:5.2},amb:[.42,.52,.7],weather:"gabbiani",sea:-1.1,apron:{t:"cemento",s:5,c:12168087,rects:[[-46,-34,-30.8,20],[30.8,-34,46,20]]}});n.box(-30,-1.6,-30,30,0,22,"cemento").bounds().clip(-30,0,21.8,-21.2,30,22.1).clip(-18.8,0,21.8,14.8,30,22.1).clip(17.2,0,21.8,30,30,22.1),n.prop("peschereccio",-20,-.9+.75,26,0,1,["#2f6f8f","#f0e6d2","#c8452f"],!1).clip(-21.7,-1,22.1,-18.3,.55,29.6).clip(-20.9,.55,25.8,-19.1,2.7,27.6).clip(-21.9,.55,22.2,-21.6,30,30).clip(-18.4,.55,22.2,-18.1,30,30).ramp(-21,0,20.8,-19,.55,22.1,"+z","asse"),n.prop("peschereccio",16,-.9+.75,26,0,1,["#c8452f","#f0e6d2","#2f6f8f"],!1).clip(14.3,-1,22.1,17.7,.55,29.6).clip(15.1,.55,25.8,16.9,2.7,27.6).clip(14.1,.55,22.2,14.4,30,30).clip(17.6,.55,22.2,17.9,30,30).ramp(15,0,20.8,17,.55,22.1,"+z","asse");for(let l=-26;l<28;l+=6)Math.abs(l+20)>2.5&&Math.abs(l-16)>2.5&&n.prop("bitta",l,0,21.2);n.deco(-30,-.02,20.4,30,.03,20.7,"giallo").deco(-30,0,21.7,30,.12,22,"pietra");let t=[-28,-23.4,-18.8,-14.2,-9.6,-5,-.4,4.2,8.8,13.4];n.box(-30,3.2,-26,14,3.5,-20.6,"piastrelle").box(-30,0,-30,14,3.2,-26,"crema");for(let l of t)n.box(l-.35,0,-21.3,l+.35,3.2,-20.6,"crema").deco(l-.45,2.85,-21.4,l+.45,3.2,-20.52,"pietra").deco(l-.45,0,-21.4,l+.45,.3,-20.52,"pietra");n.box(-30,3.5,-20.95,-26.6,4.35,-20.6,"crema").box(-24.2,3.5,-20.95,1.8,4.35,-20.6,"crema").box(4.2,3.5,-20.95,14,4.35,-20.6,"crema").box(13.65,3.5,-26,14,4.35,-20.95,"crema").ramp(-26.6,0,-20.6,-24.2,3.5,-14.8,"-z","pietra",{stairs:1}).ramp(1.8,0,-20.6,4.2,3.5,-14.8,"-z","pietra",{stairs:1}),[["rosa",-30,-21,11],["giallo",-21,-11.5,13],["celeste",-11.5,-3,10.4],["crema",-3,5,12.4],["rosso",5,14,10.8]].forEach(([l,c,d,p])=>{n.box(c,3.5,-30,d,p,-26,l).deco(c-.1,p,-30.2,d+.1,p+.25,-25.6,"tegole");for(let h=4.6;h<p-1.8;h+=3)for(let u=c+1.5;u<d-1;u+=2.7)n.prop("finestra",u,h,-26,0,1,[["#2f6b57","#7a3b2a","#2f5d7c"][Math.floor(u+40)%3]],!1)});for(let l=0;l<9;l++){let c=-25.7+4.6*l;l%2?n.prop("finestra",c,.9,-26,0,1.1,["#2f6b57"],!1):n.prop("portone",c,0,-26,0,1,["#6b3a25"],!1)}n.prop("tavolo",-16.5,0,-24.4).prop("botte",-8,0,-25).prop("botte",-7.1,0,-25.2).prop("cassa",6.4,0,-25).prop("vaso",-11.8,3.5,-21.6).prop("vaso",-2.6,3.5,-21.6).prop("ombrellone",-18,3.5,-23.5,0,1,["#c8452f","#f3ead8"]).prop("tavolo",-18,3.5,-23.5,0,.8).prop("ombrellone",8.6,3.5,-23.5,0,1,["#2f6f8f","#f3ead8"]).prop("tavolo",8.6,3.5,-23.5,0,.8).prop("cassa",-5.6,3.5,-23.4).prop("vaso",12.8,3.5,-25),n.house(-29,-13,-15,11,6.4,[{e:[["g",-8],["g",5],["b",-1.5,3]],n:[["g",-20]],s:[["g",-20],["b",-26.4,3]]}],"mattoni",null,{floor:"cemento"}).slab(-28.7,-12.7,-15.3,10.7,6.4,.25,"lamiera").box(-28.7,2.8,-12.7,-24.2,3,10.7,"lamiera").box(-24.2,2.8,-4.2,-15.3,3,-.2,"lamiera"),n.ramp(-24.2,.06,1.6,-18.6,3,3.4,"-x","lamierablu",{stairs:1}).rail("z",-24.15,-12.7,-4.2,3,"lamierablu").rail("z",-24.15,-.2,1.5,3,"lamierablu").rail("z",-24.15,3.5,10.7,3,"lamierablu").rail("x",-4.15,-24.2,-15.3,3,"lamierablu").rail("x",-.25,-24.2,-15.3,3,"lamierablu");for(let[l,c]of[[-24.4,-8],[-24.4,7],[-17,-4],[-17,-.4]])n.box(l-.15,0,c-.15,l+.15,2.8,c+.15,"lamierablu");n.prop("scaffale",-28.2,.06,-9,90).prop("scaffale",-28.2,.06,-5,90).prop("scaffale",-28.2,.06,5,90).prop("muletto",-20.5,.06,-8.6,90,1,["#e0a020","#2b2b30"]).prop("cassa",-17.4,.06,-11.4).prop("cassa",-18.7,.06,-11.5).prop("cassa",-18,1.26,-11.4,0,.9).prop("cassa",-17,.06,9.2,0,1.1).prop("bidone",-22.6,.06,9.4,0,1,["#2f6f8f"]).prop("bidone",-23.3,.06,9,0,1,["#c8452f"]).prop("cassa",-27,3,9,0,1).prop("cassa",-27.4,3,-11,0,1).prop("pallet",-21,.06,7).light(-20,5.6,-7,[1,.85,.6],120,.3).light(-20,5.6,6,[1,.85,.6],120,.3).light(-26,2.4,-2,[1,.85,.6],40,.2);let e=(l,c,d,p,h)=>n.prop("container",l,c,d,p,1,[h]),[i,s,r,a,o]=["#b8402c","#2b6384","#3f7d62","#d99a2b","#d8d2c4"];e(-6,0,-9,0,i),e(-5,2.6,-9.05,0,s),e(4.6,0,-7,90,r),e(11.5,0,-13.5,0,a),e(9.8,0,2.6,90,s),e(9.8,2.6,3.4,90,i),e(-4,0,5.6,0,a),e(-9.6,0,14,90,o),e(1.6,0,13.6,0,i),e(1,2.6,13.6,0,r),e(18.8,0,-7,0,o),e(20,2.6,-7,0,a),e(4.6,0,-.6,90,o),n.ramp(-12.8,0,-9.9,-9.05,2.6,-8.1,"+x","asse").ramp(12.3,0,-8.1,15.75,2.6,-6.3,"+x","asse").box(-7.6,2.45,-.9-2.2,-6,2.6,4.4,"asse",{solid:!0}).ramp(-.95,0,5,3,2.6,6.6,"-x","asse").box(-8.2,2.45,-7.78,-6.6,2.6,-3.1,"asse").box(5.82,2.45,-2,8.58,2.6,-.4,"asse").ramp(8.6,0,5.7,11,2.6,9.6,"-z","asse").ramp(-8.35,0,12.8,-4.6,2.6,14.4,"-x","asse"),n.prop("gru",12.6,0,17.2,0,1,["#d9862b","#3a3f46"],!1);for(let[l,c]of[[-1.7,-1.7],[1.7,-1.7],[-1.7,1.7],[1.7,1.7]])n.clip(12.6+l-.22,0,17.2+c-.22,12.6+l+.22,7,17.2+c+.22);n.house(19,4,29,16,3.2,[{w:[["d",10],["w",6.4],["w",13.6]],n:[["d",24]],s:[["w",22],["w",26]]},{w:[["d",10],["w",6.4],["w",13.6]],n:[["w",22],["w",26]],s:[["d",24]]}],"celeste","crema",{floor:"piastrelle"}).slab(19.3,4.3,28.7,15.7,3.2,.22,"legno",[27.1,5.2,28.7,10.4]).ramp(27.1,.06,5.2,28.7,3.2,10.4,"+z","legno",{stairs:1}).rail("z",27.05,5.2,10.3,3.2).slab(19.3,4.3,28.7,15.7,6.4,.22,"crema").gable(19,4,29,16,6.4,2.2,"z","tegole"),n.box(17.2,2.98,7.4,19,3.2,12.6,"crema").rail("z",17.3,7.4,12.6,3.2,"crema").rail("x",7.48,17.3,19,3.2,"crema").rail("x",12.52,17.3,19,3.2,"crema").box(22,2.98,16,26,3.2,18,"crema").rail("x",17.9,22,26,3.2,"crema").rail("z",22.08,16,17.9,3.2,"crema").ramp(26,0,16.2,30,3.2,17.9,"-x","pietra",{stairs:1}),n.prop("tavolo",23,.06,12.6).prop("scaffale",20,.06,5,0).prop("tavolo",22,3.2,6.6).prop("scaffale",28.2,3.2,13.8,90).prop("cassa",20.4,3.2,14.8,0,.9).light(24,2.6,10,[1,.85,.6],60).light(24,5.8,10,[1,.85,.6],60),n.box(18,0,-28,30,1.2,-17,"pietra").prop("faro",24.5,1.2,-23,0,1,["#f0ece2","#b8402c"]).ramp(18.8,0,-17,21.4,1.2,-14.6,"-z","pietra",{stairs:1}).box(18,1.2,-28,18.4,2.1,-17,"pietra").box(22,1.2,-17.4,30,2.1,-17,"pietra").prop("cassa",28.4,1.2,-18.6).prop("roccia",19.6,1.2,-26.4,0,.9).box(14,0,-30,18,4.5,-26,"pietra").ramp(14,0,-26,18,1.2,-23.4,"-z","pietra").box(14,0,-28,18,1.2,-26,"pietra");for(let l of[[-30.8,-30.8,-30,22],[30,-30.8,30.8,22],[14,-30.8,30,-30]])n.box(l[0],-1.6,l[1],l[2],3.4,l[3],"pietra").deco(l[0]-.08,3.4,l[1]-.08,l[2]+.08,3.56,l[3]+.08,"cemento");return[[15.6,0,-18.4],[-13.2,0,-16.6],[28.2,0,1],[28,0,-11.6],[-12.4,0,19]].forEach(([l,c,d],p)=>n.prop("palma",l,c,d,p*70,1+p%2*.15)),[[-2,0,-15.8,1],[.2,0,-13,1],[15.4,0,8.6,1],[14,0,-2.6,1.1],[-12.6,0,1.6,1],[22.6,0,-1.4,1],[22.6,1.2,-1.4,.85],[6.4,0,18.6,1],[-1.6,0,-.6,1.1]].forEach(([l,c,d,p])=>n.prop("cassa",l,c,d,0,p)),[[-12.8,-5],[-12.9,-4.2],[15,1.6],[6.9,9.6],[-3.2,18.8],[24.6,-3.4],[25.3,-3.2]].forEach(([l,c],d)=>n.prop("bidone",l,0,c,0,1,[[s,i,a][d%3]])),n.prop("pallet",-12.4,0,12).prop("pallet",19,0,19.6).prop("muletto",-6.4,0,18.4,60,1,["#e0a020","#2b2b30"]).prop("vaso",17.6,0,6.4).prop("vaso",17.6,0,13.7).prop("ombrellone",27.4,0,-6.6,0,1.1,["#d99a2b","#f3ead8"]).prop("panchina",27.4,0,-8.4),[[-48,-52,1.8],[-10,-62,2.2],[30,-56,2],[62,-34,1.7],[66,2,1.6],[-64,-20,1.9],[-66,14,1.5]].forEach(([l,c,d],p)=>n.prop("collina",l*1.8,-3,c*1.8,p*60,d*1.15,null,!1)),[[-36,-12,1,"rosa"],[-37,2,0],[36,-22,1],[37,-6,0],[37,10,2]].forEach(([l,c,d],p)=>n.prop("casetta",l,0,c,l<0?90:270,1.3,[["#e8a07e","#ecc071","#8fb9c0"][d],"#b5573f","sole"],!1)),n.prop("vela",-4,-.9,62,40,1.4,["#f3ead8","#7a3b2a"],!1).prop("vela",34,-.9,78,100,1.6,["#d9862b","#2b2b30"],!1).prop("vela",-46,-.9,70,10,1.5,["#c8452f","#f0e6d2"],!1),[[-22,.06,-10],[-26.5,3,-7],[-20,.06,8],[-28,0,15],[-20,.6,24.4],[-14,0,-18.5],[-22,0,-24],[0,0,-23],[10,3.5,-22],[-20,3.5,-22],[9,0,-18.2],[25,0,-13],[28.4,1.2,-26.6],[16,.6,24.4],[23,.06,8],[24,3.2,13],[27.5,0,20],[-1,0,18],[1,0,-3.6],[14.6,0,11.6]].forEach(l=>n.spawn(...l)),[[-26.5,3,5],[-8.6,2.6,-9],[22,3.2,10],[-9,3.5,-23.4],[-9.6,2.6,14],[27,1.2,-20],[0,0,1.6],[-20,0,18]].forEach(l=>n.medkit(...l)),n}var Yp={borgo:Qy,porto:t2,...$p(Wa)},Hs={borgo:["Borgo di Natale","Neve, mercatini, tetti ghiacciati"],porto:["Porto Vecchio","Container, gru e tramonto"],caserma:["Caserma Civetta","Uffici, celle e torre dell\u2019orologio"],rocca:["Rocca Brina","Torri, camminamenti e laghi gelati"],serra:["Serra Zero","Laboratori e funghi giganti"],villa:["Villa Girasole","Piscina, balconi e giardino"],fabbrica:["Fabbrica di Panettoni","Forni, nastri e ballatoi"],arena:["Arena Coriandoli","Tendoni, gradinate e podio"],lido:["Lido Luna","Giostra e luci sul mare"]};var fc=class n{constructor(t){this.map=t,this.half=t.half,this.n=Math.ceil((t.half*2+8)/3),this.o=-t.half-4,this.s=[];for(let e of t.boxes)e.solid&&this.s.push({a:e.a,b:e.b,dir:null,ice:e.ice,mat:e.mat,k:0});for(let e of t.ramps)e.solid&&this.s.push({a:e.a,b:e.b,dir:e.dir,mat:e.mat,k:0});this.g=Array.from({length:this.n*this.n},()=>[]),this.stamp=1;for(let e of this.s){let[i,s,r,a]=this.range(e.a[0],e.b[0],e.a[2],e.b[2]);for(let o=i;o<=s;o++)for(let l=r;l<=a;l++)this.g[o*this.n+l].push(e)}this.buf=[]}ix(t){return Math.max(0,Math.min(this.n-1,Math.floor((t-this.o)/3)))}range(t,e,i,s){return[this.ix(t),this.ix(e),this.ix(i),this.ix(s)]}near(t,e,i){let[s,r,a,o]=this.range(t-i,t+i,e-i,e+i),l=this.buf;l.length=0;let c=++this.stamp;for(let d=s;d<=r;d++)for(let p=a;p<=o;p++)for(let h of this.g[d*this.n+p])h.k!==c&&(h.k=c,h.a[0]<t+i&&h.b[0]>t-i&&h.a[2]<e+i&&h.b[2]>e-i&&l.push(h));return l}static top(t,e,i){if(!t.dir)return t.b[1];let s=t.dir[1]==="x"?0:2,a=Math.max(0,Math.min(1,((s?i:e)-t.a[s])/(t.b[s]-t.a[s])));return t.dir[0]==="-"&&(a=1-a),t.a[1]+a*(t.b[1]-t.a[1])}ground(t,e,i,s){let r=-20,a=null;for(let o of this.near(t,e,i)){let l=n.top(o,Math.max(o.a[0],Math.min(o.b[0],t)),Math.max(o.a[2],Math.min(o.b[2],e)));l<=s&&l>r&&(r=l,a=o)}return this.hit=a,r}blocked(t,e,i,s,r,a=.5){for(let o of this.near(t,i,s)){let l=Math.max(o.a[0],Math.min(o.b[0],t)),c=Math.max(o.a[2],Math.min(o.b[2],i));if(!((l-t)**2+(c-i)**2>=s*s)&&n.top(o,l,c)>e+a&&o.a[1]<e+r)return!0}return!1}move(t,e){let i=Math.max(1,Math.ceil(Math.hypot(t.vx,t.vy,t.vz)*e/.22));e/=i;for(let s=0;s<i;s++){let r=t.ground?.5:.28;t.x+=t.vx*e,t.z+=t.vz*e;for(let c=0;c<3;c++){let d=!1;for(let p of this.near(t.x,t.z,t.r)){if(p.a[1]>=t.y+t.h||p.b[1]<=t.y+r)continue;let h=Math.max(p.a[0],Math.min(p.b[0],t.x)),u=Math.max(p.a[2],Math.min(p.b[2],t.z));if(p.dir&&n.top(p,h,u)<=t.y+r)continue;let f=t.x-h,x=t.z-u,m=f*f+x*x;if(m>=t.r*t.r)continue;if(m>1e-9){let y=Math.sqrt(m),M=t.r-y;f/=y,x/=y,t.x+=f*M,t.z+=x*M}else{let y=[t.x-p.a[0],p.b[0]-t.x,t.z-p.a[2],p.b[2]-t.z],M=y.indexOf(Math.min(...y));f=[-1,1,0,0][M],x=[0,0,-1,1][M],t.x+=f*(y[M]+t.r),t.z+=x*(y[M]+t.r)}let g=t.vx*f+t.vz*x;g<0&&(t.vx-=g*f,t.vz-=g*x),d=!0}if(!d)break}let a=t.y;t.y+=t.vy*e;let o=this.ground(t.x,t.z,t.r*.8,a+r),l=this.hit;if(t.vy<=0&&(t.y<=o||t.ground&&t.y-o<.35)?(t.y=o,t.vy=0,t.ground=!0,t.ice=!!(l&&l.ice),t.mat=l&&l.mat):(t.ground=!1,t.ice=!1),t.vy>0)for(let c of this.near(t.x,t.z,t.r*.8))c.a[1]>=a+t.h-.05&&c.a[1]<t.y+t.h&&(t.y=c.a[1]-t.h,t.vy=0)}}ray(t,e,i,s,r,a,o){let l=o;this.nx=0,this.ny=1,this.nz=0,this.rs=null;let c=++this.stamp,d=this.n,p=Math.floor((t-this.o)/3),h=Math.floor((i-this.o)/3),u=s>0?1:-1,f=a>0?1:-1,x=Math.abs(3/(s||1e-9)),m=Math.abs(3/(a||1e-9)),g=((s>0?p+1:p)*3+this.o-t)/(s||1e-9),y=((a>0?h+1:h)*3+this.o-i)/(a||1e-9),M=0;for(;M<l&&p>=0&&h>=0&&p<d&&h<d;){for(let b of this.g[p*d+h]){if(b.k===c)continue;b.k=c;let A=0,E=l,v=-1,T=0,L=!0;for(let P=0;P<3;P++){let k=P===0?t:P===1?e:i,X=P===0?s:P===1?r:a;if(Math.abs(X)<1e-9){if(k<b.a[P]||k>b.b[P]){L=!1;break}continue}let J=(b.a[P]-k)/X,U=(b.b[P]-k)/X,N=-1;if(J>U){let z=J;J=U,U=z,N=1}if(J>A&&(A=J,v=P,T=N),U<E&&(E=U),A>E){L=!1;break}}if(!L)continue;let C=v===0?T:0,D=v===1?T:0,O=v===2?T:0;if(b.dir){let P=b.dir[1]==="x"?0:2,k=(b.b[1]-b.a[1])/(b.b[P]-b.a[P])*(b.dir[0]==="+"?1:-1),X=b.dir[0]==="+"?b.a[1]:b.b[1],J=P?i:t,U=P?a:s,N=e-X-k*(J-b.a[P]),z=r-k*U;if(Math.abs(z)<1e-9){if(N>0)continue}else{let Z=-N/z;if(z<0){if(Z>A){A=Z;let st=Math.hypot(1,k);C=P?0:-k/st,D=1/st,O=P?-k/st:0,v=3}}else Z<E&&(E=Z);if(A>E)continue}}v<0||A>=l||(l=A,this.nx=C,this.ny=D,this.nz=O,this.rs=b)}g<y?(M=g,g+=x,p+=u):(M=y,y+=m,h+=f)}return l}los(t,e){let i=e.x-t.x,s=e.y-t.y,r=e.z-t.z,a=Math.hypot(i,s,r)||1e-6;return this.ray(t.x,t.y,t.z,i/a,s/a,r/a,a)>=a-.02}};var pc=class{constructor(t){this.w=t;let e=t.half,i=this.n=Math.floor(e*2/.8);this.o=-e+(e*2-i*.8)/2+.8/2,this.x=[],this.y=[],this.z=[];let s=this.cells=Array.from({length:i*i},()=>[]);for(let c=0;c<i;c++)for(let d=0;d<i;d++){let p=this.o+c*.8,h=this.o+d*.8,u=new Set;for(let f of t.near(p,h,.05).slice()){let x=t.constructor.top(f,p,h);x>-.6&&x<7&&u.add(Math.round(x*100)/100)}for(let f of u)t.ground(p,h,.02,f+.45)>f+.02||(f=Math.max(f,t.ground(p,h,.28,f+.45)),!t.blocked(p,f,h,.3,1.75,.5)&&(s[c*i+d].push(this.x.length),this.x.push(p),this.y.push(f),this.z.push(h)))}let r=this.N=this.x.length;this.adj=Array.from({length:r},()=>[]);for(let c=0;c<i;c++)for(let d=0;d<i;d++)for(let p of s[c*i+d])for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){if(!h&&!u)continue;let f=c+h,x=d+u;if(!(f<0||x<0||f>=i||x>=i))for(let m of s[f*i+x]){let g=this.y[m]-this.y[p],y=Math.hypot(h,u)*.8,M=(this.x[p]+this.x[m])/2,b=(this.z[p]+this.z[m])/2;if(g>1.22||g<-7)continue;let A=t.ground(M,b,.05,Math.max(this.y[p],this.y[m])+.3),E=Math.abs(g)<=.45||Math.abs(g)<1&&Math.abs(A-(this.y[p]+this.y[m])/2)<.16,v=Math.max(this.y[p],this.y[m]);t.blocked(M,E?Math.min(this.y[p],this.y[m])+Math.abs(g)*.5:v,b,.3,1.7,E?.55:.1)||!E&&h&&u||this.adj[p].push([m,y+(E?Math.abs(g):g>0?2.2:1.2),E?0:g>0?1:2])}}this.g=new Float32Array(r),this.from=new Int32Array(r),this.kind=new Uint8Array(r),this.st=new Int32Array(r),this.cl=new Int32Array(r),this.run=0,this.comp=new Int32Array(r).fill(-1);let a=0,o=0,l=[];for(let c=0;c<r;c++)if(this.comp[c]<0){let d=0,p=[c];for(this.comp[c]=o;p.length;){let h=p.pop();d++;for(let[u]of this.adj[h])this.comp[u]<0&&(this.comp[u]=o,p.push(u))}l.push(d),d>l[a]&&(a=o),o++}this.main=a,this.size=l[a]}nearest(t,e,i){let s=Math.round((t-this.o)/.8),r=Math.round((i-this.o)/.8),a=-1,o=1e9;for(let l=0;l<5;l++){for(let c=s-l;c<=s+l;c++)for(let d=r-l;d<=r+l;d++)if(!(c<0||d<0||c>=this.n||d>=this.n||Math.max(Math.abs(c-s),Math.abs(d-r))!==l))for(let p of this.cells[c*this.n+d]){let h=this.y[p]-e,u=Math.hypot(this.x[p]-t,this.z[p]-i)+Math.abs(h)*(h>.6?4:1);u<o&&(o=u,a=p)}if(a>=0&&o<l*.8+1)break}return a}path(t,e,i=0){if(t<0||e<0)return null;let{g:s,from:r,st:a,cl:o,x:l,y:c,z:d,kind:p}=this,h=++this.run,u=[],f=y=>Math.hypot(l[y]-l[e],d[y]-d[e])+Math.abs(c[y]-c[e])*.5,x=(y,M)=>{let b=u.length;for(u.push([M,y]);b;){let A=b-1>>1;if(u[A][0]<=M)break;u[b]=u[A],b=A}u[b]=[M,y]},m=()=>{let y=u[0],M=u.pop();if(u.length){let b=0;for(;;){let A=2*b+1;if(A>=u.length||(A+1<u.length&&u[A+1][0]<u[A][0]&&A++,u[A][0]>=M[0]))break;u[b]=u[A],b=A}u[b]=M}return y[1]};s[t]=0,a[t]=h,r[t]=-1,x(t,f(t));let g=0;for(;u.length&&g++<9e3;){let y=m();if(y===e){let M=[];for(let b=e;b>=0;b=r[b])M.push({x:l[b],y:c[b],z:d[b],k:r[b]>=0?p[b]:0});return M.reverse()}if(o[y]!==h){o[y]=h;for(let[M,b,A]of this.adj[y]){let E=s[y]+b*(i?1+i*((M*7919+h*31)%17)/17:1);(a[M]!==h||E<s[M])&&(a[M]=h,s[M]=E,r[M]=y,p[M]=A,x(M,E+f(M)))}}}return null}};var Ii={value:0},Ei={opaco:["Opaco",.82,0,0],lucido:["Lucido",.22,0,0],metallo:["Metallo",.3,.95,0],cromo:["Cromo",.06,1,0],velluto:["Velluto",1,0,0,200],neon:["Neon",.6,0,.85],iride:["Iridescente",.2,.35,0,100]},Yn=["Tinta unita","Mimetico","Righe","Diagonali","Scacchi","Pois","Esagoni","Tigre","Leopardo","Digitale","Galassia","Fiocchi","Sfumato","Fiamme","Tartan","Circuiti","Lava","Onde","Scaglie","Cristallo","Arcobaleno"],ku=["Nessuno","Guerriero","Mezza faccia","Banda","Stelle","Lacrime","Clown","Tricolore","Graffi","Lentiggini"],e2=`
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
}`;function Lr(n={}){let t=new _a({vertexColors:!0,roughness:1,metalness:1,envMapIntensity:.9,...n});return t.u={uTime:Ii,uPS:{value:1},uFlash:{value:0},uFlashC:{value:new Tt(1,1,1)},uIce:{value:0},uGone:{value:0},uTint:{value:new Tt(1,1,1)}},t.onBeforeCompile=e=>{Object.assign(e.uniforms,t.u),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aAux; attribute vec3 aCol2; varying vec3 vBind; varying vec4 vAux; varying vec3 vCol2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBind=aBind; vAux=aAux; vCol2=aCol2;`).replace("attribute vec4 aAux;","attribute vec4 aAux; attribute vec3 aBind;"),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+e2).replace("#include <color_fragment>",`#include <color_fragment>
        if(uGone>0.){ float g=n3(vBind*22.); if(g<uGone) discard; if(g<uGone+.09) diffuseColor.rgb=uFlashC*3.; }
        float em=vAux.z, sp=floor(vAux.w/100.+.001), id=floor(vAux.w-sp*100.+.5);
        if(id>29.5) diffuseColor.rgb=mix(diffuseColor.rgb,vCol2,paint(id-29.,vBind)); else if(id>.5){ vec4 k=pat(id,vBind,diffuseColor.rgb,vCol2,em); diffuseColor.rgb=mix(diffuseColor.rgb,k.rgb,k.a); }`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vAux.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vAux.y;").replace("#include <emissivemap_fragment>",`float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
        if(sp>.5&&sp<1.5){ vec3 ir=.5+.5*cos(6.2831*(fr*1.2+vBind.y*1.5+vec3(0.,.33,.67))); diffuseColor.rgb=mix(diffuseColor.rgb,ir,.25+.6*fr); } else if(sp>1.5) diffuseColor.rgb+=diffuseColor.rgb*fr*1.4;
        totalEmissiveRadiance+=diffuseColor.rgb*em+uFlashC*uFlash; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.82,1.),uIce*.75);`).replace("#include <opaque_fragment>",`outgoingLight=(outgoingLight-totalEmissiveRadiance)*uTint+totalEmissiveRadiance+diffuseColor.rgb*fr*.22*uTint;
#include <opaque_fragment>`)},t.customProgramCacheKey=()=>"look",t}var mc=new Tt,ei=n=>(mc.set(n),[mc.r,mc.g,mc.b]),Zp={DARK:["#16181c",.55,.1,0],METAL:["#9aa3ad",.32,.9,0],EYE:["#f4f1ea",.18,0,.03],PUPIL:["#08080a",.1,0,0],WHITE:["#f6f4ee",.8,0,0],GOLD:["#e0a63a",.28,.9,0],R0:["#f02a2a",.3,0,.06],R1:["#ff8a1a",.3,0,.06],R2:["#ffe01f",.3,0,.06],R3:["#2fc93a",.3,0,.06],R4:["#1fb4f0",.3,0,.06],R5:["#2f4ce0",.3,0,.06],R6:["#8a2ad8",.3,0,.06]};function i2(n,t,e){let i=Ei[t.fin]||Ei.opaco,s=(i[4]||0)+(t.pat||0);switch(n){case"A":return[ei(t.a),i[1],i[2],i[3],s,ei(t.p||t.b)];case"B":return[ei(t.b),i[1],i[2],i[3],i[4]||0];case"C":return[ei(t.c),Math.min(i[1],.5),Math.max(i[2],.2),0,0];case"D":{let r=ei(t.a),a=ei(t.b);return[r.map((o,l)=>o*.28+a[l]*.35),i[1],i[2],0,i[4]||0]}case"GEM":return[ei(t.g||"#5ff2ff").map((a,o)=>a*.85+ei(t.a)[o]*.15),.08,.15,.42,100];case"ORN":return[ei(t.c),.24,.75,.06,0];case"GLOW":return[ei(t.g||"#5ff2ff"),.4,0,1.6,0];case"SKIN":return[ei(e.skin),...n2(e),ei(e.paintCol||"#c22")];case"SKIN2":return[ei(e.skin2||"#f0e2d0"),.75,0,0,0];case"HAIR":{let r=Ei[e.hairFin]||Ei.opaco;return[ei(e.hair),Math.min(r[1],.62),r[2],r[3],(r[4]||0)+(e.hairPat||0),ei(e.hair2||e.hair)]}case"IRIS":return[ei(e.iris),.12,0,.22,0];case"LIP":return[ei(e.lip),.45,0,0,0];case"BROW":return[ei(e.brow||e.hair),.8,0,0,0];default:{let r=Zp[n]||Zp.DARK;return[ei(r[0]),r[1],r[2],r[3],0]}}}function n2(n){let t=Ei[n.skinFin]||Ei.opaco;return[t===Ei.opaco?.62:t[1],t[2],t[3],t[4]||0]}function gc(n,t,e,i,s,r,a=0){let o={};for(let l=0;l<e.n;l++){let c=e.zone[l],d=o[c]||=i2(i[c],s,r),p=.34+.66*e.ao[l]/255,h=t+l,u=d[3]>1?1:p;n.col[h*3]=d[0][0]*u,n.col[h*3+1]=d[0][1]*u,n.col[h*3+2]=d[0][2]*u;let f=d[5]||d[0];n.col2[h*3]=f[0]*u,n.col2[h*3+1]=f[1]*u,n.col2[h*3+2]=f[2]*u,n.aux[h*4]=d[1],n.aux[h*4+1]=d[2],n.aux[h*4+2]=d[3],n.aux[h*4+3]=d[4]+(i[c]==="SKIN"?a:0)}}var Bu={},s2={notte:["#0b1534","#24345c","#5a4a78"],tramonto:["#3f7fb8","#9cc3cf","#ffc48a"],giorno:["#2f74c8","#86bfe8","#e2f0f2"],alba:["#6468b4","#c79ac8","#ffd6c0"]};async function Jp(n,t){if(Bu[n])return Bu[n];let e=Yp[n](),[i,s]=await Promise.all([Va(n),Uu(`assets/${n}.webp`)]),r=[...new Set(i.arch.groups.map(N=>Ou[N[0]].t))],a={};await Promise.all(r.map(async N=>{let z=a[N]=await Uu(`assets/tex/${N}.jpg`);z.wrapS=z.wrapT=fr,z.anisotropy=4})),s.channel=1,s.flipY=!0,s.generateMipmaps=!1,s.minFilter=ri,s.needsUpdate=!0;let o=new De,l=i.buf,c=i.arch,d=new ke,p=e.env,h=p.sky==="notte",u=h?1.55:1;d.setAttribute("position",new Ee(new Float32Array(l,c.pos,c.n*3),3)),d.setAttribute("uv",new Ee(new Float32Array(l,c.uv,c.n*2),2)),d.setAttribute("uv1",new Ee(new Uint16Array(l,c.uv2,c.n*2),2,!0)),d.setIndex(new Ee(new Uint32Array(l,c.idx,c.i),1));let f=c.groups.map(([N,z,Z],st)=>{d.addGroup(z,Z,st);let ut=Ou[N],kt=new mi({map:a[ut.t],lightMap:s,lightMapIntensity:i.range*Math.PI*u*1.12,color:new Tt().setRGB(...ut.c,si)});return kt.onBeforeCompile=$=>{$.fragmentShader=$.fragmentShader.replace("lightMapTexel.rgb * lightMapIntensity",`(lightMapTexel.rgb + ${h?"vec3(.022,.026,.040)":"vec3(.050,.046,.046)"}) * lightMapIntensity`)},kt});d.computeBoundingSphere(),o.add(new re(d,f));let x=i.props,m=new Ee(new Int16Array(l,x.pos,x.n*3),3),g=new Ee(new Uint8Array(l,x.col,x.n*4),4,!0),y=new Ee(new Uint32Array(l,x.idx,x.i),1),M=new mi({vertexColors:!0});M.onBeforeCompile=N=>{N.fragmentShader=N.fragmentShader.replace("#include <color_fragment>",`vec3 pc=vColor.rgb*vColor.rgb; diffuseColor.rgb*=pc*(1.+${h?"1.5":".9"}*exp(-dot(pc,vec3(9.))))*${(i.prange*u).toFixed(3)};`)};for(let[N,z,Z,st,ut,kt]of x.chunks){let $=new ke;$.setAttribute("position",m),$.setAttribute("color",g),$.setIndex(y),$.setDrawRange(N,z),$.boundingSphere=new pi(new H(Z*x.ps,st*x.ps,ut*x.ps),kt*x.ps);let it=new re($,M);it.scale.setScalar(1/x.ps),it.matrixAutoUpdate=!1,it.updateMatrix(),o.add(it)}let[b,A,E]=s2[p.sky],v=new H(...p.sun.dir).normalize(),T=new re(new Ls(400,32,16),new Ke({side:je,depthWrite:!1,uniforms:{uTime:Ii,a:{value:new Tt(b)},b:{value:new Tt(A)},c:{value:new Tt(E)},s:{value:v},n:{value:h?p.weather==="neve"?1:.7:0}},vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`varying vec3 d; uniform vec3 a,b,c,s; uniform float n,uTime; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); } float fb(vec2 p){ return ns(p)*.5+ns(p*2.1+3.)*.27+ns(p*4.3+7.)*.15+ns(p*8.9)*.08; }
      void main(){ vec3 r=normalize(d); float y=max(r.y,0.); vec3 k=mix(c,b,smoothstep(0.,.16,y)); k=mix(k,a,smoothstep(.12,.65,y)); float sd=max(dot(r,s),0.); vec2 q=r.xz/(y+.12);
      if(n>.5){ vec3 g=floor(r*170.); float st=step(.9965,h(g.xy+g.z*7.)); k+=st*smoothstep(.02,.25,y)*(.5+.5*sin(uTime*2.+g.x)); k+=vec3(.95,.97,1.)*smoothstep(.9988,.9991,sd)*(.8+.2*ns(r.xy*40.)); k+=vec3(.25,.32,.5)*pow(sd,40.)*.6; float au=fb(vec2(q.x*1.1+uTime*.02,q.y*.25)); float w=smoothstep(.45,.8,au)*smoothstep(.06,.25,y)*smoothstep(.75,.3,y)*smoothstep(.2,-.5,r.z); k+=mix(vec3(.1,.8,.5),vec3(.4,.25,.9),smoothstep(.15,.5,y))*w*.6*step(.9,n); }
      else { k+=vec3(1.,.75,.4)*(pow(sd,900.)*4.+pow(sd,12.)*.35); float cl=smoothstep(.45,.85,fb(q*.55+vec2(uTime*.006,0.)))*smoothstep(.03,.25,y); k=mix(k,mix(vec3(1.,.82,.70),vec3(1.,.95,.88),y),cl*.75); }
      gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));T.renderOrder=-1,T.frustumCulled=!1,o.add(T);let L;if(p.sea!==void 0&&(L=new re(new Ui(700,700).rotateX(-Math.PI/2),new Ke({fog:!1,uniforms:{uTime:Ii,s:{value:v},f:{value:new Tt(p.fog[0])},nt:{value:h?1:0}},vertexShader:"varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",fragmentShader:`varying vec3 w; uniform float uTime; uniform vec3 s,f; uniform float nt; float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),q=fract(p); q=q*q*(3.-2.*q); return mix(mix(h(i),h(i+vec2(1,0)),q.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),q.x),q.y); } float H(vec2 p){ return n(p*.55+uTime*.35)+.5*n(p*1.3-uTime*.5)+.22*n(p*3.1+uTime); }
      void main(){ vec3 v=normalize(cameraPosition-w); float D=length(cameraPosition-w),e=.12+D*.004; vec2 p=w.xz; float a=H(p); vec3 N=normalize(vec3((a-H(p+vec2(e,0.)))*.55,e*2.2,(a-H(p+vec2(0.,e)))*.55)); float fr=.03+.97*pow(1.-max(dot(N,v),0.),4.); vec3 k=mix(vec3(.03,.20,.25),vec3(.07,.40,.42),a*.55); k=mix(k*mix(1.,.28,nt),mix(vec3(.95,.66,.46),vec3(.10,.14,.32),nt),fr*.8); k+=mix(vec3(1.,.75,.45),vec3(.5,.6,.9),nt)*pow(max(dot(reflect(-v,N),s),0.),90.)*1.6; k+=vec3(.9)*smoothstep(1.32,1.5,a)*mix(.35,.08,nt); k=mix(k,f,1.-exp(-pow(D*.0062,2.))); gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),L.position.y=p.sea,o.add(L)),p.apron){let N=p.apron,z=a[N.t].clone();z.repeat.set(1,1);let Z=new mi({map:z,color:N.c}),st=p.sea??0;for(let[ut,kt,$,it]of N.rects){let ct=-.02-st,mt=ct>.1?new ls($-ut,ct,it-kt):new Ui($-ut,it-kt).rotateX(-Math.PI/2),rt=mt.attributes.position,Ht=mt.attributes.uv,ae=(ut+$)/2,Dt=(kt+it)/2;for(let fe=0;fe<rt.count;fe++)Ht.setXY(fe,(rt.getX(fe)+ae)/N.s,(rt.getZ(fe)+Dt+rt.getY(fe))/N.s);let de=new re(mt,Z);de.position.set(ae,ct>.1?st+ct/2:-.02,Dt),o.add(de)}}let C={neve:[900,1.1,.9,.034,"vec3(.92,.96,1.)"],coriandoli:[420,.7,.6,.045,"mix(mix(vec3(.85,.28,.22),vec3(.2,.6,.64),step(.33,k)),vec3(.95,.72,.25),step(.66,k))"],spore:[320,-.18,-.2,.04,"mix(vec3(.72,.42,1.),vec3(1.,.66,.36),step(.6,k))"]}[p.weather],D;if(C){let[N,z,Z,st,ut]=C,kt=new Float32Array(N*3);for(let it=0;it<N*3;it++)kt[it]=Math.random();let $=new ke;$.setAttribute("position",new Ee(kt,3)),D=new ma($,new Ke({transparent:!0,depthWrite:!1,uniforms:{uTime:Ii,uH:{value:800}},vertexShader:`uniform float uTime,uH; varying float o,k; void main(){ k=fract(position.x*7.+position.z*13.); vec3 S=vec3(34.,18.,34.); vec3 p=position*S; p.y-=uTime*(${z.toFixed(2)}+position.x*(${Z.toFixed(2)})); p.x+=sin(uTime*.7+position.z*20.)*.7+uTime*.4; p=mod(p-cameraPosition+S*.5,S)-S*.5+cameraPosition; vec4 e=viewMatrix*vec4(p,1.); o=smoothstep(.6,2.,-e.z); gl_PointSize=min(12.,uH*${st.toFixed(3)}*(.5+position.z)/max(.3,-e.z)); gl_Position=projectionMatrix*e; }`,fragmentShader:`varying float o,k; void main(){ float r=length(gl_PointCoord-.5); gl_FragColor=vec4(${ut},smoothstep(.5,.1,r)*.75*o); }`}))}else if(p.weather==="niente")D=new De;else{D=new De;let N=new ke;N.setAttribute("position",new Ee(new Float32Array([0,0,.25,0,0,-.25,1.1,.1,-.1,0,0,.25,-1.1,.1,-.1,0,0,-.25]),3));let z=new Ke({side:Ti,uniforms:{uTime:Ii},vertexShader:"uniform float uTime; varying float k; void main(){ vec3 p=position; p.y+=abs(p.x)*(.15+.5*sin(uTime*5.+modelMatrix[3].x)); k=1.-abs(p.x)*.4; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying float k; void main(){ gl_FragColor=vec4(vec3(.95,.93,.9)*k,1.); }"});for(let Z=0;Z<9;Z++){let st=new re(N,z);st.userData={r:14+Z*4,s:(.1+Z*.013)*(Z%2?1:-1),y:15+Z*5%9,o:Z*2},D.add(st)}D.update=()=>D.children.forEach(Z=>{let st=Z.userData,ut=Ii.value*st.s+st.o;Z.position.set(Math.cos(ut)*st.r,st.y+Math.sin(ut*3)*1.5,Math.sin(ut)*st.r+10),Z.rotation.y=-ut+(st.s>0?Math.PI:0)})}D.frustumCulled=!1,o.add(D);let O=new on;O.add(new re(T.geometry,T.material));let P=new re(new cs(300,24).rotateX(-Math.PI/2),new mi({color:h?"#3a4a78":"#a88f72"}));if(P.position.y=-20,O.add(P),h)for(let N=0;N<8;N++){let z=new re(new Ls(9,8,6),new mi({color:new Tt(5,2.8,1.2)}));z.position.set(Math.cos(N*.785)*90,10+N%3*14,Math.sin(N*.785)*90),O.add(z)}else{let N=new re(new Ls(28,12,8),new mi({color:new Tt(9,6,3)}));N.position.copy(v).multiplyScalar(260),O.add(N)}let k=new Rr(t),X=k.fromScene(O,.03,1,900).texture;k.dispose();let J=new fc(e),U=new pc(J);return Bu[n]={id:n,map:e,group:o,env:X,world:J,nav:U,night:h,sun:v,sky:T,wx:D,fog:new ca(p.fog[0],h?26:40,h?120:190),lights:e.lights}}function Nr(n,t,e,i,s){let r=n.night,a=n.world,o=n.sun,l=r?.52:.6,c=r?.6:.63,d=r?.86:.7;a.ray(t,e,i,o.x,o.y,o.z,60)>=59&&(r?(l+=.22,c+=.28,d+=.4):(l+=.85,c+=.66,d+=.44));for(let p of n.lights){let h=p.p[0]-t,u=p.p[1]-e,f=p.p[2]-i,x=h*h+u*u+f*f;if(x>80)continue;let m=p.w*.055/(x+2.5);if(m<.05)continue;let g=Math.sqrt(x);a.ray(t,e,i,h/g,u/g,f/g,g)<g-.5||(l+=p.c[0]*m,c+=p.c[1]*m,d+=p.c[2]*m)}return s.setRGB(Math.min(1.9,l),Math.min(1.8,c),Math.min(1.7,d))}var xc=900,Kp=60,Dr=new Tt,Fr=new Yt,qa=new H,Xa=new Je,Hu=new H,jp=new H(0,0,1),Qp=new H,tm=(n,t,e={},i=ps)=>new Ke({transparent:!0,depthWrite:!1,blending:i,uniforms:{uTime:Ii,...e},vertexShader:t,fragmentShader:n,side:Ti}),vc=class{constructor(t){this.p=[];let e=new Aa,i=new Ui(1,1);e.index=i.index,e.setAttribute("position",i.attributes.position),this.A=new Gn(new Float32Array(xc*4),4),this.B=new Gn(new Float32Array(xc*4),4),this.K=new Gn(new Float32Array(xc*2),2),e.setAttribute("iA",this.A),e.setAttribute("iB",this.B),e.setAttribute("iK",this.K),e.instanceCount=0,this.g=e,this.mesh=new re(e,tm("varying vec2 vU; varying vec4 vC; varying float vT; void main(){ float r=length(vU), k; if(vT<.5) k=smoothstep(.5,.0,r); else if(vT<1.5) k=smoothstep(.5,.15,r)*.75; else if(vT<2.5) k=1.; else if(vT<3.5){ float an=atan(vU.x,vU.y); k=step(r,.5*(.4+.6*abs(cos(an*3.)))); } else if(vT<4.5) k=smoothstep(.5,.44,r)*smoothstep(.30,.40,r); else { vec2 p=vU*2.7+vec2(0.,.12); float a=dot(p,p)-1.; k=step(a*a*a,p.x*p.x*p.y*p.y*p.y); } if(k*vC.a<.01) discard; gl_FragColor=vec4(vC.rgb,vC.a*k); }","attribute vec4 iA; attribute vec4 iB; attribute vec2 iK; varying vec2 vU; varying vec4 vC; varying float vT; void main(){ vU=position.xy; vC=iB; vT=iK.x; float co=cos(iK.y), si=sin(iK.y); vec2 o=mat2(co,si,-si,co)*position.xy*iA.w; if(iK.x>1.5&&iK.x<2.5) o.x*=.3+.7*abs(cos(iK.y*1.7)); vec4 e=viewMatrix*vec4(iA.xyz,1.); e.xy+=o; gl_Position=projectionMatrix*e; }")),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,t.add(this.mesh);let s=new Ui(1,1).translate(0,0,0);this.tr=[],this.tm=new Ps(new ya(1,1,1,5,1,!0).rotateX(Math.PI/2).translate(0,0,.5),new mi({transparent:!0,blending:Ds,depthWrite:!1,toneMapped:!1}),Kp),s.dispose(),this.tm.frustumCulled=!1,this.tm.count=0,this.tm.setColorAt(0,Dr),t.add(this.tm),this.dm=new Ps(new cs(.055,7),new mi({color:"#15120f",transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),90),this.dm.frustumCulled=!1,this.dm.count=0,this.di=0,t.add(this.dm),this.sh=new Ps(new cs(1,18).rotateX(-Math.PI/2),tm("varying vec2 vU; uniform float uTime; void main(){ float k=smoothstep(1.,.15,length(vU)); gl_FragColor=vec4(0.,0.,.02,k*.5); }","varying vec2 vU; void main(){ vU=position.xz; gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }"),16),this.sh.frustumCulled=!1,this.sh.count=0,this.sh.renderOrder=1,t.add(this.sh),this.lights=[0,1].map(()=>{let r=new Ea(16755285,0,9,1.8);return t.add(r),r}),this.li=0}add(t,e,i,s,r,a,o,l,c,d={}){this.p.length>=xc&&this.p.shift(),Dr.set(c);let p=d.glow??1;this.p.push({x:t,y:e,z:i,vx:s,vy:r,vz:a,size:o,life:l,t:0,r:Dr.r*p,g:Dr.g*p,b:Dr.b*p,a:d.a??1,k:d.t??0,gr:d.grav??0,dr:d.drag??0,grow:d.grow??0,rot:d.t===5?Math.random()*.7-.35:Math.random()*6,vr:d.spin??0,floor:d.floor??-99})}burst(t,e,i,s,r={}){for(let a=0;a<e;a++){let o=Math.random()*6.283,l=Math.random()*2-1,c=Math.sqrt(1-l*l),d=s*(.35+Math.random()*.65);this.add(t.x,t.y,t.z,Math.cos(o)*c*d+(r.vx||0),l*d+(r.up||0),Math.sin(o)*c*d+(r.vz||0),(r.size||.1)*(.6+Math.random()*.8),(r.life||.5)*(.6+Math.random()*.7),Array.isArray(i)?i[Math.floor(Math.random()*i.length)]:i,r)}}tracer(t,e,i,s,r,a,o="#ffd9a0",l=.014,c=.07){this.tr.length>=Kp&&this.tr.shift(),this.tr.push({x:t,y:e,z:i,ex:s,ey:r,ez:a,c:new Tt(o),w:l,life:c,t:0})}impact(t,e,i){let s=i==="neve"?"#ffffff":/legno|asse/.test(i)?"#b98a5a":/lamiera/.test(i)||!i?"#ffd59a":"#b9b0a4";this.burst(t,5,s,2.2,{vx:e.x*1.8,up:e.y*1.8+.8,vz:e.z*1.8,size:.05,life:.35,grav:9}),this.add(t.x+e.x*.05,t.y+e.y*.05,t.z+e.z*.05,e.x*.5,e.y*.5+.3,e.z*.5,.22,.4,s,{t:1,a:.45,grow:.7}),Xa.setFromUnitVectors(jp,Qp.set(e.x,e.y,e.z)),Fr.compose(qa.set(t.x+e.x*.012,t.y+e.y*.012,t.z+e.z*.012),Xa,Hu.set(1,1,1)),this.dm.setMatrixAt(this.di,Fr),this.di=(this.di+1)%90,this.dm.count=Math.min(90,this.dm.count+1),this.dm.instanceMatrix.needsUpdate=!0}flash(t,e,i=30,s=9,r=.12){let a=this.lights[this.li=1-this.li];a.position.set(t.x,t.y,t.z),a.color.set(e),a.distance=s,a.p0=i,a.t=a.t0=r}boom(t,e,i=["#ffcf70","#ff8a2b","#ff5a1f"]){this.flash(t,i[1],160,e*4,.35),this.burst(t,22,i,e*2.4,{size:e*.26,life:.38,drag:4,glow:2.2}),this.burst(t,14,"#4a4440",e*1.1,{t:1,size:e*.35,life:1.1,a:.5,drag:2.5,grow:e*.5,up:1}),this.burst(t,18,"#ffd59a",e*3.4,{size:.07,life:.7,grav:12,glow:2}),this.add(t.x,t.y+.1,t.z,0,0,0,e*.5,.32,i[0],{t:4,grow:e*6,glow:1.6})}kill(t,e,i){let s={x:e.x,y:e.y+1,z:e.z};if(t==="fiocchi")this.burst(s,46,["#ffffff","#bfe6ff","#8fd0ff"],4,{t:3,size:.17,life:1.4,grav:2.5,drag:1.6,spin:3,up:1.6}),this.add(s.x,s.y,s.z,0,0,0,.4,.45,"#cfeeff",{t:4,grow:9});else if(t==="fiamme")this.burst(s,40,["#ffcf4a","#ff8a2b","#ff4a1f"],3,{size:.34,life:.8,grav:-6,drag:2,glow:2}),this.flash(s,"#ff7a2b",90,9,.5);else if(t==="fulmine"){let r=s.x,a=s.z,o=s.y+9;for(let l=0;l<9;l++){let c=s.x+(Math.random()-.5)*1.4*(l<8),d=s.z+(Math.random()-.5)*1.4*(l<8),p=o-1.1;this.tracer(r,o,a,c,p,d,"#bfe0ff",.05,.28),r=c,o=p,a=d}this.burst(s,26,["#ffffff","#9fd0ff"],7,{size:.08,life:.5,grav:8,glow:2}),this.flash(s,"#9fd0ff",220,16,.4)}else if(t==="regali")this.burst(s,40,["#c8303a","#2e8f5b","#ffb627","#f6f1e7","#2f77c4"],5.5,{t:2,size:.22,life:1.6,grav:9,drag:.6,spin:6,up:4,floor:e.y+.05});else if(t==="buconero"){for(let r=0;r<46;r++){let a=r/46*6.28*3,o=1.8+Math.random();this.add(s.x+Math.cos(a)*o,s.y+(Math.random()-.5)*.5,s.z+Math.sin(a)*o,-Math.cos(a)*o*1.7+Math.sin(a)*3,0,-Math.sin(a)*o*1.7-Math.cos(a)*3,.14,.6,r%2?"#b48bff":"#5a2ea6",{glow:2})}this.add(s.x,s.y,s.z,0,0,0,1.3,.7,"#05020a",{t:1,a:1,grow:-1.7}),this.flash(s,"#8a5cff",90,9,.6)}else this.burst(s,60,["#c8303a","#ffb627","#3fd6a8","#5fc9e8","#ff7ad1","#f6f1e7",i],5,{t:2,size:.1,life:1.7,grav:5,drag:1.4,spin:9,up:3,floor:e.y+.03})}update(t){let e=0,i=this.A.array,s=this.B.array,r=this.K.array,a=this.p;for(let l=0;l<a.length;l++){let c=a[l];if(c.t+=t,c.t>=c.life)continue;let d=Math.exp(-c.dr*t);c.vx*=d,c.vz*=d,c.vy=c.vy*d-c.gr*t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.y<c.floor&&(c.y=c.floor,c.vx=c.vz=c.vy=0,c.vr=0),c.size=Math.max(.001,c.size+c.grow*t),c.rot+=c.vr*t;let p=1-c.t/c.life,h=e*4;i[h]=c.x,i[h+1]=c.y,i[h+2]=c.z,i[h+3]=c.size,s[h]=c.r,s[h+1]=c.g,s[h+2]=c.b,s[h+3]=c.a*Math.min(1,p*2.2),r[e*2]=c.k,r[e*2+1]=c.rot,a[e++]=c}a.length=e,this.g.instanceCount=e,this.A.needsUpdate=this.B.needsUpdate=this.K.needsUpdate=!0;let o=0;for(let l of this.tr){if(l.t+=t,l.t>=l.life)continue;let c=1-l.t/l.life;qa.set(l.ex-l.x,l.ey-l.y,l.ez-l.z);let d=qa.length()||.01;Xa.setFromUnitVectors(jp,qa.multiplyScalar(1/d)),Fr.compose(Qp.set(l.x,l.y,l.z),Xa,Hu.set(l.w*c,l.w*c,d)),this.tm.setMatrixAt(o,Fr),this.tm.setColorAt(o,Dr.copy(l.c).multiplyScalar(c*1.6)),this.tr[o++]=l}this.tr.length=o,this.tm.count=o,this.tm.instanceMatrix.needsUpdate=!0,this.tm.instanceColor&&(this.tm.instanceColor.needsUpdate=!0);for(let l of this.lights)l.t>0?(l.t-=t,l.intensity=l.p0*Math.max(0,l.t/l.t0)):l.intensity=0}shadows(t,e){let i=0;for(let s of t){if(i>=16)break;let r=e.ground(s.x,s.z,.1,s.y+.3),a=s.y-r;if(a>5)continue;let o=.46*(1+a*.15);Fr.compose(qa.set(s.x,r+.025,s.z),Xa.identity(),Hu.set(o,1,o)),this.sh.setMatrixAt(i++,Fr)}this.sh.count=i,this.sh.instanceMatrix.needsUpdate=!0}clear(){this.p.length=0,this.tr.length=0,this.dm.count=0,this.di=0,this.sh.count=0}};var zt=n=>({auto:!0,pellets:1,head:1.6,zoom:1.25,mob:1,ads:.16,fall:[22,55,.6],recoil:.5,snd:"rifle",...n}),Lt={falco:zt({r:0,name:"Falco",kind:"Fucile d'assalto",slot:0,price:900,dmg:21,rpm:620,mag:30,reload:1.9,spread:[2,.35],recoil:.42,boxMag:[0,-.108,.155],d:"Equilibrato e affidabile a ogni distanza."}),vespa:zt({r:0,short:1,name:"Vespa",kind:"Mitraglietta",slot:0,price:800,dmg:14,rpm:960,mag:34,reload:1.55,spread:[2.4,.9],recoil:.3,mob:1.08,fall:[11,32,.5],snd:"smg",boxMag:[0,-.2,-.03],d:"Raffica velocissima, letale da vicino."}),tuono:zt({r:0,mov:"pump",name:"Tuono",kind:"Fucile a pompa",slot:0,price:1100,dmg:12.5,pellets:9,rpm:78,mag:6,reload:2.5,spread:[4.2,3.2],recoil:3.2,auto:!1,head:1.25,fall:[6,20,.22],snd:"shotgun",d:"Nove pallettoni: un colpo a bruciapelo e via."}),tridente:zt({r:1,name:"Tridente",kind:"Fucile a raffica",slot:0,price:1500,dmg:24,rpm:780,burst:3,burstGap:.3,mag:27,reload:2,spread:[1.8,.18],recoil:.4,zoom:1.45,d:"Tre colpi precisi per ogni pressione."}),dardo:zt({r:1,loaded:1,name:"Dardo",kind:"Balestra esplosiva",slot:0,price:1900,dmg:62,rpm:70,mag:1,reload:1.05,spread:[.9,.1],recoil:1.2,auto:!1,zoom:1.5,proj:{speed:58,grav:7,r:2.2,splash:48,model:"dardo_mag",off:[0,-.103,-.3]},snd:"bow",d:"Dardi che esplodono poco dopo l\u2019impatto."}),lince:zt({r:1,mov:"bolt",name:"Lince",kind:"Fucile di precisione",slot:0,price:2200,dmg:98,rpm:46,mag:5,reload:2.7,spread:[5.5,0],recoil:3.4,auto:!1,head:2.1,zoom:4,mob:.94,ads:.26,fall:[200,300,1],snd:"sniper",d:"Colpo alla testa: eliminazione immediata."}),colosso:zt({r:1,name:"Colosso",kind:"Mitragliatrice",slot:0,price:2100,dmg:20,rpm:760,mag:90,reload:3.8,spread:[3,.8],recoil:.46,mob:.87,ads:.26,snd:"heavy",d:"Novanta colpi senza respirare. Pesa."}),nova:zt({r:2,name:"Nova",kind:"Raggio al plasma",slot:0,price:2900,dmg:9.5,rpm:1200,mag:70,reload:2.2,spread:[.5,.1],recoil:.05,head:1.3,beam:!0,fall:[18,34,.4],snd:"beam",d:"Raggio continuo: tienilo sul bersaglio."}),meteora:zt({r:2,loaded:1,shoulder:1,name:"Meteora",kind:"Lanciarazzi",slot:0,price:3600,dmg:40,rpm:60,mag:2,reload:2.9,spread:[.6,.2],recoil:2.6,auto:!1,mob:.9,proj:{speed:34,grav:0,r:4.2,splash:95,model:"razzo",smoke:1},snd:"rocket",d:"Razzi ad area. S\xEC, puoi usarli per saltare."}),spillo:zt({r:0,mov:"slide",name:"Spillo",kind:"Pistola",slot:1,price:350,dmg:25,rpm:380,mag:14,reload:1.25,spread:[1.4,.3],recoil:.8,auto:!1,mob:1.08,fall:[16,40,.55],snd:"pistol",boxMag:[0,-.088,-.03],d:"Leggera e precisa, non tradisce mai."}),raffica:zt({r:0,name:"Raffica",kind:"Pistola mitragliatrice",slot:1,price:700,dmg:12,rpm:1080,mag:22,reload:1.4,spread:[2.9,1.3],recoil:.42,mob:1.08,fall:[9,26,.45],snd:"smg",boxMag:[0,-.175,-.045],d:"Svuota il caricatore in un attimo."}),sceriffo:zt({r:1,name:"Sceriffo",kind:"Revolver",slot:1,price:1e3,dmg:56,rpm:135,mag:6,reload:2.1,spread:[1.7,.12],recoil:2.2,auto:!1,head:1.9,zoom:1.4,mob:1.05,fall:[24,55,.65],snd:"revolver",d:"Sei colpi, tutti memorabili."}),bengala:zt({r:1,loaded:1,name:"Bengala",kind:"Pistola lanciarazzi",slot:1,price:1200,dmg:30,rpm:60,mag:1,reload:1.35,spread:[.8,.2],recoil:1.4,auto:!1,mob:1.05,proj:{speed:42,grav:9,r:1.8,splash:20,burn:5,flare:1},snd:"flare",d:"Chi viene colpito prende fuoco."}),scintilla:zt({r:2,name:"Scintilla",kind:"Pistola elettrica",slot:1,price:1700,dmg:34,rpm:190,mag:9,reload:1.6,spread:[.9,.1],recoil:.7,auto:!1,mob:1.06,chain:1,slow:.7,snd:"zap",d:"La scarica rallenta e salta sui vicini."}),pugnale:zt({r:0,stab:1,name:"Pugnale",kind:"Lama corta",slot:2,price:250,dmg:52,rpm:125,mob:1.16,reach:2.3,back:2.4,snd:"swish",d:"Alle spalle \xE8 micidiale. Corri pi\xF9 veloce."}),padella:zt({r:0,name:"Padella",kind:"Utensile contundente",slot:2,price:600,dmg:60,rpm:92,mob:1.12,reach:2.5,knock:9,snd:"swish",hit:"pan",d:"DONG. Spinge via chiunque."}),caramella:zt({r:0,name:"Bastoncino",kind:"Zucchero filante",slot:2,price:850,dmg:48,rpm:108,mob:1.14,reach:2.8,heal:22,snd:"swish",d:"Ogni colpo a segno ti rid\xE0 salute."}),katana:zt({r:1,name:"Katana",kind:"Lama lunga",slot:2,price:1500,dmg:62,rpm:105,mob:1.14,reach:3.1,lunge:9,snd:"swish",d:"Ogni fendente ti lancia in avanti."}),martello:zt({r:2,big:1,name:"Martellone",kind:"Arma pesante",slot:2,price:1900,dmg:105,rpm:56,mob:1,reach:3,knock:13,aoe:2.4,snd:"swishh",d:"Lento, ma fa volare tutti."}),granata:zt({r:0,name:"Granata",kind:"Esplosiva",slot:3,price:300,dmg:0,cd:11,thr:{fuse:1.7,r:5,splash:105,bounce:.42},d:"Un classico. Rimbalza, poi botto."}),palladineve:zt({r:0,name:"Palla di neve",kind:"Congelante",slot:3,price:550,dmg:0,cd:12,thr:{impact:1,r:4.2,splash:22,ice:2.6},d:"Congela e rallenta chi sta nell\u2019area."}),molotov:zt({r:1,name:"Molotov",kind:"Incendiaria",slot:3,price:700,dmg:0,cd:15,thr:{impact:1,r:3.2,splash:14,fire:6},d:"Lascia a terra una pozza di fuoco."}),fumogeno:zt({r:0,name:"Fumogeno",kind:"Copertura",slot:3,price:400,dmg:0,cd:16,thr:{fuse:.9,r:4.6,smoke:9,bounce:.3},d:"I nemici nel fumo non ti vedono."}),medikit:zt({r:1,name:"Medikit",kind:"Cura",slot:3,price:650,dmg:0,cd:18,self:{heal:75,time:.9},d:"Ti cura subito di 75 punti."}),grillo:zt({r:0,name:"Grillo",kind:"Carabina",slot:0,price:850,dmg:38,rpm:260,mag:12,reload:1.8,spread:[2.2,.12],recoil:1,auto:!1,head:1.8,zoom:1.5,fall:[34,75,.7],boxMag:[0,-.05,.129],d:"Un colpo per ogni tocco: premia chi mira bene."}),doppietta:zt({r:0,name:"Doppietta",kind:"Due canne",slot:0,price:950,dmg:12,pellets:11,rpm:170,mag:2,reload:1.9,spread:[5,4],recoil:3.4,auto:!1,head:1.25,fall:[5,17,.18],snd:"shotgun",d:"Due botte ravvicinate, poi corri a ricaricare."}),zanzara:zt({r:1,name:"Zanzara",kind:"Mitraglietta insetto",slot:0,short:1,price:1600,dmg:11.5,rpm:1150,mag:42,reload:1.5,spread:[2.2,.8],recoil:.24,mob:1.12,fall:[12,34,.5],snd:"smg",boxMag:[0,-.14,-.012],d:"Ronza, punge e ti fa correre come il vento."}),pannocchia:zt({r:1,name:"Pannocchia",kind:"Mitragliatrice di mais",slot:0,price:1900,dmg:17,rpm:840,mag:110,reload:3.9,spread:[3.1,1],recoil:.4,mob:.89,ads:.24,snd:"heavy",tr:"#ffe14a",d:"Centodieci chicchi roventi. Contorno non incluso."}),sega:zt({r:1,name:"Lanciasega",kind:"Dischi rimbalzanti",slot:0,loaded:1,price:2e3,dmg:58,rpm:95,mag:4,reload:2.2,spread:[.8,.2],recoil:1.3,auto:!1,head:1.5,proj:{speed:40,grav:0,r:0,splash:0,ric:4,model:"disco",spin:"y",fx:"sega"},snd:"saw",d:"I dischi rimbalzano sui muri: colpisci dietro gli angoli."}),bolle:zt({r:1,name:"Sparabolle",kind:"Bolle esplosive",slot:0,price:1700,dmg:13,rpm:330,mag:30,reload:2,spread:[4.5,2.4],recoil:.12,head:1.2,mob:1.05,fall:[9,22,.5],proj:{speed:15,grav:-.8,r:1.5,splash:20,life:1.9,model:"bolla",fx:"bolla",drag:.5},snd:"bubble",d:"Riempi un corridoio di bolle: chi le tocca, scoppia."}),brina:zt({r:2,name:"Brina",kind:"Balestra di ghiaccio",slot:0,loaded:1,price:2700,dmg:60,rpm:80,mag:1,reload:.95,spread:[.8,.08],recoil:1.1,auto:!1,head:1.7,zoom:1.5,proj:{speed:66,grav:5,r:2.4,splash:24,ice:1.7,model:"brina_mag",off:[0,-.103,-.25]},snd:"bow",d:"Il dardo si frantuma e congela chi sta vicino."}),torta:zt({r:2,name:"Torta in faccia",kind:"Catapulta da pasticceria",slot:0,loaded:1,shoulder:1,price:2600,dmg:34,rpm:105,mag:4,reload:2.5,spread:[1,.3],recoil:1.5,auto:!1,mob:.97,proj:{speed:30,grav:13,r:2.7,splash:52,slow:2.2,model:"tortina",fx:"torta"},snd:"pie",d:"La panna appiccica: chi la prende si muove piano."}),singolarita:zt({r:2,name:"Buco nero",kind:"Cannone gravitazionale",slot:0,loaded:1,price:3800,dmg:20,rpm:50,mag:1,reload:2.7,spread:[.5,.1],recoil:2.2,auto:!1,mob:.93,proj:{speed:24,grav:0,r:4.6,splash:78,hole:1.5,model:"sfera",fx:"buco"},snd:"void",d:"Risucchia tutti nello stesso punto, poi fa il botto."}),paperella:zt({r:0,name:"Paperella",kind:"Pistola da bagnetto",slot:1,price:450,dmg:21,rpm:430,mag:16,reload:1.3,spread:[1.6,.4],recoil:.6,auto:!1,mob:1.1,fall:[15,38,.55],snd:"quack",d:"Fa quack a ogni colpo. I nemici ridono, poi cadono."}),mozza:zt({r:0,name:"Canna mozza",kind:"Doppietta tascabile",slot:1,price:650,dmg:10,pellets:8,rpm:200,mag:2,reload:1.5,spread:[6.5,5.5],recoil:2.6,auto:!1,head:1.2,mob:1.06,fall:[4,13,.15],snd:"shotgun",d:"Piccola, rumorosa, devastante a un passo."}),corsaro:zt({r:0,name:"Corsaro",kind:"Pistola a pietra focaia",slot:1,loaded:1,price:700,dmg:84,rpm:60,mag:1,reload:1.45,spread:[1.6,.25],recoil:2.6,auto:!1,head:1.7,mob:1.06,fall:[18,45,.6],snd:"revolver",d:"Un solo colpo, ma da vero pirata."}),cromatica:zt({r:1,name:"Cromatica",kind:"Pistola arcobaleno",slot:1,mov:"slide",price:1300,dmg:30,rpm:400,mag:10,reload:1.2,spread:[1,.12],recoil:.7,auto:!1,head:1.8,zoom:1.35,mob:1.08,fall:[22,52,.65],snd:"pistol",tr:"arco",d:"Precisa ed elegante: ogni colpo lascia una scia di colore."}),idro:zt({r:1,name:"Idrante",kind:"Pistola ad acqua",slot:1,price:1100,dmg:6.5,rpm:1100,mag:60,reload:1.7,spread:[1,.5],recoil:.03,head:1.2,mob:1.08,beam:!0,push:1.5,slow:.25,fall:[12,24,.35],snd:"water",d:"Il getto spinge indietro e rallenta chi lo prende."}),settecolori:zt({r:2,name:"Settecolori",kind:"Revolver a lama",slot:1,price:2300,dmg:60,rpm:170,mag:7,reload:1.9,spread:[1.4,.1],recoil:2,auto:!1,head:1.9,zoom:1.45,mob:1.07,fall:[28,60,.7],snd:"revolver",tr:"arco",d:"Sette colpi, sette colori, nessuna piet\xE0."}),colibri:zt({r:2,name:"Colibr\xEC",kind:"Piume a ricerca",slot:1,price:2e3,dmg:22,rpm:300,mag:12,reload:1.6,spread:[1.6,.6],recoil:.5,auto:!1,head:1.3,mob:1.1,fall:[20,45,.6],proj:{speed:32,grav:0,r:0,splash:0,home:3.4,life:1.8,model:"piuma",fx:"piuma"},snd:"chirp",d:"Le piume curvano da sole verso il nemico pi\xF9 vicino."}),chiodata:zt({r:0,name:"Mazza chiodata",kind:"Legno e chiodi",slot:2,price:500,dmg:66,rpm:88,mob:1.12,reach:2.7,knock:5,snd:"swish",d:"Semplice, brutta e molto convincente."}),marea:zt({r:1,name:"Marea",kind:"Coltello delle onde",slot:2,stab:1,price:1250,dmg:46,rpm:165,mob:1.2,reach:2.4,back:2.6,slow:.6,snd:"swish",d:"Colpi rapidissimi che rallentano. Alle spalle fa malissimo."}),sakura:zt({r:1,name:"Sakura",kind:"Katana dei ciliegi",slot:2,price:1450,dmg:58,rpm:122,mob:1.16,reach:3.1,lunge:7,heal:10,puff:["#ffb7dc","#ff7ac0","#ffffff"],snd:"swish",d:"Petali, affondi e un po\u2019 di salute a ogni colpo."}),tentacolo:zt({r:1,name:"Tentacolo",kind:"Creatura degli abissi",slot:2,price:1400,dmg:55,rpm:96,mob:1.12,reach:3.9,knock:-9,puff:["#a05cff","#5a1fd0"],snd:"swishh",d:"Arriva lontano e trascina il nemico verso di te."}),nuvola:zt({r:2,name:"Arcobaleno",kind:"Scimitarra tra le nuvole",slot:2,price:2e3,dmg:66,rpm:112,mob:1.2,reach:3,lunge:6,jump:1.32,glide:3.2,puff:["#ff4a4a","#ffb02e","#ffe94a","#4ade5c","#3fb8ff","#a05cff"],snd:"swish",d:"Con lei salti altissimo e scendi leggero come una nuvola."}),bipenne:zt({r:2,big:2,name:"Bipenne del gelo",kind:"Ascia di ghiaccio",slot:2,price:2300,dmg:88,rpm:66,mob:1.04,reach:3,aoe:1,ice:1.1,puff:["#ffffff","#bfe6ff","#6fc8ff"],snd:"swishh",d:"Colpisce tutti quelli davanti e li congela sul posto."}),demone:zt({r:2,big:2,name:"Ascia del drago",kind:"Doppia lama ardente",slot:2,price:2400,dmg:92,rpm:64,mob:1.04,reach:3,aoe:1,burn:3,puff:["#ffcf4a","#ff6a2b","#c8181f"],snd:"swishh",d:"I suoi occhi ti seguono. Chi viene colpito prende fuoco."}),ombrello:zt({r:2,name:"Ombrello vampiro",kind:"Ali di pipistrello",slot:2,price:2200,dmg:60,rpm:104,mob:1.14,reach:3,heal:34,glide:2.2,puff:["#c8181f","#5a0a10","#1a0a0e"],snd:"swish",d:"Ruba salute a ogni colpo e ti fa planare dai tetti."}),coniglio:zt({r:2,big:1,name:"Coniglione",kind:"Martello pasticcino",slot:2,price:2500,dmg:84,rpm:70,mob:1.08,reach:2.9,knock:5,up:13,aoe:1,jump:1.15,hearts:1,puff:["#ff7ad1","#ffe27a","#8fe0ff","#ffffff"],snd:"swishh",hit:"squeak",d:"Boing! Spedisce i nemici in cielo tra i cuoricini."}),petardi:zt({r:0,name:"Petardi",kind:"Botti a grappolo",slot:3,price:350,dmg:0,cd:11,thr:{fuse:1,r:2.2,splash:40,bounce:.4,split:6},d:"Un botto, poi altri sei che schizzano ovunque."}),molla:zt({r:0,name:"Molla",kind:"Super salto",slot:3,price:450,dmg:0,cd:8,self:{boost:14,time:.3},d:"Ti lancia in aria: arrivi sui tetti in un attimo."}),regalo:zt({r:1,name:"Pacco a sorpresa",kind:"Regalo esplosivo",slot:3,price:700,dmg:0,cd:13,thr:{fuse:1.5,r:5,splash:62,bounce:.4,up:15,fx:"regalo"},d:"Dentro c\u2019\xE8 una molla: chi \xE8 vicino vola in cielo."}),perla:zt({r:2,name:"Perla astrale",kind:"Teletrasporto",slot:3,price:1300,dmg:0,cd:12,thr:{impact:1,r:0,tele:1,fx:"perla"},d:"Lanciala e compari dove cade."})},yc=["Primaria","Secondaria","Corpo a corpo","Utilit\xE0"],Yi=[{n:"Comune",pl:"Comuni",c:"#9fb0b8"},{n:"Rara",pl:"Rare",c:"#3a9fe8"},{n:"Epica",pl:"Epiche",c:"#b45cf0"}],Zn=n=>Yi[Lt[n].r],$a=[{m:1,b:0},{m:1.55,b:.02},{m:2.4,b:.04},{m:4,b:.06},{m:7,b:.08}],_c=n=>"\u2605".repeat(n||0),bc=(n,t=Math.random)=>{let e=[5,3,1.6],i=n.map(r=>e[Lt[r].r]/n.filter(a=>Lt[a].r===Lt[r].r).length),s=t()*i.reduce((r,a)=>r+a,0);return n.find((r,a)=>(s-=i[a])<0)||n[0]},vs={sight:{n:"Mirino",o:{puntorosso:["Punto rosso",150,{zoom:1.35}],olografico:["Olografico",220,{zoom:1.5}],ottica2:["Ottica 2,5\xD7",380,{zoom:2.5,ads:1.15}],ottica6:["Ottica 5\xD7",600,{zoom:5,ads:1.35}]}},barrel:{n:"Canna",o:{silenziatore:["Silenziatore",350,{silent:1,range:.9}],compensatore:["Compensatore",300,{recoil:.7}],cannalunga:["Canna lunga",420,{range:1.35,spread:.85}]}},under:{n:"Sotto canna",o:{impugnatura:["Impugnatura",280,{recoil:.85,ads:.85}],laser:["Laser",320,{hip:.62}]}},mag:{n:"Caricatore",o:{esteso:["Esteso",450,{mag:1.4,reload:1.12}],rapido:["Rapido",380,{reload:.72}]}}},r2={sight:["meteora","bengala","torta","singolarita","paperella","corsaro","idro"],barrel:["dardo","meteora","nova","bengala","scintilla","doppietta","sega","bolle","brina","torta","singolarita","mozza","corsaro","idro","settecolori","colibri"],mag:["dardo","bengala","doppietta","brina","singolarita","mozza","corsaro"]},a2=["falco","vespa","lince","tridente","colosso","dardo","nova","spillo","raffica","grillo","zanzara"],Ur=(n,t)=>Lt[n].slot<2&&(t==="under"?a2.includes(n):!r2[t].includes(n));function ys(n){let t=Lt[n.w],e=$a[n.q||0].b,i={...t,id:n.w,dmg:t.dmg*(1+e+(n.roll||0)),reload:(t.reload||0)*(1-e),spread:[...t.spread||[0,0]],fall:[...t.fall],hip:1};n.w==="lince"&&(i.zoom=5);for(let s in n.att||{}){let r=n.att[s]&&vs[s].o[n.att[s]];if(!r)continue;let a=r[2];a.zoom&&(i.zoom=a.zoom),a.ads&&(i.ads*=a.ads),a.silent&&(i.silent=1),a.range&&(i.fall[0]*=a.range,i.fall[1]*=a.range),a.recoil&&(i.recoil*=a.recoil),a.spread&&(i.spread[0]*=a.spread,i.spread[1]*=a.spread),a.hip&&(i.spread[0]*=a.hip),a.mag&&(i.mag=Math.round(i.mag*a.mag)),a.reload&&(i.reload*=a.reload)}return i.scoped=i.zoom>=2.4,i}var zr=[{n:"Officina",a:"#4a5560",b:"#23272c",c:"#e0a63a",g:"#6fe3ff",p:"#2d343b",pat:0,fin:"opaco"},{n:"Bosco",a:"#5c6b43",b:"#33291f",c:"#c98f3c",g:"#d7ff7a",p:"#2f3a22",pat:1,fin:"opaco"},{n:"Vernice rossa",a:"#c8303a",b:"#22252a",c:"#f3ead8",g:"#ffd166",p:"#7a1620",pat:0,fin:"lucido"},{n:"Deserto",a:"#c9a36a",b:"#5a4632",c:"#7a2e22",g:"#ff9d5c",p:"#8a6a3e",pat:9,fin:"opaco"},{n:"Artico",a:"#e8eef2",b:"#5b7486",c:"#2f8fc4",g:"#9be8ff",p:"#8fb4c9",pat:11,fin:"lucido"},{n:"Tigrata",a:"#ef8b2c",b:"#1c1a18",c:"#f7f0df",g:"#ffe08a",p:"#17120d",pat:7,fin:"lucido"},{n:"Oceano",a:"#1c6f8c",b:"#0e2c3a",c:"#f2c14e",g:"#5ff2ff",p:"#5fc9c0",pat:17,fin:"metallo"},{n:"Circuito",a:"#1a1f2b",b:"#0d0f14",c:"#43e08c",g:"#43e08c",p:"#43e08c",pat:15,fin:"opaco"},{n:"Leopardo",a:"#e2b45c",b:"#3a2415",c:"#2a1a10",g:"#ffcf70",p:"#8a5524",pat:8,fin:"velluto"},{n:"Oro zecchino",a:"#f0b63e",b:"#3a2a12",c:"#fff1c4",g:"#fff1a8",p:"#c98a1e",pat:0,fin:"metallo"},{n:"Magma",a:"#1b1412",b:"#0f0b0a",c:"#ff6a2b",g:"#ff8a3c",p:"#ff5a1f",pat:16,fin:"opaco"},{n:"Nebulosa",a:"#5a2ea6",b:"#150f2a",c:"#ff7ad1",g:"#b48bff",p:"#38d6ff",pat:10,fin:"lucido"},{n:"Aurora",a:"#3fd6a8",b:"#122a33",c:"#b48bff",g:"#8dffde",p:"#7a5cff",pat:12,fin:"iride"},{n:"Drago",a:"#8e1420",b:"#140a0a",c:"#f0b63e",g:"#ff5a1f",p:"#ffb32e",pat:13,fin:"cromo"}],o2=[[0,1,2,3],[2,3,4,5,6],[5,6,7,8],[9,10,11],[11,12,13]],Ot=(n,t,e,i,s=t,r=0,a="lucido")=>({a:n,b:t,c:e,g:i,p:s,pat:r,fin:a}),l2={falco:Ot("#3f4d63","#1c2028","#e9eef4","#43e4ff"),vespa:Ot("#ffc31a","#1b191e","#fff2a8","#2fe0ff"),spillo:Ot("#dfe5ec","#22262e","#43e4ff","#43e4ff"),pugnale:Ot("#2f9be0","#23272f","#e9eef4","#8fe6ff"),padella:Ot("#3b4048","#8a4a28","#c98f3c","#ffd166"),granata:Ot("#55813c","#1f2620","#ffc53a","#ff5a3c"),fumogeno:Ot("#8d99a6","#262b33","#ff8a2b","#ffd166"),tuono:Ot("#2348c4","#15182b","#ffcb2e","#fff27a"),raffica:Ot("#f0356f","#1d1826","#ffd9e4","#5ff0ff"),bengala:Ot("#e8481f","#2a1512","#ffc44d","#ffa52e","#7a1410",18),molotov:Ot("#2f7d4a","#f1e2c0","#ffbe2e","#ff8a2b"),palladineve:Ot("#dff2ff","#5fa8d8","#ffffff","#86dcff"),medikit:Ot("#e22a3a","#f3f4f6","#c9d2da","#ff3d4d"),caramella:Ot("#e0182a","#fff8f2","#18a048","#ffd76a"),tridente:Ot("#6420d0","#1b1033","#ffa6ec","#ff86f2","#1c0850",10),dardo:Ot("#a4e012","#15170f","#d6ff3a","#e4ff5a","#25420a",18),lince:Ot("#4a6bff","#242a78","#ffc4f8","#7fe0ff","#d58cff",19,"iride"),colosso:Ot("#6d18cf","#1a0d2c","#ffb92a","#ffe27a"),sceriffo:Ot("#8f1cff","#260a4c","#ff8af6","#ff52f0","#ff6bff",10),scintilla:Ot("#1f9dbd","#0f2a3c","#d2f5ff","#4ff8ff"),nova:Ot("#8126f0","#1b1028","#ff62e4","#66e2ff","#ff5cf0",10),meteora:Ot("#a80f1a","#15111c","#e6a336","#ff2f48","#2a0408",16),katana:Ot("#5a35b4","#17102a","#d0a4ff","#ff62f6","#9f7bff",19),martello:Ot("#8a18ee","#1b1028","#ff8af0","#ff4cf2","#ff6bff",10),grillo:Ot("#9a5a2c","#2b3036","#d9a441","#9cff6a","#6b3a1a",2,"opaco"),doppietta:Ot("#b8763a","#3a3f47","#e6c27a","#ffd166","#8a4f22",2),zanzara:Ot("#8ec23a","#23301a","#f2ffb0","#ff4a5e","#5c8a1e",7),pannocchia:Ot("#ffc928","#4f9a32","#fff0a0","#9cff6a","#2f6b22"),sega:Ot("#f07a1a","#24272e","#ffe14a","#ffd23a","#24272e"),bolle:Ot("#ff6fb8","#3fc4e8","#ffe45c","#8fe8ff","#ff9ad2"),brina:Ot("#cfeeff","#4b3f86","#8fd0ff","#5fc6ff","#8f7bd6",19),torta:Ot("#ff8fb8","#8a4f2c","#ffd166","#fff1c4","#ffc0d8",5),singolarita:Ot("#2a1a5e","#0f0a22","#c9a0ff","#a05cff","#5a2ea6",10),paperella:Ot("#ffd21f","#d9a800","#ff7a1a","#ff7a1a"),mozza:Ot("#8a4a24","#4a5058","#c98f3c","#ffd166","#5f2f14",2,"opaco"),corsaro:Ot("#6e3a1c","#2a1a10","#e6b84a","#ffd166","#4a2410",2),idro:Ot("#28c840","#ff7a1a","#ffe14a","#3fc8ff","#1a9a30"),cromatica:Ot("#ffffff","#2a2440","#ffffff","#ff7ad1","#ffffff",20,"lucido"),settecolori:Ot("#f1f4f8","#cdd5de","#b8803a","#8fe8ff","#dfe6ee"),colibri:Ot("#38c8c0","#1c7f8c","#f2c14e","#8fffe0","#2fa8d8",18),chiodata:Ot("#d9a045","#8a5a2a","#f0b63e","#ffd166","#b87f30",2),marea:Ot("#1f9ac8","#d8c2a8","#c8f2ff","#8fe6ff","#1f9ac8"),sakura:Ot("#e87ac0","#6a5a9a","#ff9ad6","#ffc0e8","#ff9ad6"),tentacolo:Ot("#7a2ee0","#1c1230","#c9a0ff","#ffd23a","#4a14a0",12),nuvola:Ot("#ff4a4a","#ffffff","#c98a3a","#ffffff"),bipenne:Ot("#9fd8f8","#2c2150","#8a94c8","#6fd8ff","#5fb0f0",19),demone:Ot("#a81c22","#2a1a1c","#c9a58a","#ff8a2b","#4a0a10",16),ombrello:Ot("#b0141c","#17090c","#c9ced8","#ff3a3a","#5a0a10",12),coniglio:Ot("#ffe27a","#ffffff","#ff6fc0","#7fdcff","#ffd0ec"),petardi:Ot("#ff8a2b","#8a1a1a","#ffe14a","#ffd23a"),molla:Ot("#ff4a6a","#3a4047","#ffffff","#ffe14a"),regalo:Ot("#d8182c","#ffe08a","#f0b63e","#ffe08a","#f3f4f6",5),perla:Ot("#7fd0ff","#2a1a5e","#d8c0ff","#8f7bff","#c9a0ff",10)},An=n=>({...l2[n],n:"Originale"}),em=(n,t,e=Math.random)=>{let i=o2[t],s=e();if(s<.6)return An(n);let{n:r,...a}=zr[i[Math.floor((s-.6)/.4*i.length)]];return{...a,n:r}},im=n=>{let t=n&&zr.find(e=>e.n===n.n);return!!t&&Object.keys(t).every(e=>t[e]===n[e])},xs={head:{n:"Testa",o:[["umano","Umano",0],["robot","Robot",0],["teschio","Teschio",0],["volpe","Volpe",0],["rettile","Rettile",0],["pupazzo","Pupazzo di neve",0]]},ears:{n:"Orecchie",o:[["no","Nessuna",0],["umane","Tonde",0],["elfo","Elfiche",0],["gatto","Gatto",0],["coniglio","Coniglio",0],["alce","Palchi di renna",0]]},eyes:{n:"Occhi",o:[["normali","Normali",0],["decisi","Decisi",0],["assonnati","Assonnati",0],["spalancati","Spalancati",0],["felini","Felini",0],["laser","Laser",0],["demone","Demone",0]]},brows:{n:"Sopracciglia",o:[["no","Nessuna",0],["naturali","Naturali",0],["folte","Folte",0],["arrabbiate","Arrabbiate",0],["sottili","Sottili",0],["triste","Tristi",0]]},mouth:{n:"Bocca",o:[["neutra","Neutra",0],["sorriso","Sorriso",0],["ghigno","Ghigno",0],["denti","A tutti denti",0],["zanne","Vampiro",0]]},beard:{n:"Barba",o:[["no","Nessuna",0],["corta","Corta",0],["lunga","Lunga",0],["baffi","Baffi",0],["manubrio","Manubrio",0],["pizzetto","Pizzetto",0],["natale","Babbo Natale",0]]},hair:{n:"Capelli",o:[["no","Calvo",0],["rasati","Rasati",0],["corti","Corti",0],["ciuffo","Ciuffo",0],["sfumatura","Sfumatura",0],["mohawk","Cresta",0],["spettinati","Punte",0],["caschetto","Caschetto",0],["lunghi","Lunghi",0],["onde","Onde",0],["frangia","Lunghi con frangia",0],["coda","Coda alta",0],["chignon","Chignon",0],["ricci","Ricci",0],["trecce","Trecce",0],["dread","Dread",0],["fiamma","Fiamma",0]]},hat:{n:"Copricapo",o:[["no","Nessuno",0],["natale","Babbo Natale",0],["berretto","Berretto",0],["lana","Pompon",0],["elfo","Elfo",0],["cuffie","Cuffie",0],["cowboy","Cowboy",0],["elmetto","Elmetto",0],["cilindro","Cilindro",0],["strega","Strega",0],["ninja","Ninja",0],["corna","Corna",0],["futuro","Casco spaziale",0],["corona","Corona",0],["aureola","Aureola",0]]},face:{n:"Viso",o:[["no","Niente",0],["occhiali","Occhiali scuri",0],["tondi","Occhiali tondi",0],["naso","Naso luminoso",0],["benda","Benda",0],["ninja","Bandana",0],["visore","Visore",0],["hockey","Hockey",0],["gas","Antigas",0],["oni","Oni",0]]},torso:{n:"Busto",o:[["maglietta","Maglietta",0],["canotta","Canotta",0],["felpa","Felpa",0],["maglione","Maglione",0],["tattica","Tattica",0],["kimono","Kimono",0],["completo","Completo",0],["cappotto","Cappotto",0],["tuta","Tuta spaziale",0],["armatura","Armatura",0]]},legs:{n:"Gambe",o:[["jeans","Jeans",0],["corti","Pantaloncini",0],["jogger","Jogger",0],["cargo","Cargo",0],["leggings","Leggings",0],["eleganti","Eleganti",0],["kilt","Kilt",0],["armatura","Armatura",0]]},shoes:{n:"Scarpe",o:[["no","Scalzo",0],["sneakers","Sneakers",0],["stivali","Stivali",0],["elfo","Elfo",0],["corazzati","Corazzati",0],["hover","Hover",0]]},gloves:{n:"Mani",o:[["no","Nude",0],["mezzedita","Mezze dita",0],["pelle","Pelle",0],["corazza","Corazza",0],["artigli","Artigli",0]]},shoulders:{n:"Spalle",o:[["no","Niente",0],["spalline","Spalline",0],["pelliccia","Pelliccia",0],["placche","Placche",0],["spuntoni","Spuntoni",0],["sfere","Reattori",0]]},back:{n:"Schiena",o:[["no","Niente",0],["zaino","Zaino",0],["mantello","Mantello",0],["sacco","Sacco dei doni",0],["scudo","Scudo",0],["katane","Katane",0],["jetpack","Jetpack",0],["ali_drago","Ali di drago",0],["ali_meccaniche","Ali meccaniche",0],["ali_angelo","Ali d\u2019angelo",0]]},tail:{n:"Coda",o:[["no","Nessuna",0],["gatto","Gatto",0],["volpe","Volpe",0],["robot","Robot",0],["drago","Drago",0]]}},Mc=[["height","Altezza",.84,1.16],["build","Corporatura",.78,1.45],["head","Testa",.85,1.7],["neck","Collo",.6,1.7],["shoulders","Spalle",.75,1.45],["chest","Petto",.8,1.5],["waist","Vita",.72,1.4],["belly","Pancia",1,2.1],["hips","Fianchi",.8,1.4],["torso","Busto",.85,1.2],["arms","Muscoli braccia",.7,1.8],["armLen","Lunghezza braccia",.88,1.18],["hands","Mani",.8,1.7],["legs","Lunghezza gambe",.78,1.22],["thighs","Muscoli gambe",.75,1.6],["feet","Piedi",.85,1.7],["hairVol","Volume capelli",.9,1.5],["hatSize","Misura cappello",.85,1.8],["faceSize","Misura maschera",.9,1.4],["wings","Ali",.6,1.6],["tail","Coda",.6,1.8]],Vu=[["eye","Occhi"],["eyeGap","Distanza occhi"],["eyeY","Altezza occhi"],["brow","Altezza sopracciglia"],["mouth","Bocca"],["ears","Orecchie"]],Ya=[["coriandoli","Coriandoli",0],["fiocchi","Fiocchi di neve",0],["fiamme","Fiammata",0],["fulmine","Fulmine",0],["regali","Pioggia di regali",0],["buconero","Buco nero",0]],Sc=[["no","Nessuna",0],["neve","Nevicata",0],["scintille","Scintille",0],["fuoco","Fuoco",0],["stelle","Stelle",0],["veleno","Tossica",0]],Za=[["braccia","Braccia conserte",0],["saluto","Saluto",0],["vittoria","Esultanza",0],["ballo","Balletto",0],["muscoli","Muscoli",0],["inchino","Inchino",0],["robot","Robot",0],["twist","Twist",0],["touch","KATSEYE \xB7 Touch",0],["gnarly","KATSEYE \xB7 Gnarly",0],["gabriela","KATSEYE \xB7 Gabriela",0],["pinkyup","KATSEYE \xB7 Pinky Up",0]],nm=[[1,"Novellino"],[3,"Attaccabrighe"],[5,"Testa calda"],[8,"Terrore del borgo"],[12,"Mercante d\u2019armi"],[16,"Campione di quartiere"],[22,"Leggenda del porto"],[30,"Re dei Titani"]],Pi=(n,t,e,i="#5ff2ff",s=t,r=0,a="opaco")=>({a:n,b:t,c:e,g:i,p:s,pat:r,fin:a}),Gu=["#fbe0cc","#f2c6a0","#e0a57a","#c4845a","#9c603c","#6e4028","#46281a","#8fd0a0","#7fb2e8","#c79be0","#e87a7a","#f2d35c","#b9c4cc","#3a4250"],Cn=["#f6f1e7","#c9ced1","#7d868c","#3a4047","#15171a","#5c3b26","#a8713f","#e2c08d","#c8303a","#7a1620","#ef6a4c","#ef8b2c","#ffb627","#f7e06a","#9ccf4e","#2e8f5b","#1c4d3a","#3fd6a8","#5fc9e8","#2f77c4","#1f3264","#5a2ea6","#b06be0","#ff7ad1","#d8486a"];function Jn(){return{skin:"#e0a57a",skin2:"#f3e2cf",skinFin:"opaco",hair2:"#d8486a",hairPat:0,hairFin:"opaco",iris:"#3d8f6a",lip:"#4a2320",brow:"#2c1a10",paint:0,paintCol:"#c8303a",tattoo:0,head:"umano",ears:"no",eyes:"normali",brows:"naturali",mouth:"sorriso",beard:"no",hair:"ciuffo",hairCol:null,hat:"no",face:"no",torso:"felpa",legs:"cargo",shoes:"sneakers",gloves:"mezzedita",shoulders:"no",back:"no",tail:"no",body:{head:1.14},face3:{},killfx:"coriandoli",aura:"no",auraCol:"#ffd166",emote:"braccia",style:{torso:Pi("#c8303a","#f3ead8","#ffb627"),legs:Pi("#37414d","#232a33","#ffb627"),shoes:Pi("#f3ead8","#22252a","#c8303a"),gloves:Pi("#2a2d33","#c8303a","#ffb627"),hat:Pi("#c8303a","#f3ead8","#ffb627"),face:Pi("#22252a","#8a8f96","#c8303a"),shoulders:Pi("#5a6570","#33393f","#ffb627"),back:Pi("#3d4a38","#7a6a48","#c98f3c"),tail:Pi("#d9742c","#f6f1e7","#22252a"),hair:Pi("#3b2417","#d8486a","#ffb627","#ff8a2b"),ears:Pi("#6b4a30","#f2d9c4","#ffb627"),head:Pi("#c4c9cc","#7d868c","#ef8b2c"),eyes:Pi("#fff","#fff","#fff","#ff4a3d")}}}var un=n=>({...n,hairPiece:n.hair,hair:n.hairCol||"#3b2417"}),vi=(n,t)=>n[Math.floor(t()*n.length)];function Or(n=Math.random,t=null){let e=Jn(),i=[["#c8303a","#f3ead8","#ffb627"],["#1f3264","#ffb627","#ef6a4c"],["#1c4d3a","#e2c08d","#c8303a"],["#15171a","#ef8b2c","#f6f1e7"],["#5a2ea6","#ff7ad1","#5fc9e8"],["#f6f1e7","#2f77c4","#c8303a"],["#ef8b2c","#1f3264","#f7e06a"],["#3a4047","#3fd6a8","#f6f1e7"],["#7a1620","#15171a","#ffb627"],["#9ccf4e","#1c4d3a","#f7e06a"],["#5fc9e8","#f6f1e7","#d8486a"]],s=vi(i,n);for(let a in xs){let o=xs[a].o.filter(l=>!t||!l[2]||t.includes(a+":"+l[0]));e[a]=vi(o,n)[0],["hat","face","shoulders","back","tail","beard"].includes(a)&&n()<.52&&(e[a]="no")}n()<.62&&(e.head="umano"),n()<.7&&(e.ears="no"),e.skin=e.head==="umano"?vi(Gu.slice(0,n()<.85?7:14),n):{robot:vi(["#c9ced1","#ffb627","#5fc9e8","#3a4047"],n),teschio:"#ece4d0",volpe:"#d9742c",rettile:vi(["#5fae5a","#3fa6a0","#b0504a"],n),pupazzo:"#f6f4ee"}[e.head],e.hairCol=vi(["#1b120c","#3b2417","#6b3f22","#a8713f","#e2c08d","#c04a22","#c9ced1","#d8486a","#5fc9e8","#5a2ea6","#9ccf4e"],n),e.brow=e.hairCol,e.iris=vi(["#3d8f6a","#3d7fc4","#6b4426","#8a97a0","#c98f2e","#7a4ac0"],n),e.hairPat=n()<.15?12:0,e.hair2=vi(Cn,n);for(let a in e.style){let o=n()<.75?s:vi(i,n),l=n();e.style[a]={...Pi(...l<.6?o:[o[1],o[0],o[2]]),g:vi(["#5ff2ff","#ff8a2b","#8dff7a","#ff4a6a","#ffe08a"],n),p:vi([o[1],o[2],"#15171a"],n),pat:n()<.3?1+Math.floor(n()*(c2-1)):0,fin:vi(["opaco","opaco","opaco","lucido","metallo","velluto"],n)}}let r=(a,o)=>a+(o-a)*(n()+n())/2;return e.body={head:r(1.05,1.3),height:r(.92,1.08),build:r(.85,1.3),shoulders:r(.9,1.2),belly:n()<.2?r(1.2,2):1,arms:r(.85,1.4),legs:r(.92,1.08),hands:r(.95,1.25),feet:r(1,1.25)},e.face3={eye:r(-.5,.7),eyeGap:r(-.5,.6),eyeY:r(-.4,.4),mouth:r(-.4,.7)},e.paint=n()<.22?1+Math.floor(n()*9):0,e.paintCol=vi(s,n),e.tattoo=n()<.08?vi([2,15,7],n):0,e.killfx=vi(Ya,n)[0],e.aura="no",e.emote=vi(Za,n)[0],e}var c2=18,dn=["Gigi_Tuono","NonnaLaser","xXPandoroXx","Torrone99","IlMaresciallo","Zampogna","MimmoMira","LaBefana","CapitanRag\xF9","Struffolo","BrunoBotta","GattoVolante","Pistacchia","DonCamper","ErPi\xF9Forte","Sbirulino77","MissPanettone","TizioACaso","Cotechino","LadyGrimilde","Furia_Rosa","Bombolone","ZioPeppe","Scamorza","Ghiacciolo","KekkoKO","Trottola","Mandarina","SorCesare","Pinolo"],wc=[["tutti","Tutti"],[1,"1v1"],[2,"2v2"],[3,"3v3"],[4,"4v4"],[5,"5v5"]],Oi={facile:{n:"Facile",react:.75,err:5.2,turn:3.6,burst:.45,m:.7,dmg:.6},normale:{n:"Normale",react:.46,err:3.1,turn:5.5,burst:.7,m:1,dmg:.8},difficile:{n:"Difficile",react:.28,err:1.9,turn:8,burst:.9,m:1.4,dmg:1},incubo:{n:"Incubo",react:.15,err:1,turn:12,burst:1,m:2,dmg:1.1}};var Ec=[{v:7,date:"26 dicembre",title:"7 mappe nuove",items:["Ora le mappe sono 9! Premi sul nome della mappa, nella pagina iniziale: vedi la foto di ognuna e scegli.","Caserma Civetta ha uffici, celle e una torre con l\u2019orologio. A Rocca Brina si scivola sui laghi gelati.","Serra Zero \xE8 piena di funghi giganti: prova a saltarci sopra. A Villa Girasole puoi attraversare la piscina.","Nella Fabbrica di Panettoni si combatte tra forni e nastri. All\u2019Arena Coriandoli conquista il podio al centro.","Lido Luna \xE8 un molo di notte, con la giostra dei pesci e la sala giochi."]},{v:6,date:"26 dicembre",title:"Arrivano le casse",items:["Al Mercato, nella pagina Casse, trovi la cassa comune, quella rara e quella epica. Ognuna ti d\xE0 3 armi diverse.","Ogni giorno 3 casse comuni sono gratis: ne ricevi una alla fine di ogni partita.","Le casse rare ed epiche costano di pi\xF9, ma \xE8 pi\xF9 facile trovarci armi rare. Nella cassa epica un\u2019arma epica c\u2019\xE8 sempre!","Le casse si comprano solo con le monete del gioco. Prima di aprirle puoi leggere le probabilit\xE0."]},{v:5,date:"26 dicembre",title:"29 armi nuove",items:["Al Mercato trovi 29 armi nuove: ora in tutto sono 53.","Ogni arma \xE8 Comune, Rara o Epica. Pi\xF9 \xE8 rara, pi\xF9 \xE8 speciale (e pi\xF9 costa).","Prova la pistola arcobaleno, il martello coniglio che fa volare i nemici, la katana dei ciliegi e l\u2019ombrello vampiro.","Alcune sparano cose strane: bolle, torte in faccia, piume che inseguono i nemici e perfino un buco nero!","Le armi che avevi gi\xE0 sono tutte al loro posto. Il loro vecchio livello adesso si vede con le stelline \u2605."]},{v:4,date:"26 dicembre",title:"Mappe sistemate",items:["Nel Borgo di Natale le montagne non spuntano pi\xF9 dentro la mappa.","A Porto Vecchio c\u2019\xE8 un muro nuovo ai lati e dietro il faro: passando dietro le case non si vede pi\xF9 fuori."]},{v:3,date:"26 dicembre",title:"La bacheca delle novit\xE0",items:["Quando il gioco cambia, ora compare questo foglio che ti spiega cosa c\u2019\xE8 di nuovo.","Lo vuoi rileggere? Vai in Impostazioni e premi \u201CLeggi le novit\xE0\u201D."]},{v:2,date:"25 dicembre",title:"Gioca con i tuoi amici",items:["Con il pulsante Online crei il tuo account, aggiungi gli amici e giocate insieme nella stessa partita.","I personaggi hanno un aspetto nuovo: sembrano giocattoli fatti a blocchi.","Ci sono 4 balli nuovi ispirati alle KATSEYE.","Il gioco ha un nome nuovo: TITAN CLASH."]},{v:1,date:"24 dicembre",title:"Squadre e armi nuove",items:["Puoi giocare a squadre: da 1 contro 1 fino a 5 contro 5. I tuoi compagni non possono farti male.","Le 24 armi sono state ridisegnate e hanno nuovi colori.","Vestiti, capelli e accessori per il personaggio ora sono tutti gratis."]}],Tc=Ec[0].v;var Xu="baruffa-v1",Rn=()=>Date.now(),h2=0,fn=(n,t=0,e=Math.random)=>({u:Rn().toString(36)+(h2++).toString(36)+Math.floor(Math.random()*1e6).toString(36),w:n,q:t,roll:Math.round((e()*.06-.02)*1e3)/1e3,skin:em(n,t,e),att:{},k:0});function sm(){let n=["falco","spillo","pugnale","granata"].map(t=>fn(t));return n.forEach(t=>{t.roll=0,t.skin=An(t.w)}),{v:1,art:3,name:"Giocatore",coins:1500,xp:0,inv:n,load:n.map(t=>t.u),look:{...Jn(),hairCol:"#3b2417"},presets:[null,null,null,null,null,null],owned:[],att:[],sales:[],impact:{},bought:[],stats:{k:0,d:0,win:0,games:0,best:0,earn:0},set:{sens:1,adsSens:.7,assist:!0,autofire:!1,vol:.8,music:.5,quality:"auto",btn:1,left:!1,fps:!1,invert:!1,fov:100,vib:!0},opt:{mode:"tutti",map:"borgo",diff:"normale",bots:7,time:5,goal:20},day:"",box:{day:"",n:0,own:{}},news:Tc}}var V;try{V=JSON.parse(localStorage.getItem(Xu))}catch{}if(!V||V.v!==1)V=sm();else{let n=sm();if(!V.art)for(let t of V.inv)im(t.skin)&&(t.skin=An(t.w));V.news??=0;for(let t in n)V[t]===void 0&&(V[t]=n[t]);if(V.set={...n.set,...V.set},V.opt={...n.opt,...V.opt},V.look={...n.look,...V.look,style:{...n.look.style,...V.look.style}},V.art<3){for(let t of[V.look,...V.presets])t&&(t.ears==="umane"&&(t.ears="no"),t.lip==="#b8685a"&&(t.lip=n.look.lip));V.art=3}}var qu,Jt=n=>{clearTimeout(qu);let t=()=>{try{localStorage.setItem(Xu,JSON.stringify(V))}catch{}};n?t():qu=setTimeout(t,250)},rm=()=>{clearTimeout(qu),localStorage.removeItem(Xu),location.reload()},$u=n=>V.inv.find(t=>t.u===n),kr=()=>V.load.map((n,t)=>$u(n)||V.inv.find(e=>Lt[e.w].slot===t)),Cc=(n,t,e)=>!e||V.owned.includes(n+":"+t),Vs=n=>V.coins<n?!1:(V.coins-=Math.round(n),Jt(),!0),Ja=(n=V.xp)=>{let t=1,e=300;for(;n>=e;)n-=e,t++,e=Math.round(e*1.13+40);return{l:t,cur:n,need:e}},Ac=(n,t=0)=>{let e=2166136261^t;for(let i of String(n))e=Math.imul(e^i.charCodeAt(0),16777619);return e^=e>>>13,e=Math.imul(e,1274126177),((e^e>>>16)>>>0)/4294967296},Wu=(n,t)=>{let e=Math.floor(t),i=t-e,s=i*i*(3-2*i);return(Ac(n,e)*(1-s)+Ac(n,e+1)*s)*2-1};function Yu(n,t=Rn()){let e=t/6e4,i=V.impact[n],s=i&&t>=i[1]?i[0]*Math.exp(-(t-i[1])/18e5):0;return Math.max(.55,1+.2*Wu(n+"a",e/95)+.11*Wu(n+"b",e/23)+.05*Wu(n+"c",e/5)+s)}var am=(n,t=40,e=4)=>Array.from({length:t},(i,s)=>Yu(n,Rn()-(t-1-s)*e*6e4)),Rc=(n,t)=>{let e=V.impact[n],i=e?e[0]*Math.exp(-(Rn()-e[1])/18e5):0;V.impact[n]=[Math.max(-.3,Math.min(.3,i+t)),Rn()]},u2=n=>Object.entries(n.att||{}).reduce((t,[e,i])=>t+(i?vs[e].o[i][1]*.4:0),0),In=(n,t)=>Math.round((Lt[n.w].price*$a[n.q].m*(1+(n.roll||0)*4)+u2(n)+Math.min(300,(n.k||0)*2))*Yu(n.w,t)/5)*5,Zu=n=>Math.round(Lt[n].price*Yu(n)/5)*5;function om(n){let t=Zu(n);if(!Vs(t))return null;let e=fn(n,0);return e.skin=An(n),V.inv.push(e),Rc(n,.03),Jt(),e}var Ic=n=>V.inv.filter(t=>Lt[t.w].slot===Lt[n.w].slot).length>1;function lm(n){V.inv=V.inv.filter(e=>e.u!==n.u);let t=Lt[n.w].slot;V.load[t]===n.u&&(V.load[t]=V.inv.find(e=>Lt[e.w].slot===t)?.u)}var Ju=n=>Math.round(In(n)*.7/5)*5;function cm(n){if(!Ic(n))return 0;let t=Ju(n);return lm(n),V.coins+=t,V.stats.earn+=t,Rc(n.w,-.04),Jt(),t}function Ku(){let n=Math.floor(Rn()/48e4),t=[],e=Object.keys(Lt);for(let i=0;i<14;i++){let s=0,r=()=>Ac("m"+i+"_"+s++,n),a=r(),o=a<.34?0:a<.66?1:a<.86?2:a<.965?3:4,l=bc(e,r),c=fn(l,o,r);if(c.u=`L${n}_${i}`,c.k=Math.floor(r()*60),V.bought.includes(c.u))continue;let d=r()<.22?.68+r()*.16:.92+r()*.42;t.push({item:c,seller:dn[Math.floor(r()*dn.length)],price:Math.round(In(c,n*48e4)*d/5)*5,val:In(c)})}return{list:t,next:(n+1)*48e4-Rn()}}function hm(n){if(V.bought.includes(n.item.u)||!Vs(n.price))return null;V.bought=[...V.bought.slice(-60),n.item.u];let t={...n.item,u:fn("falco").u};return V.inv.push(t),Rc(t.w,.02),Jt(),t}function um(n,t){if(n.tries>=3)return{t:"no"};n.tries=(n.tries||0)+1;let e=Math.max(n.price*(.82+Ac(n.item.u,7)*.13),n.val*.6);if(t>=e)return n.price=t,{t:"ok"};let i=Math.round((n.price*.55+e*.45)/5)*5;return t<e*.7||n.tries>=3?(n.tries=3,{t:"no"}):(n.price=Math.max(i,t),{t:"contro",p:n.price})}function dm(n,t){return!Ic(n)||V.sales.length>=4?!1:(lm(n),V.sales.push({item:n,price:t,t:Rn(),last:Rn(),offers:[],sold:0}),Jt(),!0)}function fm(){let n=[],t=Rn();for(let e of V.sales){if(e.sold)continue;let i=Math.min(6*3600,(t-e.last)/1e3);if(e.last=t,i<=0)continue;let s=e.price/In(e.item),r=70*Math.exp(4.2*(s-.95));if(Math.random()<1-Math.exp(-i/r))e.sold=e.price,e.buyer=dn[Math.floor(Math.random()*dn.length)],n.push(e);else if(s<2.2&&e.offers.length<2&&Math.random()<1-Math.exp(-i/100)){let a=Math.round(Math.min(e.price*.95,In(e.item)*(.78+Math.random()*.24))/5)*5;e.offers.push({n:dn[Math.floor(Math.random()*dn.length)],p:a}),n.push({offer:a,item:e.item})}}return V.sales.length&&Jt(),n}function Pc(n){V.sales=V.sales.filter(t=>t!==n),n.sold?(V.coins+=n.sold,V.stats.earn+=n.sold,Rc(n.item.w,-.02)):V.inv.push(n.item),Jt()}function pm(n,t){n.sold=t.p,n.buyer=t.n,Pc(n)}var mm=(n,t)=>{n.offers=n.offers.filter(e=>e!==t),Jt()};var dt=(n=0,t=0,e=0)=>new H(n,t,e),jn=()=>new Je,Gs=(n,t,e)=>Math.min(e,Math.max(t,n)),Ji=(n,t,e)=>n+(t-n)*e,f2=new Set(["head","ears","eyes","brows","mouth","beard"]),p2=["head","ears","eyes","brows","mouth","beard","hair","hat","face","torso","legs","shoes","gloves","shoulders","back","tail"],Ki=.70710678,m2={legs:.82,torso:.92,head:1.06,neck:.42},g2=1.09;function x2(n){let t=Ri.chars.bones,e=t.length,i=[],s=[],r=p=>(n[p]??1)*(m2[p]||1),a=r("build"),o=(p,h,u)=>[p,h,u];t.forEach(([p,h,u],f)=>{let x=p.replace(/[LR]$/,""),m;if(x==="hips"?m=o(a,1,a):x==="spine"?m=o(a,r("torso"),a):x==="chest"?m=o(a*.5+.5,r("torso"),a):x==="clav"?m=o(1,1,1):x==="neck"?m=o(.6+.4*a,r("neck"),.6+.4*a):x==="head"||x==="hairb"?m=o(r("head"),r("head"),r("head")):x==="uarm"||x==="farm"?m={t:a*r("arms"),l:r("armLen")}:x==="hand"?m=o(r("hands"),r("hands"),r("hands")):x==="uleg"||x==="lleg"?m=o(a*r("thighs"),r("legs"),a*r("thighs")):x==="foot"?m=o(r("feet"),r("feet"),r("feet")):x.startsWith("tail")?m=o(r("tail"),r("tail"),r("tail")):x==="wing"?m=o(r("wings"),r("wings"),r("wings")):m=o(1,r("legs"),1),i.push(m),h<0){s.push([u[0],0,u[2]]);return}let g=[u[0]-t[h][2][0],u[1]-t[h][2][1],u[2]-t[h][2][2]],y=xm(i[h],g,p);x==="clav"&&(y[0]*=r("shoulders")),x==="uarm"&&(y[0]+=(r("shoulders")-1)*.13*Math.sign(y[0])+(a-1)*.05*Math.sign(y[0])),x==="uleg"&&(y[0]*=.6+.4*r("hips")),s.push([s[h][0]+y[0],s[h][1]+y[1],s[h][2]+y[2]])});let l=Math.abs(s[14][1]-s[13][1])+Math.abs(s[15][1]-s[14][1]),c=.085*r("feet"),d=c-s[15][1];return s.forEach(p=>p[1]+=d),{S:i,P:s,leg:l,foot:c}}function xm(n,t,e){if(n.l===void 0)return[t[0]*n[0],t[1]*n[1],t[2]*n[2]];let i=/R$/.test(e)?-1:1,s=(t[0]*i-t[1])*Ki,r=t[0]-s*Ki*i,a=t[1]+s*Ki;return[r*n.t+s*Ki*i*n.l,a*n.t-s*Ki*n.l,t[2]*n.t]}var Zi={eye:[.0467,1.69],mouth:[0,1.6264],ear:[.1186,1.689,-.005],z:-.0046};function v2(n){let t=[["body","body"]],e=Ri.chars.pieces,i=(o,l)=>l&&l!=="no"&&e[o+"_"+l],s=e["head_"+n.head]||{},r=i("hat",n.hat)||{},a=i("face",n.face)||{};for(let o of p2){let l=o==="hair"?n.hairPiece:n[o];i(o,l)&&((o==="eyes"||o==="brows")&&s.noeyes||(o==="mouth"||o==="beard")&&n.head!=="umano"||o==="brows"&&n.head!=="umano"||o==="ears"&&/umane|elfo/.test(l)&&(s.noears||s.noeyes||r.hideears)||r.hideface&&(o==="beard"||o==="mouth"||o==="face")||a.hidebeard&&(o==="beard"||o==="mouth")||o==="hair"&&s.noears&&n.head==="pupazzo"||t.push([o,o+"_"+l]))}return t}function y2(n,t=!1){let e=Ri.chars,i=e.bones,{S:s,P:r,leg:a,foot:o}=x2(n.body||{}),l=v2(n).filter(([N])=>!t||/body|torso|gloves|shoulders/.test(N)).map(([N,z])=>[N,dc("chars",z)]),c=new Set,d=0,p=0;for(let[,N]of l){d+=N.n,p+=N.idx.length;for(let z of N.meta.covers||[])c.add(z)}let h=new Float32Array(d*3),u=new Float32Array(d*3),f=new Int8Array(d*3),x=new Uint8Array(d*4),m=new Uint8Array(d*4),g=new(d>65535?Uint32Array:Uint16Array)(p),y={col:new Float32Array(d*3),col2:new Float32Array(d*3),aux:new Float32Array(d*4)},M=n.body||{},b=N=>M[N]??1,A=b("waist"),E=b("hips"),v=b("chest"),T=b("belly")-1,L=n.hat&&n.hat!=="no"&&e.pieces["hat_"+n.hat],C=L&&L.squash?(L.squash-1.55)*1.14+1.55:9,D=i.findIndex(N=>N[0]==="head"),O=n.face3||{},P=new Set(i.map((N,z)=>/arm|hand/.test(N[0])?z:-1)),k=0,X=0;for(let[N,z]of l){let Z=z.scale,st=f2.has(N),ut=N==="hair",kt=/body|torso|legs/.test(N)||N==="back";for(let it=0;it<z.n;it++){let ct=z.pos[it*3]*Z,mt=z.pos[it*3+1]*Z,rt=z.pos[it*3+2]*Z,Ht=k+it,ae=Ht*3;if(u[ae]=ct,u[ae+1]=mt,u[ae+2]=rt,N==="legs"&&mt>.935){let Vt=1-.07*Math.min(1,(mt-.935)/.012);ct*=Vt,rt*=Vt}if(kt&&mt>.7&&mt<1.5){let Vt=0;for(let $t=0;$t<4;$t++)P.has(z.jo[it*4+$t])&&(Vt+=z.we[it*4+$t]);if(Vt=1-Vt/255,Vt>0){let $t=(ce,ge)=>Math.exp(-(((mt-ce)/ge)**2)),_e=1+((A-1)*$t(1.1,.1)+(E-1)*$t(.93,.11)+(v-1)*.5*$t(1.3,.1))*Vt;ct*=_e,rt*=_e,rt>0&&(rt+=(T*.16*$t(1.07,.11)+(v-1)*.07*$t(1.32,.07)*Math.exp(-(((Math.abs(ct)-.075)/.07)**2)))*Vt*Math.min(1,rt/.08))}}if(st){let Vt=ct<0?-1:1,$t=N==="eyes"||N==="brows"||N==="mouth",_e=Math.hypot(ct,rt-Zi.z),ce=(ge,Ne)=>{ct=ge[0]*Vt+(ct-ge[0]*Vt)*Ne,mt=ge[1]+(mt-ge[1])*Ne};if(N==="eyes"&&(O.eye&&ce(Zi.eye,1+O.eye*.35),mt+=(O.eyeY||0)*.012,ct+=Vt*(O.eyeGap||0)*.012),N==="brows"&&(mt+=(O.brow||0)*.012+(O.eyeY||0)*.012,ct+=Vt*(O.eyeGap||0)*.012),N==="mouth"&&O.mouth&&ce(Zi.mouth,1+O.mouth*.4),$t){let ge=_e/Math.hypot(ct,rt-Zi.z);ct*=ge,rt=Zi.z+(rt-Zi.z)*ge}if(O.ears&&N==="ears"){let ge=1+O.ears*.6;ct=Zi.ear[0]*Vt+(ct-Zi.ear[0]*Vt)*ge,mt=Zi.ear[1]+(mt-Zi.ear[1])*ge,rt=Zi.ear[2]+(rt-Zi.ear[2])*ge}}if(ut){let Vt=M.hairVol??1;if(Vt!==1&&(ct*=Vt,rt=(rt+.02)*Vt-.02,mt=1.7+(mt-1.7)*Vt),mt>C-.03){let $t=ct,_e=mt-1.712,ce=rt+.018,ge=Math.hypot($t/1,_e/1.1,ce/1.14),Ne=.115,_i=Gs((mt-C+.03)/.03,0,1);if(ge>Ne){let li=Ji(1,Ne/ge,_i);ct=$t*li,mt=1.712+_e*li,rt=ce*li-.018}}}if(N==="hat"||N==="face"){let Vt=M[N==="hat"?"hatSize":"faceSize"]??1;if(Vt!==1){let $t=N==="hat"?1.76:1.67,_e=N==="hat"?-.01:.05;ct*=Vt,mt=$t+(mt-$t)*Vt,rt=_e+(rt-_e)*Vt}}let Dt=0,de=0,fe=0,Qt=0;for(let Vt=0;Vt<4;Vt++){let $t=z.we[it*4+Vt];if(!$t)continue;let _e=z.jo[it*4+Vt],ce=i[_e][2],ge=xm(s[_e],[ct-ce[0],mt-ce[1],rt-ce[2]],i[_e][0]);Dt+=$t*(r[_e][0]+ge[0]),de+=$t*(r[_e][1]+ge[1]),fe+=$t*(r[_e][2]+ge[2]),Qt+=$t}h[ae]=Dt/Qt,h[ae+1]=de/Qt,h[ae+2]=fe/Qt,f[ae]=z.nor[it*3],f[ae+1]=z.nor[it*3+1],f[ae+2]=z.nor[it*3+2]}x.set(z.jo,k*4),m.set(z.we,k*4);let $=n.style[N]||{a:"#888",b:"#444",c:"#c93"};if(gc(y,k,z,e.zones,$,n,N==="head"&&n.paint?29+n.paint:N==="body"&&n.tattoo||0),N==="body"&&n.tattoo)for(let it=0;it<z.n;it++)z.reg[it]===0&&(y.aux[(k+it)*4+3]=0);for(let it=0;it<z.idx.length;it+=3){let ct=z.idx[it],mt=z.idx[it+1],rt=z.idx[it+2];if(!(N==="body"&&c.has(z.reg[ct])&&c.has(z.reg[mt])&&c.has(z.reg[rt]))){if(t){let Ht=0;for(let ae=0;ae<4;ae++)P.has(z.jo[ct*4+ae])&&(Ht+=z.we[ct*4+ae]);if(Ht<150)continue}g[X++]=k+ct,g[X++]=k+mt,g[X++]=k+rt}}k+=z.n}let J=new ke,U=(N,z,Z,st=!1)=>J.setAttribute(N,new Ee(z,Z,st));return U("position",h,3),U("aBind",u,3),U("normal",f,3,!0),U("color",y.col,3),U("aCol2",y.col2,3),U("aAux",y.aux,4),U("skinIndex",x,4),U("skinWeight",m,4,!0),J.setIndex(new Ee(g.subarray(0,X),1)),J.boundingSphere=new pi(dt(0,1,0),2),{g:J,P:r,leg:a,foot:o}}var _2=dt(1,0,0),b2=dt(0,1,0),zc=dt(0,0,1),gm=new Yt,ki=dt(),Lc=dt(),Nc=dt(),Qu=dt(),ju=dt(),ai=jn(),Kn=jn(),Dc=jn();function Uc(n,t,e){return ju.crossVectors(n,t).normalize(),Qu.crossVectors(ju,n).normalize(),gm.makeBasis(n,Qu,ju),e.setFromRotationMatrix(gm)}var Ka=(n,t)=>Uc(n.normalize(),t,jn()).invert(),td=dt(Ki,-Ki,0),ed=dt(-Ki,-Ki,0),Fc={L:Ka(td.clone(),ki.crossVectors(td,zc).clone()),R:Ka(ed.clone(),ki.crossVectors(ed,zc).clone())},M2=Ka(dt(0,-1,0),_2),S2={L:Ka(td.clone(),zc),R:Ka(ed.clone(),zc)},Ue=new Fi(0,0,0,"YXZ"),Qn=class{constructor(t,e=!1){this.root=new De,this.arms=e,this.mat=Lr(),this.ph=Math.random()*6,this.sp={cape:0,capeV:0,tail:0,tailV:0,side:0},this.t=Math.random()*9,this.sw=0,this.air=0,this.sl=0,this.mv=dt(),this.set(t)}set(t){if(this.arms){let c=t.body||{},d=(p,h)=>(c[p]??1)*h;t={...t,body:{...c,build:1,shoulders:.55,arms:d("arms",.62),armLen:1.3,hands:d("hands",.74)}}}this.cfg=t;let e=y2(t,this.arms),i=Ri.chars.bones;this.P=e.P.map(c=>dt(...c)),this.leg=e.leg,this.foot=e.foot,this.scale=this.arms?1:(t.body?.height??1)*g2,this.root.scale.setScalar(this.scale),this.mesh&&(this.root.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.skeleton.dispose());let s=this.bones=i.map(()=>new br);i.forEach(([,c],d)=>{s[d].position.copy(this.P[d]),c>=0&&(s[c].add(s[d]),s[d].position.sub(this.P[c]))}),this.off=s.map(c=>c.position.clone()),this.par=i.map(c=>c[1]),this.id={},i.forEach((c,d)=>this.id[c[0]]=d),this.wq=s.map(jn),this.wp=s.map(()=>dt());let r=this.P.map(c=>new Yt().makeTranslation(-c.x,-c.y,-c.z)),a=this.mesh=new fa(e.g,this.mat);a.frustumCulled=!this.arms,a.add(s[0]),a.bind(new pa(s,r),new Yt),a.boundingSphere=new pi(dt(0,1,0),2.2),this.root.add(a);let o=this.id,l=(c,d)=>this.P[o[c]].distanceTo(this.P[o[d]]);this.L={ua:l("uarmL","farmL"),fa:l("farmL","handL"),ul:l("ulegL","llegL"),ll:l("llegL","footL")},this.hand=t.body?.hands??1,this.hipY=this.P[o.hips].y,this.up=this.P[o.uarmL].y/1.415,this.wide=Math.max(1,this.P[o.uarmL].x/.235)}w(t,e){let i=this.id[t];this.wq[i].copy(e),this.place(i)}place(t){let e=this.par[t];e>=0&&this.wp[t].copy(this.off[t]).applyQuaternion(this.wq[e]).add(this.wp[e])}rel(t,e){let i=this.id[t],s=this.par[i];this.wq[i].copy(this.wq[s]).multiply(e),this.place(i)}limb(t,e,i,s,r,a,o,l){let c=this.wp[this.id[t]];ki.subVectors(s,c);let d=ki.length(),p=(a+o)*.999;d=Gs(d,Math.abs(a-o)+.02,p),ki.normalize(),Lc.copy(r).addScaledVector(ki,-r.dot(ki)).normalize();let h=(a*a+d*d-o*o)/(2*a*d),u=Math.sqrt(Math.max(0,1-h*h));Nc.crossVectors(Lc,ki).normalize();let f=dt().copy(ki).multiplyScalar(h).addScaledVector(Lc,u),x=dt().copy(c).addScaledVector(f,a),m=dt().copy(c).addScaledVector(ki,d),g=m.clone().sub(x).normalize(),y=Nc.clone();this.w(t,Uc(f,y,ai).multiply(l)),this.w(e,Uc(g,y,ai).multiply(l)),this.place(this.id[i])}grip(t,e,i,s){let r=t==="L",a=ki.copy(i).normalize(),o=Lc.copy(s);Uc(a,o,Kn).multiply(S2[t]);let l=Kn.clone(),c=dt(r?-Ki:Ki,-Ki,0).applyQuaternion(l),d=dt().copy(e).addScaledVector(a.clone(),-.088*this.hand).addScaledVector(c,-.036*this.hand),p=dt(r?.55:-.55,-.8,-.35);this.pole&&p.applyQuaternion(this.pole),this.limb("uarm"+t,"farm"+t,"hand"+t,d,p,this.L.ua,this.L.fa,Fc[t]),this.w("hand"+t,l)}holdWeapon(t,e,i,s=1){let r=dt(0,0,1).applyQuaternion(e),a=dt(0,1,0).applyQuaternion(e),o=dt(1,0,0).applyQuaternion(e);if(i.melee||i.util?this.grip("R",t,o.clone().multiplyScalar(.75).addScaledVector(r,.65),a):this.grip("R",t,r.clone().addScaledVector(o,.12),a.clone().addScaledVector(r,-.18)),i.fore&&s>.5){let l=dt(...i.fore).applyQuaternion(e).add(t);return i.pistol?this.grip("L",l.addScaledVector(o,.012),r.clone().addScaledVector(o,-.55),a):this.grip("L",l,o.clone().multiplyScalar(-1).addScaledVector(r,.45).addScaledVector(a,i.vert?0:.1),i.vert?a:r.clone().addScaledVector(a,.1)),!0}return!1}hang(t,e=.22,i=.1,s=.35){let r=t==="L"?1:-1,a=this.wq[this.id.chest],o=this.wp[this.id["uarm"+t]],l=this.L.ua+this.L.fa,c=dt(r*Math.sin(e)*l,-Math.cos(e)*l*(1-s*.12),i*l+s*.1).applyQuaternion(a).add(o);this.limb("uarm"+t,"farm"+t,"hand"+t,c,Nc.set(r*.5,0,-1).applyQuaternion(a).clone(),this.L.ua,this.L.fa,Fc[t]),this.wq[this.id["hand"+t]].copy(this.wq[this.id["farm"+t]])}flush(){for(let t=0;t<this.bones.length;t++){let e=this.par[t],i=this.bones[t];e<0?(i.position.copy(this.wp[t]),i.quaternion.copy(this.wq[t])):i.quaternion.copy(ai.copy(this.wq[e]).invert().multiply(this.wq[t]))}}update(t,e){this.t+=e;let i=this.id,s=this.t,r=Math.hypot(t.vx||0,t.vz||0)/this.scale,a=1-Math.exp(-e*12);this.sw=Ji(this.sw,Math.min(1,r/5),a),this.air=Ji(this.air,t.ground===!1?1:0,1-Math.exp(-e*14)),this.sl=Ji(this.sl,t.slide?1:0,1-Math.exp(-e*14)),r>.3&&this.mv.lerp(ki.set((t.vx||0)/r/this.scale,0,(t.vz||0)/r/this.scale),a);let o=this.sw,l=Math.min(.46,.1+r*.055)*(this.leg/.845),c=t.dead||0;this.ph+=Math.min(r*Math.PI/(2*l+.02),19)*e*(r>.3?1:0);let d=t.emote?w2[t.emote](s,this):null,p=Math.sin(s*1.9)*.006,h=this.hipY,u=this.mv.z<-.3?-1:1,f=h-.055*o-.012+Math.abs(Math.sin(this.ph))*.05*o+p*(1-o)-this.sl*(h-.36)+this.air*.02,x=Math.sin(s*.8)*.008*(1-o),m=Math.atan2(this.mv.x*u,Math.max(.25,Math.abs(this.mv.z)))*.55*o,g=jn().setFromEuler(Ue.set(.1*o*this.mv.z-.55*this.sl,m+Math.sin(this.ph)*.1*o,-this.mv.x*.05*o));this.wp[0].set(x,f,this.P[0].z-.05*this.sl),d?.hip&&(this.wp[0].add(d.hip),d.hr&&g.multiply(Kn.setFromEuler(Ue.set(...d.hr))));let y=c?0:d?.spin||0;if(c){let U=1-(1-c)**2;this.wp[0].y=Ji(f,.14,U),this.wp[0].z-=.35*U,g.multiply(Kn.setFromEuler(Ue.set(-1.45*U,.3*U,.15*U)))}this.wq[0].copy(g);let M=(t.pitch||0)*(1-c),b=d?0:1,A=-m*.95+(t.weapon&&!t.W?.melee&&b?-.18:0),E=d?.sp||[0,0,0];this.rel("spine",ai.setFromEuler(Ue.set(-M*.28+.05*o+.3*this.sl+E[0]*.5,A*.5-Math.sin(this.ph)*.1*o+E[1]*.5,E[2]*.5))),this.rel("chest",ai.setFromEuler(Ue.set(-M*.34+.28*this.sl+Math.sin(s*1.9)*.012+E[0]*.5,A*.5-Math.sin(this.ph)*.06*o+E[1]*.5,E[2]*.5)));let v=d?.hd||[0,0,0],T=t.look||[0,0];Dc.setFromEuler(Ue.set(-M*.85+v[0]-T[1]-(c?1.3*c:0),v[1]+T[0],v[2])),c&&Dc.premultiply(g),this.rel("neck",jn()),this.wq[i.neck].slerp(Dc,.5),this.place(i.head),this.w("head",Dc),this.rel("clavL",ai.identity()),this.rel("clavR",ai.identity()),this.place(i.uarmL),this.place(i.uarmR);for(let U of["L","R"]){let N=U==="L"?1:-1;this.place(i["uleg"+U]);let z=this.wp[i["uleg"+U]],Z=this.ph+(N>0?0:Math.PI),st=Math.cos(Z)*l*o,ut=Math.max(0,Math.sin(Z)*-1),kt=.5+.5*o,$=0,it=dt(this.P[i["foot"+U]].x*(1.12-.12*o)+this.mv.x*st,this.foot+ut*.2*o*Math.min(1,r/4),.02+this.mv.z*st+(1-o)*N*.022);if($=(ut*.7*(u>0?1:.3)-Math.max(0,-Math.cos(Z))*.3)*o,this.air>.01){let ct=this.air,mt=t.vy>0?1:.6;it.lerp(dt(z.x+N*.03,z.y-this.leg*(N>0?.62:.82)*(1.1-.15*mt),N>0?.24:-.14),ct),$=Ji($,N>0?.2:.7,ct)}this.sl>.01&&(it.lerp(N>0?dt(.14,this.foot+.05,.74):dt(-.2,this.foot,.22),this.sl),$=Ji($,N>0?-.5:0,this.sl)),d?.feet&&it.add(d.feet[N>0?0:1]),c&&(it.lerp(dt(N*.2,.1,.55+N*.08),c),$=Ji($,-.9,c)),this.limb("uleg"+U,"lleg"+U,"foot"+U,it,Nc.set(N*.12,0,1).applyQuaternion(this.wq[0]).clone(),this.L.ul,this.L.ll,M2),this.w("foot"+U,ai.setFromEuler(Ue.set($,(d?.toe??.12)*N+m*.4,0)))}this.pole=null;let L=t.W;if(d||!t.weapon||c>.15){t.weapon&&(t.weapon.visible=!1);for(let U of["L","R"]){let N=d?.[U];N&&!c?(this.limb("uarm"+U,"farm"+U,"hand"+U,N.p.clone().multiply(Qu.set(this.wide,this.up,1)),N.pole||dt(U==="L"?.6:-.6,-.6,-.6),this.L.ua,this.L.fa,Fc[U]),N.q?this.w("hand"+U,N.q):this.wq[i["hand"+U]].copy(this.wq[i["farm"+U]])):this.hang(U,c?.9:.2+.04*Math.sin(s*1.3),(U==="L"?-1:1)*Math.cos(this.ph)*.5*o,c?0:.5+o)}}else{let U=this.weaponPose(t);if(t.weapon.visible=!0,t.weapon.position.copy(U.p),t.weapon.quaternion.copy(U.q),!this.holdWeapon(U.p,U.q,L,t.reload?this.magHand(t):1)){if(t.reload&&L.mag)this.reloadHand(t,U);else if(L.melee||L.util){let N=dt(.2,.02,.3).applyQuaternion(U.a).add(this.wp[i.chest]);this.limb("uarmL","farmL","handL",N,dt(.7,-.6,-.3),this.L.ua,this.L.fa,Fc.L),this.wq[i.handL].copy(this.wq[i.farmL])}}}let C=this.sp,D=Gs((t.vz||0)*.13+Math.abs(t.vx||0)*.04-(t.vy||0)*.07+this.sl*.3,-.35,1.35);C.capeV+=((D-C.cape)*60-C.capeV*9)*e,C.cape+=C.capeV*e,C.side=Ji(C.side,Gs(-(t.vx||0)*.05-(t.turn||0)*.06,-.6,.6),1-Math.exp(-e*6));let O=Math.sin(s*5+1)*.05*(.4+o),P=(U,N=0)=>ai.setFromEuler(Ue.set(U,0,N)),k=Math.max(-.04,C.cape);this.rel("cape0",P(k*.55+O*.4,C.side*.4)),this.rel("cape1",P(k*.3+Math.sin(s*4)*.05*(.4+o),C.side*.3)),this.rel("cape2",P(k*.2+Math.sin(s*4-1)*.08*(.4+o),C.side*.3)),this.rel("hairb",P(Gs(k*.5,-.1,.7)+O*.5,C.side*.5));let X=Math.sin(s*2.1)*.22;this.rel("tail0",ai.setFromEuler(Ue.set(-C.cape*.3+.05,X*.6+C.side,0))),this.rel("tail1",ai.setFromEuler(Ue.set(-C.cape*.15,X+C.side,0))),this.rel("tail2",ai.setFromEuler(Ue.set(.05,X*1.2*Math.cos(s*2.1-.8)+C.side,0)));let J=this.air>.5?Math.sin(s*17)*.55:Math.sin(s*1.7)*.07-.05-.18*o;if(this.rel("wingL",ai.setFromEuler(Ue.set(0,.1+J*.45,J*.8))),this.rel("wingR",ai.setFromEuler(Ue.set(0,-.1-J*.45,-J*.8))),y){ai.setFromAxisAngle(b2,y);for(let U=0;U<this.wq.length;U++)this.wq[U].premultiply(ai),this.wp[U].applyQuaternion(ai)}this.flush()}magHand(t){return t.reload<.12||t.reload>.88?1:0}reloadHand(t,e){let i=t.reload,s=t.W,r=dt(...s.mag).applyQuaternion(e.q).add(e.p),a=dt(.18,-.22,.1).applyQuaternion(e.a||e.q).add(this.arms?e.p:this.wp[this.id.chest]),o=i<.3?(i-.12)/.18:i<.5?1-(i-.3)/.2:i<.75?(i-.5)/.25:1,l=i<.3?1:0,c=a.lerp(r,l?1-Gs((i-.22)/.1,0,1):Gs((i-.5)/.22,0,1));this.grip("L",c,dt(-1,.3,.2).applyQuaternion(e.q),dt(0,0,1).applyQuaternion(e.q))}weaponPose(t){let e=t.W,i=jn().setFromEuler(Ue.set(-(t.pitch||0),0,0)),s=this.wp[this.id.chest],r=this.wp[this.id.uarmR],a=t.kick||0,o=this.sw,l,c=jn(),d=1-(t.raise??1),p=(this.L.ua+this.L.fa)/.53;if(e.melee){l=dt(-.25,.02,.3);let u=t.swing||0;c.setFromEuler(Ue.set(.45,.1,.15)),u>0&&id(e,u,l,c)}else if(e.util){l=dt(-.22,.06,.3);let u=t.swing||0;u>0&&(l.y+=Math.sin(u*3.1)*.28,l.z+=u<.5?-.35*u*2:(u-.5)*1.1-.35)}else e.pistol?l=dt(-.055,.13,.47):e.shoulder?l=dt(-.185,.11,.2):l=dt(-.125,.085,.335+(e.short?.05:0));if(t.menu&&(e.melee?c.setFromEuler(Ue.set(.25,0,.2)):e.util||(l=dt(-.16,-.12,.25),c.setFromEuler(Ue.set(e.pistol?.7:.42,.85,-.25)),e.pistol&&l.set(-.15,-.12,.24),e.shoulder&&(l.set(-.17,.1,.2),c.setFromEuler(Ue.set(-.35,.1,0))))),l.multiplyScalar(p),l.y+=Math.sin(this.ph*2)*.01*o,l.z-=a*.06,d>0&&(l.y-=d*.25,c.multiply(Kn.setFromEuler(Ue.set(d*.9,0,0)))),t.reload){let u=Math.sin(Math.min(1,t.reload*1.02)*Math.PI);c.multiply(Kn.setFromEuler(Ue.set(-.35*u,.15*u,.45*u)))}return c.multiply(Kn.setFromEuler(Ue.set(-a*.1,0,0))),{p:l.clone().applyQuaternion(i).add(ki.set(0,r.y-.1,s.z)),q:i.clone().multiply(c),a:i}}dispose(){this.mesh.geometry.dispose(),this.mesh.skeleton.dispose(),this.mat.dispose()}};function id(n,t,e,i,s=0){let r=d=>d*d*(3-2*d),a=t<.25?r(t/.25):1,o=t<.25?0:t<.55?r((t-.25)/.3):1,l=t<.55?0:r((t-.55)/.45),c=(d,p,h)=>Ji(Ji(Ji(0,d,a),p,o),0,l)+h*0;n.stab?(e.z+=c(-.12,.38,0),e.x+=c(-.04,.14,0),i.multiply(Kn.setFromEuler(Ue.set(c(.2,1.25,0),0,c(0,.15,0))))):(e.x+=c(-.12,.3,0),e.y+=c(.24,-.18,0),e.z+=c(-.08,.16,0),i.multiply(Kn.setFromEuler(Ue.set(c(-.8,1.35,0),c(-.3,.9,0),c(-.5,.8,0)))))}var Se=(n,t,e,i)=>({p:dt(n,t,e),pole:i}),w2={saluto:n=>({R:Se(-.42+Math.sin(n*9)*.09,1.78,.16,dt(-1,-.4,-.1)),sp:[0,0,.06],hd:[0,0,-.1]}),ballo:n=>{let t=Math.sin(n*6.4),e=Math.sin(n*12.8);return{hip:dt(t*.08,-.05+Math.abs(e)*-.035,0),hr:[0,t*.25,t*.08],sp:[0,-t*.5,-t*.12],hd:[e*.06,t*.15,0],L:Se(.3-t*.22,1.18+t*.3,.3),R:Se(-.3-t*.22,1.18-t*.3,.3),feet:[dt(0,Math.max(0,t)*.09,0),dt(0,Math.max(0,-t)*.09,0)]}},muscoli:n=>{let t=.5+.5*Math.sin(n*3);return{L:Se(.4,1.66+t*.03,.02+t*.05,dt(1,.1,-.1)),R:Se(-.4,1.66+t*.03,.02+t*.05,dt(-1,.1,-.1)),sp:[-.1,Math.sin(n*1.5)*.25,0],hd:[-.05,Math.sin(n*1.5)*.3,0],hip:dt(0,-.03*t,0)}},inchino:n=>{let t=Math.max(0,Math.sin(n*1.6));return{sp:[t*1.1,0,0],hd:[t*.9,0,0],hip:dt(0,-.03*t,-.1*t),R:Se(-.02-.3*(1-t),1.12-.06*t,.24+.22*t),L:Se(.5,1.05+.12*t,-.2*t)}},robot:n=>{let t=Math.floor(n*3.2),e=[[.35,1.35,.3],[.4,1,.25],[.3,1.62,.15],[.48,1.28,.1]],i=e[t%4],s=e[(t+2)%4],r=[-.3,.3,0,.2][t%4];return{L:Se(...i),R:Se(-s[0],s[1],s[2]),sp:[0,r,0],hd:[0,-r*1.8,[.15,0,-.15,0][t%4]],hip:dt(0,-.03,0)}},vittoria:n=>{let t=Math.abs(Math.sin(n*5));return{hip:dt(0,t*.16-.06,0),feet:[dt(0,t*.13,0),dt(0,t*.13,0)],L:Se(.34,1.98+t*.1,.05,dt(1,0,-.3)),R:Se(-.34,1.98+t*.1,.05,dt(-1,0,-.3)),hd:[-.2,0,0]}},braccia:n=>({L:Se(-.12,1.26,.27,dt(.8,-.7,.1)),R:Se(.12,1.22,.24,dt(-.8,-.7,.1)),sp:[-.06,0,0],hd:[0,Math.sin(n*.7)*.15,0],hip:dt(.03,0,0)}),twist:n=>{let t=Math.sin(n*7);return{hip:dt(0,-.12+Math.sin(n*3.5)*.05,0),hr:[0,t*.55,0],sp:[.12,-t*.9,0],L:Se(.28+t*.1,1.15,.28-t*.16),R:Se(-.28+t*.1,1.15,.28+t*.16),toe:.1+t*.5,hd:[0,t*.2,0]}},touch:n=>{let t=n*4.4,e=Math.sin(t),i=Math.floor(t/Math.PI)%8,s=Math.abs(Math.sin(t)),r=Math.sin(t/2),a=i<4,o=a&&i%2===0,l=a&&i%2===1;return{hip:dt(r*.07,-.03-s*.025,0),hr:[0,r*.18,r*.1],sp:[0,-r*.22,-r*.14],hd:[.05,r*.25,-r*.16],L:a?o?Se(-.2,1.33+s*.05,.27,dt(.8,-.5,.3)):Se(.4,1.1,.22):Se(.2+e*.1,1.5-(i-4)*.12,.36,dt(.9,-.3,0)),R:a?l?Se(.2,1.33+s*.05,.27,dt(-.8,-.5,.3)):Se(-.4,1.1,.22):Se(-.2+e*.1,1.5-(i-4)*.12,.36,dt(-.9,-.3,0)),feet:[dt(0,Math.max(0,r)*.05,0),dt(0,Math.max(0,-r)*.05,0)]}},gnarly:n=>{let t=n*3.6,e=Math.floor(t),i=Math.min(1,(t-e)*4.5),s=i*i*(3-2*i),r=[[.44,1.62,.1,.2,-.22],[.18,1.02,.42,-.45,.1],[.48,1.18,.05,.5,.24],[.22,1.72,.22,-.15,-.12]],a=r[(e+3)%4],o=r[e%4],l=u=>a[u]+(o[u]-a[u])*s,c=r[(e+1)%4],d=r[(e+2)%4],p=u=>c[u]+(d[u]-c[u])*s,h=Math.max(0,Math.sin((t-e)*Math.PI));return{hip:dt(l(4)*.35,-.13+h*.05,0),hr:[.06,l(3)*.5,l(4)*.5],sp:[.2-h*.22,-l(3)*.7,-l(4)],hd:[-.12+h*.25,l(3)*.6,l(4)*.8],L:Se(l(0),l(1),l(2)),R:Se(-p(0),p(1),p(2)),feet:[dt(.07,e%2?0:h*.16,.02),dt(-.07,e%2?h*.16:0,.02)],toe:.35}},gabriela:n=>{let t=n*5.2,e=Math.sin(t),i=Math.cos(t),s=n%6/6,r=Math.min(1,Math.max(0,Math.sin(s*6.283)*2.2+.5)),a=Math.sin(n*3.1);return{hip:dt(e*.1,-.05-Math.abs(i)*.02,i*.02),hr:[0,i*.28,e*.17],sp:[-.08,-i*.3,-e*.24],hd:[-.1,.3*(r*2-1),.1*e],L:Se(.42-r*.3,1.02+r*.92,.2-r*.12+a*.04,dt(1,.1,-.2)),R:Se(-.12-r*.3,1.94-r*.92,.08+r*.12-a*.04,dt(-1,.1,-.2)),feet:[dt(0,Math.max(0,e)*.05,-.03*i),dt(0,Math.max(0,-e)*.05,.03*i)],toe:.22+.1*i}},pinkyup:n=>{let t=n%4.2,e=n*7.5,i=Math.abs(Math.sin(e/2)),s=t>2.8?(t-2.8)/1.4:0,r=s*s*(3-2*s)*Math.PI*2,a=Math.sin(e/2);return{spin:r,hip:dt(a*.04,-.07+i*.07,0),hr:[0,0,a*.06],sp:[.02,s?0:.22*a,-.08*a],hd:[-.1,s?0:-.25,.12],R:Se(-.3,1.8+i*.06,.16,dt(-1,-.1,0)),L:s?Se(.3,1.8,.1,dt(1,0,-.2)):Se(.3,1.08+i*.05,.1,dt(1,0,-.6)),feet:[dt(0,Math.max(0,a)*.12,0),dt(0,Math.max(0,-a)*.12,0)]}}};function ts(n,t=0){let e=n.map(f=>[dc("weapons",f.name),f]).filter(f=>f[0]),i=0,s=0;for(let[f]of e)i+=f.n,s+=f.idx.length;if(!i)return null;let r=new Float32Array(i*3),a=new Int8Array(i*3),o=new Uint16Array(s),l={col:new Float32Array(i*3),col2:new Float32Array(i*3),aux:new Float32Array(i*4)},c=t&&new Int8Array(i*3),d=0,p=0;for(let[f,x]of e){let[m,g,y]=x.p||[0,0,0];for(let M=0;M<f.n;M++)r[(d+M)*3]=f.pos[M*3]*f.scale+m,r[(d+M)*3+1]=f.pos[M*3+1]*f.scale+g,r[(d+M)*3+2]=f.pos[M*3+2]*f.scale+y;a.set(f.nor,d*3),c&&f.sn&&c.set(f.sn,d*3),gc(l,d,f,Ri.weapons.zones,x.st,{});for(let M of f.idx)o[p++]=d+M;d+=f.n}let h=new ke,u=(f,x,m,g=!1)=>h.setAttribute(f,new Ee(x,m,g));return u("position",r,3),u("aBind",r,3),u("normal",a,3,!0),u("color",l.col,3),u("aCol2",l.col2,3),u("aAux",l.aux,4),c&&u("aSn",c,3,!0),h.setIndex(new Ee(o,1)),h.computeBoundingSphere(),h}var nd={},E2=n=>{if(nd[n])return nd[n];let t=nd[n]=new mi({color:"#07060c",side:je});return t.onBeforeCompile=e=>{e.uniforms.uInk={value:n},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aSn; uniform float uInk;`).replace("#include <begin_vertex>","vec3 transformed=position+aSn*min(.004,-(modelViewMatrix*vec4(position,1.)).z*uInk/projectionMatrix[1][1]);")},t.customProgramCacheKey=()=>"ink",t};function _s(n,t=0){let e=Lt[n.w],i=Ri.weapons.pieces[n.w],s=n.skin,r=n.att||{},a=new De,o=Lr(),l=t&&E2(t);o.u.uPS.value=2.6;let c=[{name:n.w,st:s}],d=[...i.muzzle||[0,0,.1]],p=i.sight?i.sight[0]+.022:.1,h=i.sight?i.sight[1]:0,u=i.scope&&!r.sight?i.scope:r.sight&&"acc_"+r.sight;u&&i.sight&&(c.push({name:u,st:s,p:[0,i.sight[0]-.006,i.sight[1]]}),p=i.sight[0]-.006+Ri.weapons.pieces[u].sy);let f=r.barrel&&"acc_"+r.barrel;f&&i.muzzle&&(c.push({name:f,st:s,p:d}),d[2]+=Ri.weapons.pieces[f].len),r.under&&i.under?.[1]&&c.push({name:"acc_"+r.under,st:s,p:[0,i.under[0],i.under[1]]});let x=M=>{let b=ts(M,t);if(!b)return null;let A=new re(b,o);return l&&A.add(new re(b,l)),a.add(A),A};a.main=x(c),a.mag=x([{name:n.w+"_mag",st:s},...r.mag==="esteso"&&i.mag?.[1]!==void 0&&e.boxMag?[{name:"acc_caricatore",st:s,p:e.boxMag}]:[]]),a.mov=x([{name:n.w+"_mov",st:s}]),r.mag==="esteso"&&!Ri.weapons.pieces[n.w+"_mag"]&&a.mag&&(a.mag.visible=!1);let m=Ri.weapons.pieces[n.w+"_fx"];if(a.fold=0,m){let M=x([{name:n.w+"_fx",st:s}]);a.updateMatrixWorld=function(b){let A=Ii.value,E=Math.max(.001,1-this.fold);M.position.set(m.fx[0],m.fx[1]+Math.sin(A*2.1)*m.bob,m.fx[2]-(1-E)*.06),M.rotation[m.ax]=A*m.sp,M.scale.setScalar(E),De.prototype.updateMatrixWorld.call(this,b)}}let g=i.fore,y=r.under==="impugnatura"&&i.under?.[1];return y&&(g=[0,i.under[0]-.045,i.under[1]]),a.W={melee:!!i.melee,util:!!i.util,stab:!!e.stab,pistol:e.slot===1,shoulder:!!e.shoulder,short:!!e.short,fore:g,vert:y,mag:i.mag,muzzle:d,sight:p,sz:h,scope:u},a.mat=o,a.dispose=()=>{a.children.forEach(M=>M.geometry.dispose()),o.dispose()},a}var Ie=Math.random,Oc=n=>{for(;n>Math.PI;)n-=6.28319;for(;n<-Math.PI;)n+=6.28319;return n},ja=class{constructor(t,e,i){this.f=t,this.g=e,this.D=Oi[i],this.sk=.8+Ie()*.4,this.i={mx:0,mz:0,jump:!1,slide:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1},this.reset(),this.agg=Ie()}reset(){this.t=null,this.see=0,this.path=null,this.pi=0,this.th=Ie()*.2,this.mem=null,this.ex=this.ey=0,this.tx=this.ty=0,this.st=1,this.stT=0,this.stuck=0,this.lx=0,this.lz=0,this.goalT=0,this.wait=0,this.sw=0,this.burstT=0}visible(t){let e=this.f,i=this.g,s=t.x-e.x,r=t.z-e.z,a=Math.hypot(s,r);if(a>60||Math.abs(Oc(Math.atan2(s,r)-e.yaw))>1.15&&a>4&&e.lastHurt?.by!==t||i.smoked(e,t))return 0;let l={x:e.x,y:e.y+e.eye,z:e.z};return i.world.los(l,{x:t.x,y:t.y+t.eye,z:t.z})?2:i.world.los(l,{x:t.x,y:t.y+.9,z:t.z})?1:0}pick(){let t=this.f,e=null,i=1e9;for(let s of this.g.fighters){if(!this.g.foe(t,s)||!s.alive||s.protect>0||!this.visible(s))continue;let a=Math.hypot(s.x-t.x,s.z-t.z);s===this.t&&(a*=.65),t.lastHurt&&t.lastHurt.by===s&&this.g.time-t.lastHurt.t<3&&(a*=.5),s.hp<60&&(a*=.8),a<i&&(i=a,e=s)}e!==this.t&&(this.see=0,this.t&&!e&&(this.mem={x:this.t.x,y:this.t.y,z:this.t.z,t:this.g.time,v:this.t}),this.t=e,e&&(this.ex=(Ie()-.5)*2,this.ey=(Ie()-.5)*1.4))}goto(t,e,i){let s=this.g.nav,r=this.f,a=s.path(s.nearest(r.x,r.y,r.z),s.nearest(t,e,i),.7);a?(this.path=a,this.pi=Math.min(1,a.length-1)):this.path=null,this.goalT=this.g.time}goal(){let t=this.f,e=this.g;if(t.hp<65){let s=null,r=1e9;for(let a of e.medkits)if(a.on){let o=Math.hypot(a.x-t.x,a.z-t.z)+Math.abs(a.y-t.y)*3;o<r&&(r=o,s=a)}if(s&&r<40)return this.goto(s.x,s.y,s.z)}if(this.mem&&e.time-this.mem.t<6){let s=this.mem;return this.mem=null,this.goto(s.x,s.y,s.z)}if(Ie()<.62){let s=e.fighters.filter(a=>e.foe(t,a)&&a.alive),r=s[Math.floor(Ie()*s.length)];if(r)return this.goto(r.x,r.y,r.z)}let i=e.map.spawns[Math.floor(Ie()*e.map.spawns.length)];this.goto(...i)}think(){let t=this.f,e=this.i,i=this.g;this.pick();let s=this.t,r=t.items;if(s){let a=Math.hypot(s.x-t.x,s.z-t.z),o=r[0],l=r[1],c=t.cur,d=h=>r[h].ammo>0||r[h].s.slot===2,p=o.s.fall[1]<24?a<13?0:1:o.s.scoped||o.s.id==="lince"?a>9?0:1:0;if(c=d(p)?p:d(1-p)?1-p:t.cur,(a<2.9&&(!d(t.cur)||Ie()<.22*this.agg)||t.cur===2&&a<3.4&&Ie()<.8)&&(c=2),c!==t.cur&&this.sw<=0&&(e.slot=c,this.sw=.9),this.stT<=0&&(this.st=Ie()<.5?-1:1,Ie()<.18&&(this.st=0),this.stT=.35+Ie()*.8,Ie()<.16*this.D.burst+.04&&t.ground&&(e.jump=!0),Ie()<.16*this.D.burst&&a<16&&(e.slide=!0)),t.utilCd<=0&&!t.throwT){let h=r[3].s;(h.self?h.self.heal?t.hp<75:Ie()<.05:a>6&&a<20&&Ie()<.05+.05*this.D.burst)&&(e.util=!0)}}else if(t.items[3].s.self?.heal&&t.hp<90&&t.utilCd<=0)e.util=!0;else{let a=r[t.cur];a.s.slot<2&&a.ammo<a.s.mag*.5&&!t.reloadT?e.reload=!0:t.cur===1&&r[0].ammo>0&&this.sw<=0&&(e.slot=0,this.sw=1)}if(!s&&(!this.path||i.time-this.goalT>14)&&this.goal(),s&&(!this.path||i.time-this.goalT>1.6)){let a=Math.hypot(s.x-t.x,s.z-t.z),o=r[t.cur].s,l=o.slot===2?0:o.fall[1]<24?5:o.scoped?26:13;a>l*1.25||this.visible(s)<2||Math.abs(s.y-t.y)>2?this.goto(s.x,s.y,s.z):this.path=null}}update(t){let e=this.f,i=this.g,s=this.i,r=this.D;s.jump=s.slide=s.reload=s.util=!1,s.slot=-1,this.stT-=t,this.sw-=t,this.th-=t,this.th<=0&&(this.think(),this.th=.13+Ie()*.1);let a=0,o=0,l=e.yaw,c=0,d=this.t&&this.t.alive?this.t:null;if(this.path){let g=this.path[this.pi];if(g&&Math.hypot(g.x-e.x,g.z-e.z)<.55&&Math.abs(g.y-e.y)<1.3&&(this.pi++,g=this.path[this.pi]),!g)this.path=null;else{let y=g.x-e.x,M=g.z-e.z;if(g.k===2&&e.y>g.y+.8){let E=this.path[this.pi-1]||g,v=g.x-E.x,T=g.z-E.z,L=Math.hypot(v,T);L<.1&&(v=this.dx||1,T=this.dz||0,L=1),y+=v/L*.9,M+=T/L*.9,this.dx=v/L,this.dz=T/L}let b=Math.hypot(y,M)||1;a=y/b,o=M/b,g.k===1&&e.ground&&g.y>e.y+.45&&b<1.15&&(s.jump=!0);let A=this.path[Math.min(this.path.length-1,this.pi+3)];l=Math.atan2(A.x-e.x,A.z-e.z),Math.hypot(A.x-e.x,A.z-e.z)<.4&&(l=e.yaw),c=Math.max(-.4,Math.min(.4,(A.y-e.y)*.12)),!d&&e.ground&&Ie()<t*.35&&this.path.length-this.pi>8&&(s.slide=!0),!d&&e.ground&&Ie()<t*.2&&(s.jump=!0)}this.stuck=Math.hypot(e.x-this.lx,e.z-this.lz)<1.4*t?this.stuck+t:Math.max(0,this.stuck-t*2),this.stuck>.45&&(s.jump=!0,this.stuck>1.1&&(this.path=null,this.stuck=0,this.goal()))}if(this.lx=e.x,this.lz=e.z,d){this.see+=t;let g=e.items[e.cur].s,y=Math.hypot(d.x-e.x,d.z-e.z),M=r.err*this.sk,b=g.proj?y/g.proj.speed:.03;this.tx+=(this.ex-this.tx)*t*2.2,this.ty+=(this.ey-this.ty)*t*2.2,Ie()<t*1.5&&(this.ex=(Ie()+Ie()-1)*1.5,this.ey=Ie()+Ie()-1);let A=1+1.4*Math.exp(-this.see*1.6)+Math.min(1,Math.hypot(d.vx,d.vz)*.05),E=d.x+d.vx*b-e.x,v=d.z+d.vz*b-e.z,T=d.y+(g.proj?.r>3?.3:r.err<2&&this.sk<1?d.eye-.02:1.15)-e.y-e.eye+(g.proj?.grav?g.proj.grav*b*b*.5:0);l=Math.atan2(E,v)+this.tx*M*A*.0175,c=Math.atan2(T,y)+this.ty*M*A*.0175;let L=Math.abs(Oc(Math.atan2(E,v)-e.yaw)),C=Math.max(.05,Math.atan2(g.slot===2?1.2:.55,y)),D=this.see>r.react*this.sk&&L<C&&!i.smoked(e,d);if(this.burstT-=t,this.burstT<-(.5+r.burst*1.2)&&(this.burstT=.1+(1-r.burst)*.5),s.fire=g.slot===2?y<g.reach+.3&&L<.6:D&&(this.burstT<=0||y<7),s.ads=g.slot<2&&y>12,g.scoped&&e.ads<.85&&(s.fire=!1),e.items[e.cur].ammo<=0&&g.slot<2&&(s.reload=!0),g.slot===2){let O=y||1;a=(d.x-e.x)/O,o=(d.z-e.z)/O}else if(this.path)a+=Math.cos(e.yaw)*this.st*.5,o-=Math.sin(e.yaw)*this.st*.5;else{let O=Math.cos(e.yaw)*this.st,P=-Math.sin(e.yaw)*this.st,k=y<5&&g.fall[1]>24?-.7:y<9&&this.agg<.4?-.35:.12;a=O+Math.sin(e.yaw)*k,o=P+Math.cos(e.yaw)*k,i.world.ground(e.x+a*.9,e.z+o*.9,.2,e.y+.5)<e.y-1.4&&(a=-a,o=-o,this.st*=-1)}}else if(s.fire=!1,s.ads=!1,e.lastHurt&&i.time-e.lastHurt.t<.8&&e.lastHurt.by!==e&&e.lastHurt.by){let g=e.lastHurt.by;l=Math.atan2(g.x-e.x,g.z-e.z)}let p=Math.min(1,t*r.turn*(d?1.25:.9)),h=Oc(l-e.yaw),u=r.turn*1.1*t;e.yaw=Oc(e.yaw+Math.max(-u,Math.min(u,h*p*1.6))),e.pitch+=(c-e.pitch)*p;let f=Math.hypot(a,o);f>1&&(a/=f,o/=f);let x=Math.sin(e.yaw),m=Math.cos(e.yaw);return s.mz=a*x+o*m,s.mx=-a*m+o*x,s}};var ad={};r0(ad,{ear:()=>rd,init:()=>Qa,music:()=>to,play:()=>nt,setVol:()=>Vc,vol:()=>Ws});var ye,Bc,Hc,sd,Br={x:0,z:0,yaw:0},Ws={sfx:.8,mus:.5};function Qa(){if(ye){ye.state!=="running"&&ye.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ye=new n;let t=ye.createDynamicsCompressor();t.threshold.value=-14,t.connect(ye.destination),Bc=ye.createGain(),Bc.connect(t),Hc=ye.createGain(),Hc.connect(t),sd=ye.createBuffer(1,ye.sampleRate*2,ye.sampleRate);let e=sd.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;Vc()}function Vc(n=Ws.sfx,t=Ws.mus){Ws.sfx=n,Ws.mus=t,ye&&(Bc.gain.value=n,Hc.gain.value=t*.5)}var rd=(n,t,e)=>{Br.x=n,Br.z=t,Br.yaw=e};function T2(n,t=1){let e=ye.createGain(),i=e;if(n){let s=n.x-Br.x,r=n.z-Br.z,a=Math.hypot(s,r),o=t/(1+(a/9)**1.5);if(e.gain.value=o,o<.012)return null;if(ye.createStereoPanner){let l=ye.createStereoPanner(),c=Math.atan2(s,r)-Br.yaw;l.pan.value=a<1?0:-Math.sin(c)*.75*Math.min(1,a/6),e.connect(l),i=l}if(a>14){let l=ye.createBiquadFilter();l.type="lowpass",l.frequency.value=Math.max(700,9e3-a*170),i.connect(l),i=l}}else e.gain.value=t;return i.connect(Bc),e}function Ft(n,t,e,i,s,r,a="lowpass",o=.8){let l=ye.createBufferSource();l.buffer=sd;let c=ye.createBiquadFilter(),d=ye.createGain();c.type=a,c.Q.value=o,c.frequency.setValueAtTime(i,t),c.frequency.exponentialRampToValueAtTime(Math.max(30,s),t+e),d.gain.setValueAtTime(r,t),d.gain.exponentialRampToValueAtTime(8e-4,t+e),l.connect(c).connect(d).connect(n),l.start(t,Math.random()*1.5),l.stop(t+e+.02)}function wt(n,t,e,i,s,r,a="sine"){let o=ye.createOscillator(),l=ye.createGain();o.type=a,o.frequency.setValueAtTime(i,t),o.frequency.exponentialRampToValueAtTime(Math.max(20,s),t+e),l.gain.setValueAtTime(r,t),l.gain.exponentialRampToValueAtTime(8e-4,t+e),o.connect(l).connect(n),o.start(t),o.stop(t+e+.02)}var vm={rifle:(n,t)=>{Ft(n,t,.13,5200,500,.75),wt(n,t,.09,190,55,.8,"triangle"),Ft(n,t,.03,7e3,5e3,.4,"highpass")},smg:(n,t)=>{Ft(n,t,.08,5600,900,.55),wt(n,t,.05,250,90,.5,"triangle")},heavy:(n,t)=>{Ft(n,t,.17,3600,300,.85),wt(n,t,.13,140,42,1,"triangle")},pistol:(n,t)=>{Ft(n,t,.1,6200,800,.6),wt(n,t,.07,260,80,.6,"triangle")},revolver:(n,t)=>{Ft(n,t,.26,4600,240,.95),wt(n,t,.16,170,40,1,"triangle")},shotgun:(n,t)=>{Ft(n,t,.32,3900,180,1.1),wt(n,t,.2,120,34,1.2,"triangle"),Ft(n,t+.34,.05,2600,1800,.3,"bandpass"),Ft(n,t+.46,.06,1900,1300,.3,"bandpass")},sniper:(n,t)=>{Ft(n,t,.55,5200,140,1.1),wt(n,t,.3,150,30,1.2,"triangle"),Ft(n,t+.5,.05,2400,1800,.22,"bandpass"),Ft(n,t+.66,.06,1800,1200,.22,"bandpass")},silent:(n,t)=>{Ft(n,t,.07,1700,420,.4),wt(n,t,.04,160,70,.25)},bow:(n,t)=>{wt(n,t,.22,320,90,.5,"sawtooth"),Ft(n,t,.16,2400,500,.4,"bandpass")},beam:(n,t)=>{wt(n,t,.085,940+Math.random()*60,720,.16,"sawtooth"),wt(n,t,.085,236,200,.22,"square")},rocket:(n,t)=>{Ft(n,t,.6,1500,200,.9),wt(n,t,.25,130,40,.9,"triangle")},flare:(n,t)=>{Ft(n,t,.5,3800,700,.5,"bandpass"),wt(n,t,.3,700,1500,.16)},zap:(n,t)=>{wt(n,t,.16,1900,240,.32,"sawtooth"),Ft(n,t,.12,7e3,3e3,.3,"highpass")},saw:(n,t)=>{wt(n,t,.22,880,1500,.22,"sawtooth"),Ft(n,t,.18,5200,2600,.4,"bandpass",3)},bubble:(n,t)=>{let e=420+Math.random()*260;wt(n,t,.09,e,e*2.1,.32)},pie:(n,t)=>{wt(n,t,.16,190,420,.5,"triangle"),Ft(n,t,.14,900,300,.5)},void:(n,t)=>{wt(n,t,.7,60,210,.7,"sawtooth"),wt(n,t,.7,900,120,.2),Ft(n,t,.6,300,1600,.4,"bandpass",2)},quack:(n,t)=>{wt(n,t,.11,620,380,.34,"sawtooth"),wt(n,t+.01,.1,930,560,.2,"square"),Ft(n,t,.07,4200,900,.4)},water:(n,t)=>Ft(n,t,.09,2600+Math.random()*900,1300,.22,"bandpass",.7),chirp:(n,t)=>{wt(n,t,.07,2300,3400,.2),wt(n,t+.05,.08,3300,2500,.16),Ft(n,t,.06,3e3,1200,.25,"bandpass")},ting:(n,t)=>{for(let e of[1900,2870,4100])wt(n,t,.22,e,e*.98,.12);Ft(n,t,.03,7e3,4e3,.25,"highpass")},pop:(n,t)=>{wt(n,t,.06,500,1400,.3),Ft(n,t,.03,5e3,3e3,.2,"highpass")},splat:(n,t)=>{Ft(n,t,.22,1500,180,.9),wt(n,t,.12,260,70,.5,"triangle")},crack:(n,t)=>{Ft(n,t,.12,6500,700,.9),wt(n,t,.06,300,80,.5,"triangle")},boing:(n,t)=>{wt(n,t,.16,170,520,.5,"triangle"),wt(n,t+.15,.26,460,260,.32,"triangle")},squeak:(n,t)=>{wt(n,t,.1,900,1700,.28),wt(n,t+.1,.12,1650,1e3,.24),Ft(n,t,.09,1200,250,.6)},tele:(n,t)=>{wt(n,t,.3,400,2200,.25),wt(n,t+.08,.35,2400,700,.18,"triangle")},swish:(n,t)=>Ft(n,t,.2,700,2600,.45,"bandpass",1.4),swishh:(n,t)=>Ft(n,t,.34,320,1500,.7,"bandpass",1.2),melee:(n,t)=>{Ft(n,t,.1,2200,300,.8),wt(n,t,.12,200,60,.8,"triangle")},pan:(n,t)=>{for(let e of[523,871,1310,1790])wt(n,t,.8,e,e*.99,.26);Ft(n,t,.05,5e3,2e3,.5)},boom:(n,t)=>{Ft(n,t,.9,1900,60,1.5),wt(n,t,.55,95,22,1.6,"triangle"),Ft(n,t+.05,.4,5e3,600,.3)},ice:(n,t)=>{for(let e=0;e<6;e++)wt(n,t+e*.025,.25,2100+Math.random()*2400,1500,.13);Ft(n,t,.3,6e3,2500,.5,"highpass")},fire:(n,t)=>Ft(n,t,.7,900,2600,.7,"bandpass",.5),smoke:(n,t)=>Ft(n,t,1.1,2600,500,.4,"bandpass",.4),bounce:(n,t)=>{wt(n,t,.05,620,380,.3,"triangle"),Ft(n,t,.03,3200,1800,.25)},hit:(n,t)=>{wt(n,t,.05,1150,900,.22,"square")},crit:(n,t)=>{wt(n,t,.09,1700,1500,.26,"square"),wt(n,t+.035,.13,2550,2400,.2)},kill:(n,t)=>{[660,880,1320].forEach((e,i)=>wt(n,t+i*.055,.18,e,e,.26,"triangle"))},hurt:(n,t)=>{Ft(n,t,.12,900,200,.7),wt(n,t,.12,150,70,.6,"triangle")},die:(n,t)=>{wt(n,t,.6,330,60,.5,"sawtooth"),Ft(n,t,.4,1200,150,.5)},reload1:(n,t)=>{Ft(n,t,.04,2600,1500,.35,"bandpass"),wt(n,t,.03,340,200,.2,"square")},reload2:(n,t)=>{Ft(n,t,.05,3400,1700,.45,"bandpass"),wt(n,t,.04,460,260,.22,"square")},empty:(n,t)=>wt(n,t,.03,900,700,.16,"square"),swap:(n,t)=>Ft(n,t,.09,1500,3200,.22,"bandpass"),step:(n,t)=>{Ft(n,t,.07,850,250,.3)},snow:(n,t)=>{Ft(n,t,.1,2600,900,.22,"bandpass",.7)},wood:(n,t)=>{wt(n,t,.06,170,100,.25,"triangle"),Ft(n,t,.05,900,300,.22)},jump:(n,t)=>Ft(n,t,.12,500,1300,.2,"bandpass"),land:(n,t)=>{Ft(n,t,.1,700,150,.45),wt(n,t,.08,110,50,.4)},slide:(n,t)=>Ft(n,t,.5,1700,500,.35,"bandpass",.5),heal:(n,t)=>{[523,659,784,1047].forEach((e,i)=>wt(n,t+i*.06,.25,e,e,.18,"sine"))},spawn:(n,t)=>{wt(n,t,.3,300,900,.2,"triangle")},drum:(n,t)=>{wt(n,t,.22,120,42,1.1,"triangle"),Ft(n,t,.08,900,200,.5)},rise:(n,t)=>{wt(n,t,.85,180,1250,.2,"triangle"),Ft(n,t,.85,400,5200,.3,"bandpass",2)},burst:(n,t)=>{Ft(n,t,.45,4200,300,.9),wt(n,t,.3,130,40,1,"triangle"),[784,1047,1319,1568].forEach((e,i)=>wt(n,t+.04+i*.05,.4,e,e,.14,"triangle"))},card:(n,t)=>{Ft(n,t,.08,2400,1200,.3,"bandpass"),wt(n,t+.03,.2,587,587,.2,"triangle")},rare:(n,t)=>{[659,880,1109].forEach((e,i)=>wt(n,t+i*.07,.35,e,e,.24,"triangle"))},epic:(n,t)=>{wt(n,t,.4,90,35,1,"triangle"),[523,659,784,1047,1319,1568].forEach((e,i)=>wt(n,t+i*.07,.6,e,e,.22,"triangle")),Ft(n,t+.3,.7,9e3,6e3,.12,"highpass")},ui:(n,t)=>wt(n,t,.045,720,880,.16,"triangle"),back:(n,t)=>wt(n,t,.06,620,430,.16,"triangle"),buy:(n,t)=>{[988,1319].forEach((e,i)=>wt(n,t+i*.07,.28,e,e,.2,"square"))},sell:(n,t)=>{[1319,1568,2093].forEach((e,i)=>wt(n,t+i*.05,.2,e,e,.16,"square"))},no:(n,t)=>{wt(n,t,.12,210,160,.3,"square")},tick:(n,t)=>wt(n,t,.1,660,660,.28,"square"),go:(n,t)=>{wt(n,t,.45,990,990,.32,"square"),wt(n,t,.45,1485,1485,.16,"square")},win:(n,t)=>{[523,659,784,1047,784,1047].forEach((e,i)=>wt(n,t+i*.13,.4,e,e,.25,"triangle"))},lose:(n,t)=>{[440,415,370,330].forEach((e,i)=>wt(n,t+i*.18,.4,e,e*.98,.25,"triangle"))}};function nt(n,t=null,e=1){if(!ye||ye.state!=="running"||!Ws.sfx||!vm[n])return;let i=T2(t,e);i&&vm[n](i,ye.currentTime+.002)}var kc=null,Pn=0,Ln=0,A2=[[0,4,7,11,14],[9,12,16,19,21],[5,9,12,16,19],[7,11,14,17,19]],C2=[16,null,14,12,11,null,7,null,9,null,12,null,16,14,null,null,17,null,16,12,9,null,5,null,7,9,11,null,14,null,null,null];function to(n){if(!n){clearInterval(kc),kc=null;return}kc||!ye||(Ln=ye.currentTime+.1,Pn=0,kc=setInterval(()=>{if(!ye||ye.state!=="running"||!Ws.mus){Ln=ye?ye.currentTime+.1:0;return}for(;Ln<ye.currentTime+.35;){let t=A2[Math.floor(Pn/8)%4],e=r=>261.6*2**(r/12),i=Hc;wt(i,Ln,1.1,e(t[[0,2,1,3,2,4,3,1][Pn%8]]+12),e(t[[0,2,1,3,2,4,3,1][Pn%8]]+12),.1,"sine"),Pn%8===0&&wt(i,Ln,1.9,e(t[0]-24),e(t[0]-24),.3,"triangle"),Pn%8===4&&wt(i,Ln,.9,e(t[2]-24),e(t[2]-24),.2,"triangle");let s=C2[Pn%32];s!==null&&Math.floor(Pn/32)%3!==0&&(wt(i,Ln,1.3,e(s+12),e(s+12),.17,"triangle"),wt(i,Ln,.7,e(s+24),e(s+24),.05)),Pn%2===0&&Ft(i,Ln,.04,9e3,7e3,.05,"highpass"),Pn++,Ln+=.205}},120))}var se=Math.random,qs=(n,t,e)=>Math.min(e,Math.max(t,n)),Xs=150,R2=20.5,_m=1.62,od=new H,Nw=new Tt,eo=class{constructor(t,e){Object.assign(this,{game:t,name:e.name,me:!!e.me,look:e.look,items:e.items.map(i=>({it:i,s:ys(i),ammo:ys(i).mag||0})),life:0,stepD:0,kills:0,deaths:0,heads:0,dmgDone:0,streak:0,best:0,yaw:0,pitch:0,r:.34,h:1.72,eye:_m}),this.x=this.y=this.z=this.vx=this.vy=this.vz=0,this.wm=[],this.revive(),this.alive=!1,this.tint=new Tt(1,1,1),this.tt=se()}revive(){Object.assign(this,{hp:Xs,alive:!0,cur:0,prev:0,raise:0,reloadT:0,next:0,burst:0,ads:0,kick:0,swing:0,slideT:0,slideCd:0,crouch:0,jb:0,coy:0,freeze:0,slow:0,burn:0,burnBy:null,protect:1.6,throwT:0,utilCd:this.utilCd>0?this.utilCd:0,regen:0,dead:0,gone:0,flash:0,lastHurt:null,vx:0,vy:0,vz:0,ground:!1,bloom:0,stepD:0,fireLock:!1,hitters:new Map});for(let t of this.items)t.ammo=t.s.mag||0}get w(){return this.items[this.cur]}dir(t,e=0){let i=this.yaw,s=this.pitch;if(e){let a=se()*6.283,o=Math.sqrt(se())*e*.01745;i+=Math.cos(a)*o/Math.max(.3,Math.cos(s)),s+=Math.sin(a)*o}let r=Math.cos(s);return t.set(Math.sin(i)*r,Math.sin(s),Math.cos(i)*r)}rightOff(t,e,i,s){let r=Math.sin(this.yaw),a=Math.cos(this.yaw);return s.set(this.x-a*t+r*i*Math.cos(this.pitch),this.y+this.eye+e+Math.sin(this.pitch)*i,this.z+r*t+a*i*Math.cos(this.pitch))}};function ld(n){let t=n.s;return t.beam?[n.it.skin.g||"#6fe3ff",.032,.06]:t.tr==="arco"?[`hsl(${Math.floor(se()*360)},100%,60%)`,.022,.16]:[t.tr||(t.chain?n.it.skin.g||"#6fe3ff":"#ffd9a0"),t.scoped?.025:.012,t.scoped?.22:.06]}var ym={molotov:"#ff9a4a",palladineve:"#dff2ff",brina:"#bfe6ff",singolarita:"#a05cff",perla:"#8fd0ff",colibri:"#ffe27a",torta:"#fff1c4",petardi:"#ffb45a"};function cd(){return[0,1,2,3].map(n=>{let t=Object.keys(Lt).filter(r=>Lt[r].slot===n),e=bc(t),i=[0,0,0,1,1,2,3][Math.floor(se()*7)],s=fn(e,i);return n===0&&se()<.5&&e!=="lince"&&e!=="tuono"&&!Lt[e].proj&&Ur(e,"sight")&&(s.att.sight=se()<.5?"puntorosso":"olografico"),s})}var Gc=class{constructor(t){Object.assign(this,t),this.world=t.M.world,this.nav=t.M.nav,this.map=t.M.map,this.time=0,this.left=t.opt.time*60,this.phase="conto",this.cd=3.2,this.proj=[],this.zones=[],this.root=new De,t.scene.add(this.root),this.feed=[],this.fighters=[],this.bots=[],this.first=!0,this.size=typeof t.opt.mode=="number"?t.opt.mode:0,this.teams=this.size>0,this.winner=-1,this.net?this.netRoster():this.soloRoster(t),this.medkits=this.map.medkits.map(([s,r,a])=>({x:s,y:r,z:a,on:!0,t:0}));let e=ts([{name:"medikit",st:{a:"#e5383b",b:"#ffffff",c:"#fff",g:"#fff",pat:0,fin:"lucido"}}]),i=Lr();i.emissive.set("#5a1012");for(let s of this.medkits)s.o=new re(e,i),s.o.scale.setScalar(2.6),s.o.position.set(s.x,s.y+.7,s.z),this.root.add(s.o);this.own=[e,i]}soloRoster(t){this.me=new eo(this,{name:t.name,me:!0,look:t.look,items:t.items}),this.fighters.push(this.me);let e=[...dn].sort(()=>se()-.5),i=this.teams?this.size*2-1:t.opt.bots;this.me.team=0;for(let s=0;s<i;s++){let r=new eo(this,{name:e[s],look:un(Or()),items:cd()});r.isBot=!0,r.team=s<this.size-1?0:1,r.bot=new ja(r,this,t.opt.diff),this.fighters.push(r),this.bots.push(r)}}netRoster(){for(let t of this.net.roster){let e=t.owner===this.net.myName,i=e&&!t.isBot,s=new eo(this,{name:t.name,me:i,look:i?this.look:t.look,items:i?this.items:t.items});Object.assign(s,{nid:t.nid,owner:t.owner,team:t.team,isBot:t.isBot,remote:!e}),i&&(this.me=s),t.isBot&&e&&(s.bot=new ja(s,this,this.opt.diff),this.bots.push(s)),this.fighters.push(s)}}foe(t,e){return t!==e&&(!this.teams||t.team!==e.team)}score(t){return this.fighters.reduce((e,i)=>e+(i.team===t?i.kills:0),0)}*build(){for(let t of this.fighters)t.rig=new Qn(t.look),this.root.add(t.rig.root),t.rig.root.visible=!1,t.wm=t.items.map(e=>{let i=_s(e.it);return i.visible=!1,t.rig.root.add(i),i}),t.rig.mat.u.uFlashC.value.set("#ffffff"),yield;for(let t of this.fighters)t.remote||this.spawn(t,this.net?.spawnPoint(t,this.map.spawns))}smoked(t,e){for(let i of this.zones)if(i.k==="fumo"&&i.t>.5){let s=i.x-t.x,r=i.z-t.z,a=e.x-t.x,o=e.z-t.z,l=a*a+o*o||1,c=qs((s*a+r*o)/l,0,1),d=t.x+a*c-i.x,p=t.z+o*c-i.z;if(d*d+p*p<(i.r*.85)**2&&Math.abs(t.y-i.y)<5)return!0}return!1}spawn(t,e){let i=e,s=-1e9;if(!i)for(let r of this.map.spawns){let a=se()*6;for(let o of this.fighters)if(o!==t&&o.alive){let l=Math.hypot(o.x-r[0],o.z-r[2])+Math.abs(o.y-r[1]);if(!this.foe(t,o)){a-=Math.min(l,40)*.3+(l<2?40:0);continue}a+=Math.min(l,26)*.35-(l<9?40:0)-(l<32&&this.world.los({x:r[0],y:r[1]+1.5,z:r[2]},{x:o.x,y:o.y+1.5,z:o.z})?9:0)}a>s&&(s=a,i=r)}t.revive(),t.life++,t.x=i[0],t.z=i[2],t.y=this.world.ground(t.x,t.z,.3,i[1]+.6),t.yaw=Math.atan2(-t.x,-t.z),t.pitch=0,t.ground=!0,t.bot&&t.bot.reset(),t.rig&&(t.rig.root.visible=!t.me,t.rig.mat.u.uGone.value=0),this.first||(nt("spawn",t.me?null:t,.5),this.fx.burst({x:t.x,y:t.y+1,z:t.z},12,"#9be8ff",3,{size:.12,life:.5,glow:1.5}))}rayFighters(t,e,i,s,r,a,o=0){let l=r,c=null,d=!1;for(let p of this.fighters){if(p===a||!p.alive||a&&!this.foe(a,p))continue;let h=p.eye+.03,u=.19+o,f=p.x-t,x=p.z-i,m=p.y+h-e,g=f*s.x+m*s.y+x*s.z,y=f*f+m*m+x*x-g*g;if(y<u*u&&g>0){let b=g-Math.sqrt(u*u-y);b<l&&(l=Math.max(0,b),c=p,d=!0)}let M=s.x*s.x+s.z*s.z;if(M>1e-6){let b=f*s.x+x*s.z,A=.33+o,E=b*b-M*(f*f+x*x-A*A);if(E>0){let v=Math.max(0,(b-Math.sqrt(E))/M),T=e+s.y*v;b>0&&v<l&&T>p.y-.05&&T<p.y+h-.14&&(l=v,c=p,d=!1)}}}return this.hd=d,this.ht=l,c}shoot(t,e){let i=e.s,s=new H,r={x:t.x,y:t.y+t.eye,z:t.z},a=Math.hypot(t.vx,t.vz),o=i.spread[0]+(i.spread[1]-i.spread[0])*t.ads,l=o+t.bloom*(1-t.ads*.6)+(1-t.ads*.7)*(a*.09+(t.ground?0:1.2));t.bloom=Math.min(2.2,t.bloom+i.recoil*.22),t.kick=1,t.protect=0,e.ammo--;let c=t.rightOff(t.ads>.6&&t.me?0:.16,-.13,.75,new H);if(nt(i.silent?"silent":i.snd,t.me?null:t,t.me?.55:.75),i.beam||(this.fx.add(c.x,c.y,c.z,t.vx,0,t.vz,i.silent?.1:.3,.05,"#ffd27a",{glow:3}),i.silent||this.fx.flash(c,"#ffb45a",14,7,.06)),i.proj){t.dir(s,l),this.launch(t,i,c,s);return}let d=e.it.skin.g||"#6fe3ff",p=new Map,h=[];for(let u=0;u<i.pellets;u++){t.dir(s,l);let f=this.world.ray(r.x,r.y,r.z,s.x,s.y,s.z,140),x=this.world.nx,m=this.world.ny,g=this.world.nz,y=this.world.rs,M=this.rayFighters(r.x,r.y,r.z,s,f,t,t.me&&this.assist?.05:0),b=M?this.ht:f,A={x:r.x+s.x*b,y:r.y+s.y*b,z:r.z+s.z*b};if(i.beam&&b<2||this.fx.tracer(c.x,c.y,c.z,A.x,A.y,A.z,...ld(e)),h.push([A.x,A.y,A.z,M?1:y?2:0]),M){let E=b<=i.fall[0]?1:b>=i.fall[1]?i.fall[2]:1+(i.fall[2]-1)*(b-i.fall[0])/(i.fall[1]-i.fall[0]),v=p.get(M)||{d:0,head:!1,p:A};v.d+=i.dmg*E*(this.hd?i.head:1),v.head||=this.hd,p.set(M,v),this.fx.burst(A,i.pellets>1?2:4,this.hd?"#ffe27a":"#ff8f7a",2.4,{size:.06,life:.3,grav:6})}else y&&(i.beam?this.fx.burst(A,1,d,1.5,{size:.1,life:.2,glow:2}):this.fx.impact(A,{x,y:m,z:g},y.mat))}this.net?.shot(t,t.cur,h);for(let[u,f]of p)if(this.hurt(u,f.d,t,{head:f.head,w:e.it.w,p:f.p}),i.push&&this.affect(u,t,{vx:s.x*i.push,vz:s.z*i.push,vy:0,keep:1,slow:i.slow}),i.chain){this.affect(u,t,{slow:i.slow});let x=this.fighters.filter(m=>m!==u&&this.foe(t,m)&&m.alive&&Math.hypot(m.x-u.x,m.z-u.z)<5.5&&Math.abs(m.y-u.y)<3)[0];x&&(this.fx.tracer(u.x,u.y+1.1,u.z,x.x,x.y+1.1,x.z,d,.03,.18),this.hurt(x,f.d*.5,t,{w:e.it.w}),this.affect(x,t,{slow:i.slow}))}}launch(t,e,i,s){let r=e.proj,a=this.world.ray(t.x,t.y+t.eye,t.z,s.x,s.y,s.z,90),o=this.rayFighters(t.x,t.y+t.eye,t.z,s,a,t,.1),l=Math.max(3,o?this.ht:a),c=t.x+s.x*l-i.x,d=t.y+t.eye+s.y*l-i.y,p=t.z+s.z*l-i.z,h=Math.hypot(c,d,p),u={x:i.x,y:i.y,z:i.z,vx:c/h*r.speed,vy:d/h*r.speed+(r.grav?l/r.speed*r.grav*.5:0),vz:p/h*r.speed,g:r.grav,by:t,s:e,q:r,life:r.life||4,ric:r.ric,id:e.id};if(r.model){let f=t.items[t.cur],x=ts([{name:r.model,st:f.it.skin,p:r.off||[0,0,0]}]);u.o=new re(x,t.wm[t.cur].mat),this.root.add(u.o)}this.proj.push(u),this.net?.proj(t,t.cur,u)}toss(t){let e=t.items[3],i=e.s,s=i.thr,r=t.dir(new H),a=t.rightOff(.2,-.05,.4,new H),o=15.5;this.world.blocked(a.x,a.y-.1,a.z,.08,.2,0)&&a.set(t.x,t.y+t.eye,t.z);let l={x:a.x,y:a.y,z:a.z,vx:r.x*o+t.vx*.4,vy:r.y*o+3.6,vz:r.z*o+t.vz*.4,g:17,by:t,s:i,q:s,life:s.fuse||5,fuse:!!s.fuse,bounce:s.bounce,id:e.it.w,spin:9,lf:t.life};l.o=new re(ts([{name:e.it.w,st:e.it.skin}]),t.wm[3].mat),l.o.scale.setScalar(1.5),this.root.add(l.o),this.proj.push(l),this.net?.proj(t,3,l),nt("swish",t.me?null:t,.5)}shakeAt(t,e){if(this.on.shake){let i=Math.hypot(this.me.x-t.x,this.me.y-t.y,this.me.z-t.z);this.on.shake(qs(1.3-i/(e*3.2),0,1))}}popFx(t,e,i){let s=this.fx;t==="sega"?(nt("ting",e,.8),s.burst(e,12,["#ffe27a","#ffb45a","#ffffff"],5,{size:.07,life:.4,grav:9,glow:2})):t==="bolla"?(nt("pop",e,.8),s.burst(e,12,["#8fe8ff","#ff9ad2","#ffffff"],3.4,{size:.1,life:.45,grav:4}),s.add(e.x,e.y,e.z,0,0,0,.25,.22,"#c9f4ff",{t:4,grow:6})):t==="torta"?(nt("splat",e),s.burst(e,30,["#ffffff","#fff1dc","#ffc0d8","#d99a5a"],6,{size:.22,life:.9,grav:13,floor:this.world.ground(e.x,e.z,.1,e.y+.4)+.04}),s.burst(e,5,"#f02a2a",4,{size:.12,life:.9,grav:11}),s.add(e.x,e.y,e.z,0,0,0,.5,.3,"#fff1dc",{t:1,grow:i.r*4})):t==="buco"?(nt("boom",e),s.boom(e,i.r*.9,["#d8b8ff","#a05cff","#5a1fd0"]),this.shakeAt(e,i.r)):t==="piuma"?(nt("pop",e,.4),s.burst(e,7,["#2fc93a","#ffe01f","#ff8a1a","#38c8c0"],2.4,{t:2,size:.1,life:.7,grav:3,drag:2,spin:7})):t==="regalo"?(nt("boom",e,.8),nt("boing",e),s.boom(e,i.r*.7,["#fff1a8","#ff8a2b","#d8182c"]),s.burst(e,46,["#f02a2a","#ffe01f","#2fc93a","#1fb4f0","#ff7ad1","#ffffff"],8,{t:2,size:.13,life:1.5,grav:8,drag:.9,spin:8,up:4}),this.shakeAt(e,i.r)):t==="petardo"?(nt("crack",e,.9),s.burst(e,12,["#ffe27a","#ff8a2b","#ff5aa0"],5,{size:.11,life:.4,grav:7,glow:2.4}),s.flash(e,"#ffb45a",40,6,.12)):t==="perla"&&(nt("tele",e),s.burst(e,28,["#8fd0ff","#c9a0ff","#ffffff"],4,{size:.12,life:.7,drag:2.5,glow:2}),s.add(e.x,e.y,e.z,0,0,0,.3,.45,"#a08cff",{t:4,grow:6,glow:2}))}teleport(t,e){let i=this.nav,s=i.nearest(e.x,e.y,e.z);if(!(!t.alive||t.life!==e.lf||this.phase!=="gioco")){if(s<0||i.comp[s]!==i.main||Math.hypot(i.x[s]-e.x,i.z[s]-e.z)>3){t.utilCd=Math.min(t.utilCd,2);return}this.popFx("perla",{x:t.x,y:t.y+1,z:t.z}),Object.assign(t,{x:i.x[s],y:i.y[s],z:i.z[s],vx:0,vy:0,vz:0,ground:!0,slideT:0}),t.bot&&(t.bot.path=null)}}burstAt(t,e){let{q:i,by:s,s:r}=t,a={x:t.x,y:t.y,z:t.z};if(i.smoke>1){nt("smoke",a),this.zones.push({k:"fumo",x:t.x,y:t.y,z:t.z,r:i.r,life:i.smoke,t:0,by:s,e:0,ghost:t.ghost});return}if(i.hole){nt("void",a),this.fx.flash(a,"#a05cff",80,10,.4),this.zones.push({k:"buco",x:t.x,y:t.y,z:t.z,r:i.r,life:i.hole,t:0,by:s,e:0,P:t});return}if(i.fx?this.popFx(i.fx,a,i):i.ice?(nt("ice",a,.9),this.fx.burst(a,34,["#ffffff","#bfe6ff","#8fd0ff"],7,{t:3,size:.22,life:.9,grav:6,drag:2,spin:4}),this.fx.add(t.x,t.y+.2,t.z,0,0,0,.6,.4,"#cfeeff",{t:4,grow:i.r*5}),this.fx.flash(a,"#8fd0ff",60,10,.3)):i.fire?(nt("fire",a),nt("ice",a,.3),this.zones.push({k:"fuoco",x:t.x,y:this.world.ground(t.x,t.z,.1,t.y+.5),z:t.z,r:i.r,life:i.fire,t:0,by:s,e:0,w:t.id,ghost:t.ghost}),this.fx.flash(a,"#ff8a2b",90,10,.4)):i.flare?(nt("fire",a,.7),this.fx.burst(a,20,["#ffd27a","#ff6a2b"],5,{size:.16,life:.5,grav:6,glow:2}),this.fx.flash(a,"#ff7a2b",60,8,.3)):(nt("boom",a,i.r>3?1:.6),this.fx.boom(a,i.r),this.shakeAt(a,i.r)),i.split)for(let o=0;o<i.split;o++){let l=(o+se()*.6)/i.split*6.283,c=4+se()*3.5,d={x:t.x,y:t.y+.12,z:t.z,vx:Math.cos(l)*c,vy:4.5+se()*3,vz:Math.sin(l)*c,g:17,by:s,s:r,q:{r:1.9,splash:26,fx:"petardo"},life:.45+se()*.7,fuse:!0,bounce:.45,id:t.id,spin:14,ghost:t.ghost};d.o=new re(ts([{name:"petardo",st:s.items[3].it.skin}]),s.wm[3].mat),this.root.add(d.o),this.proj.push(d)}if(!t.ghost&&(i.tele&&this.teleport(s,t),!!i.r))for(let o of this.fighters){if(!o.alive||o.protect>0&&o!==s||o!==s&&!this.foe(s,o))continue;let l=o.x-t.x,c=o.y+.9-t.y,d=o.z-t.z,p=Math.max(0,Math.hypot(l,c,d)-.35);if(p>i.r||o===e||!this.world.los({x:t.x,y:t.y+.1,z:t.z},{x:o.x,y:o.y+1,z:o.z})&&!this.world.los({x:t.x,y:t.y+.1,z:t.z},{x:o.x,y:o.y+1.6,z:o.z}))continue;let h=1-(p/i.r)**1.4,u=Math.hypot(l,c,d)||1,f={w:t.id};if(i.ice&&(f.freeze=i.ice*(.5+.5*h)),i.slow&&o!==s&&(f.slow=i.slow),i.up)Object.assign(f,{vx:l/u*3*h,vz:d/u*3*h,vy:i.up*(.6+.4*h),keep:0});else if(i.splash>40&&!i.slow){let x=(o===s?13:8)*h;Object.assign(f,{vx:l/u*x,vz:d/u*x,vy:(c/u*.6+.5)*x,keep:.3})}i.burn&&o!==s&&(f.burn=i.burn),(f.freeze||f.slow||f.burn||f.vy!==void 0)&&this.affect(o,s,f),this.hurt(o,i.splash*h*(o===s?.35:1),s,{w:t.id})}}melee(t,e){let i=e.s,s=t.dir(new H),r={x:t.x,y:t.y+t.eye-.2,z:t.z},a=!1,o=this.fighters.filter(l=>this.foe(t,l)&&l.alive).map(l=>({t:l,dx:l.x-t.x,dy:l.y+1-r.y,dz:l.z-t.z})).map(l=>({...l,l:Math.hypot(l.dx,l.dy,l.dz)})).filter(l=>l.l<i.reach+.35&&(l.dx*s.x+l.dy*s.y+l.dz*s.z)/l.l>.55).sort((l,c)=>l.l-c.l);for(let l of i.aoe?o:o.slice(0,1)){let c=l.t;if(!this.world.los(r,{x:c.x,y:c.y+1,z:c.z}))continue;a=!0;let d=i.back&&Math.cos(c.yaw-t.yaw)>.5?i.back:1,p={w:e.it.w,freeze:i.ice,burn:i.burn,slow:i.slow};i.knock&&Object.assign(p,{vx:l.dx/l.l*i.knock,vz:l.dz/l.l*i.knock,vy:i.up||Math.abs(i.knock)*.42}),(i.knock||i.ice||i.burn||i.slow)&&this.affect(c,t,p),i.heal&&(t.hp=Math.min(Xs,t.hp+i.heal));let h={x:c.x-l.dx/l.l*.3,y:c.y+1.2,z:c.z-l.dz/l.l*.3};this.fx.burst(h,9,d>1?"#ffe27a":"#ff8f7a",4,{size:.08,life:.35,grav:7}),i.puff&&this.fx.burst(h,14,i.puff,3.6,{t:i.hearts?5:2,size:i.hearts?.2:.11,life:.8,grav:i.burn||i.hearts?-1.5:4,drag:2,spin:i.hearts?0:7,glow:i.burn?2:1.2}),this.hurt(c,i.dmg*d,t,{w:e.it.w,head:d>1,p:h})}if(a)nt(i.hit||"melee",t.me?null:t,.9),t.me&&this.on.shake?.(.18);else{let l=this.world.ray(r.x,r.y,r.z,s.x,s.y,s.z,i.reach);l<i.reach&&(nt("bounce",t.me?null:t,.7),this.fx.impact({x:r.x+s.x*l,y:r.y+s.y*l,z:r.z+s.z*l},{x:this.world.nx,y:this.world.ny,z:this.world.nz},this.world.rs?.mat))}}affect(t,e,i){t.remote?this.net.affect(t,e,i):this.apply(t,e,i)}apply(t,e,i){if(i.vy!==void 0&&(t.vx+=i.vx,t.vz+=i.vz,t.vy=Math.max(t.vy,t.vy*(i.keep||0)+i.vy),i.vy&&(t.ground=!1)),i.tx!==void 0){let s=i.tx-t.x,r=i.ty-t.y-.9,a=i.tz-t.z,o=Math.hypot(s,r,a)||1,l=Math.min(8,o*6);t.vx+=(s/o*l-t.vx)*.6,t.vz+=(a/o*l-t.vz)*.6,t.vy=Math.max(-2,r/o*l*.7+1.2),t.ground=!1}i.freeze&&(t.freeze=Math.max(t.freeze,i.freeze)),i.slow&&(t.slow=Math.max(t.slow,i.slow)),i.burn&&(t.burn=i.burn,t.burnBy=e,t.burnW=i.w)}hurt(t,e,i,s={}){if(!(!t.alive||t.protect>0&&i!==t||this.phase!=="gioco")&&!(i&&i!==t&&!this.foe(i,t))){if(i?.isBot&&!s.scaled&&(e*=t.isBot?.72:Oi[this.opt.diff].dmg),e=Math.max(1,Math.round(e)),t.remote){this.net.hit(t,i,e,s),i?.me&&(this.on.hit?.(e,s.head,t,s.p,!1),nt(s.head?"crit":"hit",null,.7));return}t.hp-=e,t.regen=0,t.flash=1,i&&i!==t&&(t.lastHurt={by:i,t:this.time},i.dmgDone+=Math.min(e,e+t.hp),this.net?.dmg(t,i,Math.min(e,e+t.hp)),t.hitters.set(i,this.time)),i?.me&&t!==i&&(this.on.hit?.(e,s.head,t,s.p,t.hp<=0),nt(s.head?"crit":"hit",null,.7)),t.me&&(this.on.hurt?.(e,i),nt("hurt",null,.6)),t.hp<=0&&this.kill(t,i,s)}}kill(t,e,i){t.remote||this.net?.die(t,e,i),t.alive=!1,t.deaths++,t.dead=.001,t.gone=0,t.streak=0,t.respawn=t.me?3.2:2.6+se()*1.4,t.killer=e&&e!==t?e:null;let s=t.killer&&t.killer.look.killfx||"coriandoli";if(this.fx.kill(s,t,t.look.style.torso.a),nt("die",t.me?null:t,.6),t.killer){let r=t.killer;if(r.kills++,r.streak++,r.best=Math.max(r.best,r.streak),i.head&&r.heads++,r.me&&(nt("kill",null,.8),i.w)){let a=r.items.find(o=>o.it.w===i.w);a&&(a.k=(a.k||0)+1)}}else t.kills=Math.max(0,t.kills-1);this.feed.push({a:t.killer?.name,b:t.name,w:i.w,h:i.head,me:t.me||!!t.killer?.me,t:this.time}),this.on.kill?.(t,t.killer,i),t.rig&&(t.rig.root.visible=!0,t.me&&this.place(t)),t.killer&&(this.teams?this.score(t.killer.team):t.killer.kills)>=this.opt.goal&&(!this.net||this.net.isHost)&&this.end()}end(){if(this.phase!=="fine"){if(this.phase="fine",this.net?.end(),this.teams){let t=this.score(0),e=this.score(1);this.winner=t>e?0:e>t?1:-1}this.rank=this.ranking(),this.on.end?.(this.rank)}}ranking(){return[...this.fighters].sort((t,e)=>e.kills-t.kills||t.deaths-e.deaths||e.dmgDone-t.dmgDone)}control(t,e,i){let s=t.w,r=s.s,a=t.throwT>0;t.freeze=Math.max(0,t.freeze-i),t.slow=Math.max(0,t.slow-i),t.protect=Math.max(0,t.protect-i),t.utilCd=Math.max(0,t.utilCd-i),t.slideCd-=i,t.kick=Math.max(0,t.kick-i*9),t.flash=Math.max(0,t.flash-i*7),t.bloom=Math.max(0,t.bloom-i*5),t.next-=i;let o=Math.sin(t.yaw),l=Math.cos(t.yaw),c=o*e.mz-l*e.mx,d=l*e.mz+o*e.mx,p=Math.hypot(c,d);p>1&&(c/=p,d/=p,p=1);let h=Math.hypot(t.vx,t.vz),u=6.9*r.mob*(1-t.ads*.38)*(t.freeze>0?.42:t.slow>0?.62:1);this.phase!=="gioco"&&(u=0),e.jump?t.jb=.13:t.jb-=i,t.coy=t.ground?.1:t.coy-i;let f=e.slide||t.slideT>0&&e.slideHold;if(e.slide&&t.slideT<=0&&t.slideCd<=0&&t.ground&&h>3&&this.phase==="gioco"){t.slideT=.85;let M=Math.max(h,10.8*(t.freeze>0?.5:1)),b=p>.1?[c/p,d/p]:[t.vx/h,t.vz/h];t.vx=b[0]*M,t.vz=b[1]*M,nt("slide",t.me?null:t,.5)}if(t.slideT>0){if(t.slideT-=i,t.ground){let M=Math.exp(-i*(t.ice?.5:1.7));t.vx=t.vx*M+c*i*5,t.vz=t.vz*M+d*i*5}(t.slideT<=0||Math.hypot(t.vx,t.vz)<3.4)&&(t.slideT=0,t.slideCd=.3)}else if(t.ground){let M=1-Math.exp(-i*(t.ice?1.6:13));t.vx+=(c*u-t.vx)*M,t.vz+=(d*u-t.vz)*M}else if(p>.05){let M=26*i;t.vx+=c*M,t.vz+=d*M;let b=Math.hypot(t.vx,t.vz),A=Math.max(u,h);b>A&&(t.vx*=A/b,t.vz*=A/b)}if(t.jb>0&&t.coy>0&&this.phase==="gioco"){if(t.vy=7.7*(r.jump||1),t.ground=!1,t.jb=0,t.coy=0,t.slideT>0){t.slideT=0,t.slideCd=.12;let M=Math.hypot(t.vx,t.vz);M>12&&(t.vx*=12/M,t.vz*=12/M)}nt("jump",t.me?null:t,.5)}t.vy-=R2*i,r.glide&&t.vy<-r.glide&&!a&&(t.vy=-r.glide);let x=!t.ground,m=t.vy,g=t.slideT>0||e.crouch&&t.ground;if(t.crouch+=((g||t.crouch>.3&&this.world.blocked(t.x,t.y,t.z,t.r*.9,1.72,.5)?1:0)-t.crouch)*(1-Math.exp(-i*16)),t.h=1.72-.6*t.crouch,t.eye=_m-.68*t.crouch,this.world.move(t,i),t.ground&&x&&m<-4&&(nt("land",t.me?null:t,qs(-m/16,.2,.9)),t.dip=qs(-m/20,.1,.7)),t.y<-4){t.hp=0,this.kill(t,t.lastHurt&&this.time-t.lastHurt.t<6?t.lastHurt.by:null,{});return}if(h=Math.hypot(t.vx,t.vz),t.ground&&t.slideT<=0&&h>2&&(t.stepD+=h*i,t.stepD>2.5&&(t.stepD=0,(t.me||Math.hypot(t.x-this.me.x,t.z-this.me.z)<22)&&nt(t.mat==="neve"?"snow":/legno|asse/.test(t.mat||"")?"wood":"step",t.me?null:t,t.me?.28:.75))),t.regen+=i,t.regen>5&&t.hp<Xs&&(t.hp=Math.min(Xs,t.hp+i*22)),t.burn>0){if(t.burn-=i,t.bt=(t.bt||0)+i,t.bt>.5&&(t.bt=0,this.hurt(t,5,t.burnBy,{w:t.burnW}),!t.alive))return;se()<i*26&&this.fx.add(t.x+(se()-.5)*.5,t.y+se()*1.5,t.z+(se()-.5)*.5,0,1.6,0,.24,.4,se()<.5?"#ffb347":"#ff6a2b",{glow:2})}if(e.slot>=0&&e.slot<3&&e.slot!==t.cur&&!a){t.prev=t.cur,t.cur=e.slot,t.raise=0,t.reloadT=0,t.swing=0,t.burst=0,t.next=.12,t.ads=0,nt("swap",t.me?null:t,.5);return}if(t.raise=Math.min(1,t.raise+i*5.5),this.phase!=="gioco")return;if(e.util&&t.utilCd<=0&&!a&&(t.throwT=.001,t.thrown=!1,t.reloadT=0,t.swing=0,t.ads=0),t.throwT>0){let M=t.items[3].s,b=M.self?M.self.time:.46;t.throwT+=i/b,!t.thrown&&t.throwT>(M.self?.85:.52)&&(t.thrown=!0,t.utilCd=M.cd,t.protect=0,M.self?.boost?(t.vy=M.self.boost,t.ground=!1,t.coy=0,nt("boing",t.me?null:t,.9),this.fx.burst({x:t.x,y:t.y+.1,z:t.z},16,"#e8e2d6",3,{t:1,size:.3,life:.5,a:.6,grow:.6})):M.self?(t.hp=Math.min(Xs,t.hp+M.self.heal),nt("heal",t.me?null:t,.7),this.fx.burst({x:t.x,y:t.y+1,z:t.z},12,"#7dffa0",2,{size:.12,life:.7,grav:-3})):this.toss(t)),t.throwT>=1&&(t.throwT=0,t.raise=0);return}let y=e.ads&&r.slot<2&&!t.reloadT?1:0;if(t.ads=qs(t.ads+(y?1:-1)*i/Math.max(.05,r.ads||.16),0,1),r.slot===2){t.swing>0?(t.swing+=i*r.rpm/60,!t.swung&&t.swing>.36&&(t.swung=!0,this.melee(t,s)),t.swing>=1&&(t.swing=0)):e.fire&&t.raise>.5&&(t.swing=.001,t.swung=!1,t.protect=0,nt(r.snd,t.me?null:t,.6),r.lunge&&p>.1&&(t.vx+=o*r.lunge*.7,t.vz+=l*r.lunge*.7));return}if(t.reloadT>0){let M=t.reloadT;t.reloadT+=i/r.reload,M<.3&&t.reloadT>=.3&&nt("reload1",t.me?null:t,.5),M<.74&&t.reloadT>=.74&&nt("reload2",t.me?null:t,.5),t.reloadT>=1&&(t.reloadT=0,s.ammo=r.mag);return}if(e.reload&&s.ammo<r.mag||s.ammo<=0&&t.next<=0){t.reloadT=.001,t.burst=0;return}t.raise<.7||(t.burst>0&&t.next<=0?(this.shoot(t,s),t.burst--,t.next=t.burst&&s.ammo>0?60/r.rpm:r.burstGap,s.ammo<=0&&(t.burst=0),t.me&&this.on.recoil?.(r)):e.fire&&t.next<=0&&(this.shoot(t,s),t.next=r.burst?60/r.rpm:60/r.rpm*(r.auto?1:1.04),r.burst&&(t.burst=r.burst-1),t.me&&this.on.recoil?.(r)))}tick(t,e){if(this.time+=t,this.phase==="conto"){if(!this.net||this.net.go){let s=Math.ceil(this.cd);this.cd-=t,Math.ceil(this.cd)!==s&&this.cd>0&&nt("tick",null,.5),this.cd<=0&&(this.phase="gioco",this.first=!1,nt("go",null,.5),this.on.go?.())}}else this.phase==="gioco"&&(this.left-=t,this.left<=0&&(this.left=0,(!this.net||this.net.isHost)&&this.end()));for(let s of this.fighters)s.remote?this.net.move(s,t):s.alive?this.control(s,s.bot?s.bot.update(t):e,t):this.phase==="gioco"&&s.respawn>0&&(s.respawn-=t,s.respawn<=0&&this.spawn(s));let i=this.fighters;for(let s=0;s<i.length;s++)for(let r=s+1;r<i.length;r++){let a=i[s],o=i[r];if(!a.alive||!o.alive||Math.abs(a.y-o.y)>1.6)continue;let l=o.x-a.x,c=o.z-a.z,d=Math.hypot(l,c);if(d<.62&&d>.001){let p=(.62-d)*6/d;a.vx-=l*p,a.vz-=c*p,o.vx+=l*p,o.vz+=c*p}}for(let s of this.medkits)if(s.on){s.o.rotation.y=this.time*1.6,s.o.position.y=s.y+.72+Math.sin(this.time*2.4+s.x)*.08;for(let r of i)if(!r.remote&&r.alive&&r.hp<Xs-1&&Math.hypot(r.x-s.x,r.z-s.z)<.95&&Math.abs(r.y-s.y)<1.4){s.on=!1,s.t=16,s.o.visible=!1,r.hp=Math.min(Xs,r.hp+70),r.burn=0,this.net?.med(this.medkits.indexOf(s)),nt("heal",r.me?null:r,.7),r.me&&this.on.heal?.();break}}else(s.t-=t)<=0&&(s.on=!0,s.o.visible=!0);this.projectiles(t),this.areas(t),this.net?.update(t)}projectiles(t){let e=[];for(let i of this.proj){if(i.life-=t,i.vy-=i.g*t,i.q.drag){let u=Math.exp(-i.q.drag*t);i.vx*=u,i.vy*=u,i.vz*=u}i.q.home&&this.seek(i,t);let s=Math.hypot(i.vx,i.vy,i.vz)||.001,r=od.set(i.vx/s,i.vy/s,i.vz/s),a=s*t,o=!1,l=this.world.ray(i.x,i.y,i.z,r.x,r.y,r.z,a+.05),c=this.world.nx,d=this.world.ny,p=this.world.nz,h=this.rayFighters(i.x,i.y,i.z,r,Math.min(l,a),i.by,.12);if(h&&!i.fuse){let u=this.hd;i.x+=r.x*this.ht,i.y+=r.y*this.ht,i.z+=r.z*this.ht,i.ghost||(i.s.dmg&&this.hurt(h,i.s.dmg*(u?i.s.head:1),i.by,{w:i.id,head:u}),i.q.burn&&this.affect(h,i.by,{burn:i.q.burn,w:i.id})),this.burstAt(i),o=!0}else if(l<a+.04)if(i.x+=r.x*(l-.04),i.y+=r.y*(l-.04),i.z+=r.z*(l-.04),i.ric>0){let u=2*(i.vx*c+i.vy*d+i.vz*p);i.vx-=u*c,i.vy-=u*d,i.vz-=u*p,i.ric--,nt("ting",i,.7),this.fx.burst(i,6,"#ffd59a",3,{size:.06,life:.3,grav:8,glow:2})}else if(i.bounce){let u=i.vx*c+i.vy*d+i.vz*p,f=i.bounce;i.vx=(i.vx-2*u*c)*(d>.5?.7:f+.2),i.vz=(i.vz-2*u*p)*(d>.5?.7:f+.2),i.vy=(i.vy-2*u*d)*f,i.spin*=.6,Math.abs(u)>2&&nt("bounce",i,.7)}else this.burstAt(i),o=!0;else i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t;if(!o&&i.life<=0&&(this.burstAt(i),o=!0),i.y<-3&&(o=!0),i.q.smoke===1||i.q.flare)for(let u=0;u<2;u++)this.fx.add(i.x,i.y,i.z,se()-.5,se()-.5,se()-.5,i.q.flare?.22:.2,i.q.flare?.3:.55,i.q.flare?"#ff9a4a":u?"#ffb45a":"#8a8580",{t:i.q.flare||u?0:1,grow:.6,glow:i.q.flare||u?2:1,a:.7});ym[i.id]&&this.fx.add(i.x,i.y,i.z,0,.4,0,.14,.3,ym[i.id],{glow:1.5}),i.o&&(i.o.position.set(i.x,i.y,i.z),i.spin?(i.o.rotation.x+=i.spin*t,i.o.rotation.z+=i.spin*.6*t):(i.o.lookAt(i.x+i.vx,i.y+i.vy,i.z+i.vz),i.q.spin&&i.o.rotateY(i.sp=(i.sp||0)+t*26))),o?i.o&&(this.root.remove(i.o),i.o.geometry.dispose()):e.push(i)}this.proj=e}seek(t,e){let i=Math.hypot(t.vx,t.vy,t.vz)||1,s=t.vx/i,r=t.vy/i,a=t.vz/i;if((t.nt=(t.nt||0)-e)<=0){t.nt=.08,t.t=null;let g=.6;for(let y of this.fighters){if(!y.alive||y.protect>0||!this.foe(t.by,y))continue;let M=y.x-t.x,b=y.y+1.1-t.y,A=y.z-t.z,E=Math.hypot(M,b,A)||1,v=(M*s+b*r+A*a)/E;E<28&&v>g&&this.world.los(t,{x:y.x,y:y.y+1.1,z:y.z})&&(g=v,t.t=y)}}let o=t.t;if(!o?.alive)return;let l=o.x-t.x,c=o.y+1.1-t.y,d=o.z-t.z,p=Math.hypot(l,c,d)||1,h=Math.min(1,t.q.home*e),u=s+(l/p-s)*h,f=r+(c/p-r)*h,x=a+(d/p-a)*h,m=Math.hypot(u,f,x)||1;t.vx=u/m*i,t.vy=f/m*i,t.vz=x/m*i}hole(t,e){if(e)for(let i=0;i<2;i++){let s=se()*6.28,r=t.r*(.35+se()*.5),a=Math.cos(s),o=Math.sin(s),l=2.6;this.fx.add(t.x+a*r,t.y+(se()-.5)*1.2,t.z+o*r,-a*r*l-o*4,0,-o*r*l+a*4,.13,.34,i?"#c9a0ff":"#7a3cf0",{glow:2})}if(t.e<=0&&(t.e=.1,e&&(this.fx.add(t.x,t.y,t.z,0,0,0,1,.16,"#05020c",{t:1,a:1}),this.fx.add(t.x,t.y,t.z,0,0,0,1.5,.16,"#a05cff",{t:4,glow:2})),!t.P.ghost))for(let i of this.fighters)i.alive&&i.protect<=0&&this.foe(t.by,i)&&Math.hypot(i.x-t.x,i.y+.9-t.y,i.z-t.z)<t.r+1&&this.world.los(t,{x:i.x,y:i.y+1,z:i.z})&&this.affect(i,t.by,{tx:t.x,ty:t.y,tz:t.z});t.t>=t.life&&this.burstAt({...t.P,q:{...t.P.q,hole:0}})}areas(t){this.zones=this.zones.filter(e=>{e.t+=t,e.e-=t;let i=Math.hypot(e.x-this.me.x,e.z-this.me.z)<45;if(e.k==="fumo"){if(e.e<=0&&i){e.e=.045;let s=se()*6.28,r=Math.sqrt(se())*e.r*Math.min(1,e.t*1.6),a=se();this.fx.add(e.x+Math.cos(s)*r,e.y+.3+a*2.6,e.z+Math.sin(s)*r,0,.15,0,2.4,1.7,a>.5?"#d3d7da":"#aeb5ba",{t:1,a:.9,grow:.5})}}else if(e.k==="buco")this.hole(e,i);else{if(e.e<=0&&(e.e=.03,i)){let s=se()*6.28,r=Math.sqrt(se())*e.r;this.fx.add(e.x+Math.cos(s)*r,e.y+.15,e.z+Math.sin(s)*r,0,1.8+se(),0,.34,.55,["#ffcf4a","#ff8a2b","#ff5a1f"][Math.floor(se()*3)],{glow:2,grow:-.3})}if(e.d=(e.d||0)+t,e.d>.4&&(e.d=0,se()<.4&&nt("fire",e,.35),!e.ghost))for(let s of this.fighters)s.alive&&Math.hypot(s.x-e.x,s.z-e.z)<e.r+.2&&Math.abs(s.y-e.y)<1.4&&this.hurt(s,s===e.by?5:13,e.by,{w:e.w})}return e.t<e.life})}place(t){t.rig.root.position.set(t.x,t.y,t.z),t.rig.root.rotation.y=t.yaw}animate(t,e,i){this.fr=(this.fr||0)+1;let s=[];this.fighters.forEach((r,a)=>{if(!r.rig)return;let o=r.rig.mat.u;if(!r.alive){r.dead>0&&r.dead<1&&(r.dead=Math.min(1,r.dead+t*2.4)),r.gone+=t,r.flash=Math.max(0,r.flash-t*7),r.freeze=0;let y=qs((r.gone-.75)/.8,0,1);o.uGone.value=y,y>=1&&(r.rig.root.visible=!1)}if(r.me&&r.alive){r.rig.root.visible=!1;return}if(!r.rig.root.visible)return;let l=r.rig.root.position;this.place(r),r.alive&&s.push(r);let c=Math.hypot(r.x-e.x,r.z-e.z);od.set(r.x,r.y+1,r.z);let d=!i||i.intersectsSphere({center:od,radius:1.6});if(!d&&(this.fr+a)%6)return;r.adt=0;let p=Math.sin(r.yaw),h=Math.cos(r.yaw),u=r.throwT>0?3:r.cur;r.wm.forEach((y,M)=>{M!==u&&(y.visible=!1)});let f=r.wm[u],x=r.throwT>0?r.throwT:r.swing,m=(r.yaw-(r.ly??r.yaw))/Math.max(t,.001);r.ly=r.yaw,r.rig.update({vx:r.vx*h-r.vz*p,vz:r.vx*p+r.vz*h,vy:r.vy,ground:r.ground,slide:r.crouch>.5,pitch:r.pitch,W:f.W,weapon:f,kick:r.kick,swing:x,reload:r.reloadT,raise:r.raise,dead:r.dead,turn:qs(m,-6,6),emote:this.phase==="fine"&&r.alive&&(this.teams?r.team===this.winner:r===this.rank?.[0])?"vittoria":null},d?t:t*6),f.mag&&f.W.mag&&(f.mag.visible=!(r.reloadT>.28&&r.reloadT<.72)),r.tt-=t,r.tt<=0&&(r.tt=.22+se()*.1,Nr(this.M,r.x,r.y+1.1,r.z,r.tint)),o.uTint.value.lerp(r.tint,1-Math.exp(-t*7)),f.mat.u.uTint.value.copy(o.uTint.value),o.uFlash.value=r.flash*.5+(r.protect>0&&r.alive?.18+.12*Math.sin(this.time*14):0),o.uIce.value=r.freeze>0?Math.min(1,r.freeze*2):0,f.mat.u.uGone.value=o.uGone.value;let g=r.look.aura;r.alive&&g&&g!=="no"&&c<28&&hd(this.fx,g,r,r.look.auraCol,t)}),this.fx.shadows([...s,...this.medkits.filter(r=>r.on&&Math.hypot(r.x-e.x,r.z-e.z)<25)],this.world)}dispose(){this.fighters.forEach(t=>{t.rig?.dispose(),t.wm.forEach(e=>e.dispose())}),this.proj.forEach(t=>t.o?.geometry.dispose()),this.own.forEach(t=>t.dispose()),this.scene.remove(this.root)}};function hd(n,t,e,i,s){if(se()>s*20)return;let r=se()*6.28,a=.35+se()*.25,o=e.x+Math.cos(r)*a,l=e.z+Math.sin(r)*a,c=e.y;t==="neve"?n.add(o,c+1.9,l,0,-.7,0,.08,1.6,"#ffffff",{t:3,spin:2}):t==="scintille"?n.add(o,c+.1+se()*1.7,l,0,.5,0,.07,.6,i,{glow:3}):t==="fuoco"?n.add(o,c+.1,l,0,1.9,0,.22,.6,se()<.5?"#ffb347":"#ff5a1f",{glow:2,grow:-.25}):t==="stelle"?n.add(o,c+se()*1.8,l,0,.2,0,.13,.9,i,{t:3,spin:3,glow:1.6}):n.add(o,c+.1,l,0,.8,0,.26,1,"#8dff4a",{t:1,a:.35,grow:.2})}var Be=(n,t,e)=>new H(n,t,e),es=new Fi(0,0,0,"YXZ"),$s=new Je,I2=new Je,io=(n,t,e)=>n+(t-n)*e,Wc=n=>n*n*(3-2*n),no=class{constructor(t,e){this.scene=new on,this.cam=new Xe(56,1,.02,6),this.rig=new Qn(t,!0);let i=new qn("#dfe8ff","#6a5a50",1.6),s=new Xn("#fff2dc",2);s.position.set(.6,1,.5),this.scene.add(i,s),this.root=new De,this.root.rotation.y=Math.PI,this.scene.add(this.root),this.root.add(this.rig.root),this.w=e.map(r=>{let a=_s(r.it,.0045);return a.visible=!1,this.root.add(a),a}),this.sx=this.sy=0,this.ph=0,this.k=0,this.kr=0,this.dip=0,this.idx=0,this.fl=new re(new Ui(1,1),new Ke({transparent:!0,depthWrite:!1,blending:Ds,uniforms:{a:{value:0},r:{value:0},c:{value:new Tt("#ffc46a")}},vertexShader:"varying vec2 u; void main(){ u=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float a,r; uniform vec3 c; void main(){ float l=length(u)*2., t=atan(u.x,u.y); float k=smoothstep(1.,0.,l/(.45+.55*pow(abs(cos(t*2.5+r)),3.))); gl_FragColor=vec4(mix(c,vec3(1.),k*k)*k*2.,k*a); }"})),this.fl.renderOrder=9,this.root.add(this.fl),this.fl.rotation.y=Math.PI}update(t,e,i,s){let r=t.throwT>0?3:t.cur,a=this.w[r],o=a.W,l=this.rig,c=l.id;this.w.forEach((C,D)=>C.visible=D===r),this.t=(this.t||0)+e;let d=Math.hypot(t.vx,t.vz),p=t.ground&&t.slideT<=0?Math.min(1,d/6):0,h=Wc(t.ads),u=t.crouch;this.ph+=d*e*1.55,this.sx=io(this.sx,ks.clamp(i.x*1.3,-.09,.09),1-Math.exp(-e*11)),this.sy=io(this.sy,ks.clamp(i.y*1.3,-.07,.07),1-Math.exp(-e*11)),this.mvs=io(this.mvs||0,p,1-Math.exp(-e*9)),this.air=io(this.air||0,t.ground?0:ks.clamp(-t.vy*.012,-.06,.06),1-Math.exp(-e*8)),t.dip&&(this.dip=t.dip,t.dip=0),this.dip*=Math.exp(-e*9),t.kick>=.99&&(this.kr=P2()*.6-.3),this.k=io(this.k,t.kick,1-Math.exp(-e*40));let f=this.k*Math.min(1.4,.35+(t.w.s.recoil||0)*.35),x=1-h*.85,m,g=new Je;if(o.melee){let C=t.swing,D=t.items[2].s.big?1-Wc(Math.min(1,Math.min(C,1-C)*8)):0;if(m=Be(-.19,-.17-.05*D,.36+.1*D),es.set(.5,.12,.1),g.setFromEuler(es),C>0){let O=Be(0,0,0);id(o,C,O,g),m.add(O.multiply(Be(1.15,.75,.7)))}D>0&&($s.setFromEuler(es.set(.62,-.62,-.42)),t.items[2].s.big>1&&$s.multiply(I2.setFromEuler(es.set(0,1.25,0))),g.slerp($s,D))}else if(o.util){m=Be(-.18,-.16,.36);let C=t.throwT;t.items[3].s.self?m.lerp(Be(-.02,-.12,.3),Wc(Math.min(1,C*2.5))):(m.y+=Math.sin(Math.min(1,C*1.1)*3.1)*.14,m.z+=C<.5?-.22*C:(C-.5)*.7,g.setFromEuler(es.set(C<.5?-C:C,0,0)),t.thrown&&(a.visible=!1))}else{let C=o.pistol?Be(-.115,-.165,.48):o.shoulder?Be(-.19,-.22,.36):o.short?Be(-.13,-.185,.46):Be(-.145,-.195,.45),D=o.pistol?.34:o.scope?.17+-o.sz+.1:.3;m=C.lerp(Be(0,-o.sight,D),h),g.setFromEuler(es.set(0,.035*(1-h),0))}let y=this.mvs*x;m.x+=Math.sin(this.ph)*.011*y+this.sx*.35*x,m.y+=-Math.abs(Math.cos(this.ph))*.011*y+Math.sin(this.t*1.6)*.0025*x-this.sy*.3*x+this.air*x-this.dip*.1*x,m.z-=f*.055*(1-h*.4),m.y+=f*.004,g.multiply($s.setFromEuler(es.set(-f*.075*(1-h*.7)+this.sy*x,this.sx*x+this.kr*f*.03,Math.sin(this.ph)*.012*y+this.sx*.8*x+u*-.16*x))),u&&(m.x+=.02*u*x,m.y+=.015*u*x);let M=1-Wc(t.throwT>0?Math.min(1,t.throwT*6):t.raise);if(M>0&&(m.y-=M*.24,g.multiply($s.setFromEuler(es.set(M*.8,0,M*.3)))),t.reloadT>0){let C=Math.sin(Math.min(1,Math.max(0,t.reloadT))*Math.PI),D=Math.min(1,C*2);m.add(Be(.02*D,-.012*D,-.02*D)),g.multiply($s.setFromEuler(es.set(-.3*D,.1*D,.42*D))),t.reloadT>.7&&t.reloadT<.82&&(m.y+=.012*Math.sin((t.reloadT-.7)/.12*3.14))}if(a.position.copy(m),a.quaternion.copy(g),a.fold=o.melee||o.util?0:h,a.mag&&(a.mag.visible=!(t.reloadT>.28&&t.reloadT<.55)&&!(a.W.mag&&t.w.s.loaded&&t.w.ammo<=0)),a.mov){let C=t.w.s.mov;a.mov.position.z=C==="slide"?-Math.max(0,t.kick)*.045:C==="pump"?-.1*Math.max(0,Math.sin(ks.clamp((.62-t.next)/.4,0,1)*3.14))*(t.next>0?1:0):C==="bolt"?-.07*Math.max(0,Math.sin(ks.clamp((1-t.next)/.6,0,1)*3.14))*(t.next>0?1:0):0}let b=Be(0,-.38-.08*h,.2-.08*h),A=l.P,E=A[c.chest];for(let C=0;C<l.bones.length;C++)l.wq[C].identity(),l.wp[C].copy(A[C]).sub(E).add(b);l.place(c.uarmL),l.place(c.uarmR);let v=t.reloadT>0&&o.mag&&!o.melee,T={W:o,reload:t.reloadT};l.holdWeapon(m,g,o,v?l.magHand(T):1)||(v?l.reloadHand(T,{p:m,q:g,a:$s.identity().clone()}):o.melee?(l.limb("uarmL","farmL","handL",Be(.24,-.3+Math.sin(this.ph)*.02*y,.26),Be(.6,-.8,-.2),l.L.ua,l.L.fa,bm(l)),l.wq[c.handL].copy(l.wq[c.farmL])):(l.limb("uarmL","farmL","handL",Be(.25,-.55,.1),Be(.6,-.8,-.2),l.L.ua,l.L.fa,bm(l)),l.wq[c.handL].copy(l.wq[c.farmL]))),l.flush(),l.mat.u.uTint.value.lerp(s,1-Math.exp(-e*7)),a.mat.u.uTint.value.copy(l.mat.u.uTint.value),l.mat.u.uIce.value=t.freeze>0?.8:0;let L=t.kick>.72&&!o.melee&&!o.util&&!t.w.s.beam&&!t.w.s.silent;if(this.fl.visible=L,L){let C=Be(...o.muzzle).applyQuaternion(g).add(m),D=(o.pistol?.15:.2)*(t.w.s.pellets>1?1.6:1)*(1-h*.35);this.fl.position.copy(C),this.fl.scale.setScalar(D),this.fl.material.uniforms.a.value=1,this.fl.material.uniforms.r.value=this.kr*20}}dispose(){this.rig.dispose(),this.w.forEach(t=>t.dispose())}},P2=Math.random,ud;function bm(){if(!ud){let n=Be(.7071,-.7071,0),t=Be(0,0,0).crossVectors(n,Be(0,0,1)),e=Be(0,0,0).crossVectors(n,t).normalize(),i=Be(0,0,0).crossVectors(e,n).normalize();ud=new Je().setFromRotationMatrix(new Yt().makeBasis(n,i,e)).invert()}return ud}var qc=n=>document.querySelector(n),Xc=class{constructor(t){this.i={mx:0,mz:0,jump:!1,slide:!1,slideHold:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1,crouch:!1},this.look={x:0,y:0},this.on=!1,this.touch=matchMedia("(pointer:coarse)").matches,this.k={},this.P=new Map,this.adsT=!1,this.mf=!1,this.tf=0,this.jo=null,this.cv=t,this.onPause=()=>{},this.onTab=()=>{};let e=qc("#hud");e.addEventListener("pointerdown",i=>this.down(i)),addEventListener("pointermove",i=>this.move(i));for(let i of["pointerup","pointercancel"])addEventListener(i,s=>this.up(s));e.addEventListener("contextmenu",i=>i.preventDefault()),addEventListener("keydown",i=>{if(!this.on||i.repeat)return;let s=i.code;this.k[s]=!0,s==="Space"&&(this.i.jump=!0,i.preventDefault()),(s==="ShiftLeft"||s==="KeyC"||s==="ControlLeft")&&(this.i.slide=!0),s==="KeyR"&&(this.i.reload=!0),(s==="KeyG"||s==="KeyQ"||s==="Digit4")&&(this.i.util=!0),/^Digit[123]$/.test(s)&&(this.i.slot=+s[5]-1),s==="KeyF"&&(this.i.slot=2),s==="Tab"&&(i.preventDefault(),this.onTab(!0)),(s==="Escape"||s==="KeyP")&&this.onPause()}),addEventListener("keyup",i=>{this.k[i.code]=!1,i.code==="Tab"&&this.onTab(!1)}),addEventListener("blur",()=>{this.k={}}),addEventListener("wheel",i=>{this.on&&document.pointerLockElement&&(this.whl=Math.sign(i.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.on&&!this.touch&&this.onPause()}),document.addEventListener("mousemove",i=>{this.on&&document.pointerLockElement&&(this.look.x+=i.movementX*.0022,this.look.y+=i.movementY*.0022)}),document.addEventListener("mousedown",i=>{!this.on||!document.pointerLockElement||(i.button===0&&(this.mf=!0),i.button===2&&(this.mads=!0))}),document.addEventListener("mouseup",i=>{i.button===0&&(this.mf=!1),i.button===2&&(this.mads=!1)})}lock(){if(!this.touch)try{document.body.requestPointerLock()?.catch?.(()=>{})}catch{}}start(){this.on=!0,this.clear(),this.lock()}stop(){this.on=!1,this.clear(),document.pointerLockElement&&document.exitPointerLock()}clear(){this.P.clear(),this.k={},this.tf=0,this.mf=this.mads=this.adsT=!1,this.slH=!1,this.joy(null),this.look.x=this.look.y=0,Object.assign(this.i,{mx:0,mz:0,jump:!1,slide:!1,fire:!1,ads:!1,reload:!1,util:!1,slot:-1}),document.querySelectorAll(".tb.on").forEach(t=>t.classList.remove("on"))}joy(t){this.jo=t;let e=qc("#joy");e.classList.toggle("act",!!t),t?(e.style.left=t.ox+"px",e.style.top=t.oy+"px"):(e.style.left=e.style.top="",qc("#knob").style.transform="")}down(t){if(!this.on)return;if(t.pointerType==="mouse"){if(!document.pointerLockElement&&!this.touch&&!t.target.closest("[data-hud]")&&this.lock(),!this.touch)return}else this.touch||(this.touch=!0,document.body.classList.add("touch"));t.preventDefault();let e=t.target.closest("[data-b]"),i={x:t.clientX,y:t.clientY,k:"look"};if(e){let s=e.dataset.b;i.b=e,e.classList.add("on"),s==="fire"?(i.k="fire",this.tf++):s==="ads"?(this.adsT=!this.adsT,i.k="look"):s==="jump"?this.i.jump=!0:s==="slide"?(this.i.slide=!0,this.slH=!0,i.k="slide"):s==="reload"?this.i.reload=!0:s==="util"?this.i.util=!0:s[0]==="s"&&(this.i.slot=+s[1]),V.set.vib&&navigator.vibrate?.(8)}else if((V.set.left?t.clientX>innerWidth*.58:t.clientX<innerWidth*.42)&&!this.jo){i.k="joy";let r=62*V.set.btn;i.ox=Math.max(r,Math.min(innerWidth-r,t.clientX)),i.oy=Math.max(r,Math.min(innerHeight-r,t.clientY)),this.joy(i)}this.P.set(t.pointerId,i)}move(t){let e=this.P.get(t.pointerId);if(!e)return;let i=t.clientX-e.x,s=t.clientY-e.y;if(e.k==="joy"){let r=52*V.set.btn,a=t.clientX-e.ox,o=t.clientY-e.oy,l=Math.hypot(a,o);l>r*1.5&&(e.ox+=a*(1-r*1.5/l),e.oy+=o*(1-r*1.5/l),this.joy(e),a=t.clientX-e.ox,o=t.clientY-e.oy,l=Math.hypot(a,o));let c=l<7?0:Math.min(1,l/(r*.72))/(l||1);this.i.mx=a*c,this.i.mz=-o*c;let d=Math.min(1,r/(l||1));qc("#knob").style.transform=`translate(${a*d}px,${o*d}px)`}else{let r=1.9/Math.min(innerHeight,520),a=Math.hypot(i,s),o=1+Math.min(.7,a*.014);this.look.x+=i*r*o,this.look.y+=s*r*o*.85}e.x=t.clientX,e.y=t.clientY}up(t){let e=this.P.get(t.pointerId);e&&(this.P.delete(t.pointerId),e.b?.classList.remove("on"),e.k==="joy"&&(this.joy(null),this.i.mx=this.i.mz=0),e.k==="fire"&&(this.tf=Math.max(0,this.tf-1)),e.k==="slide"&&(this.slH=!1))}poll(t){let e=this.i,i=this.k;if(!this.touch||i.KeyW||i.KeyA||i.KeyS||i.KeyD){let s=(i.KeyD||i.ArrowRight?1:0)-(i.KeyA||i.ArrowLeft?1:0),r=(i.KeyW||i.ArrowUp?1:0)-(i.KeyS||i.ArrowDown?1:0),a=Math.hypot(s,r)||1;this.jo||(e.mx=s/a,e.mz=r/a)}return e.fire=this.mf||this.tf>0,e.ads=this.mads||this.adsT,e.slideHold=this.slH||i.ShiftLeft||i.KeyC||i.ControlLeft||!1,e.crouch=!!e.slideHold,this.whl&&(e.slot=(t.cur+this.whl+3)%3,this.whl=0),t.reloadT>0&&this.touch&&this.adsT,e}done(){let t=this.i;t.jump=t.slide=t.reload=t.util=!1,t.slot=-1}};var He=(n=0,t=0,e=0)=>new H(n,t,e),dd=(n,t,e)=>n+(t-n)*e,Hr={borgo:{p:[0,0,8],yaw:0},porto:{p:[-20,3.5,-22.4],yaw:4.712},caserma:{p:[-5,0,-8],yaw:.5},rocca:{p:[0,0,12.4],yaw:0},serra:{p:[0,.05,5],yaw:0},villa:{p:[0,.05,0],yaw:0},fabbrica:{p:[0,3.2,0],yaw:1.571},arena:{p:[0,0,10],yaw:0},lido:{p:[0,0,6],yaw:0}};function pd(n,t){let e=r=>t.wp[t.id[r]],i=e("head"),s=t.S?.[t.id.head]?.[0]||1;switch(n){case"head":case"ears":case"eyes":case"brows":case"mouth":case"beard":case"face":case"volto":return[He(0,i.y+.135*s,i.z),.56*s,n==="ears"?.6:.3];case"hair":return[He(0,i.y+.165*s,i.z),.8*s,.55];case"hat":return[He(0,i.y+.21*s,i.z),.86*s,.4];case"torso":return[He(0,e("chest").y,0),1,.35];case"shoulders":return[He(0,e("chest").y+.1,0),.95,.4];case"legs":return[He(0,e("hips").y*.56,0),1.18,.35];case"shoes":return[He(0,.12,.04),.56,.6];case"gloves":return[e("handL").clone().add(He(0,-.05,0)),.42,.7];case"back":return[He(0,e("chest").y,-.1),1.5,2.6];case"tail":return[He(0,e("hips").y-.1,-.2),1.25,2.4];default:return[He(0,i.y*.585,0),i.y*1.62,.25]}}var $c=class{constructor(t){this.app=t,this.root=new De,this.spin=.25,this.ts=.25,this.cT=He(0,.9,0),this.cS=2.3,this.slot="",this.mode="char",this.off=0,this.emT=0}look(t=V.look){let e=un(t);this.rig?this.rig.set(e):(this.rig=new Qn(e),this.root.add(this.rig.root)),this.L=t}hold(t=!0){this.w&&(this.rig.root.remove(this.w),this.w.dispose(),this.w=null),t&&(this.w=_s(kr()[0],.003),this.rig.root.add(this.w))}weapon(t){if(this.g&&(this.root.remove(this.gp),this.g.dispose(),this.g=null),!t){this.mode="char";return}this.mode="gun",this.g=_s(t,.0045);let e=new wi().setFromObject(this.g),i=e.getCenter(He()),s=e.getSize(He());this.g.position.copy(i).negate(),this.gp=new De,this.gp.add(this.g),this.root.add(this.gp),this.tall=s.y>s.z*1.5,this.len=this.tall?s.y*.85:s.z,this.gs=Math.max(this.tall?s.y:s.z,(this.tall?s.z:s.y)*1.6,.3)*.8,this.tall&&(this.g.parent.rotation.order="YXZ")}focus(t){if(this.slot=t,this.rig){let e=pd(t,this.rig);this.ts=this.spin+Math.atan2(Math.sin(e[2]-this.spin),Math.cos(e[2]-this.spin))}}emote(t){this.em=t,this.emT=4.5}update(t,e,i,s){let r=Hr[i.id],a=this.rig;if(this.root.position.set(...r.p),this.root.rotation.y=r.yaw,this.spin=dd(this.spin,this.ts,1-Math.exp(-t*9)),this.emT-=t,a.root.visible=this.mode==="char",this.gp&&(this.gp.visible=this.mode==="gun"),this.tn||=new Tt(1,1,1),(this.lt=(this.lt||0)-t)<0){this.lt=1,Nr(i,r.p[0],r.p[1]+1.2,r.p[2],this.tn);let m=Math.max(this.tn.r,this.tn.g,this.tn.b);this.tn.multiplyScalar((i.night?2.1:1.9)/m).lerp(new Tt(1.9,1.75,1.6),.5)}let o,l;if(this.mode==="gun")this.gt=(this.gt||0)+t,this.gp.position.y=1.4+Math.sin(this.gt*1.3)*.012,this.gp.rotation.set(0,-Math.PI/2+this.spin-.25+Math.sin(this.gt*.5)*.16,0),this.tall&&(this.gp.rotation.x=1),this.g.mat.u.uTint.value.copy(this.tn),o=He(0,1.4,0),l=Math.max(this.gs*1.5,this.len/(s*Math.max(.3,1-2*Math.abs(this.off))));else{a.root.rotation.y=this.spin;let m=this.w&&this.slot==="";this.w&&(this.w.visible=m&&this.emT<=0);let g=this.emT>0?this.em:m||this.slot?null:V.look.emote;a.update({vx:0,vz:0,vy:0,ground:!0,menu:!0,pitch:0,raise:1,emote:g,look:[Math.sin(a.t*.4)*.12,0],...m&&this.emT<=0?{weapon:this.w,W:this.w.W,kick:0,swing:0,reload:0}:{}},t),a.mat.u.uTint.value.copy(this.tn),this.w&&this.w.mat.u.uTint.value.copy(this.tn);let y=pd(this.slot,a);o=y[0],l=y[1]*(this.slot&&this.slot!=="full"?1.3:1),(V.look.aura!=="no"||this.L.aura!=="no")&&this.L.aura!=="no"&&hd(this.app.fx,this.L.aura,{x:r.p[0],y:r.p[1],z:r.p[2]},this.L.auraCol,t)}let c=1-Math.exp(-t*7);this.cT.lerp(o,c),this.cS=dd(this.cS,l,c),this.offC=dd(this.offC??this.off,this.off,c);let d=26,p=this.cS/2/Math.tan(d*Math.PI/360)*1.08,h=He(0,.05,1).applyAxisAngle(He(0,1,0),r.yaw).normalize(),u=this.cT.clone().applyAxisAngle(He(0,1,0),r.yaw).add(this.root.position);e.position.copy(u).addScaledVector(h,p),e.lookAt(u),e.fov=d,e.aspect=s;let f=1e3,x=1e3/s;e.setViewOffset(f,x,this.offC*f,0,f,x),e.updateProjectionMatrix()}},fd=new Uint8Array(256).map((n,t)=>{let e=t/255*1.12;return e=Math.min(1,e),Math.round(255*(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055))}),Yc=class{constructor(t){this.app=t,this.c=new Map,this.q=[],this.s=new on,this.s.add(new qn("#ffffff","#8a7a70",2.2));let e=new Xn("#fff4e0",2.6);e.position.set(.8,1.2,1),this.s.add(e),this.cam=new Xe(22,1,.05,30),this.rt=[[192,192],[288,144]].map(([i,s])=>new Si(i,s,{samples:4}))}get(t,e){let i=document.createElement("canvas");i.className="th";let s=this.c.get(t);return[i.width,i.height]=e.w?[288,144]:[192,192],s?(i.getContext("2d").drawImage(s,0,0),i):(this.q.push({key:t,job:e,c:i}),i)}weapon(t,e=""){return this.get("w"+t.w+JSON.stringify(t.skin)+JSON.stringify(t.att||{})+e,{w:t})}piece(t,e,i){let s={...t,[e]:i};return(e==="hair"||e==="ears")&&(s.hat="no"),["eyes","brows","mouth","beard","head"].includes(e)&&(s.face="no"),(e==="eyes"||e==="mouth"||e==="brows"||e==="beard")&&(s.head="umano"),e==="torso"&&(s.shoulders="no",s.back="no"),e==="hat"&&(s.back="no"),this.get(e+i+JSON.stringify([s.style[e],s.skin,s.hairCol,s.head,s.hair,s.torso,s.legs,s.body,e==="face"||e==="hat"?s.ears:0]),{L:s,slot:e})}full(t){return this.get("f"+JSON.stringify(t),{L:t,slot:"full"})}clear(){this.q.length=0}tick(t=7){if(this.q.length>8){let i=s=>{let r=s.c.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight?0:1};this.q=this.q.map(s=>[i(s),s]).sort((s,r)=>s[0]-r[0]).map(s=>s[1])}let e=performance.now();for(;this.q.length&&performance.now()-e<t;){let i=this.q.shift();if(!i.c.isConnected&&this.q.length<80&&!i.keep){if(!i.try&&(i.try=1,this.q.push(i),this.q.every(r=>r.try)))break;continue}let s=this.c.get(i.key);if(s){i.c.getContext("2d").drawImage(s,0,0);continue}this.draw(i),this.c.size>260&&this.c.delete(this.c.keys().next().value)}}draw(t){let e=this.app.renderer,i=this.rt[t.job.w?1:0],s=this.cam;this.s.environment=this.app.M?.env||null;let r;if(t.job.w){r=_s(t.job.w,.014),this.s.add(r);let x=new wi().setFromObject(r).getSize(He());x.y>x.z*1.5&&(r.rotation.x=Math.PI/2),r.updateMatrixWorld(!0);let m=new wi().setFromObject(r),g=m.getCenter(He()),y=m.getSize(He()),M=Math.max(y.y*1.12,y.z*.56*1.02,.12),b=M/2/Math.tan(11*Math.PI/180)+y.x/2;s.position.set(g.x-b*.96,g.y+b*.16,g.z+b*.22),s.lookAt(g),s.aspect=2}else{this.rig?this.rig.set(un(t.job.L)):this.rig=new Qn(un(t.job.L)),r=this.rig.root,this.s.add(r),this.rig.update({vx:0,vz:0,ground:!0,menu:!0,pitch:0,raise:1},.016);let x=pd(t.job.slot,this.rig),m=x[1]/2/Math.tan(11*Math.PI/180);r.rotation.y=x[2];let g=x[0].applyAxisAngle(He(0,1,0),x[2]);s.position.set(g.x,g.y+m*.08,g.z+m),s.lookAt(g),s.aspect=1}s.updateProjectionMatrix();let a=e.getClearColor(new Tt),o=e.getClearAlpha();e.setRenderTarget(i),e.setClearColor(0,0),e.clear(),e.render(this.s,s);let l=i.width,c=i.height,d=new Uint8Array(l*c*4);e.readRenderTargetPixels(i,0,0,l,c,d),e.setRenderTarget(null),e.setClearColor(a,o),this.s.remove(r),t.job.w&&r.dispose();let p=t.c.getContext("2d"),h=p.createImageData(l,c),u=h.data;for(let x=0;x<c;x++)for(let m=0;m<l;m++){let g=((c-1-x)*l+m)*4,y=(x*l+m)*4,M=d[g+3];if(!M)continue;let b=255/M;u[y]=fd[Math.min(255,d[g]*b|0)],u[y+1]=fd[Math.min(255,d[g+1]*b|0)],u[y+2]=fd[Math.min(255,d[g+2]*b|0)],u[y+3]=M}p.putImageData(h,0,0);let f=document.createElement("canvas");f.width=l,f.height=c,f.getContext("2d").drawImage(t.c,0,0),this.c.set(t.key,f)}};function _(n,t,...e){let[i,...s]=n.split("."),[r,a]=i.split("#"),o=document.createElement(r||"div");a&&(o.id=a),s.length&&(o.className=s.join(" ")),t!=null&&(typeof t!="object"||t instanceof Node||Array.isArray(t))&&(e.unshift(t),t=null);for(let l in t||{}){let c=t[l];if(!(c==null||c===!1))if(l.startsWith("on"))o.addEventListener(l.slice(2),c);else if(l==="style")for(let d in c)d.startsWith("--")?o.style.setProperty(d,c[d]):o.style[d]=c[d];else l==="html"?o.innerHTML=c:l==="value"||l==="checked"?o[l]=c:o.setAttribute(l,c===!0?"":c)}for(let l of e.flat(3))l!=null&&l!==!1&&o.append(l);return o}var L2={coin:'<circle cx="12" cy="12" r="9.5" fill="#ffb627" stroke="#8a5a00" stroke-width="1.6"/><path d="M8 8h8M12 8v9" fill="none" stroke="#8a5a00" stroke-width="1.8" stroke-linejoin="round"/>',back:'<path d="M14.5 5 7.5 12l7 7"/>',friends:'<circle cx="9" cy="8.500" r="3.500"/><path d="M2.500 20c.5-4 3-6 6.500-6s6 2 6.500 6M16 5.300a3.300 3.300 0 0 1 0 6.400M18 14.500c2.200.8 3.300 2.700 3.600 5.500"/>',play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.6-4.6 3.6-7 8-7s7.400 2.400 8 7"/>',gun:'<path d="M2.500 7.500h18v4h-7.500l-1 3H9.500L8 20H4l1.700-8.500H2.500z"/>',shop:'<path d="M4 9.500V20h16V9.500M3 4h18l1 5.500H2zM9.500 20v-6h5v6"/>',gear:'<circle cx="12" cy="12" r="3.200"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',x:'<path d="M5 5l14 14M19 5 5 19"/>',check:'<path d="m4.500 12.500 5 5 10-11"/>',dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.700" cy="8.700" r="1.200" fill="currentColor"/><circle cx="15.300" cy="15.300" r="1.200" fill="currentColor"/><circle cx="12" cy="12" r="1.200" fill="currentColor"/>',lock:'<rect x="5" y="11" width="14" height="9.500" rx="1.500"/><path d="M8 11V7.500a4 4 0 0 1 8 0V11"/>',aim:'<circle cx="12" cy="12" r="7"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>',jump:'<path d="M12 20V5M5.500 11 12 4.500 18.500 11"/>',slide:'<path d="M12 4v13M5.500 11.500 12 18l6.500-6.500M5 21h14"/>',reload:'<path d="M19.500 12a7.500 7.500 0 1 1-2.300-5.400M20 3v5h-5"/>',fire:'<path d="M12 3v3M12 18v3M3 12h3M18 12h3"/><circle cx="12" cy="12" r="3.500" fill="currentColor"/>',heart:'<path d="M12 20.500S3.500 15 3.500 9A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8.500 2c0 6-8.500 11.500-8.500 11.500z" fill="currentColor"/>',head:'<circle cx="12" cy="11" r="7"/><path d="M12 1v5M12 16v6M2 11h5M17 11h5"/>',up:'<path d="m5 16 5-5 3 3 6-7M14 7h5v5"/>',down:'<path d="m5 7 5 5 3-3 6 7M14 16h5v-5"/>',smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.300 3 4 3s3-1 4-3M9 9.500v.1M15 9.500v.1"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',save:'<path d="M6 3.500h12V21l-6-4.500L6 21z"/>',share:'<path d="M12 15V3.500M7.500 8 12 3.500 16.500 8M5 13v7.500h14V13"/>'},ii=(n,t="")=>{let e=document.createElement("span");return e.className="ic "+t,e.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${L2[n]||""}</svg>`,e},Te=n=>Math.round(n).toLocaleString("it-IT"),Li=n=>_("span.coins",ii("coin"),_("b",Te(n)));var N2=n=>document.querySelector(n),Nn=new H,D2=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),Zc=class{constructor(t){this.app=t;let e=(i,s,r="")=>_("button.tb."+i+r,{"data-b":i,"data-hud":1,"aria-label":{fire:"Spara",ads:"Mira",jump:"Salta",slide:"Scivola",reload:"Ricarica",util:"Utilit\xE0"}[i]},ii(s));this.r=N2("#hud"),this.r.append(this.vig=_("div.vig"),this.scope=_("div.scope",_("i"),_("i")),this.dirs=_("div.dirs"),this.cross=_("div.cross",_("i"),_("i"),_("i"),_("i"),_("b")),this.hm=_("div.hm",_("i"),_("i"),_("i"),_("i")),this.nm=_("div.nm"),this.nums=_("div.nums"),this.tags=_("div.tags"),_("div.top",this.lead=_("div.lead"),_("div.clock",this.clk=_("b"),this.goal=_("span")),_("div.feedw",this.feed=_("div.feed"))),this.pbtn=_("button.pbtn",{"data-hud":1,"aria-label":"Pausa",onclick:()=>t.pause(!0)},ii("pause")),this.ban=_("div.ban"),this.big=_("div.big"),this.death=_("div.death"),_("div#joy",_("div#knob")),_("div.btns",this.fire=e("fire","fire"),e("ads","aim"),e("jump","jump"),e("slide","slide"),e("reload","reload"),this.util=e("util","fire")),_("button.tb.fire2",{"data-b":"fire","data-hud":1,"aria-label":"Spara"},ii("fire")),_("div.bot",_("div.hp",ii("heart"),_("div.bar",this.hg=_("u"),this.hb=_("i")),this.hn=_("b")),this.slots=_("div.slots")),this.am=_("div.ammo",this.amn=_("b"),this.amt=_("span")),this.fps=_("div.fps"),this.tab=_("div.tab")),this.dn=[],this.stop()}start(t){this.G=t,document.body.classList.add("ingame"),document.body.classList.toggle("lefty",V.set.left),this.r.style.setProperty("--k",V.set.btn),this.feed.replaceChildren(),this.nums.replaceChildren(),this.dirs.replaceChildren(),this.dn=[],this.ban.className="ban",this.death.classList.remove("on"),this.big.className="big",this.last={},this.hd=1,this.shown=0,this.slots.replaceChildren(...t.me.items.slice(0,3).map((e,i)=>_("button",{"data-b":"s"+i,"data-hud":1,"aria-label":e.s.name},this.app.thumbs.weapon(e.it),_("em",String(i+1))))),this.util.replaceChildren(this.app.thumbs.weapon(t.me.items[3].it),this.ucd=_("u"),_("em","4")),this.app.thumbs.q.forEach(e=>{e.keep=!0}),this.app.thumbs.tick(400),this.goal.textContent="a "+t.opt.goal,this.r.classList.toggle("teams",t.teams),this.marks=t.teams?t.fighters.filter(e=>e!==t.me).map(e=>({f:e,e:_("span"+(e.team?".foe":""),e.team?null:_("b",e.name),_("i"))})):[],this.tags.replaceChildren(...this.marks.map(e=>e.e))}stop(){document.body.classList.remove("ingame"),this.tab.classList.remove("on"),this.G=null}set(t,e,i){this.last[t]!==e&&(this.last[t]=e,i(e))}re(t,e){t.className=t.className.replace(/ ?\bgo\b/,""),t.offsetWidth,t.className+=" go"+(e?" "+e:"")}hit(t,e,i,s,r){this.hm.className="hm"+(r?" dead":e?" crit":""),this.re(this.hm);let a=this.G.time,o=this.dn.find(l=>l.t===i&&a-l.at<.45&&l.n<400);o||(o={t:i,n:0,e:_("span"),at:a,dx:(Math.random()-.5)*36},o.w=new H(i.x,i.y+i.eye+.35,i.z),this.nums.append(o.e),this.dn.push(o)),o.n+=t,o.at=a,o.w.set(i.x,i.y+i.eye+.35,i.z),o.e.textContent=o.n,o.e.className=e?"c":""}hurt(t,e,i){if(!e||e===i.me)return;let s=_("i");s.f=e,s.a=1,this.dirs.append(s),this.dirs.children.length>5&&this.dirs.firstChild.remove()}kill(t,e,i,s){let r=i.w&&Lt[i.w],a=l=>s.teams?l.team?".foe":".ally":"";for(this.feed.prepend(_("div"+(t.me||e?.me?".me":""),e?_("b"+a(e),e.name):null,_("span",e?r?r.name:"botto":"fuori gioco"),i.head?ii("head"):null,_("b"+a(t),t.name)));this.feed.children.length>4;)this.feed.lastChild.remove();let o=this.feed.firstChild;if(setTimeout(()=>o.remove(),5200),e?.me&&!t.me){let l=e.streak,c=l>=7?"INARRESTABILE":l===5?"CINQUE DI FILA":l===3?"TRE DI FILA":i.head?"IN TESTA!":["STESO","SISTEMATO","A NANNA","BUONANOTTE"][Math.floor(Math.random()*4)];this.ban.replaceChildren(_("b",c),_("span",t.name)),this.ban.className="ban"+(i.head?" c":""),this.re(this.ban)}t.me&&(this.death.replaceChildren(_("b",e?"STESO":"AHIA"),e?_("span","da ",_("strong",e.name),r?" con "+r.name:"",` \xB7 gli restano ${Math.max(0,Math.round(e.hp))}`):_("span",r?"Ti sei colpito con "+r.name:"Sei caduto"),this.dt=_("em")),this.death.classList.add("on"))}toast(t,e=""){this.ban.replaceChildren(_("b",t)),this.ban.className="ban small "+e,this.re(this.ban)}go(){this.big.textContent="TITAN CLASH!",this.big.className="big",this.re(this.big,"last")}end(t,e){this.big.textContent=e?{win:"VITTORIA!",lose:"SCONFITTA",draw:"PAREGGIO"}[e]:t===1?"HAI VINTO!":"FINE",this.tags.replaceChildren(),this.marks=[],this.big.className="big stay",this.death.classList.remove("on")}board(t){let e=this.G;e&&(this.tab.classList.toggle("on",t),t&&this.tab.replaceChildren(md(e.ranking())))}update(t,e,i){let s=e.me,r=s.w,a=this.last;this.set("clk",D2(Math.ceil(e.left)),h=>{this.clk.textContent=h,this.clk.classList.toggle("low",e.left<31)});let o=Math.max(0,Math.ceil(s.hp));this.hd+=(o/150-this.hd)*Math.min(1,t*4),this.set("hp",o,h=>{this.hn.textContent=h,this.hb.style.transform=`scaleX(${h/150})`,this.hb.parentNode.parentNode.classList.toggle("low",h<50),this.vig.style.opacity=s.alive?Math.max(0,1-h/70):0}),this.hg.style.transform=`scaleX(${this.hd})`,this.set("am",r.s.slot===2?"":r.ammo+(s.reloadT>0?"r":""),()=>{this.am.style.visibility=r.s.slot===2?"hidden":"",this.amn.textContent=s.reloadT>0?"\xB7\xB7\xB7":r.ammo,this.amt.textContent="/"+r.s.mag,this.am.classList.toggle("low",r.ammo<=r.s.mag*.25)}),this.set("cur",s.cur,h=>[...this.slots.children].forEach((u,f)=>u.classList.toggle("on",f===h)));let l=Math.ceil(s.utilCd*10)/10;this.set("cd",l,h=>{this.ucd.textContent=h>0?Math.ceil(h):"",this.util.classList.toggle("cd",h>0)});let c=r.s,d=s.alive&&c.scoped&&s.ads>.82;this.set("sc",d,h=>this.scope.classList.toggle("on",h));let p=Math.max(3,(c.spread?.[0]||1)*(1-s.ads*.8)*5+s.bloom*7+Math.hypot(s.vx,s.vz)*.5*(1-s.ads)+(s.ground?0:5));if(this.cross.style.setProperty("--g",p.toFixed(1)+"px"),this.set("cr",!s.alive||d?0:s.ads>.75&&c.slot<2?3:c.slot===2?2:1,h=>{this.cross.className="cross c"+h}),this.set("tg",s.alive&&s.onT?s.onT.name:"",h=>{this.nm.textContent=h,this.cross.classList.toggle("en",!!h)}),this.cross.classList.toggle("en",!!s.onT),this.shown-=t,this.shown<=0){this.shown=.35;let h=e.ranking(),u=h.indexOf(s),f=h.slice(0,3);u>2&&f.push(s),this.lead.replaceChildren(...e.teams?["La tua squadra","Avversari"].map((x,m)=>_("div.side"+(m?".foe":".ally"),_("span",x),_("b",e.score(m)))):f.map(x=>_("div"+(x.me?".me":""),_("i",h.indexOf(x)+1+"\xB0"),_("span",x.name),_("b",x.kills)))),V.set.fps?this.fps.textContent=Math.round(this.app.fps||0)+" fps":this.fps.textContent="",this.tab.classList.contains("on")&&this.board(!0)}e.phase==="conto"&&this.set("cnt",Math.ceil(e.cd),h=>{h>0&&h<4&&(this.big.textContent=h,this.big.className="big",this.re(this.big))}),this.set("al",s.alive,h=>{h&&this.death.classList.remove("on"),this.r.classList.toggle("dead",!h)}),!s.alive&&this.dt&&this.set("rt",Math.ceil(s.respawn),h=>{this.dt.textContent=h>0?"Rientri tra "+h:""});for(let{f:h,e:u}of this.marks){let f=h.alive;f&&(Nn.set(h.x,h.y+h.eye+.42,h.z).project(i),f=Nn.z<1&&Math.abs(Nn.x)<1.05&&Math.abs(Nn.y)<1.1&&(!h.team||!e.smoked(i.position,h)&&e.world.los(i.position,{x:h.x,y:h.y+h.eye,z:h.z}))),u.style.display=f?"":"none",f&&(u.style.transform=`translate(${((Nn.x+1)/2*innerWidth).toFixed(1)}px,${((1-Nn.y)/2*innerHeight).toFixed(1)}px) translate(-50%,-100%)`)}for(let h of[...this.dirs.children]){if(h.a-=t*.8,h.a<=0){h.remove();continue}let u=Math.atan2(h.f.x-s.x,h.f.z-s.z)-s.yaw;h.style.transform=`rotate(${-u}rad)`,h.style.opacity=Math.min(1,h.a*1.6)}this.dn=this.dn.filter(h=>{let u=e.time-h.at;return u>.8?(h.e.remove(),!1):(Nn.copy(h.w).project(i),h.e.style.display=Nn.z>1?"none":"",h.e.style.transform=`translate(${((Nn.x+1)/2*innerWidth+h.dx).toFixed(1)}px,${((1-Nn.y)/2*innerHeight-u*46).toFixed(1)}px) translate(-50%,-100%)`,h.e.style.opacity=u>.5?1-(u-.5)/.3:1,!0)})}},md=n=>{let t=n[0]?.game.teams;return t&&(n=[...n].sort((e,i)=>e.team-i.team)),_("table.rank",_("thead",_("tr",_("th",""),_("th.l","Giocatore"),_("th","Stesi"),_("th","Morti"),_("th","Danni"))),_("tbody",n.map((e,i)=>_("tr"+(e.me?".me":"")+(t?e.team?".foe":".ally":""),_("td",(t?n.filter(s=>s.team===e.team).indexOf(e):i)+1+"\xB0"),_("td.l",e.name),_("td",_("b",e.kills)),_("td",e.deaths),_("td",Te(e.dmgDone))))))};var Vr=null,gd=()=>{},xd=matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches||navigator.standalone===!0;addEventListener("beforeinstallprompt",n=>{n.preventDefault(),Vr=n,xd=!1,gd()});addEventListener("appinstalled",()=>{Vr=null,xd=!0,gd()});var Mm=n=>{gd=n},vd=()=>!xd&&(!!Vr||matchMedia("(pointer:coarse)").matches),Sm=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1;async function wm(){if(!Vr)return!1;let n=Vr;Vr=null;try{await n.prompt()}catch{return!1}return!0}var so={comune:{n:"Cassa comune",price:1900,r:0,odds:[[90,9,1],[80,18,2],[65,30,5]]},rara:{n:"Cassa rara",price:3400,r:1,odds:[[55,40,5],[40,50,10],[0,80,20]]},epica:{n:"Cassa epica",price:5200,r:2,odds:[[25,55,20],[0,65,35],[0,0,100]]}},Gr=3,Tm=()=>{let n=new Date;return`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`},Am=()=>V.box.day===Tm()?V.box.n:0,Wr=n=>V.box.own[n]||0,ro=()=>Object.keys(so).reduce((n,t)=>n+Wr(t),0);function Cm(){let n=Am();return n>=Gr?0:(V.box.day=Tm(),V.box.n=n+1,V.box.own.comune=Wr("comune")+1,Jt(!0),n+1)}function U2(n){return Vs(so[n].price)?(V.box.own[n]=Wr(n)+1,Jt(!0),!0):!1}function z2(n,t=Math.random){let e=[];for(let i of so[n].odds){let s=t()*100,r=Math.max(0,i.findIndex(o=>(s-=o)<0)),a=Object.keys(Lt).filter(o=>Lt[o].r===r&&!e.includes(o));e.push(a[Math.floor(t()*a.length)])}return e}function O2(n){if(!Wr(n))return null;let t=new Set(V.inv.map(i=>i.w));V.box.own[n]--;let e=z2(n).map(i=>{let s=fn(i);return s.skin=An(i),s});return V.inv.push(...e),Jt(!0),e.map(i=>({i,fresh:!t.has(i.w)}))}var k2=[{a:"#b97a42",b:"#8f5a2c",c:"#6b401d",m:"#8d9ba1",n:"#667379"},{a:"#3a93d8",b:"#256fae",c:"#184f82",m:"#e4edf0",n:"#a9bac1"},{a:"#9a4fdc",b:"#7432b4",c:"#512080",m:"#ffc23f",n:"#c98a12"}];function Kc(n){let t=k2[n],e=_("div.chest"),i=(s,r,a)=>`<rect x="${s}" y="${r}" width="20" height="${a}" fill="${t.m}"/><rect x="${s+13}" y="${r}" width="7" height="${a}" fill="${t.n}" stroke="none"/><rect x="${s}" y="${r}" width="20" height="${a}" fill="none"/>`;return e.innerHTML=`<svg viewBox="0 0 200 170" fill="none" stroke="#0f2a33" stroke-width="5" stroke-linejoin="round" aria-hidden="true">
<rect class="inner" x="22" y="50" width="156" height="50"/><ellipse class="glow" cx="100" cy="92" rx="70" ry="26" stroke="none"/>
<g><rect x="16" y="86" width="168" height="74" rx="7" fill="${t.a}"/><path d="M19 124h162v28q0 5-5 5H24q-5 0-5-5z" fill="${t.b}" stroke="none"/><path d="M18 124h164" stroke="${t.c}" stroke-width="4"/>${i(38,86,74)}${i(142,86,74)}<rect x="16" y="86" width="168" height="74" rx="7"/></g>
<g class="lid"><path d="M12 88V62Q12 18 58 18H142Q188 18 188 62V88Z" fill="${t.a}"/><path d="M15 66h170v20H15z" fill="${t.b}" stroke="none"/><path d="M30 46Q36 30 58 29H118" stroke="#fff" stroke-opacity=".45" stroke-width="6" stroke-linecap="round"/>${i(38,22,66)}${i(142,22,66)}<path d="M12 88V62Q12 18 58 18H142Q188 18 188 62V88Z"/>
<rect x="80" y="68" width="40" height="42" rx="7" fill="${t.m}"/><circle cx="100" cy="85" r="6" fill="#0f2a33" stroke="none"/><path d="M100 86v12" stroke-width="6" stroke-linecap="round"/></g></svg>`,e}function Rm(n){let t=Am(),e=Gr-t,i=([s,r])=>{let a=Wr(s);return _("div.cc",{style:{"--q":Yi[r.r].c}},_("div.cct",Kc(r.r),_("div",_("h2",r.n),_("p","3 armi diverse"),a?_("b.have",a===1?"Ne hai 1":`Ne hai ${a}`):null)),_("div.ccb",a?n.btn("red","Apri",()=>jc(n,s),"swap"):null,_("button.btn"+(a?"":".red"),{onclick:()=>{if(!U2(s))return nt("no"),n.toast("Monete insufficienti: vinci partite o vendi un\u2019arma","no");nt("buy"),n.market()}},"Compra ",Li(r.price))),_("table.odds",_("thead",_("tr",_("th","Probabilit\xE0"),Yi.map(o=>_("th",{style:{"--q":o.c}},_("i"),o.n)))),_("tbody",r.odds.map((o,l)=>_("tr",_("td",`${l+1}\xAA arma`),o.map(c=>_("td"+(c?"":".zero"),c+"%")))))))};return[_("div.free",_("span.pips",{"aria-hidden":"true"},Array.from({length:Gr},(s,r)=>_("i"+(r<t?".on":"")))),_("p",_("b",`Casse comuni gratis di oggi: ${t} su ${Gr}. `),e?"Finisci una partita per averne una.":"Domani ne trovi altre 3.")),_("div.ccs",Object.entries(so).map(i))]}function B2(n){let t=null;return n.addEventListener("click",()=>t?.()),e=>new Promise((i,s)=>{let r=()=>{clearTimeout(a),t=null,n.isConnected?i():s(Im)},a=setTimeout(r,e);t=r})}var Im=Symbol("schermata chiusa"),Jc=n=>{V.set.vib&&navigator.vibrate?.(n)},H2=(n,t)=>{n.classList.remove(t),n.offsetWidth,n.classList.add(t)};function Em(n,t,e){let i=_("div.sparks",Array.from({length:e},(s,r)=>{let a=r/e*6.283+Math.random()*.4,o=6+Math.random()*9;return _("i",{style:{"--x":Math.cos(a)*o+"rem","--y":Math.sin(a)*o*.8+"rem","--t":.6+Math.random()*.6+"s","--c":r%3?t:"#fff3dc"}})}));n.append(i),setTimeout(()=>i.remove(),1400)}async function jc(n,t){let e=O2(t);if(!e)return;n.market("casse");let i=so[t],s=Math.max(...e.map(x=>Lt[x.i.w].r)),r=Kc(i.r),a=_("div.rays"),o=_("div.och",a,r),l=_("div.ofoot"),c=_("p.osay",{role:"status"}),d=x=>u.style.setProperty("--g",Yi[x].c),p=e.map(({i:x,fresh:m})=>{let g=Lt[x.w],y=Zn(x.w),M=_("div.oeq"),b=()=>M.replaceChildren(V.load[g.slot]===x.u?_("span.used",ii("check"),"In uso"):n.btn("mini","Equipaggia",()=>{V.load[g.slot]=x.u,Jt(),p.forEach(v=>v.put())},"swap")),A=_("div.of1",{"aria-hidden":"true"},n.app.thumbs.weapon(x),_("b",g.name),_("span",g.kind),_("em",y.n),m?_("i.tg","Nuova!"):null);return{e:_("div.ocard",{style:{"--q":y.c}},_("div.flip",_("div.of0","?"),A),M),put:b,front:A,r:g.r,name:g.name}}),h=_("div.orow",p.map(x=>x.e)),u=_("div.open",{role:"dialog","aria-label":i.n},o,h,c,l);d(0),n.r.append(u);let f=B2(u);try{nt("land"),c.textContent=i.n,await f(750);for(let m=0;m<4;m++)u.style.setProperty("--f",m+1),u.classList.add("lit"),d(Math.min(s,Math.max(0,m-1))),H2(r,"shake"),nt("drum",null,.5+m*.2),Jc(15+m*12),await f(820-m*90);r.classList.remove("shake"),r.classList.add("hold"),nt("rise"),await f(900),r.classList.remove("hold"),r.classList.add("up"),a.classList.add("on"),c.textContent="",nt("burst"),Jc([30,30,60]),Em(o,Yi[s].c,26),await f(650),u.classList.add("deal");for(let m of p)m.e.classList.add("in"),nt("swish"),await f(170);await f(500);for(let m of p){d(0),m.e.classList.add("wait"),nt("drum",null,.6),await f(600);for(let g=1;g<=m.r;g++)d(g),m.e.style.setProperty("--w",Yi[g].c),nt("drum",null,.8+g*.2),Jc(25),await f(750);m.e.classList.remove("wait"),m.e.classList.add("show"),m.front.removeAttribute("aria-hidden"),nt(["card","rare","epic"][m.r]),m.r&&(Em(m.e,Yi[m.r].c,10+m.r*10),Jc(m.r*40)),c.textContent=m.name+", "+Yi[m.r].n.toLowerCase(),await f(650+m.r*450)}d(s),c.textContent="Sono gi\xE0 nel tuo arsenale",p.forEach(m=>m.put());let x=Wr(t);l.append(n.btn("","Chiudi",()=>{u.remove(),n.market()},"back"),x?n.btn("red",`Apri un\u2019altra (${x})`,()=>{u.remove(),jc(n,t)},"swap"):""),u.classList.add("done")}catch(x){if(x!==Im)throw x}}var yd=n=>({up:t=>n*(1-t*t),rot:t=>t*n*.9}),Pm=(n,t=3)=>({up:e=>n*Math.sin(e*t),rot:e=>-n*.9*Math.cos(e*t)}),Lm=n=>({up:(t,e)=>e%2?n:-n*.4,rot:(t,e)=>e%2?5:-5}),G2={up:()=>0,rot:()=>0},_d=(n,t,e,i)=>`<path d="M${n} ${t-e}L${n+e*.28} ${t-e*.28}L${n+e} ${t}L${n+e*.28} ${t+e*.28}L${n} ${t+e}L${n-e*.28} ${t+e*.28}L${n-e} ${t}L${n-e*.28} ${t-e*.28}Z" fill="${i}"/>`,ao=(n,t,e,i,s="")=>`<circle cx="${n}" cy="${t}" r="${e}" fill="${i}" ${s}/>`,bs=(n,t)=>n.map(([e,i,s],r)=>t(e,i,s,r)).join(""),W2={borgo:{l:["Borgo","di Natale"],c:["#fff","#ffe3dc","#e8394a","#a81226"],ink:"#4a0713",ex:"#1f6b4a",w:yd(9),d:bs([[24,26,9],[276,30,11],[252,12,6],[46,10,5]],(n,t,e)=>_d(n,t,e,"#ffd76a"))},porto:{l:["Porto","Vecchio"],c:["#ffe08a","#ff9a3c","#d9482a"],ink:"#12303f",ex:"#1f5f7a",w:Pm(5),d:'<path d="M20 122q13-10 26 0t26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0 26 0" fill="none" stroke="#7fd0e0" stroke-width="5" stroke-linecap="round"/>'},caserma:{l:["Caserma","Civetta"],c:["#fff3c4","#f0b942","#b87416"],ink:"#10261f",ex:"#2f7d6d",w:G2,d:bs([[24,34,13],[276,34,13]],(n,t,e)=>ao(n,t,e,"#fff3c4",'stroke="#10261f" stroke-width="4"')+ao(n,t,e*.5,"#10261f"))},rocca:{l:["Rocca","Brina"],c:["#ffffff","#d9d2ff","#8f7fe0"],ink:"#33246b",ex:"#e58ab0",w:{up:n=>-7*(1-Math.abs(n)),rot:n=>-n*6},d:bs([[26,40,13],[274,36,14],[250,14,7]],(n,t,e)=>_d(n,t,e,"#fff"))},serra:{l:["Serra","Zero"],c:["#ffd9a0","#ff9445","#a04ae0","#5a22a0"],ink:"#1b0b33",ex:"#4fa35a",w:Pm(6,4),d:bs([[30,30,8],[44,14,5],[270,26,9],[256,46,5],[22,96,6],[278,100,6]],(n,t,e,i)=>ao(n,t,e,i%2?"#ff9445":"#c58cff",'stroke="#1b0b33" stroke-width="2.500"'))},villa:{l:["Villa","Girasole"],c:["#fffbe0","#ffd62e","#f08a12"],ink:"#5a2a0a",ex:"#4f8f3a",w:yd(7),d:bs([[32,32,15],[268,32,15]],(n,t,e)=>Array.from({length:10},(i,s)=>`<ellipse cx="${n}" cy="${t-e*.8}" rx="${e*.3}" ry="${e*.55}" fill="#ffd62e" stroke="#5a2a0a" stroke-width="1.500" transform="rotate(${s*36} ${n} ${t})"/>`).join("")+ao(n,t,e*.5,"#5a2a0a"))},fabbrica:{l:["Fabbrica","di Panettoni"],c:["#ffffff","#fff1dc","#e0a45a","#a8622a"],ink:"#4a1420",ex:"#c8433a",w:Lm(2.5),d:bs([[22,20,6],[278,22,6],[262,10,4],[38,9,4]],(n,t,e,i)=>ao(n,t,e,i%2?"#7fc64a":"#e8394a",'stroke="#4a1420" stroke-width="2.500"'))},arena:{l:["Arena","Coriandoli"],c:["#fff","#fff"],ink:"#33195e",ex:"#7a4fb0",each:["#ff5a4a","#ffc53a","#2fc0c4","#ff8f3a","#b98cff"],w:Lm(5),d:bs([[22,24,6],[40,10,5],[264,14,6],[280,36,5],[18,100,5],[282,98,6],[58,22,4],[242,26,4]],(n,t,e,i)=>`<rect x="${n-e}" y="${t-e*.6}" width="${e*2}" height="${e*1.2}" fill="${["#ff5a4a","#ffc53a","#2fc0c4","#b98cff"][i%4]}" transform="rotate(${i*47} ${n} ${t})"/>`)},lido:{l:["Lido","Luna"],c:["#fff6d0","#ffc0d4","#ff5f96"],ink:"#141c4a",ex:"#2f8f9a",glow:"#ff5f96",w:yd(8),d:'<path d="M272 14a17 17 0 1 0 14 27a20 20 0 0 1-14-27z" fill="#fff0b0" stroke="#141c4a" stroke-width="3"/>'+bs([[28,24,8],[48,46,5],[24,84,5]],(n,t,e)=>_d(n,t,e,"#fff0b0"))}},Nm=document.createElement("canvas").getContext("2d"),q2=0;function Dm(n){let t=W2[n],e=document.createElement("span");if(e.className="wa",e.setAttribute("aria-hidden","true"),!t)return e;let i="wa"+q2++,s=[58,113];Nm.font="100px Bowlby";let r=t.l.map((c,d)=>{let p=Math.min(d?54:56,23600/Nm.measureText(c).width),h=c.length,u=0,f=[],x=[];for(let g=0;g<h;g++){let y=h>1?g/(h-1)*2-1:0,M=-t.w.up(y,g);f.push((M-u).toFixed(1)),u=M,x.push(t.w.rot(y,g).toFixed(1))}let m=t.each?g=>[...c].map((y,M)=>`<tspan fill="${g||t.each[(M+d*2)%t.each.length]}">${y}</tspan>`).join(""):()=>c;return(g,y,M)=>`<text x="150" y="${s[d]+g}" text-anchor="middle" font-size="${p.toFixed(1)}" dy="${f.join(" ")}" rotate="${x.join(" ")}" ${y}>${m(M)}</text>`}),a=(c,d,p)=>r.map(h=>h(c,d,p)).join(""),o=(c,d)=>`fill="${c}" stroke="${c}" stroke-width="${d}" stroke-linejoin="round"`,l=a(9,o(t.ink,13),t.ink);for(let c=7;c>1;c-=1.5)l+=a(c,o(t.ex,7),t.ex);return l+=a(0,o(t.ink,7),t.ink)+a(0,`fill="url(#${i})"`),e.innerHTML=`<svg viewBox="0 0 300 134" font-family="Bowlby"${t.glow?` style="filter:drop-shadow(0 0 5px ${t.glow})"`:""}><defs><linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1">${t.c.map((c,d)=>`<stop offset="${(.12+.76*d/(t.c.length-1)).toFixed(2)}" stop-color="${c}"/>`).join("")}</linearGradient></defs>${t.d||""}${l}</svg>`,e}var Fm=n=>document.querySelector(n),X2=n=>nm.filter(t=>t[0]<=n).pop()[1],$2=n=>JSON.parse(JSON.stringify(n)),Um=/^#[0-9a-f]{6}$/i;function Qc(n){let t=Jn();if(!n||typeof n!="object")return null;let e=(r,a)=>r.some(o=>o[0]===a),i=r=>typeof r=="string"&&Um.test(r),s=(r,a,o)=>typeof r=="number"&&isFinite(r)?Math.min(o,Math.max(a,r)):null;for(let r in xs){let a=xs[r].o.find(o=>o[0]===n[r]);a&&(t[r]=a[0])}for(let r of["skin","skin2","hair2","iris","lip","brow","paintCol","hairCol","auraCol"])i(n[r])&&(t[r]=n[r]);t.hairCol||="#3b2417";for(let r of["skinFin","hairFin"])Object.hasOwn(Ei,n[r])&&(t[r]=n[r]);for(let[r,a]of[["hairPat",Yn.length],["tattoo",Yn.length],["paint",ku.length]]){let o=s(n[r],0,a-1);o!==null&&(t[r]=Math.floor(o))}e(Ya,n.killfx)&&(t.killfx=n.killfx),e(Sc,n.aura)&&(t.aura=n.aura),e(Za,n.emote)&&(t.emote=n.emote),t.body={};for(let[r,,a,o]of Mc){let l=s(n.body?.[r],a,o);l!==null&&(t.body[r]=l)}t.face3={};for(let[r]of Vu){let a=s(n.face3?.[r],-1,1);a!==null&&(t.face3[r]=a)}for(let r in t.style){let a=n.style?.[r];if(!a)continue;for(let l of"abcgp")i(a[l])&&(t.style[r][l]=a[l]);let o=s(a.pat,0,Yn.length-1);o!==null&&(t.style[r].pat=Math.floor(o)),Object.hasOwn(Ei,a.fin)&&(t.style[r].fin=a.fin)}return t}var bd=(n,t)=>(n==="killfx"?Ya:n==="aura"?Sc:n==="emote"?Za:xs[n].o).find(e=>e[0]===t)?.[2]||0,Y2=[["corpo","Corpo"],["volto","Volto"],["hair","Capelli"],["hat","Copricapo"],["face","Maschera"],["torso","Busto"],["legs","Gambe"],["shoes","Scarpe"],["gloves","Mani"],["shoulders","Spalle"],["back","Schiena"],["tail","Coda"],["effetti","Effetti"],["salvati","Look salvati"]],th=class{constructor(t){this.app=t,this.r=Fm("#ui"),this.scr="",this.cat="torso",this.sub="head",this.w=0,this.sel=null,this.mk="negozio",this.fs=-1,Mm(()=>{this.scr==="home"&&!this.r.querySelector(".dlgw")&&this.home()})}off(){return{char:.22,arma:.28,result:.22,home:-.05}[this.scr]||0}show(t,...e){this.scr=t,this.r.className="s-"+t,this.r.replaceChildren(...e),this.r.hidden=!1}hide(){this.scr="",this.r.hidden=!0,this.r.replaceChildren(),this.app.thumbs.clear()}loading(t,e){this.scr!=="load"&&this.show("load",_("div.logo","TITAN CLASH"),_("div.lbar",this.lb=_("i")),this.lt=_("p")),t&&(this.lt.textContent=t),this.lb.style.transform=`scaleX(${Math.min(1,e)})`}fail(t){this.show("load",_("div.logo","TITAN CLASH"),_("p",t),_("button.btn.red",{onclick:()=>location.reload()},"Ricarica"))}btn(t,e,i,s="ui"){return _("button.btn"+(t?"."+t:""),{onclick:r=>{nt(s),i(r)}},e)}bar(t,e=()=>this.home()){return _("header.bar",_("button.ib",{"aria-label":"Indietro",onclick:()=>{nt("back"),e()}},ii("back")),_("h1",t),_("span.sp"),this.cn=_("div.cn",Li(V.coins)))}money(){this.cn?.replaceChildren(Li(V.coins))}toast(t,e=""){let i=_("div.toast"+(e?"."+e:""),t);Fm("#toasts").append(i),setTimeout(()=>i.classList.add("out"),2300),setTimeout(()=>i.remove(),2700)}dialog(...t){let e=_("div.dlgw",{onclick:i=>{i.target===e&&e.remove()}},_("div.dlg",...t));return this.r.append(e),e}ask(t,e,i,s){let r=this.dialog(_("h2",t),e?_("p",e):null,_("div.row",this.btn("","Annulla",()=>r.remove(),"back"),this.btn("red",i,()=>{r.remove(),s()})))}tick(t){for(let e of t)e.sold?(nt("sell"),this.toast(`${e.buyer} ha comprato ${Lt[e.item.w].name}: ${Te(e.sold)} monete da ritirare`,"ok")):this.toast(`Offerta per ${Lt[e.item.w].name}: ${Te(e.offer)} monete`);if(this.scr==="home"&&this.dot(),t.length&&this.scr==="mercato"&&this.mk==="vendite"&&this.market(),this.scr==="mercato"&&this.mk==="annunci"&&this.nx){let e=Ku(),i=Math.floor(e.next/1e3);this.nx.textContent=`Nuovi annunci tra ${Math.floor(i/60)}:${String(i%60).padStart(2,"0")}`,e.next>478e3&&!this.r.querySelector(".dlgw")&&this.market()}}dot(){let t=V.sales.filter(e=>e.sold||e.offers.length).length;this.dt?.classList.toggle("on",t+ro()>0)}home(){let t=this.app,e=t.stage;e.weapon(null),e.focus(""),e.look(),e.hold();let i=Ja(),s=(a,o,l,c)=>_("button.nav",{onclick:()=>{nt("ui"),l()}},ii(a),_("span",o),c);this.dt=_("u.dot");let r=Oi[V.opt.diff];this.show("home",_("div.hl",_("div.logo","TITAN CLASH"),s("friends","Online",()=>this.app.online.open(),this.odot=_("u.dot")),s("user","Personaggio",()=>this.char()),s("gun","Arsenale",()=>this.arms()),s("shop","Mercato",()=>this.market(ro()?"casse":this.mk),this.dt),s("gear","Impostazioni",()=>this.settings())),_("div.ht",_("button.me",{onclick:()=>this.rename()},_("b",V.name),_("span",`Liv. ${i.l} \xB7 ${X2(i.l)}`),_("i.xp",_("u",{style:{transform:`scaleX(${i.cur/i.need})`}}))),_("div.cn",Li(V.coins)),vd()?this.btn("red.inst","Installa",()=>this.install()):null),_("div.hr",_("button.mapc.m-"+V.opt.map,{onclick:()=>{nt("ui"),this.match()}},_("b",Hs[V.opt.map][0]),_("span",V.opt.mode==="tutti"?`Tutti contro tutti \xB7 ${V.opt.bots} bot \xB7 ${r.n}`:`Squadre ${V.opt.mode} contro ${V.opt.mode} \xB7 ${r.n}`),_("em","Cambia")),_("button.playb",{onclick:()=>{nt("buy"),t.play()}},"GIOCA"))),this.dot(),this.onlineDot(),t.online?.sync()}onlineDot(){this.odot?.classList.toggle("on",(this.app.net?.pending||0)>0)}install(){wm().then(t=>{t||this.howInstall()})}howInstall(){let t=Sm()?["Apri il gioco in Safari.","Tocca il pulsante Condividi (il quadrato con la freccia in su).","Scegli \u201CAggiungi alla schermata Home\u201D e conferma."]:["Apri il gioco in Chrome.","Tocca il menu \u22EE in alto a destra.","Scegli \u201CInstalla app\u201D o \u201CAggiungi a schermata Home\u201D."],e=this.dialog(_("h2","Come installare"),_("ol.steps",t.map(i=>_("li",i))),_("div.row",this.btn("red","Ho capito",()=>e.remove())))}whatsNew(t){let e=Ec.filter(i=>i.v>V.news);V.news=Tc,Jt(!0),e.length?this.news(e,t):t?.()}news(t=Ec,e){let i=this.dialog(_("h2","Novit\xE0 nel gioco!"),_("div.body",t.map(s=>this.sec(s.title,_("p.hint",s.date),_("ul.steps",s.items.map(r=>_("li",r)))))),_("div.row",this.btn("red","Ho capito",()=>{i.remove(),e?.()})));i.firstChild.classList.add("news")}offerInstall(){if(V.askedInstall||!vd())return;V.askedInstall=!0,Jt();let t=this.dialog(_("h2","Installa TITAN CLASH"),_("p","Mettila sulla schermata Home: si apre a tutto schermo, come un\u2019app."),_("div.row",this.btn("","Pi\xF9 tardi",()=>t.remove(),"back"),this.btn("red","Installa",()=>{t.remove(),this.install()})))}rename(){let t,e=()=>{let i=t.value.trim().slice(0,14);i&&(V.name=i,Jt()),this.home()};this.dialog(_("h2","Come ti chiami?"),t=_("input.txt",{maxlength:14,value:V.name,onkeydown:i=>{i.key==="Enter"&&e()}}),_("div.stats",[["Stesi",V.stats.k],["Partite",V.stats.games],["Vittorie",V.stats.win],["Serie migliore",V.stats.best]].map(([i,s])=>_("div",_("b",Te(s)),_("span",i)))),_("div.row",this.btn("red","Salva",e)))}seg(t,e,i){let s=_("div.seg",t.map(([r,a])=>_("button"+(r===e?".on":""),{onclick:o=>{nt("ui"),[...s.children].forEach(l=>l.classList.toggle("on",l===o.currentTarget)),i(r)}},a)));return s}match(){let t=V.opt,e=()=>t.mode!=="tutti",i=()=>[10,20,30,50].map(o=>[o,o+" stesi"]),s,r,a=this.dialog(_("div.dh",_("h2","Partita"),_("div.row",this.btn("","Fatto",()=>this.home()),this.btn("red","Gioca",()=>this.app.play()))),_("div.maps",Object.entries(Hs).map(([o,[l,c]])=>_("button.mapp"+(t.map===o?".on":""),{"aria-label":`${l}: ${c}`,"aria-pressed":String(t.map===o),onclick:async d=>{nt("ui"),t.map=o,Jt(),a.querySelectorAll(".mapp").forEach(p=>{p.classList.toggle("on",p===d.currentTarget),p.setAttribute("aria-pressed",String(p===d.currentTarget))});try{await this.app.setMap(o)}catch{this.toast("Mappa non disponibile, riprova","no")}}},_("img",{src:uc(`prev-${o}.webp`),alt:"",width:480,height:270}),Dm(o),_("span.ms",c)))),_("div.f",_("span","Modalit\xE0"),this.seg(wc,t.mode,o=>{t.mode=o,Jt(),s.hidden=e(),r.textContent=e()?"Di squadra":"Obiettivo"})),_("div.f",_("span","Bot"),this.seg(Object.entries(Oi).map(([o,l])=>[o,l.n]),t.diff,o=>{t.diff=o,Jt()})),s=_("div.f",_("span","Avversari"),this.seg([3,5,7,9,11].map(o=>[o,o]),t.bots,o=>{t.bots=o,Jt()})),_("div.f",_("span","Durata"),this.seg([3,5,8,12].map(o=>[o,o+" min"]),t.time,o=>{t.time=o,Jt()})),_("div.f",r=_("span",e()?"Di squadra":"Obiettivo"),this.seg(i(),t.goal,o=>{t.goal=o,Jt()})),_("p.hint",`Pi\xF9 i bot sono forti, pi\xF9 monete guadagni: \xD7${Object.values(Oi).map(o=>String(o.m).replace(".",",")).join(", \xD7")}.`));s.hidden=e(),a.firstChild.classList.add("wide")}char(t=this.cat){this.cat=t;let e=this.app.stage;e.weapon(null),this.tr||={},this.tr={},this.show("char",this.bar("Personaggio",()=>{e.look(),this.home()}),_("div.rot",{onpointerdown:i=>this.drag(i)}),_("div.under",this.ib("dice","A caso",()=>{V.look={...Or(Math.random,V.owned)},Jt(),this.tr={},this.refresh(!0)}),this.ib("smile","Mossa",()=>{this.app.stage.focus("full"),this.app.stage.emote(V.look.emote==="braccia"?"saluto":V.look.emote)})),this.buy=_("div.buy"),_("div.panel",this.tabs=_("nav.tabs",Y2.map(([i,s])=>_("button"+(i===t?".on":""),{onclick:r=>{nt("ui"),this.cat=i,this.tr={},[...this.tabs.children].forEach(a=>a.classList.toggle("on",a===r.currentTarget)),this.refresh(!0)}},s))),this.body=_("div.body"))),this.refresh(!0),this.tabs.querySelector(".on")?.scrollIntoView({inline:"center",block:"nearest"})}ib(t,e,i){return _("button.sb",{onclick:()=>{nt("ui"),i()}},ii(t),e)}drag(t){let e=this.app.stage,i=t.clientX,s=a=>{e.ts+=(a.clientX-i)*.012,e.spin=e.ts,i=a.clientX},r=()=>{removeEventListener("pointermove",s),removeEventListener("pointerup",r),removeEventListener("pointercancel",r)};addEventListener("pointermove",s),addEventListener("pointerup",r),addEventListener("pointercancel",r)}cur(){return{...V.look,...this.tr}}apply(){clearTimeout(this.at),this.at=setTimeout(()=>this.app.stage.look(this.cur()),25),Jt()}refresh(t){let e=this.cat,i=t?0:this.body.scrollTop;this.app.thumbs.clear(),this.app.stage.look(this.cur());let s=e==="volto"?"volto":e==="corpo"||e==="effetti"||e==="salvati"?"full":e;t&&this.app.stage.focus(s),this.body.replaceChildren(...e==="corpo"?this.pCorpo():e==="volto"?this.pVolto():e==="effetti"?this.pFx():e==="salvati"?this.pSave():this.pSlot(e)),this.body.scrollTop=i,this.buyBar()}buyBar(){let t=Object.entries(this.tr),e=t.reduce((i,[s,r])=>i+bd(s,r),0);this.buy.classList.toggle("on",e>0),e&&this.buy.replaceChildren(this.btn("","Togli",()=>{this.tr={},this.refresh()},"back"),_("button.btn.red",{onclick:()=>{if(!Vs(e))return nt("no"),this.toast("Monete insufficienti: vinci partite o vendi un\u2019arma","no");nt("buy");for(let[i,s]of t)V.owned.push(i+":"+s),V.look[i]=s;this.tr={},Jt(),this.money(),this.refresh()}},"Compra ",Li(e)))}choose(t,e){if(Cc(t,e,bd(t,e))?(nt("ui"),V.look[t]=e,delete this.tr[t]):(nt("swap"),this.tr[t]=e),Jt(),this.refresh(),t==="emote"&&(this.app.stage.focus("full"),this.app.stage.emote(e)),t==="killfx"){let i=this.app.stage.root.position;nt("kill"),this.app.fx.kill(e,{x:i.x,y:i.y,z:i.z},V.look.style.torso.a)}}tile(t,[e,i,s],r){let a=this.cur(),o=Cc(t,e,s);return _("button.tile"+(a[t]===e?".on":"")+(r?"":".t"),{onclick:()=>this.choose(t,e)},r,_("span",i),o?null:_("i.pr",ii("coin"),Te(s)))}grid(t){let e=this.cur();return _("div.grid",xs[t].o.map(i=>this.tile(t,i,this.app.thumbs.piece(e,t,i[0]))))}sec(t,...e){return _("section",t?_("h3",t):null,...e)}sw(t,e,i,s="Colore"){let r=o=>{i(o),a.querySelectorAll("button").forEach(l=>l.classList.toggle("on",l.dataset.c===o))},a=_("div.sw",t.map(o=>_("button"+(o.toLowerCase()===String(e).toLowerCase()?".on":""),{"data-c":o,"aria-label":s+" "+o,style:{background:o},onclick:()=>{nt("ui"),r(o)}})),_("label.cust",{"aria-label":"Colore personalizzato"},_("input",{type:"color",value:Um.test(e)?e:"#ffffff",oninput:o=>r(o.target.value),onchange:()=>this.refresh()})));return a}chips(t,e,i){let s=_("div.chips",t.map(([r,a])=>_("button"+(r===e?".on":""),{onclick:o=>{nt("ui"),[...s.children].forEach(l=>l.classList.toggle("on",l===o.currentTarget)),i(r)}},a)));return s}sl(t,e,i,s,r,a){let o=_("output",a?a(e):"");return _("label.sl",_("span",t),_("input",{type:"range",min:i,max:s,step:(s-i)/100,value:e,oninput:l=>{let c=+l.target.value;a&&(o.textContent=a(c)),r(c)}}),a?o:null)}style(t,e,i,s){let r="a",a=_("div"),o=()=>a.replaceChildren(this.sw(Cn,t[r],c=>{t[r]=c,i()}));o();let l=[["a",e[0]],["b",e[1]],["c",e[2]],["p","Fantasia"],...s?[["g","Luci"]]:[]];return[this.sec("Colori",this.chips(l,"a",c=>{r=c,o()}),a),this.sec("Fantasia",this.chips(Yn.map((c,d)=>[d,c]),t.pat,c=>{t.pat=c,i()})),this.sec("Finitura",this.chips(Object.entries(Ei).map(([c,d])=>[c,d[0]]),t.fin,c=>{t.fin=c,i()}))]}pSlot(t){let e=V.look;if(t==="hair")return[this.sec("",this.grid("hair")),this.sec("Colore",this.sw(["#1b120c","#3b2417","#6b3f22","#a8713f","#e2c08d","#f6f1e7","#c9ced1","#c04a22",...Cn.slice(8)],e.hairCol,r=>{e.hairCol=r,this.apply()})),this.sec("M\xE8ches",this.chips(Yn.map((r,a)=>[a,r]),e.hairPat,r=>{e.hairPat=r,this.apply()}),this.sw(Cn,e.hair2,r=>{e.hair2=r,this.apply()})),this.sec("Finitura",this.chips(Object.entries(Ei).map(([r,a])=>[r,a[0]]),e.hairFin,r=>{e.hairFin=r,this.apply()})),this.sec("",this.sl("Volume",e.body.hairVol??1,.9,1.5,r=>{e.body.hairVol=r,this.apply()}))];let i={hat:"hatSize",face:"faceSize",back:"wings",tail:"tail"}[t],s=i&&Mc.find(r=>r[0]===i);return[this.sec("",this.grid(t)),s?this.sec("",this.sl(s[1],e.body[i]??1,s[2],s[3],r=>{e.body[i]=r,this.apply()})):null,...this.style(e.style[t],["Principale","Secondario","Dettagli"],()=>this.apply(),!0)].filter(Boolean)}pCorpo(){let t=V.look;return[this.sec("Pelle",this.sw(Gu,t.skin,e=>{t.skin=e,this.apply()})),this.sec("Finitura della pelle",this.chips(Object.entries(Ei).map(([e,i])=>[e,i[0]]),t.skinFin,e=>{t.skinFin=e,this.apply()})),this.sec("Proporzioni",_("div.sls",Mc.slice(0,16).map(([e,i,s,r])=>this.sl(i,t.body[e]??1,s,r,a=>{t.body[e]=a,this.apply()}))),_("div.row",this.btn("","Azzera",()=>{t.body={},Jt(),this.refresh()}))),this.sec("Tatuaggi",this.chips(Yn.map((e,i)=>[i,i?e:"Nessuno"]),t.tattoo,e=>{t.tattoo=e,e&&(t.paint=0),this.apply()}),_("p.hint","Il colore \xE8 lo stesso della pittura sul viso."),this.sw(Cn,t.paintCol,e=>{t.paintCol=e,this.apply()}))]}pVolto(){let t=V.look,e=this.sub,i=[["head","Testa"],["eyes","Occhi"],["brows","Sopracciglia"],["mouth","Bocca"],["beard","Barba"],["ears","Orecchie"],["forma","Forma"],["pittura","Pittura"]],s=[_("div.stick",this.chips(i,e,a=>{this.sub=a,this.refresh()}))],r=(a,o,l=Cn)=>this.sec(a,this.sw(l,t[o],c=>{t[o]=c,this.apply()}));return e==="forma"?s.push(this.sec("",_("div.sls",Vu.map(([a,o])=>this.sl(o,t.face3[a]??0,-1,1,l=>{t.face3[a]=l,this.apply()}))),_("div.row",this.btn("","Azzera",()=>{t.face3={},Jt(),this.refresh()})))):e==="pittura"?s.push(this.sec("Disegno",this.chips(ku.map((a,o)=>[o,a]),t.paint,a=>{t.paint=a,a&&(t.tattoo=0),this.apply()})),r("Colore","paintCol")):(s.push(this.sec("",this.grid(e))),e==="eyes"&&s.push(r("Iride","iris"),this.sec("Luce (laser e demone)",this.sw(Cn,t.style.eyes.g,a=>{t.style.eyes.g=a,this.apply()}))),e==="brows"&&s.push(r("Colore","brow")),e==="mouth"&&s.push(r("Labbra","lip")),e==="beard"&&s.push(this.sec("Colore dei capelli e della barba",this.sw(Cn,t.hairCol,a=>{t.hairCol=a,this.apply()}))),(e==="ears"||e==="head")&&s.push(...this.style(t.style[e],["Principale","Secondario","Dettagli"],()=>this.apply(),!0)),e==="head"&&s.push(r("Secondo colore della pelle","skin2"))),s}pFx(){let t=V.look;return[this.sec("Aura",_("div.grid.txtg",Sc.map(e=>this.tile("aura",e))),this.sw(Cn,t.auraCol,e=>{t.auraCol=e,this.apply()})),this.sec("Quando stendi qualcuno",_("div.grid.txtg",Ya.map(e=>this.tile("killfx",e)))),this.sec("Mossa",_("div.grid.txtg",Za.map(e=>this.tile("emote",e))))]}pSave(){let t=this.app.thumbs;return[this.sec("I tuoi look",_("div.grid",V.presets.map((e,i)=>_("div.tile.pre",e?t.full(e):_("div.empty","Vuoto"),_("div.row",e?this.btn("red","Usa",()=>{V.look=Qc(e),Jt(),this.refresh(!0)}):null,this.btn("",e?"Sovrascrivi":"Salva qui",()=>{let s=()=>{V.presets[i]=$2(V.look),Jt(),this.refresh(),this.toast("Look salvato","ok")};e?this.ask("Sovrascrivere questo look?","Quello salvato qui andr\xE0 perso.","Sovrascrivi",s):s()})))))),this.sec("Codice da condividere",_("p.hint","Mandalo a un amico: potr\xE0 copiare il tuo look."),_("div.row",this.btn("","Copia il mio codice",async()=>{let e="BAR1"+btoa(JSON.stringify(V.look));try{await navigator.clipboard.writeText(e),this.toast("Codice copiato","ok")}catch{this.dialog(_("h2","Il tuo codice"),_("textarea.txt",{readonly:!0,value:e}))}}),this.btn("","Inserisci un codice",()=>{let e,i=this.dialog(_("h2","Incolla il codice"),e=_("textarea.txt",{placeholder:"BAR1\u2026"}),_("div.row",this.btn("red","Applica",()=>{let s=null;try{s=Qc(JSON.parse(atob(e.value.trim().replace(/^BAR1/,""))))}catch{}if(!s)return nt("no"),this.toast("Codice non valido","no");let r=Jn(),a=0;for(let o of[...Object.keys(xs),"aura","killfx","emote"])Cc(o,s[o],bd(o,s[o]))||(this.tr[o]=s[o],s[o]=V.look[o]??r[o],a++);V.look=s,Jt(),i.remove(),this.refresh(!0),this.toast(a?`Look applicato. Ti mancano ${a} pezzi: puoi comprarli`:"Look applicato","ok")})))})),_("div.row",this.btn("","Torna al look iniziale",()=>this.ask("Tornare al look iniziale?","Se vuoi tenere quello attuale, salvalo prima.","Torna",()=>{V.look={...Jn(),hairCol:"#3b2417"},Jt(),this.refresh(!0)}))))]}arms(t=this.w,e){this.w=t;let i=this.app.stage,s=V.inv.filter(o=>Lt[o.w].slot===t).sort((o,l)=>Lt[l.w].r-Lt[o.w].r||l.q-o.q||Lt[l.w].price-Lt[o.w].price),r=this.sel=s.find(o=>o.u===e)||$u(V.load[t])||s[0];i.weapon(r),i.ts=i.spin=.25,this.app.thumbs.clear();let a=this.scr==="arma"&&this.lastU===r.u&&this.body?.scrollTop||0;this.lastU=r.u,this.show("arma",this.bar("Arsenale",()=>{i.weapon(null),this.home()}),_("div.rot",{onpointerdown:o=>this.drag(o)}),_("div.panel",_("nav.tabs",yc.map((o,l)=>_("button"+(l===t?".on":""),{onclick:()=>{nt("ui"),this.arms(l)}},o))),this.body=_("div.body",...this.tiers(s,o=>o.w,o=>_("div.grid.wg",o.map(l=>this.wt(l,l===r,()=>{nt("ui"),this.arms(t,l.u)},V.load[t]===l.u?"In uso":"")))),this.detail(r)))),this.body.scrollTop=a}tiers(t,e,i,s=[2,1,0]){return s.map(r=>{let a=t.filter(o=>Lt[e(o)].r===r);return a.length?_("section.tier",{style:{"--q":Yi[r].c}},_("h3",Yi[r].pl,_("small",String(a.length))),i(a)):null}).filter(Boolean)}tag(t){return`${Zn(t.w).n} \xB7 ${Lt[t.w].kind}`+(t.q?" "+_c(t.q):"")}wt(t,e,i,s,r){let a=Lt[t.w],o=Zn(t.w);return _("button.wt"+(e?".on":""),{style:{"--q":o.c},onclick:i},this.app.thumbs.weapon(t),_("span",a.name,t.q?_("i.sr",{"aria-label":t.q+" stelle"},_c(t.q)):null),s?_("i.tg",s):null,r)}statRows(t){let e=ys(t),i=Lt[t.w],s=[],r=(o,l,c,d)=>s.push(_("div.st",_("span",o),_("i",_("u",{style:{transform:`scaleX(${Math.max(.03,Math.min(1,l/c))})`}})),_("b",d))),a=(o,l=0)=>o.toLocaleString("it-IT",{maximumFractionDigits:l});if(i.slot<2){let o=(e.dmg+(e.proj?.splash||0))*e.pellets;r("Danno",o,135,e.pellets>1?`${a(e.dmg)}\xD7${e.pellets}`:a(o)),r("Cadenza",e.rpm,1200,a(e.rpm)),r("Caricatore",e.mag,90,a(e.mag)),r("Ricarica",4.5-e.reload,4,a(e.reload,1)+" s"),r("Precisione",6-e.spread[0],6,a(Math.max(0,100-e.spread[0]*15))+"%"),e.proj||r("Gittata",e.fall[1],90,a(Math.min(200,e.fall[1]))+" m")}else i.slot===2?(r("Danno",e.dmg,110,a(e.dmg)),r("Velocit\xE0",e.rpm,130,a(e.rpm)),r("Portata",e.reach,4,a(e.reach,1)+" m"),r("Agilit\xE0",e.mob-.85,.35,"+"+a((e.mob-1)*100)+"%")):(e.thr?.splash&&r("Danno",e.thr.splash,110,a(e.thr.splash)),e.thr?.r&&r("Raggio",e.thr.r,5.5,a(e.thr.r,1)+" m"),e.self?.boost&&r("Salto",e.self.boost,16,a(e.self.boost**2/41,1)+" m"),e.self?.heal&&r("Cura",e.self.heal,100,a(e.self.heal)),r("Attesa",20-e.cd,18,e.cd+" s"));return _("div.sts",s)}detail(t){let e=Lt[t.w],i=Zn(t.w),s=V.load[e.slot]===t.u,r=In(t);t.ao||=[],t.att||={};let a=()=>this.arms(this.w,t.u);return _("div.det",_("div.dh",_("div",_("h2",e.name),_("p.q",{style:{"--q":i.c}},this.tag(t)+(t.k?` \xB7 ${Te(t.k)} stesi`:""))),_("div.row",s?_("span.used",ii("check"),"In uso"):this.btn("red","Equipaggia",()=>{V.load[e.slot]=t.u,Jt(),a()},"swap"),this.btn("","Vendi",()=>this.sell(t)))),_("p.hint",e.d+(t.q?` Le stelle le danno +${Math.round($a[t.q].b*100)}% di danno.`:"")+` Vale ${Te(r)} monete.`),this.statRows(t),e.slot<2?Object.entries(vs).filter(([o])=>Ur(t.w,o)).map(([o,l])=>this.sec(l.n,_("div.chips",_("button"+(t.att[o]?"":".on"),{onclick:()=>{nt("swap"),delete t.att[o],Jt(),a()}},"Nessuno"),Object.entries(l.o).map(([c,[d,p]])=>{let h=t.ao.includes(c);return _("button"+(t.att[o]===c?".on":""),{onclick:()=>{if(h)nt("swap");else{if(!Vs(p))return nt("no"),this.toast(`Servono ${Te(p)} monete`,"no");t.ao.push(c),nt("buy")}t.att[o]=c,Jt(),a()}},d,h?null:_("i.pr",ii("coin"),Te(p)))})))):null,this.sec("Livrea",this.chips([["o","Originale"],...zr.map((o,l)=>[l,o.n])],t.skin.n==="Originale"?"o":zr.findIndex(o=>o.n===t.skin.n),o=>{t.skin=o==="o"?An(t.w):{...zr[o]},Jt(),a()})),...this.style(t.skin,["Corpo","Struttura","Dettagli"],()=>{t.skin.n="Su misura",Jt(),clearTimeout(this.at),this.at=setTimeout(()=>this.app.stage.weapon(t),40)},!0))}sell(t){if(!Ic(t))return nt("no"),this.toast(`\xC8 la tua unica arma per lo slot ${yc[Lt[t.w].slot].toLowerCase()}: compra un\u2019altra prima di venderla`,"no");let e=In(t),i=Ju(t),s=Math.round(e*1.05/5)*5,r=_("b.bp"),a=_("p.hint"),o=()=>{r.replaceChildren(Li(s));let c=s/e;a.textContent=c<.85?"Affare: andr\xE0 via in un attimo.":c<1.05?"Prezzo giusto: un paio di minuti.":c<1.3?"Un po\u2019 alto: serve pazienza.":"Caro: potresti aspettare parecchio."};o();let l=this.dialog(_("h2","Vendi "+Lt[t.w].name),_("p",`Valore di mercato: ${Te(e)} monete`),_("div.sellrow",_("div",_("h3","Metti in vendita"),r,_("input",{type:"range",min:.5,max:2,step:.01,value:1.05,oninput:c=>{s=Math.round(e*c.target.value/5)*5,o()}}),a,this.btn("red","Pubblica annuncio",()=>{if(V.sales.length>=4)return nt("no"),this.toast("Hai gi\xE0 4 annunci: ritirane uno","no");dm(t,s),l.remove(),this.toast("Annuncio pubblicato: gli acquirenti arrivano anche mentre giochi","ok"),this.scr==="arma"?this.arms(this.w):this.market()},"buy")),_("div",_("h3","Subito al mercante"),_("b.bp",Li(i)),_("p.hint","Paga il 70% del valore, all\u2019istante."),this.btn("","Vendi subito",()=>{let c=cm(t);nt("sell"),l.remove(),this.toast(`+${Te(c)} monete`,"ok"),this.scr==="arma"?this.arms(this.w):this.market()}))));l.firstChild.classList.add("wide")}market(t=this.mk){this.mk=t;let e=this.app.thumbs,i=this.mkT===t&&this.scr==="mercato"?this.body.scrollTop:0;this.mkT=t,e.clear(),this.app.stage.weapon(null),this.app.stage.focus("");let s=V.sales.filter(o=>o.sold||o.offers.length).length;this.nx=null;let r,a=(o,l,c)=>_("div.mr",{style:{"--q":Zn(o.w).c}},e.weapon(o),_("div.mi",_("b",Lt[o.w].name,o.q?_("i.sr",{"aria-label":o.q+" stelle"},_c(o.q)):null),...l),_("div.me2",...c));if(t==="negozio"){let o=Object.keys(Lt).filter(c=>this.fs<0||Lt[c].slot===this.fs).sort((c,d)=>Lt[c].slot-Lt[d].slot||Lt[c].price-Lt[d].price),l=c=>{let d=Zu(c),p=am(c),h=p[39]-p[19],u=V.inv.filter(x=>x.w===c).length,f={w:c,q:0,skin:An(c),att:{}};return a(f,[_("span",Lt[c].kind+(u?` \xB7 ne hai ${u}`:"")),_("div.tr"+(h>0?".up":".dn"),Z2(p),ii(h>0?"up":"down"),`${h>0?"+":"\u2212"}${Math.abs(h*100).toFixed(0)}%`)],[_("button.btn.red",{onclick:()=>this.inspect(f,d,()=>om(c))},Li(d))])};r=[_("div.fslot",this.chips([[-1,"Tutte"],...yc.map((c,d)=>[d,c])],this.fs,c=>{this.fs=c,this.mkT=null,this.market()})),...this.tiers(o,c=>c,c=>_("div.ml",c.map(l)),[0,1,2])]}else if(t==="casse")r=Rm(this);else if(t==="annunci"){let l=(this.ls&&Math.floor(Date.now()/48e4)===this.lsT?this.ls:(this.lsT=Math.floor(Date.now()/48e4),this.ls=Ku().list)).filter(c=>!V.bought.includes(c.item.u));r=[this.nx=_("p.hint",""),_("div.ml",l.map(c=>{let d=c.price/c.val-1;return a(c.item,[_("span",_("em",Zn(c.item.w).n),` \xB7 da ${c.seller}`),_("span.dv"+(d<-.03?".g":d>.08?".b":""),Math.abs(d)<.03?"Prezzo giusto":`${Math.abs(d*100).toFixed(0)}% ${d<0?"sotto":"sopra"} il valore`)],[_("button.btn.red",{onclick:()=>this.inspect(c.item,c.price,()=>hm(c),c)},Li(c.price))])})),l.length?null:_("p","Hai svuotato la bacheca: torna tra qualche minuto.")]}else r=[V.sales.length?_("div.ml",V.sales.map(o=>a(o.item,[_("span",o.sold?`Venduta a ${o.buyer}`:`In vendita a ${Te(o.price)} (vale ${Te(In(o.item))})`),...o.offers.map(l=>o.sold?null:_("div.of",`${l.n} offre ${Te(l.p)}`,this.btn("mini","Accetta",()=>{pm(o,l),this.market()},"sell"),this.btn("mini","No",()=>{mm(o,l),this.market()},"back")))],[o.sold?this.btn("red",["Ritira ",Li(o.sold)],()=>{Pc(o),this.market()},"sell"):this.btn("","Ritira annuncio",()=>{Pc(o),this.market()},"back")]))):_("p","Nessun annuncio attivo. Scegli un\u2019arma qui sotto e decidi il prezzo."),this.sec("Le tue armi",_("div.grid.wg.six",V.inv.map(o=>this.wt(o,!1,()=>{nt("ui"),this.sell(o)},Te(In(o))))))];this.show("mercato",this.bar("Mercato"),_("nav.tabs",[["negozio","Mercante"],["casse","Casse"+(ro()?` (${ro()})`:"")],["annunci","Annunci"],["vendite","Le mie vendite"+(s?` (${s})`:"")]].map(([o,l])=>_("button"+(o===t?".on":""),{onclick:()=>{nt("ui"),this.market(o)}},l))),this.body=_("div.body.mk",...r)),this.body.scrollTop=i}inspect(t,e,i,s){nt("ui");let r=Lt[t.w],a=Zn(t.w),o=_("span"),l=()=>o.replaceChildren("Compra ",Li(s?s.price:e));l();let c=_("p.say",s?`${s.seller}: \u201C${["\xC8 come nuova, giuro.","Mi serve spazio in cantina.","L\u2019ho usata solo la domenica.","Prezzo da amici."][t.u.length%4]}\u201D`:r.d),d=s?Math.round(s.price*.88/5)*5:0,p=_("b",Te(d)),h=this.dialog(_("div.ins",_("div",this.app.thumbs.weapon(t),_("h2",r.name),_("p.q",{style:{"--q":a.c}},this.tag(t)),c),_("div",this.statRows(t),s?_("div.hag",_("button.ib",{"aria-label":"Offri meno",onclick:()=>{d=Math.max(5,d-Math.max(5,Math.round(s.price*.03/5)*5)),p.textContent=Te(d),nt("ui")}},"\u2212"),p,_("button.ib",{"aria-label":"Offri di pi\xF9",onclick:()=>{d=Math.min(s.price,d+Math.max(5,Math.round(s.price*.03/5)*5)),p.textContent=Te(d),nt("ui")}},"+"),this.btn("","Offri",()=>{let u=um(s,d);c.textContent=u.t==="ok"?`${s.seller}: \u201CAffare fatto a ${Te(d)}!\u201D`:u.t==="contro"?`${s.seller}: \u201CFacciamo ${Te(u.p)} e non se ne parla pi\xF9.\u201D`:`${s.seller}: \u201CBasta trattare. ${Te(s.price)}, prendere o lasciare.\u201D`,u.t==="no"&&nt("no"),l()})):null,_("div.row",this.btn("","Chiudi",()=>{h.remove(),s&&this.market()},"back"),_("button.btn.red",{onclick:()=>{let u=i();if(!u)return nt("no"),this.toast("Monete insufficienti","no");nt("buy"),h.remove(),this.market(),this.got(u)}},o)))));h.firstChild.classList.add("wide")}got(t){let e=Lt[t.w],i=this.dialog(_("div.gotw",this.app.thumbs.weapon(t),_("h2",e.name+" \xE8 tua"),_("div.row",this.btn("","Pi\xF9 tardi",()=>i.remove(),"back"),this.btn("red","Equipaggia ora",()=>{V.load[e.slot]=t.u,Jt(),i.remove(),this.toast("Equipaggiata","ok")},"swap"))))}setBody(){let t=V.set,e=()=>{Jt(),this.app.applyAudio(),this.app.size()},i=(r,a,o)=>_("label.tg",_("span",a,o?_("small",o):null),_("input",{type:"checkbox",checked:t[r],onchange:l=>{nt("ui"),t[r]=l.target.checked,e()}})),s=r=>Math.round(r*100)+"%";return[this.sec("Comandi",_("div.sls",this.sl("Sensibilit\xE0",t.sens,.3,2.5,r=>{t.sens=r,e()},s),this.sl("Sensibilit\xE0 in mira",t.adsSens,.3,1.5,r=>{t.adsSens=r,e()},s),this.sl("Grandezza pulsanti",t.btn,.8,1.3,r=>{t.btn=r,e()},s),this.sl("Campo visivo",t.fov,80,120,r=>{t.fov=r,e()},r=>Math.round(r)+"\xB0")),i("assist","Aiuto alla mira","Solo con il touch"),i("autofire","Fuoco automatico","Spara da solo quando inquadri un nemico"),i("left","Comandi per mancini"),i("invert","Inverti asse verticale"),i("vib","Vibrazione")),this.sec("Audio e video",_("div.sls",this.sl("Effetti",t.vol,0,1,r=>{t.vol=r,e()},s),this.sl("Musica",t.music,0,1,r=>{t.music=r,e()},s)),_("label.f",_("span","Qualit\xE0"),this.seg([["auto","Auto"],["bassa","Bassa"],["media","Media"],["alta","Alta"]],t.quality,r=>{t.quality=r,e()})),i("fps","Mostra fotogrammi al secondo")),_("p.hint","Con tastiera: WASD muovi, mouse mira, Spazio salta, Maiusc scivola, R ricarica, 1-2-3 armi, G utilit\xE0, Tab classifica.")]}secret(){let t,e=()=>{let i=t.value.trim().toLowerCase();if(i){if(i!=="agatapietro!")return nt("no"),this.toast("Codice non valido","no");V.coins+=1e4,Jt(!0),t.value="",nt("sell"),this.money(),this.toast(`+${Te(1e4)} monete`,"ok")}};return this.sec("Codice segreto",t=_("input.txt",{type:"text","aria-label":"Codice segreto",autocapitalize:"none",autocomplete:"off",spellcheck:"false",onkeydown:i=>{i.key==="Enter"&&e()}}),_("div.row",this.btn("","Riscatta",e)))}settings(){this.show("set",this.bar("Impostazioni"),_("div.body",...this.setBody(),this.secret(),this.sec("Novit\xE0",_("div.row",this.btn("","Leggi le novit\xE0",()=>this.news()))),this.sec("Salvataggio",_("p.hint","Monete, armi e look restano solo su questo dispositivo."),this.btn("","Cancella tutto e ricomincia",()=>this.ask("Ricominciare da zero?","Perderai monete, armi, look e livello. Non si pu\xF2 annullare.","Cancella tutto",()=>rm())))))}pause(){let t=!!this.app.G?.net;this.show("pausa",_("div.dlg.wide",_("div.dh",_("h2",t?"Menu":"Pausa"),_("div.row",this.btn("","Abbandona",()=>this.ask("Abbandonare la partita?",t?"Uscirai anche dalla stanza e non riceverai la ricompensa.":"Non riceverai la ricompensa.","Abbandona",()=>this.app.menu()),"back"),this.btn("red","Riprendi",()=>{this.app.full(),this.app.pause(!1)}))),_("div.body",t?_("p.hint","Online la partita va avanti anche mentre sei qui."):null,...this.setBody())))}result(t,e){this.show("result",_("div.panel.res",_("h1",t.outcome?`${{win:"Vittoria!",lose:"Sconfitta",draw:"Pareggio"}[t.outcome]} ${t.score[0]} \u2013 ${t.score[1]}`:t.pos===1?"Hai vinto!":`${t.pos}\xB0 posto`),_("div.gain",_("div",Li(t.coins),_("span","monete")),_("div",_("b","+"+Te(t.xp)),_("span","esperienza")),t.lvl?_("div.lv",_("b","Livello "+t.l1.l),_("span",`premio ${Te(t.lvl)} monete`)):null,t.box?_("div.gbox",Kc(0),_("div",_("b","Cassa comune!"),_("span",`gratis, ${t.box} di ${Gr} oggi`))):null),_("div.body",md(t.rank)),_("div.row",...t.online?[this.btn("","Esci dalla stanza",()=>{this.app.net.send({t:"lobby.leave"}),this.app.menu()},"back"),this.btn("red","Torna alla stanza",async()=>{await this.app.menu(),this.app.online.open()})]:[this.btn("","Menu",()=>this.app.menu(),"back"),t.box?this.btn("","Apri la cassa",async()=>{await this.app.menu(),this.market("casse"),jc(this,"comune")}):null,this.btn("red","Rigioca",()=>this.app.play())])))}};function Z2(n){let t=Math.min(...n),e=Math.max(...n),i=e-t||1,s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 80 22"),s.setAttribute("class","spk");let r=document.createElementNS("http://www.w3.org/2000/svg","polyline");return r.setAttribute("points",n.map((a,o)=>`${(o/(n.length-1)*78+1).toFixed(1)},${(20-(a-t)/i*18).toFixed(1)}`).join(" ")),s.append(r),s}var zm="wss://baruffa.titanclashnatale.workers.dev";var Sd="baruffa-sessione",oo=()=>location.protocol==="file:"||location.hostname.endsWith(".github.io")?zm:(location.protocol==="https:"?"wss://":"ws://")+location.host+"/ws",J2=()=>{try{return localStorage.getItem(Sd)}catch{return null}},Md=n=>{try{n?localStorage.setItem(Sd,n):localStorage.removeItem(Sd)}catch{}},eh=class{constructor(){this.ws=null,this.opening=null,this.handlers={},this.waiting=new Map,this.rid=0,this.delay=1e3,this.retry=null,this.token=J2(),this.clear(),setInterval(()=>this.send({t:"ping"}),2e4)}clear(){this.name=null,this.friends=[],this.incoming=[],this.outgoing=[],this.lobby=null,this.invites=[]}on(t,e){return(this.handlers[t]||=new Set).add(e),()=>this.handlers[t].delete(e)}emit(t,e){for(let i of this.handlers[t]||[])i(e)}get pending(){return this.incoming.length+this.invites.length}get connecting(){return!this.name&&!!this.token&&!!oo()&&(!!this.opening||!!this.retry||this.resuming)}start(){this.token&&oo()&&this.resume()}open(){return this.ws?.readyState===1?Promise.resolve():this.opening||=new Promise((t,e)=>{let i=oo();if(!i)return e(new Error("Il server online non \xE8 configurato"));let s=new WebSocket(i),r=()=>{clearTimeout(a),this.opening=null,e(new Error("Il server non risponde"))},a=setTimeout(()=>s.close(),8e3);s.onopen=()=>{clearTimeout(a),this.ws=s,this.opening=null,this.delay=1e3,t()},s.onmessage=o=>this.receive(o.data),s.onclose=()=>{this.ws===s?this.lost():r()}})}lost(){let t=this.lobby?.state==="match",e=this.name;this.ws=null;for(let i of this.waiting.values())i.ko(new Error("Collegamento perso"));this.waiting.clear(),this.clear(),t?this.emit("abort","Collegamento perso: sei uscito dalla partita"):e&&this.emit("notice","Collegamento perso, riprovo\u2026"),this.schedule(),this.emit("change")}schedule(){!this.token||this.retry||(this.retry=setTimeout(()=>{this.retry=null,this.resume()},this.delay),this.delay=Math.min(15e3,this.delay*2))}async resume(){this.resuming=!0;try{await this.auth("resume",{token:this.token})}catch(t){/Sessione scaduta/.test(t.message)?(this.token=null,Md(null)):this.schedule()}this.resuming=!1,this.emit("change")}send(t){this.ws?.readyState===1&&this.ws.send(JSON.stringify(t))}request(t,e={}){return new Promise((i,s)=>{if(this.ws?.readyState!==1)return s(new Error("Non sei collegato al server"));let r=++this.rid,a=setTimeout(()=>{this.waiting.delete(r),s(new Error("Il server non risponde"))},15e3);this.waiting.set(r,{ok:o=>{clearTimeout(a),i(o)},ko:o=>{clearTimeout(a),s(o)}}),this.send({...e,t,rid:r})})}async auth(t,e){clearTimeout(this.retry),this.retry=null,await this.open();let i=await this.request(t,e);this.name=i.name,this.token=i.token,Md(i.token),this.emit("login",i.name),this.emit("change")}register(t,e){return this.auth("register",{name:t,pass:e})}login(t,e){return this.auth("login",{name:t,pass:e})}async logout(){await this.request("logout").catch(()=>{}),this.token=null,Md(null),this.clear(),this.emit("change")}receive(t){let e;try{e=JSON.parse(t)}catch{return}if(e.t==="ok"||e.t==="err"){let i=this.waiting.get(e.rid);return i?(this.waiting.delete(e.rid),e.t==="ok"?i.ok(e):i.ko(new Error(e.msg))):void 0}if(e.t==="g")return this.emit("g",e);if(e.t==="friends")this.friends=e.friends,this.incoming=e.incoming,this.outgoing=e.outgoing;else if(e.t==="lobby")this.lobby=e.lobby,e.lobby&&(this.invites=this.invites.filter(i=>i.id!==e.lobby.id));else if(e.t==="invite")this.invites=[...this.invites.filter(i=>i.from!==e.from),e],this.emit("invite",e);else if(e.t==="kicked"){let i=this.ws,s=this.lobby?.state==="match";this.ws=null,i.close(),this.token=null,this.clear(),s?this.emit("abort","Sei entrato da un altro dispositivo"):this.emit("notice","Sei entrato da un altro dispositivo")}else{if(e.t==="notice")return this.emit("notice",e.msg);if(e.t==="match")return this.emit("match",e);if(e.t==="abort")return this.emit("abort",e.msg);if(e.t==="left")return this.emit("left",e.name)}this.emit("change")}};var K2=1/20,j2=["falco","spillo","pugnale","granata"],Q2=/^#[0-9a-f]{6}$/i,t_=Math.random,jt=(n,t,e,i=0)=>typeof n=="number"&&isFinite(n)?Math.min(e,Math.max(t,n)):i,Ge=n=>Math.round(n*100)/100,Om=n=>Math.atan2(Math.sin(n),Math.cos(n)),e_=n=>[...String(n)].reduce((t,e)=>Math.imul(t,31)+e.charCodeAt(0)>>>0,7);function km(n){return j2.map((t,e)=>{let i=Array.isArray(n)?n[e]:null;if(!i||!Object.hasOwn(Lt,i.w)||Lt[i.w].slot!==e)return fn(t);let s=fn(i.w,Math.floor(jt(i.q,0,4)));s.roll=jt(i.roll,-.02,.04);for(let r of"abcgp")Q2.test(i.skin?.[r])&&(s.skin[r]=i.skin[r]);s.skin.pat=Math.floor(jt(i.skin?.pat,0,Yn.length-1,s.skin.pat)),Object.hasOwn(Ei,i.skin?.fin)&&(s.skin.fin=i.skin.fin);for(let r in vs)Ur(i.w,r)&&Object.hasOwn(vs[r].o,i.att?.[r])&&(s.att[r]=i.att[r]);return s})}var Bm=n=>Qc(n)||{...Jn(),hairCol:"#3b2417"},wd=(n,t)=>({look:n,items:t.map(({w:e,q:i,roll:s,skin:r,att:a})=>({w:e,q:i,roll:s,skin:r,att:a}))});function Hm(n,t){let e=n.mode==="tutti"?0:n.mode,i=new Set(t.map(a=>a.name.toLowerCase())),s=dn.filter(a=>!i.has(a.toLowerCase())).sort(()=>t_()-.5);return(e?[0,1].flatMap(a=>Array(Math.max(0,e-t.filter(o=>o.team===a).length)).fill(a)):Array(Math.max(0,Math.min(n.bots,12-t.length))).fill(0)).map((a,o)=>({name:s[o],team:a,look:Or(),items:wd(null,cd()).items}))}var ih=class{constructor(t,e){this.net=t,this.myName=t.name,this.match=e,this.host=e.host,this.isHost=e.host===t.name,this.opt=e.settings;let i=e.players.find(l=>l.name===t.name),s=e.settings.mode!=="tutti",r=l=>s&&l!==i.team?1:0,a=e.players.map(l=>({nid:"p:"+l.name,name:l.name,owner:l.name,abs:l.team,team:r(l.team),isBot:!1,look:un(Bm(l.profile?.look)),items:km(l.profile?.items)})),o=e.bots.map((l,c)=>({nid:"b:"+c,name:String(l.name).slice(0,16),owner:e.host,abs:l.team===1?1:0,team:r(l.team===1?1:0),isBot:!0,look:un(Bm(l.look)),items:km(l.items)}));this.order=[...a,...o],this.roster=[this.order.find(l=>l.owner===t.name&&!l.isBot),...this.order.filter(l=>l.isBot||l.owner!==t.name)],this.events=[],this.acc=0,this.ready=new Set,this.go=!1,this.wait=0,this.game=null,this.aborted=null,this.byId=new Map,this.off=[t.on("g",l=>this.receive(l.from,l.d)),t.on("left",l=>this.leftGame(l))]}dispose(){this.off.forEach(t=>t()),this.off=[]}attach(t){this.game=t;for(let e of t.fighters)this.byId.set(e.nid,e);for(let e of this.gone||[])this.leftGame(e);this.isHost||this.net.send({t:"g",d:{ready:1}})}spawnPoint(t,e){let i=e_(this.match.id),s=this.order.findIndex(a=>a.nid===t.nid);if(this.opt.mode!=="tutti"){let a=[...e].sort((c,d)=>c[0]+c[2]*.37-d[0]-d[2]*.37),o=this.order[s].abs,l=this.order.slice(0,s).filter(c=>c.abs===o).length;return a[o^i&1?a.length-1-l:l]}let r=[e[i%e.length]];for(;r.length<=s;)r.push(e.reduce((a,o)=>{let l=Math.min(...r.map(c=>Math.hypot(o[0]-c[0],o[2]-c[2])));return l>a[0]?[l,o]:a},[-1,e[0]])[1]);return r[s]}push(...t){this.events.push(t)}hit(t,e,i,s){e&&this.push("hit",t.nid,e.nid,i,s.head?1:0,s.w||null)}dmg(t,e,i){this.push("dmg",t.nid,e.nid,i)}affect(t,e,i){this.push("fx",e.nid,t.nid,i)}die(t,e,i){this.push("die",t.nid,e?.nid||null,i.w||null,i.head?1:0)}shot(t,e,i){this.push("shot",t.nid,e,i.map(s=>[Ge(s[0]),Ge(s[1]),Ge(s[2]),s[3]]))}proj(t,e,i){this.push("proj",t.nid,e,[i.x,i.y,i.z,i.vx,i.vy,i.vz].map(Ge))}med(t){this.push("med",t)}end(){this.isHost&&(this.push("end",this.game.fighters.map(t=>[t.nid,t.kills,t.deaths,t.heads,t.dmgDone,t.best])),this.flush())}state(t){return[t.nid,t.life,t.alive?1:0,Ge(t.x),Ge(t.y),Ge(t.z),Ge(t.vx),Ge(t.vy),Ge(t.vz),Ge(t.yaw),Ge(t.pitch),t.cur,t.ground?1:0,Ge(t.crouch),Ge(t.ads),Ge(t.throwT),Ge(t.swing),Ge(t.reloadT),Ge(t.raise),Ge(t.protect),Ge(t.freeze),Math.ceil(t.hp)]}flush(){let t=this.game,e={s:t.fighters.filter(i=>!i.remote).map(i=>this.state(i)),e:this.events};this.isHost&&(e.c=Ge(t.left)),this.events=[],this.acc=0,this.net.send({t:"g",d:e})}update(t){!this.go&&this.isHost&&(this.wait+=t,(this.match.players.every(e=>e.name===this.host||this.ready.has(e.name)||this.gone?.includes(e.name))||this.wait>20)&&(this.go=!0,this.net.send({t:"g",d:{go:1}}))),this.acc+=t,this.acc>=K2&&this.flush()}receive(t,e){if(e.ready)return void this.ready.add(t);if(e.go&&t===this.host)return void(this.go=!0);let i=this.game;if(i){t===this.host&&typeof e.c=="number"&&!this.isHost&&(i.left=jt(e.c,0,3600,i.left));for(let s of Array.isArray(e.e)?e.e:[])Array.isArray(s)&&this.event(t,s);for(let s of Array.isArray(e.s)?e.s:[])Array.isArray(s)&&this.snapshot(t,s)}}of(t,e){let i=this.byId.get(t);return i&&i.owner===e&&i.remote?i:null}snapshot(t,e){let i=this.of(e[0],t);if(!i)return;let[,s,r,a,o,l,c,d,p,h,u,f,x,m,g,y,M,b,A,E,v,T]=e,L={x:jt(a,-99,99),y:jt(o,-20,99),z:jt(l,-99,99),vx:jt(c,-60,60),vy:jt(d,-60,60),vz:jt(p,-60,60),yaw:jt(h,-7,7),pitch:jt(u,-1.6,1.6),age:0};if(s>i.life&&(i.life=s,r&&this.appear(i,L)),s!==i.life||(i.net=L,T<i.hp&&(i.flash=1),i.hp=jt(T,-999,150),!i.alive))return;let C=jt(M,0,1.2);C>0&&!(i.swing>0)&&i.items[i.cur].s.slot===2&&nt(i.items[i.cur].s.snd,i,.6),Object.assign(i,{cur:Math.floor(jt(f,0,2)),ground:!!x,crouch:jt(m,0,1),ads:jt(g,0,1),throwT:jt(y,0,1.2),swing:C,reloadT:jt(b,0,1.2),raise:jt(A,0,1),protect:jt(E,0,2),freeze:jt(v,0,9)}),i.h=1.72-.6*i.crouch,i.eye=1.62-.68*i.crouch}appear(t,e){let i=this.game;t.revive(),Object.assign(t,{x:e.x,y:e.y,z:e.z,yaw:e.yaw,pitch:e.pitch,net:e}),t.rig&&(t.rig.root.visible=!0,t.rig.mat.u.uGone.value=0),i.first||(nt("spawn",t,.5),i.fx.burst({x:t.x,y:t.y+1,z:t.z},12,"#9be8ff",3,{size:.12,life:.5,glow:1.5}))}move(t,e){t.kick=Math.max(0,t.kick-e*9),t.flash=Math.max(0,t.flash-e*7),t.protect=Math.max(0,t.protect-e);let i=t.net;if(!i||!t.alive)return;i.age+=e;let s=Math.min(i.age,.2),r=i.x+i.vx*s,a=i.z+i.vz*s,o=i.y,l=1-Math.exp(-e*16);Math.hypot(r-t.x,o-t.y,a-t.z)>4?(t.x=r,t.y=o,t.z=a):(t.x+=(r-t.x)*l,t.y+=(o-t.y)*l,t.z+=(a-t.z)*l),t.yaw=Om(t.yaw+Om(i.yaw-t.yaw)*l),t.pitch+=(i.pitch-t.pitch)*l,t.vx=i.vx,t.vy=i.vy,t.vz=i.vz;let c=Math.hypot(t.vx,t.vz),d=this.game.me;t.ground&&t.crouch<.5&&c>2&&(t.stepD+=c*e,t.stepD>2.5&&(t.stepD=0,Math.hypot(t.x-d.x,t.z-d.z)<22&&nt("step",t,.75)))}event(t,[e,i,s,r,a,o]){let l=this.game;if(e==="die"){let c=this.of(i,t);c&&c.alive&&l.kill(c,this.byId.get(s)||null,{w:Object.hasOwn(Lt,r)?r:void 0,head:!!a})}else if(e==="hit"){let c=this.byId.get(i),d=this.of(s,t);c&&!c.remote&&d&&l.hurt(c,jt(r,1,400,1),d,{head:!!a,w:Object.hasOwn(Lt,o)?o:void 0,scaled:!0})}else if(e==="dmg"){let c=this.of(i,t),d=this.byId.get(s);c&&d&&(d.dmgDone+=jt(r,0,150))}else if(e==="fx"){let c=this.of(i,t),d=this.byId.get(s);c&&d&&!d.remote&&d.alive&&r&&l.apply(d,c,{vx:jt(r.vx,-30,30),vz:jt(r.vz,-30,30),vy:r.vy===void 0?void 0:jt(r.vy,-30,30),keep:jt(r.keep,0,1),freeze:jt(r.freeze,0,9),slow:jt(r.slow,0,9),burn:jt(r.burn,0,9),...typeof r.tx=="number"?{tx:jt(r.tx,-99,99),ty:jt(r.ty,-20,99),tz:jt(r.tz,-99,99)}:null,w:Object.hasOwn(Lt,r.w)?r.w:void 0})}else if(e==="shot"){let c=this.of(i,t);c&&c.alive&&Array.isArray(r)&&this.showShot(c,c.items[Math.floor(jt(s,0,2))],r.slice(0,12))}else if(e==="proj"){let c=this.of(i,t);c&&Array.isArray(r)&&this.ghost(c,Math.floor(jt(s,0,3)),r)}else if(e==="med"){let c=l.medkits[i];c&&(c.on=!1,c.t=16,c.o.visible=!1)}else if(e==="end"&&t===this.host&&!this.isHost&&Array.isArray(i)){for(let[c,d,p,h,u,f]of i){let x=this.byId.get(c);x&&Object.assign(x,{kills:jt(d,0,999),deaths:jt(p,0,999),heads:jt(h,0,999),dmgDone:jt(u,0,1e6),best:jt(f,0,999)})}l.end()}}showShot(t,e,i){let s=this.game,r=e.s;if(r.proj||r.slot===2)return;t.kick=1,t.protect=0;let a=t.rightOff(.16,-.13,.75,new H),o={x:t.x,y:t.y+t.eye,z:t.z};nt(r.silent?"silent":r.snd,t,.75),!r.beam&&!r.silent&&(s.fx.add(a.x,a.y,a.z,t.vx,0,t.vz,.3,.05,"#ffd27a",{glow:3}),s.fx.flash(a,"#ffb45a",14,7,.06));for(let l of i){if(!Array.isArray(l))continue;let c={x:jt(l[0],-200,200),y:jt(l[1],-50,200),z:jt(l[2],-200,200)};if(s.fx.tracer(a.x,a.y,a.z,c.x,c.y,c.z,...ld(e)),l[3]===1)s.fx.burst(c,3,"#ff8f7a",2.4,{size:.06,life:.3,grav:6});else if(l[3]===2){let d=c.x-o.x,p=c.y-o.y,h=c.z-o.z,u=Math.hypot(d,p,h)||1;s.world.ray(o.x,o.y,o.z,d/u,p/u,h/u,u+.2),s.world.rs&&s.fx.impact(c,{x:s.world.nx,y:s.world.ny,z:s.world.nz},s.world.rs.mat)}}}ghost(t,e,i){let s=this.game,r=t.items[e],a=r.s,o=e===3?a.thr:a.proj;if(!o)return;let[l,c,d,p,h,u]=i.map(x=>jt(x,-200,200)),f={x:l,y:c,z:d,vx:p,vy:h,vz:u,by:t,s:a,q:o,id:a.id,ghost:!0};e===3?(Object.assign(f,{g:17,life:o.fuse||5,fuse:!!o.fuse,bounce:o.bounce,spin:9}),f.o=new re(ts([{name:r.it.w,st:r.it.skin}]),t.wm[3].mat),f.o.scale.setScalar(1.5),nt("swish",t,.5)):(Object.assign(f,{g:o.grav,life:o.life||4,ric:o.ric}),o.model&&(f.o=new re(ts([{name:o.model,st:r.it.skin,p:o.off||[0,0,0]}]),t.wm[e].mat)),t.kick=1,nt(a.snd,t,.75)),f.o&&s.root.add(f.o),s.proj.push(f)}leftGame(t){this.gone||=[],this.gone.includes(t)||this.gone.push(t);let e=this.byId.get("p:"+t);e&&(e.left=!0,e.alive=!1,e.respawn=0,e.rig&&(e.rig.root.visible=!1))}};var i_={online:"online",stanza:"in una stanza",partita:"in partita",offline:"non collegato"},Vm=n=>n==="tutti"?"Tutti contro tutti":`Squadre ${n} contro ${n}`,nh=class{constructor(t){this.app=t,this.net=t.net,this.view="",this.net.on("change",()=>this.refresh()),this.net.on("login",e=>{V.name=e,Jt()}),this.net.on("invite",e=>this.invite(e)),this.net.on("notice",e=>this.say(e))}get ui(){return this.app.ui}get here(){return this.ui.scr==="online"}say(t,e=""){this.app.mode==="gioco"?this.app.hud.toast(t,"ok"):this.ui.toast(t,e)}async ask(t,e){try{return await this.net.request(t,e)}catch(i){return nt("no"),this.ui.toast(i.message,"no"),null}}mine(){return{profile:wd(V.look,kr())}}sync(){this.net.lobby?.state==="wait"&&this.net.send({t:"lobby.profile",...this.mine()})}open(){let t=this.app;t.stage.weapon(null),t.stage.focus(""),this.view="",this.ui.show("online",this.ui.bar("Online"),this.body=_("div.body.onl")),!this.net.ws&&this.net.token&&this.net.resume(),this.sync(),this.refresh()}refresh(){if(!this.here){this.ui.scr==="home"&&this.ui.onlineDot();return}let t=oo()?this.net.name?"main":this.net.connecting?"wait":"auth":"none";t!==this.view&&(this.view=t,t==="none"?this.body.replaceChildren(_("p.hint","Il server online non \xE8 ancora configurato per questo sito. Vedi \u201COnline\u201D nel README.")):t==="wait"?this.body.replaceChildren(_("p.hint","Collegamento al server\u2026")):t==="auth"?this.body.replaceChildren(this.authForm()):this.body.replaceChildren(_("div.col",this.roomBox=_("section")),_("div.col",this.addForm(),this.friendsBox=_("section")))),t==="main"&&(this.roomBox.replaceChildren(...this.room()),this.friendsBox.replaceChildren(...this.friends()))}authForm(){let t,e,i=!1,s=async a=>{if(!i){i=!0;try{await this.net[a](t.value.trim(),e.value),nt("buy")}catch(o){nt("no"),this.ui.toast(o.message,"no")}i=!1}},r=a=>{a.key==="Enter"&&s("login")};return _("div.auth",_("p.hint","Per giocare con gli amici serve un account: bastano un nome utente e una password. Non c\u2019\xE8 recupero password: segnatela."),_("label",_("span","Nome utente"),t=_("input.txt",{maxlength:14,autocomplete:"username",autocapitalize:"none",spellcheck:"false",onkeydown:r})),_("label",_("span","Password"),e=_("input.txt",{type:"password",maxlength:64,autocomplete:"current-password",onkeydown:r})),_("div.row",this.ui.btn("","Crea account",()=>s("register")),this.ui.btn("red","Accedi",()=>s("login"))))}addForm(){let t,e=async()=>{let i=t.value.trim();if(!i)return;let s=await this.ask("friend.add",{name:i});s&&(t.value="",this.ui.toast(s.accepted?"Ora siete amici":"Invito inviato","ok"))};return _("section",_("h3","Aggiungi un amico"),_("div.add",t=_("input.txt",{maxlength:14,placeholder:"Nome utente","aria-label":"Nome utente dell\u2019amico",autocapitalize:"none",autocomplete:"off",spellcheck:"false",onkeydown:i=>{i.key==="Enter"&&e()}}),this.ui.btn("red","Invita",e)))}row(t,e,i,...s){return _("div.pl"+(i?"."+i:""),_("div.who",_("b",t),e?_("span",e):null),_("div.row",...s))}friends(){let t=this.net,e=t.lobby,i=r=>e?.members.some(a=>a.name===r),s={online:0,stanza:1,partita:2,offline:3};return[t.incoming.length?_("section",_("h3","Ti hanno chiesto l\u2019amicizia"),t.incoming.map(r=>this.row(r,"","new",this.ui.btn("mini.red","Accetta",()=>this.ask("friend.accept",{name:r})),this.ui.btn("mini","No",()=>this.ask("friend.remove",{name:r}))))):null,_("section",_("h3","Amici"),t.friends.length?[...t.friends].sort((r,a)=>s[r.status]-s[a.status]||r.name.localeCompare(a.name)).map(r=>this.row(r.name,i_[r.status],r.status,e&&e.state==="wait"&&r.status!=="offline"&&!i(r.name)?this.ui.btn("mini.red","Invita in stanza",async()=>{await this.ask("lobby.invite",{name:r.name})&&this.ui.toast(`Invito mandato a ${r.name}`,"ok")}):null,_("button.x",{"aria-label":"Togli "+r.name,onclick:()=>this.ui.ask("Togliere dagli amici?",r.name,"Togli",()=>this.ask("friend.remove",{name:r.name}))},ii("x")))):_("p.hint","Nessun amico ancora. Scrivi il suo nome utente qui sopra.")),t.outgoing.length?_("section",_("h3","Inviti mandati"),t.outgoing.map(r=>this.row(r,"in attesa","",this.ui.btn("mini","Ritira",()=>this.ask("friend.remove",{name:r}))))):null,_("p.hint.acc",`Sei ${t.name}. `,_("button.link",{onclick:()=>this.ui.ask("Uscire dall\u2019account?","Monete e armi restano su questo dispositivo.","Esci",()=>t.logout())},"Esci"))].filter(Boolean)}room(){let t=this.net,e=t.lobby;if(!e)return[_("h3","Gioca con gli amici"),...t.invites.map(c=>this.row(c.from,"ti invita nella sua stanza","new",this.ui.btn("mini.red","Entra",()=>this.join(c)),this.ui.btn("mini","No",()=>this.refuse(c)))),_("p.hint","Crea una stanza e invita gli amici, oppure aspetta un loro invito."),_("div.row",this.ui.btn("red","Crea stanza",()=>{this.app.full(),this.ask("lobby.create",this.mine())},"buy"))];let i=e.host===t.name,s=e.settings,r=s.mode!=="tutti",a=e.members.find(c=>c.name===t.name),o=(c,d,p)=>_("div.f",_("span",c),this.ui.seg(p,s[d],h=>this.ask("lobby.settings",{settings:{[d]:h}}))),l=c=>c.map(d=>this.row(d.name,d.name===e.host?"capo stanza":"",d.name===t.name?"self":"",i&&d.name!==t.name&&e.state==="wait"?this.ui.btn("mini","Togli",()=>this.ask("lobby.kick",{name:d.name})):null));return[_("h3",i?"La tua stanza":`Stanza di ${e.host}`),r?_("div.teams2",[0,1].map(c=>_("div",_("h4",c?"Squadra Rossa":"Squadra Blu"),l(e.members.filter(d=>d.team===c)),a.team!==c&&e.state==="wait"?this.ui.btn("mini","Passa qui",()=>this.ask("lobby.team",{team:c})):null))):_("div",l(e.members)),i&&e.state==="wait"?_("div.opts",_("div.f",_("span","Mappa"),_("select.sel",{onchange:c=>this.ask("lobby.settings",{settings:{map:c.target.value}})},Object.entries(Hs).map(([c,[d]])=>_("option",{value:c,selected:c===s.map},d)))),o("Modalit\xE0","mode",wc),r?null:o("Bot","bots",[0,3,5,7,9].map(c=>[c,c])),o("Forza bot","diff",Object.entries(Oi).map(([c,d])=>[c,d.n])),o("Durata","time",[3,5,8,12].map(c=>[c,c+" min"])),o("Obiettivo","goal",[10,20,30,50].map(c=>[c,c]))):_("p.hint",`${Hs[s.map]?.[0]||s.map} \xB7 ${Vm(s.mode)}${r?"":` \xB7 ${s.bots} bot`} \xB7 bot ${Oi[s.diff].n.toLowerCase()} \xB7 ${s.time} minuti \xB7 a ${s.goal} stesi`),r?_("p.hint","I posti vuoti nelle squadre li prendono i bot."):null,e.state==="match"?_("p.hint","Partita in corso."):i?null:_("p.hint",`Aspetta che ${e.host} avvii la partita.`),_("div.row",this.ui.btn("","Esci dalla stanza",()=>this.ask("lobby.leave"),"back"),i&&e.state==="wait"?this.ui.btn("red","Avvia partita",()=>this.start(),"buy"):null)].filter(Boolean)}start(){let t=this.net.lobby;return this.app.audio.init(),this.app.full(),this.net.send({t:"lobby.profile",...this.mine()}),this.ask("lobby.start",{bots:Hm(t.settings,t.members)})}async join(t){this.app.audio.init(),this.app.full(),this.net.invites=this.net.invites.filter(e=>e!==t),await this.ask("lobby.join",{id:t.id,...this.mine()}),this.refresh()}refuse(t){this.net.invites=this.net.invites.filter(e=>e!==t),this.net.send({t:"lobby.decline",id:t.id}),this.refresh()}invite(t){if(nt("sell"),this.app.mode==="gioco")return this.say(`${t.from} ti invita: apri Online a fine partita`);if(this.here)return;let e=this.ui.dialog(_("h2",`${t.from} ti invita`),_("p",Vm(t.settings.mode)+" \xB7 "+(Hs[t.settings.map]?.[0]||t.settings.map)),_("div.row",this.ui.btn("","No",()=>{e.remove(),this.refuse(t)},"back"),this.ui.btn("red","Entra",async()=>{e.remove(),await this.app.leaveResults(),this.open(),this.join(t)})))}};var n_=n=>document.querySelector(n),Rd=(n,t,e)=>Math.min(e,Math.max(t,n)),sh=()=>new Promise(n=>{let t=setTimeout(n,60);requestAnimationFrame(()=>{clearTimeout(t),n()})}),K=window.__app={mode:"carico",S:V},Zm=n_("#cv");matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch");var oi=K.renderer=new lc({canvas:Zm,antialias:devicePixelRatio<2.5,powerPreference:"high-performance"});oi.toneMapping=Ra;oi.toneMappingExposure=1.12;oi.autoClear=!1;oi.info.autoReset=!1;var Bi=K.scene=new on,Me=K.cam=new Xe(60,1,.06,900),Ad=new qn("#ffffff","#8c8078",1.5),lh=new Xn("#ffffff",1.9);Bi.add(Ad,lh,lh.target);var Dn=K.fx=new vc(Bi),ze=K.input=new Xc(Zm),ji=K.stage=new $c(K);K.thumbs=new Yc(K);Bi.add(ji.root);var yi=null,Nt=null,is=1,Ed=1,Ys=1,uE=new Tt(1,1,1),Gm=new Mn,Wm=new Yt;K.audio=ad;K.STAGE=Hr;var s_={bassa:1,media:1.5,alta:2};function Xr(){let n=innerWidth,t=innerHeight;is=n/t,Ed=Math.min(devicePixelRatio,V.set.quality==="auto"?1.75:s_[V.set.quality])*(V.set.quality==="auto"?Ys:1),oi.setPixelRatio(Ed),oi.setSize(n,t,!1),K.M?.wx.material?.uniforms?.uH&&(K.M.wx.material.uniforms.uH.value=t*Ed)}addEventListener("resize",Xr);K.size=Xr;K.setMap=async n=>{let t=await Jp(n,oi);return K.M===t||(K.M&&Bi.remove(K.M.group),K.M=t,Bi.add(t.group),Bi.fog=t.fog,Bi.environment=t.env,Bi.environmentIntensity=.55,Ad.color.set(t.night?"#c4d2ff":"#ffe9d2"),Ad.groundColor.set(t.night?"#7a6a72":"#94786a"),lh.color.set(t.night?"#e4e6ff":"#ffd9a8"),lh.position.copy(t.sun).multiplyScalar(40),Xr()),t};K.applyAudio=()=>Vc(V.set.vol,V.set.music);K.full=()=>{let n=document.documentElement;ze.touch&&!document.fullscreenElement&&n.requestFullscreen&&n.requestFullscreen({navigationUI:"hide"}).then(()=>screen.orientation?.lock?.("landscape")).catch(()=>{})};var co=0,ch=0,pn=0,ah=0,r_=9,Td=1,Zs={x:0,y:0},qm=n=>{V.set.vib&&navigator.userActivation?.hasBeenActive!==!1&&navigator.vibrate?.(n)},a_={hit:(n,t,e,i,s)=>{Hi.hit(n,t,e,i,s),r_=0,qm(s?30:8)},hurt:(n,t)=>{Hi.hurt(n,t,Nt),pn=Math.min(1,pn+.12+n*.006),qm(18)},kill:(n,t,e)=>{Hi.kill(n,t,e,Nt),n.me&&(ah=0,ze.i.fire=!1,ze.adsT=!1)},heal:()=>Hi.toast("+70 salute","ok"),go:()=>Hi.go(),shake:n=>{pn=Math.min(1.2,pn+n)},recoil:n=>{let t=n.recoil*(1-Nt.me.ads*.35)*(Nt.me.crouch>.5?.8:1);co+=t*.0135,ch+=(Math.random()-.5)*t*.008,pn=Math.min(1,pn+n.recoil*.025)},end:n=>o_(n)},Fn=K.net=new eh;K.play=async n=>{if(K.mode==="carico")return;Nt?.net?.dispose();let t=n?new ih(Fn,n):null,e=t?t.opt:V.opt;K.loading=t,!t&&Fn.lobby&&Fn.send({t:"lobby.leave"}),K.mode="carico",Qa(),K.applyAudio(),K.full(),$e.loading("Si prepara lo scontro\u2026",.1),await sh();try{await K.setMap(e.map),$e.loading("Si prepara lo scontro\u2026",.4),await sh(),Dn.clear(),ji.root.visible=!1,Nt&&Nt.dispose(),yi?.dispose();let i=un(V.look),s=kr();Nt=K.G=new Gc({M:K.M,scene:Bi,fx:Dn,opt:{...e},look:i,items:s,name:V.name,on:a_,net:t}),Nt.assist=V.set.assist;let r=Nt.fighters.length,a=0;for(let o of Nt.build())$e.loading("Arrivano gli sfidanti\u2026",.4+.5*++a/r),await sh();yi=K.vm=new no(i,Nt.me.items),yi.scene.environment=K.M.env,yi.scene.environmentIntensity=.6,await sh(),Hi.start(Nt),$e.hide(),ze.start(),to(!1),co=ch=pn=0,K.mode="gioco",K.paused=!1;for(let o of Nt.fighters)o.rig.root.visible=!0;if(Me.clearViewOffset(),oi.compile(Bi,Me),t){if(t.attach(Nt),t.aborted)return K.abort(t.aborted);t.go||Hi.toast("In attesa degli altri\u2026")}}catch(i){console.error(i),t&&(t.dispose(),Fn.send({t:"lobby.leave"}),Nt?.net&&(Nt.net=null)),K.mode="menu",ji.root.visible=!0,$e.fail("La partita non \xE8 partita. Controlla la connessione e riprova.")}};function o_(n){ze.stop(),Nt.net?.isHost&&Fn.request("lobby.end").catch(()=>{});let t=Nt.me,e=n.indexOf(t)+1,i=Oi[Nt.opt.diff],s=n.length,r=Nt.teams?Nt.winner===0?"win":Nt.winner===1?"lose":"draw":null,a=r?r==="win":e===1,o=r?{win:150,draw:80,lose:15}[r]:e===1?150:e===2?90:e===3?50:15,l=Math.min(1,(s-1)/5),c=Math.round((t.kills*18+t.heads*6+o*l)*i.m),d=Math.round((t.kills*18+o*l+30)*i.m),p=Ja();V.coins+=c,V.xp+=d;let h=Ja(),u=0;for(let x=p.l+1;x<=h.l;x++)u+=100+x*20;V.coins+=u;let f=V.stats;f.k+=t.kills,f.d+=t.deaths,f.games++,a&&f.win++,f.best=Math.max(f.best,t.best);for(let x of t.items)x.k&&(x.it.k=(x.it.k||0)+x.k);Jt(!0),nt((r?r!=="lose":e<=3)?"win":"lose",null,.7),K.res={box:Cm(),online:!!Nt.net,rank:n,pos:e,outcome:r,score:r&&[Nt.score(0),Nt.score(1)],coins:c,xp:d,lvl:u,l0:p,l1:h,bonus:Math.round(o*l)},K.endT=1.6,Hi.end(e,r)}K.rearm=(n,t)=>{let e=Nt.me;e.items[t]={it:n,s:ys(n),ammo:ys(n).mag||0},yi.dispose(),yi=K.vm=new no(e.look,e.items),yi.scene.environment=K.M.env,yi.scene.environmentIntensity=.6,e.cur=t<3?t:e.cur,e.raise=1,e.reloadT=0,e.next=0};K.podium=()=>{let n=Nt;K.mode="podio",Hi.stop(),Dn.clear(),n.proj.forEach(s=>{s.o&&n.root.remove(s.o)}),n.proj=[],n.zones=[];let t=Hr[K.M.id],e=Math.sin(t.yaw),i=Math.cos(t.yaw);n.fighters.forEach(s=>{s.rig.root.visible=!1}),n.medkits.forEach(s=>s.o.visible=!1),K.pod=(n.teams&&n.winner>=0?n.rank.filter(s=>s.team===n.winner):n.rank).slice(0,3).map((s,r)=>{let a=[0,.98,-.98][r],o=[0,-.35,-.35][r];return s.rig.root.visible=!0,s.rig.mat.u.uGone.value=0,s.rig.mat.u.uFlash.value=0,s.rig.mat.u.uIce.value=0,s.rig.mat.u.uTint.value.setRGB(1.12,1.06,1),s.wm.forEach(l=>l.visible=!1),s.rig.root.position.set(t.p[0]+a*i+o*e,t.p[1],t.p[2]-a*e+o*i),s.rig.root.rotation.y=t.yaw-a*.12,s.dead=0,{f:s,e:r?[s.look.emote==="inchino"?"braccia":s.look.emote||"saluto","braccia"][0]:"vittoria"}}),$e.result(K.res,n)};K.menu=async()=>{Hi.stop(),ze.stop(),K.mode="menu",K.paused=!1,Nt&&(Nt.net&&(Nt.phase!=="fine"&&Fn.send({t:"lobby.leave"}),Nt.net.dispose()),Nt.dispose(),Nt=K.G=null),yi?.dispose(),yi=null,Dn.clear(),ji.root.visible=!0,ji.look(),ji.hold(),await K.setMap(V.opt.map),$e.home(),to(!0)};K.pause=n=>{K.mode!=="gioco"||Nt.phase==="fine"||(K.paused=n,n?(ze.stop(),$e.pause()):($e.hide(),ze.start()))};ze.onPause=()=>{K.paused||K.pause(!0)};ze.onTab=n=>Hi.board(n);document.addEventListener("visibilitychange",()=>{document.hidden&&(K.mode==="gioco"&&K.pause(!0),Jt(!0))});var oh=new H,rh=new H,Jm=n=>Math.atan2(Math.sin(n),Math.cos(n));function l_(n,t){let e=Nt.me;e.onT=null;let i=e.dir(oh),s=Nt.world.ray(e.x,e.y+e.eye,e.z,i.x,i.y,i.z,90),r=Nt.rayFighters(e.x,e.y+e.eye,e.z,i,s,e,.06);if(r&&!Nt.smoked(e,r)&&(e.onT=r),!V.set.assist||!ze.touch)return 1;let a=null,o=.13;for(let l of Nt.fighters){if(!Nt.foe(e,l)||!l.alive)continue;let c=l.x-e.x,d=l.z-e.z,p=Math.hypot(c,d);if(p>45||p<1)continue;let h=Jm(Math.atan2(c,d)-e.yaw),u=Math.atan2(l.y+1.2-e.y-e.eye,p)-e.pitch,f=Math.hypot(h,u*.8),x=Math.min(o,.045+1.1/p);f<x&&Nt.world.los({x:e.x,y:e.y+e.eye,z:e.z},{x:l.x,y:l.y+1.2,z:l.z})&&!Nt.smoked(e,l)&&(o=f,a={a:h,ay:u,f:l,D:p})}if(!a)return 1;if(e.w.s.slot<2&&(t||ze.i.fire||Math.hypot(e.vx,e.vz)>1)){let l=(ze.i.fire?3.4:1.7)*n,c=Math.min(.04,.28/a.D);Math.abs(a.a)>c&&(e.yaw+=(a.a-Math.sign(a.a)*c)*l),Math.abs(a.ay)>.5/a.D&&(e.pitch+=(a.ay-Math.sign(a.ay)*.5/a.D)*l*.7)}return .62}function c_(n){let t=Nt.me,e=t.w.s,i=ze.poll(t);if(Zs.x=Zs.y=0,t.alive){let s=ze.look.x||ze.look.y,r=l_(n,s),a=1+(e.zoom-1)*t.ads;Td=V.set.sens*r*(1-t.ads*(1-V.set.adsSens))/Math.pow(a,.75),Zs.x=ze.look.x*Td,Zs.y=ze.look.y*Td*(V.set.invert?-1:1),t.yaw=Jm(t.yaw-Zs.x),t.pitch=Rd(t.pitch-Zs.y,-1.5,1.5);let o=1-Math.exp(-n*26);if(t.pitch=Math.min(1.5,t.pitch+co*o),t.yaw+=ch*o,K.rb=(K.rb||0)+co*o*.55,co*=1-o,ch*=1-o,!i.fire){let l=Math.min(K.rb,K.rb*n*9+4e-4);t.pitch-=l,K.rb=Math.max(0,K.rb-l)}if(V.set.autofire&&!K.paused&&ze.touch&&t.onT&&t.onT.protect<=0){let l=Math.hypot(t.onT.x-t.x,t.onT.z-t.z);(e.slot!==2||l<e.reach)&&(i.fire=!0)}}return ze.look.x=ze.look.y=0,Nt.tick(n,i),ze.done(),i}function h_(n){let t=Nt.me;if(t.alive){let o=oh.set(t.x,t.y+t.eye,t.z);K.cy=K.cy===void 0||Math.abs(K.cy-o.y)>1.2?o.y:K.cy+(o.y-K.cy)*(1-Math.exp(-n*(t.ground?22:60))),Me.position.set(o.x,K.cy,o.z),Me.rotation.order="YXZ";let l=Ii.value*38,c=pn*pn*.035;Me.rotation.set(t.pitch+Math.sin(l)*c,t.yaw+Math.PI+Math.cos(l*1.13)*c,t.crouch*-.035+Math.sin(l*.7)*c)}else{ah+=n;let o=t.killer,l=o?Math.atan2(o.x-t.x,o.z-t.z):t.yaw,c=Math.min(3.4,1+ah*3),d=rh.set(-Math.sin(l),.62,-Math.cos(l)).normalize(),p=Math.min(c,Nt.world.ray(t.x,t.y+1,t.z,d.x,d.y,d.z,c+.3)-.3);oh.set(t.x,t.y+1,t.z).addScaledVector(d,Math.max(.3,p)),Me.position.lerp(oh,1-Math.exp(-n*8));let h=o&&o.alive&&ah>.5?o:t;rh.set(h.x,h.y+1,h.z),K.lt||=rh.clone(),K.lt.lerp(rh,1-Math.exp(-n*6)),Me.up.set(0,1,0),Me.lookAt(K.lt),K.cy=void 0}t.alive&&(K.lt=null),pn=Math.max(0,pn-n*2.6);let e=t.alive?t.ads*t.ads*(3-2*t.ads):0,i=1+(t.w.s.zoom-1||0)*e,s=2*Math.atan(Math.tan(V.set.fov*Math.PI/360)/is),r=Rd(s,.8,1.35),a=t.slideT>0?1.05:1;K.sl=(K.sl||1)+(a-(K.sl||1))*(1-Math.exp(-n*8)),Me.fov=2*Math.atan(Math.tan(r/2)*K.sl/i)*180/Math.PI,Me.aspect=is,Me.updateProjectionMatrix(),Me.updateMatrixWorld()}var Cd=performance.now(),Ms=0,qr=0,Xm=0,$m=0,Ym=new Tt(1,1,1);function Km(n){requestAnimationFrame(Km);let t=(n-Cd)/1e3;Cd=n;let e=Math.min(.05,t);!K.M||K.mode==="carico"||K.frame(e,t)}K.frame=(n,t=n)=>{if(innerWidth<innerHeight&&ze.touch&&K.mode==="gioco"&&!K.paused&&K.pause(!0),Ii.value+=n,K.M.wx.update?.(),oi.info.reset(),K.mode==="gioco"){if((!K.paused||Nt.net)&&!jm(n))return;oi.clear(),oi.render(Bi,Me);let e=Nt.me,i=e.alive&&e.w.s.scoped&&e.ads>.82;e.alive&&!i&&(yi.cam.aspect=is,yi.cam.fov=Rd(56*1.6/Math.max(is,1.2),44,62),yi.cam.updateProjectionMatrix(),oi.clearDepth(),oi.render(yi.scene,yi.cam))}else if(K.mode==="podio"){for(let{f:e,e:i}of K.pod)e.rig.update({vx:0,vz:0,vy:0,ground:!0,menu:!0,pitch:0,raise:1,emote:i},n);if(Math.random()<n*14){let e=Hr[K.M.id].p;Dn.add(e[0]+(Math.random()-.5)*5,e[1]+3.6,e[2]+(Math.random()-.5)*3,0,-1.2,0,.1,3.2,["#ffb627","#e5383b","#5fc9e8","#fff3dc"][Math.floor(Math.random()*4)],{t:2,spin:5})}Dn.shadows(K.pod.map(e=>e.f.rig.root.position),K.M.world),Dn.update(n),u_(),oi.clear(),oi.render(Bi,Me)}else if(ji.off=$e.off(),ji.update(n,Me,K.M,is),Dn.shadows(ji.mode==="char"?[ji.root.position]:[],K.M.world),Dn.update(n),K.thumbs.tick(),oi.clear(),oi.render(Bi,Me),($m-=n)<0){$m=1;let e=fm();$e.tick(e)}if(V.set.quality==="auto"&&K.mode==="gioco"&&!K.paused&&t<.2){if(Ms+=t,qr++,Ms>2.5){let e=qr/Ms;K.fps=e,Ms=qr=0,e<44&&Ys>.5?(Ys=Math.max(.5,Ys-.13),Xr()):e>57&&Ys<1&&!K.hold&&(Ys=Math.min(1,Ys+.06),Xr(),K.hold=!0,setTimeout(()=>K.hold=!1,15e3))}}else K.mode==="gioco"&&(Ms+=t,qr++,Ms>1&&(K.fps=qr/Ms,Ms=qr=0))};function jm(n){let t=n>.026?2:1;for(let i=0;i<t;i++)c_(n/t);h_(n),rd(Me.position.x,Me.position.z,Nt.me.yaw),Wm.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),Gm.setFromProjectionMatrix(Wm),Nt.animate(n,Me.position,Gm),Dn.update(n);let e=Nt.me;return(Xm-=n)<0&&(Xm=.18,Nr(K.M,e.x,e.y+1.3,e.z,Ym)),e.alive&&yi.update(e,n,Zs,Ym),Hi.update(n,Nt,Me),Nt.phase==="fine"&&(K.endT-=n)<0?(K.podium(),!1):!0}var lo=null;document.addEventListener("visibilitychange",()=>{if(!document.hidden){lo?.terminate(),lo=null,Cd=performance.now();return}if(!Nt?.net||lo)return;let n=performance.now();lo=new Worker(URL.createObjectURL(new Blob(["setInterval(() => postMessage(0), 50)"],{type:"text/javascript"}))),lo.onmessage=()=>{let t=performance.now(),e=Math.min(.25,(t-n)/1e3);if(n=t,K.mode==="gioco"&&Nt?.net)for(let i=e;i>0&&jm(Math.min(.05,i));i-=.05);}});function u_(){let n=Hr[K.M.id],t=6.6,e=Math.sin(n.yaw),i=Math.cos(n.yaw);Me.position.set(n.p[0]+e*t,n.p[1]+1.35,n.p[2]+i*t),Me.up.set(0,1,0),Me.lookAt(n.p[0],n.p[1]+1,n.p[2]),Me.fov=34,Me.aspect=is,Me.setViewOffset(1e3,1e3/is,$e.off()*1e3,0,1e3,1e3/is),Me.updateProjectionMatrix()}var Hi=K.hud=new Zc(K),$e=K.ui=new th(K);K.online=new nh(K);K.leaveResults=async()=>{K.mode==="podio"&&await K.menu()};K.abort=async n=>{if(K.mode==="carico"){K.loading&&(K.loading.aborted=n);return}if(K.mode!=="gioco"||!Nt?.net||Nt.phase==="fine")return $e.toast(n,"no");Nt.phase="fine",await K.menu(),K.online.open(),$e.toast(n,"no")};Fn.on("match",n=>K.play(n));Fn.on("abort",n=>K.abort(n));Fn.on("left",n=>{K.mode==="gioco"&&Hi.toast(n+" \xE8 uscito")});(async()=>{try{Xr(),$e.loading("Affilo i bastoncini di zucchero\u2026",.08);let n=.1,t=()=>$e.loading(null,n+=.28);await Promise.all([Va("chars").then(t),Va("weapons").then(t),K.setMap(V.opt.map).then(t),document.fonts.ready]),ji.look(),ji.hold(),K.mode="menu",$e.home(),$e.whatsNew(()=>$e.offerInstall()),Fn.start(),requestAnimationFrame(Km);let e=()=>{Qa(),K.applyAudio(),K.mode==="menu"&&to(!0)};addEventListener("pointerup",e,{once:!0}),addEventListener("keydown",e,{once:!0})}catch(n){console.error(n),$e.fail("Caricamento non riuscito. Controlla la connessione e ricarica la pagina.")}})();addEventListener("pointerdown",()=>Qa());
/*! For license information please see game.js.LEGAL.txt */
