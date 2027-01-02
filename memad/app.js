(()=>{var Wd=Object.defineProperty;var Hg=(i,t,e)=>t in i?Wd(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Wg=(i,t)=>{for(var e in t)Wd(i,e,{get:t[e],enumerable:!0})};var He=(i,t,e)=>Hg(i,typeof t!="symbol"?t+"":t,e);var Ap=0,Wu=1,Cp=2;var rr=1,Rp=2,Kr=3,Cs=0,Bn=1,kn=2,ar=0,Qr=1,$u=2,Xu=3,qu=4,Ip=5;var or=100,Pp=101,Lp=102,Dp=103,Np=104,Up=200,Fp=201,Op=202,Bp=203,Yu=204,Zu=205,zp=206,kp=207,Gp=208,Vp=209,Hp=210,Wp=211,$p=212,Xp=213,qp=214,Wl=0,$l=1,Xl=2,zr=3,ql=4,Yl=5,Zl=6,Jl=7,Ju=0,Yp=1,Zp=2,zi=0,ju=1,Ku=2,Qu=3,tf=4,ef=5,nf=6,ta=7;var sf=300,as=301,Rs=302,lo=303,co=304,jl=1e3,Ni=1001,Kl=1002,Xe=1003,Cc=1004;var rf=1005;var Un=1006,Jp=1007;var lr=1008;var Gn=1009,af=1010,of=1011,ea=1012,Rc=1013,bi=1014,li=1015,Si=1016,Ic=1017,Pc=1018,cr=1020,lf=35902,cf=35899,hf=1021,uf=1022,wi=1023,Fi=1026,ki=1027,ff=1028,Lc=1029,Is=1030,Dc=1031;var Nc=1033,ho=33776,uo=33777,fo=33778,po=33779,Uc=35840,Fc=35841,Oc=35842,Bc=35843,zc=36196,kc=37492,Gc=37496,Vc=37488,Hc=37489,mo=37490,Wc=37491,$c=37808,Xc=37809,qc=37810,Yc=37811,Zc=37812,Jc=37813,jc=37814,Kc=37815,Qc=37816,th=37817,eh=37818,nh=37819,ih=37820,sh=37821,rh=36492,ah=36494,oh=36495,lh=36283,ch=36284,go=36285,hh=36286;var Da=2300,Ql=2301,Vl=2302,Pu=2303,Lu=2400,Du=2401,Nu=2402;var jp=3200;var uh=0,Kp=1,os="",wn="srgb",Na="srgb-linear",Ua="linear",De="srgb";var Hl=7680;var Qp=519,tm=512,em=513,nm=514,df=515,im=516,sm=517,pf=518,mf=519,rm=35044;var gf="300 es",ai=2e3,kr=2001;function $g(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Xg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xg.Float16Array=Float16Array);function qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function am(){let i=Fa("canvas");return i.style.display="block",i}var $d={},Gr=null;function _f(...i){let t="THREE."+i.shift();Gr?Gr("log",t,...i):console.log(t,...i)}function om(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=om(i);let t="THREE."+i.shift();if(Gr)Gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=om(i);let t="THREE."+i.shift();if(Gr)Gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ui(...i){let t=i.join(" ");t in $d||($d[t]=!0,Qt(...i))}function lm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cm={[Wl]:Wl,[Xl]:Zl,[ql]:ql,[zr]:Yl,[$l]:$l,[Zl]:Xl,[Jl]:Jl,[Yl]:zr},Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var su=Math.PI/180,tc=180/Math.PI;function na(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Yg(i,t){return(i%t+t)%t}function ru(i,t,e){return(1-e)*i+e*t}function fh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Jg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wf=class wf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wf.prototype.isVector2=!0;var pt=wf,gn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],m=r[a+2],g=r[a+3];if(f!==g||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*g;p<0&&(u=-u,d=-d,m=-m,g=-g,p=-p);let _=1-o;if(p<.9995){let x=Math.acos(p),b=Math.sin(x);_=Math.sin(_*x)/b,o=Math.sin(o*x)/b,l=l*_+u*o,c=c*_+d*o,h=h*_+m*o,f=f*_+g*o}else{l=l*_+u*o,c=c*_+d*o,h=h*_+m*o,f=f*_+g*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-o*d,t[e+2]=c*m+h*d+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tf=class Tf{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return au.copy(this).projectOnVector(t),this.sub(au)}reflect(t){return this.sub(au.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tf.prototype.isVector3=!0;var D=Tf,au=new D,Xd=new gn,Ef=class Ef{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],g=s[0],p=s[3],_=s[6],x=s[1],b=s[4],M=s[7],E=s[2],y=s[5],v=s[8];return r[0]=a*g+o*x+l*E,r[3]=a*p+o*b+l*y,r[6]=a*_+o*M+l*v,r[1]=c*g+h*x+f*E,r[4]=c*p+h*b+f*y,r[7]=c*_+h*M+f*v,r[2]=u*g+d*x+m*E,r[5]=u*p+d*b+m*y,r[8]=u*_+d*M+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,m=e*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ou.makeScale(t,e)),this}rotate(t){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ou.makeRotation(-t)),this}translate(t,e){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ou.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ef.prototype.isMatrix3=!0;var te=Ef,ou=new te,qd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yd=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jg(){let i={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===De&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===De&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?Ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Na]:{primaries:t,whitePoint:n,transfer:Ua,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:De,toXYZ:qd,fromXYZ:Yd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var be=jg();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,ec=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Tr===void 0&&(Tr=Fa("canvas")),Tr.width=t.width,Tr.height=t.height;let s=Tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kg=0,Vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=na(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lu(s[a].image)):r.push(lu(s[a]))}else r=lu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ec.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var Qg=0,cu=new D,Fn=class i extends Oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ni,s=Ni,r=Un,a=lr,o=wi,l=Gn,c=i.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=na(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cu).x}get height(){return this.source.getSize(cu).y}get depth(){return this.source.getSize(cu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jl:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jl:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=sf;Fn.DEFAULT_ANISOTROPY=1;var Af=class Af{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],g=l[2],p=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(d+1)/2,E=(_+1)/2,y=(h+u)/4,v=(f+g)/4,S=(m+p)/4;return b>M&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=y/n,r=v/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(f-g)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Af.prototype.isVector4=!0;var Be=Af,nc=class extends Oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Oa=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ic=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ac=class Ac{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,g,p)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,m,g,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=u,_[3]=d,_[7]=m,_[11]=g,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ac().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Er.setFromMatrixColumn(t,0).length(),r=1/Er.setFromMatrixColumn(t,1).length(),a=1/Er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,m=o*h,g=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,g=c*f;e[0]=u+g*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,g=c*f;e[0]=u-g*o,e[4]=-a*f,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,m=o*h,g=o*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=g-u*f,e[8]=m*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-g*f}else if(t.order==="XZY"){let u=a*l,d=a*c,m=o*l,g=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=a*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=o*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(t_,t,e_)}lookAt(t,e,n){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),gs.crossVectors(n,Wn),gs.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),gs.crossVectors(n,Wn)),gs.normalize(),dl.crossVectors(Wn,gs),s[0]=gs.x,s[4]=dl.x,s[8]=Wn.x,s[1]=gs.y,s[5]=dl.y,s[9]=Wn.y,s[2]=gs.z,s[6]=dl.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],g=n[6],p=n[10],_=n[14],x=n[3],b=n[7],M=n[11],E=n[15],y=s[0],v=s[4],S=s[8],P=s[12],R=s[1],U=s[5],G=s[9],B=s[13],H=s[2],X=s[6],K=s[10],$=s[14],rt=s[3],Z=s[7],at=s[11],yt=s[15];return r[0]=a*y+o*R+l*H+c*rt,r[4]=a*v+o*U+l*X+c*Z,r[8]=a*S+o*G+l*K+c*at,r[12]=a*P+o*B+l*$+c*yt,r[1]=h*y+f*R+u*H+d*rt,r[5]=h*v+f*U+u*X+d*Z,r[9]=h*S+f*G+u*K+d*at,r[13]=h*P+f*B+u*$+d*yt,r[2]=m*y+g*R+p*H+_*rt,r[6]=m*v+g*U+p*X+_*Z,r[10]=m*S+g*G+p*K+_*at,r[14]=m*P+g*B+p*$+_*yt,r[3]=x*y+b*R+M*H+E*rt,r[7]=x*v+b*U+M*X+E*Z,r[11]=x*S+b*G+M*K+E*at,r[15]=x*P+b*B+M*$+E*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],g=t[7],p=t[11],_=t[15],x=l*d-c*u,b=o*d-c*f,M=o*u-l*f,E=a*d-c*h,y=a*u-l*h,v=a*f-o*h;return e*(g*x-p*b+_*M)-n*(m*x-p*E+_*y)+s*(m*b-g*E+_*v)-r*(m*M-g*y+p*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],g=t[13],p=t[14],_=t[15],x=e*o-n*a,b=e*l-s*a,M=e*c-r*a,E=n*l-s*o,y=n*c-r*o,v=s*c-r*l,S=h*g-f*m,P=h*p-u*m,R=h*_-d*m,U=f*p-u*g,G=f*_-d*g,B=u*_-d*p,H=x*B-b*G+M*U+E*R-y*P+v*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/H;return t[0]=(o*B-l*G+c*U)*X,t[1]=(s*G-n*B-r*U)*X,t[2]=(g*v-p*y+_*E)*X,t[3]=(u*y-f*v-d*E)*X,t[4]=(l*R-a*B-c*P)*X,t[5]=(e*B-s*R+r*P)*X,t[6]=(p*M-m*v-_*b)*X,t[7]=(h*v-u*M+d*b)*X,t[8]=(a*G-o*R+c*S)*X,t[9]=(n*R-e*G-r*S)*X,t[10]=(m*y-g*M+_*x)*X,t[11]=(f*M-h*y-d*x)*X,t[12]=(o*P-a*U-l*S)*X,t[13]=(e*U-n*P+s*S)*X,t[14]=(g*b-m*E-p*x)*X,t[15]=(h*E-f*b+u*x)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,m=r*f,g=a*h,p=a*f,_=o*f,x=l*c,b=l*h,M=l*f,E=n.x,y=n.y,v=n.z;return s[0]=(1-(g+_))*E,s[1]=(d+M)*E,s[2]=(m-b)*E,s[3]=0,s[4]=(d-M)*y,s[5]=(1-(u+_))*y,s[6]=(p+x)*y,s[7]=0,s[8]=(m+b)*v,s[9]=(p-x)*v,s[10]=(1-(u+g))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Er.set(s[0],s[1],s[2]).length(),o=Er.set(s[4],s[5],s[6]).length(),l=Er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let c=1/a,h=1/o,f=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,e.setFromRotationMatrix(gi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),m,g;if(l)m=r/(a-r),g=a*r/(a-r);else if(o===ai)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===kr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ai,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),m,g;if(l)m=1/(a-r),g=a/(a-r);else if(o===ai)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===kr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ac.prototype.isMatrix4=!0;var Te=Ac,Er=new D,gi=new Te,t_=new D(0,0,0),e_=new D(1,1,1),gs=new D,dl=new D,Wn=new D,Zd=new Te,Jd=new gn,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jd.setFromEuler(this),this.setFromQuaternion(Jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},n_=0,jd=new D,Ar=new gn,Ki=new Te,pl=new D,Ea=new D,i_=new D,s_=new gn,Kd=new D(1,0,0),Qd=new D(0,1,0),tp=new D(0,0,1),ep={type:"added"},r_={type:"removed"},Cr={type:"childadded",child:null},hu={type:"childremoved",child:null},uu=!0,fu=!0,On=class i extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Yn,n=new gn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new te}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=uu,this.matrixWorldAutoUpdate=fu,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(t,e){return Ar.setFromAxisAngle(t,e),this.quaternion.premultiply(Ar),this}rotateX(t){return this.rotateOnAxis(Kd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(tp,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pl.copy(t):pl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Ea,pl,this.up):Ki.lookAt(pl,Ea,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ep),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(r_),hu.child=t,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ep),Cr.child=t,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,t,i_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,s_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fu=t}};On.DEFAULT_UP=new D(0,1,0);var En=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},a_={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),_=this._getHandJoint(c,g);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},$s={h:0,s:0,l:0};function du(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=Yg(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=du(a,r,t+1/3),this.g=du(a,r,t),this.b=du(a,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=hm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return be.workingToColorSpace(Sn.copy(this),t),Math.round(ve(Sn.r*255,0,255))*65536+Math.round(ve(Sn.g*255,0,255))*256+Math.round(ve(Sn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Sn.copy(this),e);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=wn){be.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,n=Sn.g,s=Sn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL($s),_i.s===0&&(_i.h=$s.h),$s.s===0&&($s.h=_i.h);let n=ru(_i.h,$s.h,e),s=ru(_i.s,$s.s,e),r=ru(_i.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new ne;ne.NAMES=hm;var Ba=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new D,Qi=new D,pu=new D,ts=new D,Rr=new D,Ir=new D,np=new D,mu=new D,gu=new D,_u=new D,xu=new Be,vu=new Be,yu=new Be,za=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),Qi.subVectors(n,e),pu.subVectors(t,e);let a=xi.dot(xi),o=xi.dot(Qi),l=xi.dot(pu),c=Qi.dot(Qi),h=Qi.dot(pu),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xu.setScalar(0),vu.setScalar(0),yu.setScalar(0),xu.fromBufferAttribute(t,e),vu.fromBufferAttribute(t,n),yu.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xu,r.x),a.addScaledVector(vu,r.y),a.addScaledVector(yu,r.z),a}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),Qi.subVectors(t,e),xi.cross(Qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),xi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rr.subVectors(s,n),Ir.subVectors(r,n),mu.subVectors(t,n);let l=Rr.dot(mu),c=Ir.dot(mu);if(l<=0&&c<=0)return e.copy(n);gu.subVectors(t,s);let h=Rr.dot(gu),f=Ir.dot(gu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Rr,a);_u.subVectors(t,r);let d=Rr.dot(_u),m=Ir.dot(_u);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Ir,o);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return np.subVectors(r,s),o=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(np,o);let _=1/(p+g+u);return a=g*_,o=u*_,e.copy(n).addScaledVector(Rr,a).addScaledVector(Ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ms=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ml.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ml.copy(n.boundingBox)),ml.applyMatrix4(t.matrixWorld),this.union(ml)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Aa),gl.subVectors(this.max,Aa),Pr.subVectors(t.a,Aa),Lr.subVectors(t.b,Aa),Dr.subVectors(t.c,Aa),!Mu(o_,Pr,Lr,Dr,gl)))return!1;_s.subVectors(Lr,Pr),xs.subVectors(Dr,Lr),Xs.subVectors(Pr,Dr);let e=[0,-_s.z,_s.y,0,-xs.z,xs.y,0,-Xs.z,Xs.y,_s.z,0,-_s.x,xs.z,0,-xs.x,Xs.z,0,-Xs.x,-_s.y,_s.x,0,-xs.y,xs.x,0,-Xs.y,Xs.x,0];return Mu(e,Pr,Lr,Dr,gl)?(_l.crossVectors(_s,xs),e=[_l.x,_l.y,_l.z],Mu(e,Pr,Lr,Dr,gl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new D,new D,new D,new D,new D,new D,new D,new D],vi=new D,ml=new Ms,Pr=new D,Lr=new D,Dr=new D,_s=new D,xs=new D,Xs=new D,Aa=new D,gl=new D,_l=new D,qs=new D,o_=[1,0,0,0,1,0,0,0,1];function Mu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qs.fromArray(i,r);let o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=t.dot(qs),c=e.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new D,xl=new pt,l_=0,mn=class extends Oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:l_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rm,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?xf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xl.fromBufferAttribute(this,e),xl.applyMatrix3(t),this.setXY(e,xl.x,xl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jg(t,this.array)}};var ka=class extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ga=class extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},c_=new Ms,Ca=new D,bu=new D,js=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):c_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ca,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(bu)),this.expandByPoint(Ca.copy(t.center).sub(bu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},h_=0,ri=new Te,Su=new On,Nr=new D,$n=new Ms,Ra=new Ms,Li=new D,vl=new D,yl=new D,We=class i extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=na(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($g(t)?Ga:ka)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Su.lookAt(t),Su.updateMatrix(),this.applyMatrix4(Su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(vl.addVectors(this.boundingBox.min,$n.min),yl.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(vl),this.boundingBox.expandByPoint(yl)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new js);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(vl.addVectors($n.min,Ra.min),yl.addVectors($n.max,Ra.max),$n.expandByPoint(vl),$n.expandByPoint(yl)):($n.expandByPoint(Ra.min),$n.expandByPoint(Ra.max))}$n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Li.fromBufferAttribute(o,c),l&&(Nr.fromBufferAttribute(t,c),Li.add(Nr)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;let h=new D,f=new D,u=new D,d=new pt,m=new pt,g=new pt,p=new D,_=new D;function x(P,R,U){c[P]=c[R]=c[U]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),d.fromBufferAttribute(r,P),m.fromBufferAttribute(r,R),g.fromBufferAttribute(r,U),f.sub(h),u.sub(h),m.sub(d),g.sub(d);let G=1/(m.x*g.y-g.x*m.y);isFinite(G)&&(p.copy(f).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(G),_.copy(u).multiplyScalar(m.x).addScaledVector(f,-g.x).multiplyScalar(G),o[P].add(p),o[R].add(p),o[U].add(p),l[P].add(_),l[R].add(_),l[U].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,R=b.length;P<R;++P){let U=b[P],G=U.start,B=U.count;for(let H=G,X=Math.min(t.count,G+B);H<X;H+=3)x(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let M=new D,E=new D,y=new D,v=new D;function S(P){y.fromBufferAttribute(s,P),v.copy(y);let R=o[P];M.copy(R),M.sub(y.multiplyScalar(y.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),E.crossVectors(v,R);let G=E.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,G)}for(let P=0,R=n.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,f=new D;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),g=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let g=0,p=l.length;g<p;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let _=0;_<h;_++)u[m++]=c[d++]}return new mn(u,h,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wu=new D,u_=new D,f_=new te,Xn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wu.subVectors(n,e).cross(u_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(wu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||f_.getNormalMatrix(t),s=this.coplanarPoint(wu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},d_=0,ss=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=na(),this.name="",this.type="Material",this.blending=Qr,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=Zu,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hl,this.stencilZFail=Hl,this.stencilZPass=Hl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ns=new D,Tu=new D,Ml=new D,bl=new D,$r=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tu.copy(t).add(e).multiplyScalar(.5),Ml.copy(e).sub(t).normalize(),bl.copy(this.origin).sub(Tu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ml),o=bl.dot(this.direction),l=-bl.dot(Ml),c=bl.lengthSq(),h=Math.abs(1-a*a),f,u,d,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Tu).addScaledVector(Ml,u),d}intersectSphere(t,e){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,m=e.x-a.x,g=e.y-a.y,p=e.z-a.z,_=n.x-a.x,x=n.y-a.y,b=n.z-a.z,M=Math.abs(l),E=Math.abs(c),y=Math.abs(h),v,S,P,R,U,G,B,H,X,K,$,rt;if(M>=E&&M>=y?(P=l,G=f,X=m,rt=_,l>=0?(v=c,S=h,R=u,U=d,B=g,H=p,K=x,$=b):(v=h,S=c,R=d,U=u,B=p,H=g,K=b,$=x)):E>=y?(P=c,G=u,X=g,rt=x,c>=0?(v=h,S=l,R=d,U=f,B=p,H=m,K=b,$=_):(v=l,S=h,R=f,U=d,B=m,H=p,K=_,$=b)):(P=h,G=d,X=p,rt=b,h>=0?(v=l,S=c,R=f,U=u,B=m,H=g,K=_,$=x):(v=c,S=l,R=u,U=f,B=g,H=m,K=x,$=_)),P===0)return null;let Z=v/P,at=S/P,yt=1/P,Rt=R-Z*G,jt=U-at*G,Q=B-Z*X,wt=H-at*X,Lt=K-Z*rt,Gt=$-at*rt,Tt=Lt*wt-Gt*Q,Wt=Rt*Gt-jt*Lt,Ne=Q*jt-wt*Rt;if(s){if(Tt<0||Wt<0||Ne<0)return null}else if((Tt<0||Wt<0||Ne<0)&&(Tt>0||Wt>0||Ne>0))return null;let qt=Tt+Wt+Ne;if(qt===0)return null;let ce=yt*(Tt*G+Wt*X+Ne*rt);return(qt>0?ce<0:ce>0)?null:this.at(ce/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},An=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ip=new Te,Ys=new $r,Sl=new js,sp=new D,wl=new D,Tl=new D,El=new D,rp=new D,ap=new D,op=new D,Al=new pt,Cl=new pt,Rl=new pt,Eu=new Be,Il=new Be,lp=new D,Pl=new D,Ee=class extends On{constructor(t=new We,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Il.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Eu.fromBufferAttribute(a[c],e),o?Il.addScaledVector(Eu,f):Il.addScaledVector(Eu.sub(n),f))}n.add(Il)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(Sl.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Sl,sp)===null||Ys.origin.distanceToSquared(sp)>(t.far-t.near)**2))&&(ip.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(ip),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let p=u[m],_=a[p.materialIndex],x=Math.max(p.start,d.start),b=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=x,E=b;M<E;M+=3){let y=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);s=Ll(this,_,t,n,c,h,f,y,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let p=m,_=g;p<_;p+=3){let x=o.getX(p),b=o.getX(p+1),M=o.getX(p+2);s=Ll(this,a,t,n,c,h,f,x,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=u.length;m<g;m++){let p=u[m],_=a[p.materialIndex],x=Math.max(p.start,d.start),b=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=x,E=b;M<E;M+=3){let y=M,v=M+1,S=M+2;s=Ll(this,_,t,n,c,h,f,y,v,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=m,_=g;p<_;p+=3){let x=p,b=p+1,M=p+2;s=Ll(this,a,t,n,c,h,f,x,b,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function p_(i,t,e,n,s,r,a,o){let l;if(t.side===Bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Cs,o),l===null)return null;Pl.copy(o),Pl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pl);return c<e.near||c>e.far?null:{distance:c,point:Pl.clone(),object:i}}function Ll(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,wl),i.getVertexAttribute("position",l,Tl),i.getVertexAttribute("position",c,El);let h=p_(i,t,e,n,wl,Tl,El,lp);if(h){let f=new D;za.getBarycoord(lp,wl,Tl,El,f),s&&(i.getVertexAttribute("uv",o,Al),i.getVertexAttribute("uv",l,Cl),i.getVertexAttribute("uv",c,Rl),h.uv=new pt().addScaledVector(Al,f.x).addScaledVector(Cl,f.y).addScaledVector(Rl,f.z)),r&&(i.getVertexAttribute("uv1",o,Al),i.getVertexAttribute("uv1",l,Cl),i.getVertexAttribute("uv1",c,Rl),h.uv1=new pt().addScaledVector(Al,f.x).addScaledVector(Cl,f.y).addScaledVector(Rl,f.z)),a&&(i.getVertexAttribute("normal",o,rp),i.getVertexAttribute("normal",l,ap),i.getVertexAttribute("normal",c,op),h.normal=new D().addScaledVector(rp,f.x).addScaledVector(ap,f.y).addScaledVector(op,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};za.getNormal(wl,Tl,El,u.normal),h.face=u,h.barycoord=f}return h}var sc=class extends Fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Xe,h=Xe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=new js,m_=new pt(.5,.5),Dl=new D,bs=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ai,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],g=r[9],p=r[10],_=r[11],x=r[12],b=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,_-m,E-x).normalize(),s[1].setComponents(c+a,d+h,_+m,E+x).normalize(),s[2].setComponents(c+o,d+f,_+g,E+b).normalize(),s[3].setComponents(c-o,d-f,_-g,E-b).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,_-p,E-M).normalize();else if(s[4].setComponents(c-l,d-u,_-p,E-M).normalize(),e===ai)s[5].setComponents(c+l,d+u,_+p,E+M).normalize();else if(e===kr)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);let e=m_.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dl.x=s.normal.x>0?t.max.x:t.min.x,Dl.y=s.normal.y>0?t.max.y:t.min.y,Dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new Te,rc=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ks=class extends ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hp=new Te,Uu=new $r,Nl=new js,Ul=new D,Xr=class extends On{constructor(t=new We,e=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,t.ray.intersectsSphere(Nl)===!1)return;hp.copy(s).invert(),Uu.copy(t.ray).applyMatrix4(hp);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=u,g=d;m<g;m++){let p=c.getX(m);Ul.fromBufferAttribute(f,p),up(Ul,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let m=u,g=d;m<g;m++)Ul.fromBufferAttribute(f,m),up(Ul,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function up(i,t,e,n,s,r,a){let o=Uu.distanceSqToPoint(i);if(o<e){let l=new D;Uu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Va=class extends Fn{constructor(t=[],e=as,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qr=class extends Fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends Fn{constructor(t,e,n=bi,s,r,a,o=Xe,l=Xe,c,h=Fi,f=1){if(h!==Fi&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ha=class extends rs{constructor(t,e=bi,n=as,s,r,a=Xe,o=Xe,l,c=Fi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wa=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ss=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(f,2));function m(g,p,_,x,b,M,E,y,v,S,P){let R=M/v,U=E/S,G=M/2,B=E/2,H=y/2,X=v+1,K=S+1,$=0,rt=0,Z=new D;for(let at=0;at<K;at++){let yt=at*U-B;for(let Rt=0;Rt<X;Rt++){let jt=Rt*R-G;Z[g]=jt*x,Z[p]=yt*b,Z[_]=H,c.push(Z.x,Z.y,Z.z),Z[g]=0,Z[p]=0,Z[_]=y>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(Rt/v),f.push(1-at/S),$+=1}}for(let at=0;at<S;at++)for(let yt=0;yt<v;yt++){let Rt=u+yt+X*at,jt=u+yt+X*(at+1),Q=u+(yt+1)+X*(at+1),wt=u+(yt+1)+X*at;l.push(Rt,jt,wt),l.push(jt,Q,wt),rt+=6}o.addGroup(d,rt,P),d+=rt,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yi=class i extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zn=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,g=[],p=n/2,_=0;x(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ye(f,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(d,2));function x(){let M=new D,E=new D,y=0,v=(e-t)/n;for(let S=0;S<=r;S++){let P=[],R=S/r,U=R*(e-t)+t;for(let G=0;G<=s;G++){let B=G/s,H=B*l+o,X=Math.sin(H),K=Math.cos(H);E.x=U*X,E.y=-R*n+p,E.z=U*K,f.push(E.x,E.y,E.z),M.set(X,v,K).normalize(),u.push(M.x,M.y,M.z),d.push(B,1-R),P.push(m++)}g.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let R=g[P][S],U=g[P+1][S],G=g[P+1][S+1],B=g[P][S+1];(t>0||P!==0)&&(h.push(R,U,B),y+=3),(e>0||P!==r-1)&&(h.push(U,G,B),y+=3)}c.addGroup(_,y,0),_+=y}function b(M){let E=m,y=new pt,v=new D,S=0,P=M===!0?t:e,R=M===!0?1:-1;for(let G=1;G<=s;G++)f.push(0,p*R,0),u.push(0,R,0),d.push(.5,.5),m++;let U=m;for(let G=0;G<=s;G++){let H=G/s*l+o,X=Math.cos(H),K=Math.sin(H);v.x=P*K,v.y=p*R,v.z=P*X,f.push(v.x,v.y,v.z),u.push(0,R,0),y.x=X*.5+.5,y.y=K*.5*R+.5,d.push(y.x,y.y),m++}for(let G=0;G<s;G++){let B=E+G,H=U+G;M===!0?h.push(H,H+1,B):h.push(H+1,H,B),S+=3}c.addGroup(_,S,M===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Mi=class i extends Zn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$a=class i extends We{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let b=new D,M=new D,E=new D;for(let y=0;y<e.length;y+=3)d(e[y+0],b),d(e[y+1],M),d(e[y+2],E),l(b,M,E,x)}function l(x,b,M,E){let y=E+1,v=[];for(let S=0;S<=y;S++){v[S]=[];let P=x.clone().lerp(M,S/y),R=b.clone().lerp(M,S/y),U=y-S;for(let G=0;G<=U;G++)G===0&&S===y?v[S][G]=P:v[S][G]=P.clone().lerp(R,G/U)}for(let S=0;S<y;S++)for(let P=0;P<2*(y-S)-1;P++){let R=Math.floor(P/2);P%2===0?(u(v[S][R+1]),u(v[S+1][R]),u(v[S][R])):(u(v[S][R+1]),u(v[S+1][R+1]),u(v[S+1][R]))}}function c(x){let b=new D;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(x),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let x=new D;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let M=p(x)/2/Math.PI+.5,E=_(x)/Math.PI+.5;a.push(M,1-E)}m(),f()}function f(){for(let x=0;x<a.length;x+=6){let b=a[x+0],M=a[x+2],E=a[x+4],y=Math.max(b,M,E),v=Math.min(b,M,E);y>.9&&v<.1&&(b<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),E<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,b){let M=x*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function m(){let x=new D,b=new D,M=new D,E=new D,y=new pt,v=new pt,S=new pt;for(let P=0,R=0;P<r.length;P+=9,R+=6){x.set(r[P+0],r[P+1],r[P+2]),b.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),y.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),E.copy(x).add(b).add(M).divideScalar(3);let U=p(E);g(y,R+0,x,U),g(v,R+2,b,U),g(S,R+4,M,U)}}function g(x,b,M,E){E<0&&x.x===1&&(a[b]=x.x-1),M.x===0&&M.z===0&&(a[b]=E/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function _(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new Te;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Yr=class extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ac=class extends Yr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var fp=new D,dp=new D,Au=new vf,Cu=new vf,Ru=new vf,oc=class extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(dp.subVectors(s[0],s[1]).add(s[0]),c=dp);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),p<1e-4&&(p=g),Au.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,g,p),Cu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,g,p),Ru.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,g,p)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Cu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ru.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Au.calc(l),Cu.calc(l),Ru.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function pp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function g_(i,t){let e=1-i;return e*e*t}function __(i,t){return 2*(1-i)*i*t}function x_(i,t){return i*i*t}function Pa(i,t,e,n){return g_(i,t)+__(i,e)+x_(i,n)}function v_(i,t){let e=1-i;return e*e*e*t}function y_(i,t){let e=1-i;return 3*e*e*i*t}function M_(i,t){return 3*(1-i)*i*i*t}function b_(i,t){return i*i*i*t}function La(i,t,e,n,s){return v_(i,t)+y_(i,e)+M_(i,n)+b_(i,s)}var Xa=class extends Jn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(t,s.x,r.x,a.x,o.x),La(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lc=class extends Jn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(La(t,s.x,r.x,a.x,o.x),La(t,s.y,r.y,a.y,o.y),La(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qa=class extends Jn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends Jn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends Jn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(t,s.x,r.x,a.x),Pa(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends Jn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pa(t,s.x,r.x,a.x),Pa(t,s.y,r.y,a.y),Pa(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(pp(o,l.x,c.x,h.x,f.x),pp(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Fu=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:oc,CubicBezierCurve:Xa,CubicBezierCurve3:lc,EllipseCurve:Yr,LineCurve:qa,LineCurve3:cc,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:hc,SplineCurve:Za}),uc=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ja=class extends uc{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new qa(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ya(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Xa(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Za(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Yr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qs=class extends Ja{constructor(t){super(t),this.uuid=na(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ja().fromJSON(s))}return this}};function S_(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=um(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=C_(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],m=i[u+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ja(r,a,e,o,l,c,0),a}function um(i,t,e,n,s){let r;if(s===z_(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=mp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=mp(a/n|0,i[a],i[a+1],r);return r&&Zr(r,r.next)&&(Qa(r),r=r.next),r}function tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Zr(e,e.next)||$e(e.prev,e,e.next)===0)){if(Qa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ja(i,t,e,n,s,r,a){if(!i)return;!a&&r&&D_(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?T_(i,n,s,r):w_(i)){t.push(l.i,i.i,c.i),Qa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=E_(tr(i),t),ja(i,t,e,n,s,r,2)):a===2&&A_(i,t,e,n,s,r):ja(tr(i),t,e,n,s,r,1);break}}}function w_(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&Ia(s,o,r,l,a,c,m.x,m.y)&&$e(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function T_(i,t,e,n){let s=i.prev,r=i,a=i.next;if($e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),m=Math.min(h,f,u),g=Math.max(o,l,c),p=Math.max(h,f,u),_=Ou(d,m,t,e,n),x=Ou(g,p,t,e,n),b=i.prevZ,M=i.nextZ;for(;b&&b.z>=_&&M&&M.z<=x;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Ia(o,h,l,f,c,u,b.x,b.y)&&$e(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=d&&M.x<=g&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Ia(o,h,l,f,c,u,M.x,M.y)&&$e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=_;){if(b.x>=d&&b.x<=g&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Ia(o,h,l,f,c,u,b.x,b.y)&&$e(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=x;){if(M.x>=d&&M.x<=g&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Ia(o,h,l,f,c,u,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function E_(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Zr(n,s)&&dm(n,e,e.next,s)&&Ka(n,s)&&Ka(s,n)&&(t.push(n.i,e.i,s.i),Qa(e),Qa(e.next),e=i=s),e=e.next}while(e!==i);return tr(e)}function A_(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&F_(a,o)){let l=pm(a,o);a=tr(a,a.next),l=tr(l,l.next),ja(a,t,e,n,s,r,0),ja(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function C_(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=um(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(U_(c))}s.sort(R_);for(let r=0;r<s.length;r++)e=I_(s[r],e);return e}function R_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function I_(i,t){let e=P_(i,t);if(!e)return t;let n=pm(e,i);return tr(n,n.next),tr(e,e.next)}function P_(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Zr(i,e))return e;do{if(Zr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&fm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Ka(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&L_(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function L_(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function D_(i,t,e,n){let s=i;do s.z===0&&(s.z=Ou(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,N_(s)}function N_(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Ou(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function U_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fm(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ia(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&fm(i,t,e,n,s,r,a,o)}function F_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!O_(i,t)&&(Ka(i,t)&&Ka(t,i)&&B_(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||Zr(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Zr(i,t){return i.x===t.x&&i.y===t.y}function dm(i,t,e,n){let s=Ol($e(i,t,e)),r=Ol($e(i,t,n)),a=Ol($e(e,n,i)),o=Ol($e(e,n,t));return!!(s!==r&&a!==o||s===0&&Fl(i,e,t)||r===0&&Fl(i,n,t)||a===0&&Fl(e,i,n)||o===0&&Fl(e,t,n))}function Fl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ol(i){return i>0?1:i<0?-1:0}function O_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&dm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ka(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function B_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pm(i,t){let e=Bu(i.i,i.x,i.y),n=Bu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mp(i,t,e,n){let s=Bu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zu=class{static triangulate(t,e,n=2){return S_(t,e,n)}},Js=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gp(t),_p(n,t);let a=t.length;e.forEach(gp);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,_p(n,e[l]);let o=zu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _p(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Jr=class i extends We{constructor(t=new Qs([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:k_,b,M=!1,E,y,v,S;if(_){b=_.getSpacedPoints(h),M=!0,u=!1;let st=_.isCatmullRomCurve3?_.closed:!1;E=_.computeFrenetFrames(h,st),y=new D,v=new D,S=new D}u||(p=0,d=0,m=0,g=0);let P=o.extractPoints(c),R=P.shape,U=P.holes;!Js.isClockWise(R)&&(R=R.reverse());for(let st=0,gt=U.length;st<gt;st++){let dt=U[st];Js.isClockWise(dt)&&(U[st]=dt.reverse())}function B(st){let dt=10000000000000001e-36,Pt=st[0];for(let Mt=1;Mt<=st.length;Mt++){let ie=Mt%st.length,zt=st[ie],fe=zt.x-Pt.x,_e=zt.y-Pt.y,we=fe*fe+_e*_e,O=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(Pt.x),Math.abs(Pt.y)),qe=dt*O*O;if(we<=qe){st.splice(ie,1),Mt--;continue}Pt=zt}}B(R),U.forEach(B);let H=U.length,X=R;for(let st=0;st<H;st++){let gt=U[st];R=R.concat(gt)}function K(st,gt,dt){return gt||Jt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(gt,dt)}let $=R.length;function rt(st,gt,dt){let Pt,Mt,ie,zt=st.x-gt.x,fe=st.y-gt.y,_e=dt.x-st.x,we=dt.y-st.y,O=zt*zt+fe*fe,qe=zt*we-fe*_e;if(Math.abs(qe)>Number.EPSILON){let de=Math.sqrt(O),Le=Math.sqrt(_e*_e+we*we),_t=gt.x-fe/de,Ve=gt.y+zt/de,Yt=dt.x-we/Le,Kt=dt.y+_e/Le,I=((Yt-_t)*we-(Kt-Ve)*_e)/(zt*we-fe*_e);Pt=_t+zt*I-st.x,Mt=Ve+fe*I-st.y;let w=Pt*Pt+Mt*Mt;if(w<=2)return new pt(Pt,Mt);ie=Math.sqrt(w/2)}else{let de=!1;zt>Number.EPSILON?_e>Number.EPSILON&&(de=!0):zt<-Number.EPSILON?_e<-Number.EPSILON&&(de=!0):Math.sign(fe)===Math.sign(we)&&(de=!0),de?(Pt=-fe,Mt=zt,ie=Math.sqrt(O)):(Pt=zt,Mt=fe,ie=Math.sqrt(O/2))}return new pt(Pt/ie,Mt/ie)}let Z=[];for(let st=0,gt=X.length,dt=gt-1,Pt=st+1;st<gt;st++,dt++,Pt++)dt===gt&&(dt=0),Pt===gt&&(Pt=0),Z[st]=rt(X[st],X[dt],X[Pt]);let at=[],yt,Rt=Z.concat();for(let st=0,gt=H;st<gt;st++){let dt=U[st];yt=[];for(let Pt=0,Mt=dt.length,ie=Mt-1,zt=Pt+1;Pt<Mt;Pt++,ie++,zt++)ie===Mt&&(ie=0),zt===Mt&&(zt=0),yt[Pt]=rt(dt[Pt],dt[ie],dt[zt]);at.push(yt),Rt=Rt.concat(yt)}let jt;if(p===0)jt=Js.triangulateShape(X,U);else{let st=[],gt=[];for(let dt=0;dt<p;dt++){let Pt=dt/p,Mt=d*Math.cos(Pt*Math.PI/2),ie=m*Math.sin(Pt*Math.PI/2)+g;for(let zt=0,fe=X.length;zt<fe;zt++){let _e=K(X[zt],Z[zt],ie);Wt(_e.x,_e.y,-Mt),Pt===0&&st.push(_e)}for(let zt=0,fe=H;zt<fe;zt++){let _e=U[zt];yt=at[zt];let we=[];for(let O=0,qe=_e.length;O<qe;O++){let de=K(_e[O],yt[O],ie);Wt(de.x,de.y,-Mt),Pt===0&&we.push(de)}Pt===0&&gt.push(we)}}jt=Js.triangulateShape(st,gt)}let Q=jt.length,wt=m+g;for(let st=0;st<$;st++){let gt=u?K(R[st],Rt[st],wt):R[st];M?(v.copy(E.normals[0]).multiplyScalar(gt.x),y.copy(E.binormals[0]).multiplyScalar(gt.y),S.copy(b[0]).add(v).add(y),Wt(S.x,S.y,S.z)):Wt(gt.x,gt.y,0)}for(let st=1;st<=h;st++)for(let gt=0;gt<$;gt++){let dt=u?K(R[gt],Rt[gt],wt):R[gt];M?(v.copy(E.normals[st]).multiplyScalar(dt.x),y.copy(E.binormals[st]).multiplyScalar(dt.y),S.copy(b[st]).add(v).add(y),Wt(S.x,S.y,S.z)):Wt(dt.x,dt.y,f/h*st)}for(let st=p-1;st>=0;st--){let gt=st/p,dt=d*Math.cos(gt*Math.PI/2),Pt=m*Math.sin(gt*Math.PI/2)+g;for(let Mt=0,ie=X.length;Mt<ie;Mt++){let zt=K(X[Mt],Z[Mt],Pt);Wt(zt.x,zt.y,f+dt)}for(let Mt=0,ie=U.length;Mt<ie;Mt++){let zt=U[Mt];yt=at[Mt];for(let fe=0,_e=zt.length;fe<_e;fe++){let we=K(zt[fe],yt[fe],Pt);M?Wt(we.x,we.y+b[h-1].y,b[h-1].x+dt):Wt(we.x,we.y,f+dt)}}}Lt(),Gt();function Lt(){let st=s.length/3;if(u){let gt=0,dt=$*gt;for(let Pt=0;Pt<Q;Pt++){let Mt=jt[Pt];Ne(Mt[2]+dt,Mt[1]+dt,Mt[0]+dt)}gt=h+p*2,dt=$*gt;for(let Pt=0;Pt<Q;Pt++){let Mt=jt[Pt];Ne(Mt[0]+dt,Mt[1]+dt,Mt[2]+dt)}}else{for(let gt=0;gt<Q;gt++){let dt=jt[gt];Ne(dt[2],dt[1],dt[0])}for(let gt=0;gt<Q;gt++){let dt=jt[gt];Ne(dt[0]+$*h,dt[1]+$*h,dt[2]+$*h)}}n.addGroup(st,s.length/3-st,0)}function Gt(){let st=s.length/3,gt=0;Tt(X,gt),gt+=X.length;for(let dt=0,Pt=U.length;dt<Pt;dt++){let Mt=U[dt];Tt(Mt,gt),gt+=Mt.length}n.addGroup(st,s.length/3-st,1)}function Tt(st,gt){let dt=st.length;for(;--dt>=0;){let Pt=dt,Mt=dt-1;Mt<0&&(Mt=st.length-1);for(let ie=0,zt=h+p*2;ie<zt;ie++){let fe=$*ie,_e=$*(ie+1),we=gt+Pt+fe,O=gt+Mt+fe,qe=gt+Mt+_e,de=gt+Pt+_e;qt(we,O,qe,de)}}}function Wt(st,gt,dt){l.push(st),l.push(gt),l.push(dt)}function Ne(st,gt,dt){ce(st),ce(gt),ce(dt);let Pt=s.length/3,Mt=x.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);Me(Mt[0]),Me(Mt[1]),Me(Mt[2])}function qt(st,gt,dt,Pt){ce(st),ce(gt),ce(Pt),ce(gt),ce(dt),ce(Pt);let Mt=s.length/3,ie=x.generateSideWallUV(n,s,Mt-6,Mt-3,Mt-2,Mt-1);Me(ie[0]),Me(ie[1]),Me(ie[3]),Me(ie[1]),Me(ie[2]),Me(ie[3])}function ce(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Me(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return G_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fu[s.type]().fromJSON(s)),new i(n,t.options)}},k_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],g=t[r*3],p=t[r*3+1],_=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-f),new pt(u,1-m),new pt(g,1-_)]:[new pt(o,1-l),new pt(h,1-f),new pt(d,1-m),new pt(p,1-_)]}};function G_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var to=class i extends $a{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var eo=class i extends $a{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},no=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],m=[],g=[],p=[];for(let _=0;_<h;_++){let x=_*u-a;for(let b=0;b<c;b++){let M=b*f-r;m.push(M,-x,0),g.push(0,0,1),p.push(b/o),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<o;x++){let b=x+c*_,M=x+c*(_+1),E=x+1+c*(_+1),y=x+1+c*_;d.push(b,M,y),d.push(M,E,y)}this.setIndex(d),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},er=class i extends We{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new D,m=new pt;for(let g=0;g<=s;g++){for(let p=0;p<=n;p++){let _=r+p/n*a;d.x=f*Math.cos(_),d.y=f*Math.sin(_),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let g=0;g<s;g++){let p=g*(n+1);for(let _=0;_<n;_++){let x=_+p,b=x,M=x+n+1,E=x+n+2,y=x+1;o.push(b,M,y),o.push(M,E,y)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var nr=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new D,u=new D,d=[],m=[],g=[],p=[];for(let _=0;_<=n;_++){let x=[],b=_/n,M=a+b*o,E=t*Math.cos(M),y=Math.sqrt(t*t-E*E),v=0;_===0&&a===0?v=.5/e:_===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let P=S/e,R=s+P*r;f.x=-y*Math.cos(R),f.y=E,f.z=y*Math.sin(R),m.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),p.push(P+v,1-b),x.push(c++)}h.push(x)}for(let _=0;_<n;_++)for(let x=0;x<e;x++){let b=h[_][x+1],M=h[_][x],E=h[_+1][x],y=h[_+1][x+1];(_!==0||a>0)&&d.push(b,M,y),(_!==n-1||l<Math.PI)&&d.push(M,E,y)}this.setIndex(d),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oi=class i extends We{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new D,d=new D,m=new D;for(let g=0;g<=n;g++){let p=a+g/n*o;for(let _=0;_<=s;_++){let x=_/s*r;d.x=(t+e*Math.cos(p))*Math.cos(x),d.y=(t+e*Math.cos(p))*Math.sin(x),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(_/s),f.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=s;p++){let _=(s+1)*g+p-1,x=(s+1)*(g-1)+p-1,b=(s+1)*(g-1)+p,M=(s+1)*g+p;l.push(_,x,M),l.push(x,b,M)}this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xp(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Cn(i){let t={};for(let e=0;e<i.length;e++){let n=hr(i[e]);for(let s in n)t[s]=n[s]}return t}function xp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function V_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var mm={clone:hr,merge:Cn},H_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bi=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H_,this.fragmentShader=W_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=V_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fc=class extends Bi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ws=class extends ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dc=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pc=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ur(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Du:r=t,o=2*e-n;break;case Nu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Du:a=t,l=2*n-e;break;case Nu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),g=m*m,p=g*m,_=-u*p+2*u*g-u*m,x=(1+u)*p+(-1.5-2*u)*g+(-.5+u)*m+1,b=(-1-d)*p+(1.5+d)*g+.5*m,M=d*p-d*g;for(let E=0;E!==o;++E)r[E]=_*a[h+E]+x*a[c+E]+b*a[l+E]+M*a[f+E];return r}},gc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},_c=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xc=class extends Ts{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),g=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*g+a[l+p]*m;return r}let u=o*2,d=t-1;for(let m=0;m!==o;++m){let g=a[c+m],p=a[l+m],_=d*u+m*2,x=f[_],b=f[_+1],M=t*u+m*2,E=h[M],y=h[M+1],v=X_(n,e,x,E,s);r[m]=gm(v,g,b,y,p)}return r}};function gm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $_(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function X_(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=gm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$_(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Bl(t.settings)&&(n.settings={inTangents:Ur(t.settings.inTangents,Array),outTangents:Ur(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case Vl:e=this.InterpolantFactoryMethodSmooth;break;case Pu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Bl(this.settings)&&(vp(this.settings.inTangents,t),vp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Bl(this.settings)&&(yp(this.settings.inTangents,t),yp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let g=e[f+m];if(g!==e[u+m]||g!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function vp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Ql;var Es=class extends jn{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Da;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};vc.prototype.ValueTypeName="color";var yc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};yc.prototype.ValueTypeName="number";var Mc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},io=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends jn{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Da;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};bc.prototype.ValueTypeName="vector";var Sc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_m=new Sc,wc=class{constructor(t){this.manager=t!==void 0?t:_m,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends On{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ir=class extends so{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Iu=new Te,Mp=new D,bp=new D,Tc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Mp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Mp),bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Iu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Iu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===kr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Iu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},zl=new D,kl=new gn,Di=new D,ro=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(zl,kl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,kl,Di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(zl,kl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,kl,Di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vs=new D,Sp=new pt,wp=new pt,Tn=class extends ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(su*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(su*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,Sp,wp),e.subVectors(wp,Sp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(su*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ao=class extends ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ku=class extends Tc{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fr=-90,Or=1,jr=class extends On{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Fr,Or,t,e);s.layers=this.layers,this.add(s);let r=new Tn(Fr,Or,t,e);r.layers=this.layers,this.add(r);let a=new Tn(Fr,Or,t,e);a.layers=this.layers,this.add(a);let o=new Tn(Fr,Or,t,e);o.layers=this.layers,this.add(o);let l=new Tn(Fr,Or,t,e);l.layers=this.layers,this.add(l);let c=new Tn(Fr,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ec=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mf="\\[\\]\\.:\\/",q_=new RegExp("["+Mf+"]","g"),bf="[^"+Mf+"]",Y_="[^"+Mf.replace("\\.","")+"]",Z_=/((?:WC+[\/:])*)/.source.replace("WC",bf),J_=/(WCOD+)?/.source.replace("WCOD",Y_),j_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bf),K_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bf),Q_=new RegExp("^"+Z_+J_+j_+K_+"$"),tx=["material","materials","bones","map"],Gl=["__proto__","constructor","prototype"],Gu=class{constructor(t,e,n){let s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q_,"")}static parseTrackName(t){let e=Q_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gl.includes(n)||Gl.includes(e.objectIndex)||Gl.includes(s)||Gl.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Gu;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kS=new Float32Array(1);var Tp=new Te,oo=class{constructor(t,e,n=0,s=1/0){this.ray=new $r(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Tp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tp),this}intersectObject(t,e=!0,n=[]){return Vu(t,this,n,e),n.sort(Ep),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vu(t[s],this,n,e);return n.sort(Ep),n}};function Ep(i,t){return i.distance-t.distance}function Vu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Vu(r[a],t,e,!0)}}var Cf=class Cf{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Cf.prototype.isMatrix2=!0;var Hu=Cf;function Sf(i,t,e,n){let s=ex(n);switch(e){case hf:return i*t;case ff:return i*t/s.components*s.byteLength;case Lc:return i*t/s.components*s.byteLength;case Is:return i*t*2/s.components*s.byteLength;case Dc:return i*t*2/s.components*s.byteLength;case uf:return i*t*3/s.components*s.byteLength;case wi:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Bc:return Math.max(i,16)*Math.max(t,8)/4;case Uc:case Oc:return Math.max(i,8)*Math.max(t,8)/2;case zc:case kc:case Vc:case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gc:case mo:case Wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rh:case ah:case oh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lh:case ch:return Math.ceil(i/4)*Math.ceil(t/4)*8;case go:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ex(i){switch(i){case Gn:case af:return{byteLength:1,components:1};case ea:case of:case Si:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case bi:case Rc:case li:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ix(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let m=1;m<u.length;m++){let g=u[d],p=u[m];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++d,u[d]=p)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let p=u[m];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hx=`#ifdef USE_AOMAP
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
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
#endif`,dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_x=`#ifdef USE_IRIDESCENCE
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
#endif`,xx=`#ifdef USE_BUMPMAP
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Cx=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,$x=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zx=`#ifdef USE_ANISOTROPY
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tv=`PhysicalMaterial material;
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
#endif`,ev=`uniform sampler2D dfgLUT;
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
}`,nv=`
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dv=`#if defined( USE_POINTS_UV )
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
#endif`,pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_v=`#if defined( USE_MORPHCOLORS )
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
#endif`,xv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`#ifdef USE_MORPHTARGETS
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
#endif`,yv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ev=`#ifdef USE_NORMALMAP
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
#endif`,Av=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vv=`float getShadowMask() {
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
}`,Hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,$v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xv=`#ifdef USE_SKINNING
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
#endif`,qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jv=`#ifdef USE_TRANSMISSION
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
#endif`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sy=`uniform sampler2D t2D;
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform float backgroundBlurriness;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`#include <common>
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
}`,hy=`#if DEPTH_PACKING == 3200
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
}`,uy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`uniform float scale;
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
}`,gy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,xy=`uniform vec3 diffuse;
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
}`,vy=`#define LAMBERT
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
}`,yy=`#define LAMBERT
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
}`,My=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,Sy=`#define NORMAL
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
}`,wy=`#define NORMAL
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
}`,Ty=`#define PHONG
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
}`,Ey=`#define PHONG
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
}`,Ay=`#define STANDARD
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
}`,Cy=`#define STANDARD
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
}`,Ry=`#define TOON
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
}`,Iy=`#define TOON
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
}`,Py=`uniform float size;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Ny=`uniform vec3 color;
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
}`,Uy=`uniform float rotation;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:sx,alphahash_pars_fragment:rx,alphamap_fragment:ax,alphamap_pars_fragment:ox,alphatest_fragment:lx,alphatest_pars_fragment:cx,aomap_fragment:hx,aomap_pars_fragment:ux,batching_pars_vertex:fx,batching_vertex:dx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:_x,bumpmap_pars_fragment:xx,clipping_planes_fragment:vx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:Mx,clipping_planes_vertex:bx,color_fragment:Sx,color_pars_fragment:wx,color_pars_vertex:Tx,color_vertex:Ex,common:Ax,defaultnormal_vertex:Cx,displacementmap_pars_vertex:Rx,displacementmap_vertex:Ix,emissivemap_fragment:Px,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Ox,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Zx,envmap_vertex:zx,fog_vertex:kx,fog_pars_vertex:Gx,fog_fragment:Vx,fog_pars_fragment:Hx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:$x,lights_lambert_fragment:Xx,lights_lambert_pars_fragment:qx,lights_pars_begin:Yx,lights_toon_fragment:Jx,lights_toon_pars_fragment:jx,lights_phong_fragment:Kx,lights_phong_pars_fragment:Qx,lights_physical_fragment:tv,lights_physical_pars_fragment:ev,lights_fragment_begin:nv,lights_fragment_maps:iv,lights_fragment_end:sv,lightprobes_pars_fragment:rv,logdepthbuf_fragment:av,logdepthbuf_pars_fragment:ov,logdepthbuf_pars_vertex:lv,logdepthbuf_vertex:cv,map_fragment:hv,map_pars_fragment:uv,map_particle_fragment:fv,map_particle_pars_fragment:dv,metalnessmap_fragment:pv,metalnessmap_pars_fragment:mv,morphinstance_vertex:gv,morphcolor_vertex:_v,morphnormal_vertex:xv,morphtarget_pars_vertex:vv,morphtarget_vertex:yv,normal_fragment_begin:Mv,normal_fragment_maps:bv,normal_pars_fragment:Sv,normal_pars_vertex:wv,normal_vertex:Tv,normalmap_pars_fragment:Ev,clearcoat_normal_fragment_begin:Av,clearcoat_normal_fragment_maps:Cv,clearcoat_pars_fragment:Rv,iridescence_pars_fragment:Iv,opaque_fragment:Pv,packing:Lv,premultiplied_alpha_fragment:Dv,project_vertex:Nv,dithering_fragment:Uv,dithering_pars_fragment:Fv,roughnessmap_fragment:Ov,roughnessmap_pars_fragment:Bv,shadowmap_pars_fragment:zv,shadowmap_pars_vertex:kv,shadowmap_vertex:Gv,shadowmask_pars_fragment:Vv,skinbase_vertex:Hv,skinning_pars_vertex:Wv,skinning_vertex:$v,skinnormal_vertex:Xv,specularmap_fragment:qv,specularmap_pars_fragment:Yv,tonemapping_fragment:Zv,tonemapping_pars_fragment:Jv,transmission_fragment:jv,transmission_pars_fragment:Kv,uv_pars_fragment:Qv,uv_pars_vertex:ty,uv_vertex:ey,worldpos_vertex:ny,background_vert:iy,background_frag:sy,backgroundCube_vert:ry,backgroundCube_frag:ay,cube_vert:oy,cube_frag:ly,depth_vert:cy,depth_frag:hy,distance_vert:uy,distance_frag:fy,equirect_vert:dy,equirect_frag:py,linedashed_vert:my,linedashed_frag:gy,meshbasic_vert:_y,meshbasic_frag:xy,meshlambert_vert:vy,meshlambert_frag:yy,meshmatcap_vert:My,meshmatcap_frag:by,meshnormal_vert:Sy,meshnormal_frag:wy,meshphong_vert:Ty,meshphong_frag:Ey,meshphysical_vert:Ay,meshphysical_frag:Cy,meshtoon_vert:Ry,meshtoon_frag:Iy,points_vert:Py,points_frag:Ly,shadow_vert:Dy,shadow_frag:Ny,sprite_vert:Uy,sprite_frag:Fy},vo=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new Bi({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:ar});r.uniforms.tEquirect.value=e;let a=new Ee(s,r),o=e.minFilter;return e.minFilter===lr&&(e.minFilter=Un),new jr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},mh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new jr(1,10,null),this._boxMesh=new Ee(new Ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===as||t.mapping===Rs?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gh(i,t,e){return new vo(i,{minFilter:lr,generateMipmaps:t,type:Si,colorSpace:Na,depthBuffer:e})}function sa(i,t,e){return new Bi({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Bn,blending:ar,depthTest:!1,depthWrite:!1})}function xm(i){return sa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vm(i){return sa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Oy=256,ym=256,By=512,Pf=class{constructor(t){this._cubeMapGenerator=new mh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(fh(6/r),16),Oy),o=Math.min(2*a,ym),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gh(a,!1,!1),n.texture.minFilter=Un);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zy());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===as||t.mapping===Rs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(fh(s),ym),By);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function zy(){return sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var At={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Vi={basic:{uniforms:Cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Cn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Cn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new ne(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Cn([At.points,At.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Cn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Cn([At.common,At.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Cn([At.sprite,At.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Cn([At.common,At.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Cn([At.lights,At.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Vi.physical={uniforms:Cn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var dh={r:0,b:0,g:0},ky=new Te,km=new te;km.set(-1,0,0,0,1,0,0,0,1);function Gy(i,t,e,n,s,r){let a=new ne(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,m=null;function g(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let v=y.mapping;(v===as||v===Rs||v===lo||v===co)&&E.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(E):y=t.get(y)}return y}function p(E){let y=E.background,v=d.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(E,v));let S=E.backgroundBlurriness;if(v.texture!==y||v.version!==y.pmremVersion||v.blurriness!==S){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new Pf(i)),v.renderTarget=m.fromTexture(y,S,v.renderTarget),v.texture!==y&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),y.addEventListener("dispose",v.onTextureDispose),v.texture=y),v.version=y.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function _(E){let y=!1,v=g(E);v===null?b(a,o):v&&v.isColor&&(b(v,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(E,y){let v=g(y);v&&v.isCubeTexture?(c===void 0&&(c=new Ee(new Ss(1,1,1),new Bi({name:"BackgroundCubeMaterial",uniforms:hr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(km),c.material.toneMapped=be.getTransfer(v.colorSpace)!==De,(h!==v||f!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ee(new no(2,2),new Bi({name:"BackgroundMaterial",uniforms:hr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=be.getTransfer(v.colorSpace)!==De,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,y){E.getRGB(dh,yf(i)),e.buffers.color.setClear(dh.r,dh.g,dh.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),o=y,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:_,addToRenderList:x,dispose:M}}function Vy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,G,B,H,X){let K=!1,$=f(U,H,B,G);r!==$&&(r=$,c(r.object)),K=d(U,H,B,X),K&&m(U,H,B,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(U,G,B,H),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function f(U,G,B,H){let X=H.wireframe===!0,K=n[G.id];K===void 0&&(K={},n[G.id]=K);let $=U.isInstancedMesh===!0?U.id:0,rt=K[$];rt===void 0&&(rt={},K[$]=rt);let Z=rt[B.id];Z===void 0&&(Z={},rt[B.id]=Z);let at=Z[X];return at===void 0&&(at=u(l()),Z[X]=at),at}function u(U){let G=[],B=[],H=[];for(let X=0;X<e;X++)G[X]=0,B[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:B,attributeDivisors:H,object:U,attributes:{},index:null}}function d(U,G,B,H){let X=r.attributes,K=G.attributes,$=0,rt=B.getAttributes();for(let Z in rt)if(rt[Z].location>=0){let yt=X[Z],Rt=K[Z];if(Rt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(Rt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(Rt=U.instanceColor)),yt===void 0||yt.attribute!==Rt||Rt&&yt.data!==Rt.data)return!0;$++}return r.attributesNum!==$||r.index!==H}function m(U,G,B,H){let X={},K=G.attributes,$=0,rt=B.getAttributes();for(let Z in rt)if(rt[Z].location>=0){let yt=K[Z];yt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(yt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(yt=U.instanceColor));let Rt={};Rt.attribute=yt,yt&&yt.data&&(Rt.data=yt.data),X[Z]=Rt,$++}r.attributes=X,r.attributesNum=$,r.index=H}function g(){let U=r.newAttributes;for(let G=0,B=U.length;G<B;G++)U[G]=0}function p(U){_(U,0)}function _(U,G){let B=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;B[U]=1,H[U]===0&&(i.enableVertexAttribArray(U),H[U]=1),X[U]!==G&&(i.vertexAttribDivisor(U,G),X[U]=G)}function x(){let U=r.newAttributes,G=r.enabledAttributes;for(let B=0,H=G.length;B<H;B++)G[B]!==U[B]&&(i.disableVertexAttribArray(B),G[B]=0)}function b(U,G,B,H,X,K,$){$===!0?i.vertexAttribIPointer(U,G,B,X,K):i.vertexAttribPointer(U,G,B,H,X,K)}function M(U,G,B,H){g();let X=H.attributes,K=B.getAttributes(),$=G.defaultAttributeValues;for(let rt in K){let Z=K[rt];if(Z.location>=0){let at=X[rt];if(at===void 0&&(rt==="instanceMatrix"&&U.instanceMatrix&&(at=U.instanceMatrix),rt==="instanceColor"&&U.instanceColor&&(at=U.instanceColor)),at!==void 0){let yt=at.normalized,Rt=at.itemSize,jt=t.get(at);if(jt===void 0)continue;let Q=jt.buffer,wt=jt.type,Lt=jt.bytesPerElement,Gt=wt===i.INT||wt===i.UNSIGNED_INT||at.gpuType===Rc;if(at.isInterleavedBufferAttribute){let Tt=at.data,Wt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Ne=at.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let qt=0;qt<Z.locationSize;qt++)_(Z.location+qt,Tt.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let qt=0;qt<Z.locationSize;qt++)p(Z.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let qt=0;qt<Z.locationSize;qt++)b(Z.location+qt,Rt/Z.locationSize,wt,yt,Wt*Lt,(Ne+Rt/Z.locationSize*qt)*Lt,Gt)}else{if(at.isInstancedBufferAttribute){for(let Tt=0;Tt<Z.locationSize;Tt++)_(Z.location+Tt,at.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Tt=0;Tt<Z.locationSize;Tt++)p(Z.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Tt=0;Tt<Z.locationSize;Tt++)b(Z.location+Tt,Rt/Z.locationSize,wt,yt,Rt*Lt,Rt/Z.locationSize*Tt*Lt,Gt)}}else if($!==void 0){let yt=$[rt];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(Z.location,yt);break;case 3:i.vertexAttrib3fv(Z.location,yt);break;case 4:i.vertexAttrib4fv(Z.location,yt);break;default:i.vertexAttrib1fv(Z.location,yt)}}}}x()}function E(){P();for(let U in n){let G=n[U];for(let B in G){let H=G[B];for(let X in H){let K=H[X];for(let $ in K)h(K[$].object),delete K[$];delete H[X]}}delete n[U]}}function y(U){if(n[U.id]===void 0)return;let G=n[U.id];for(let B in G){let H=G[B];for(let X in H){let K=H[X];for(let $ in K)h(K[$].object),delete K[$];delete H[X]}}delete n[U.id]}function v(U){for(let G in n){let B=n[G];for(let H in B){let X=B[H];if(X[U.id]===void 0)continue;let K=X[U.id];for(let $ in K)h(K[$].object),delete K[$];delete X[U.id]}}}function S(U){for(let G in n){let B=n[G],H=U.isInstancedMesh===!0?U.id:0,X=B[H];if(X!==void 0){for(let K in X){let $=X[K];for(let rt in $)h($[rt].object),delete $[rt];delete X[K]}delete B[H],Object.keys(B).length===0&&delete n[G]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:g,enableAttribute:p,disableUnusedAttributes:x}}function Hy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==wi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Gn&&v!==li&&!S&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:y}}function $y(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,_=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,b=x*4,M=_.clippingState||null;l.value=M,M=h(m,u,b,d);for(let E=0;E!==b;++E)M[E]=e[E];_.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,m){let g=f!==null?f.length:0,p=null;if(g!==0){if(p=l.value,m!==!0||p===null){let _=d+g*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<_)&&(p=new Float32Array(_));for(let b=0,M=d;b!==g;++b,M+=4)a.copy(f[b]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var Mm=256,Xy=3,qy=20,Gm=256,Vm=16,Yy=3,Zy=new D,Jy=new ne,_h=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Jy));let p=new jr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mm,fh(t))}_fromTexture(t,e){t.mapping===as||t.mapping===Rs?this._setSize(t.image.length===0?Mm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=gh(t,!1,!1),n=Math.log2(t)-Xy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jy(),this._integrationMaterial=Ky());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Yy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function jy(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gm}u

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
	`)}function Ky(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vm}},`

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
	`)}function Qy(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qy}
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
	`)}function t1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===lo||d===co)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let g=new vo(m.height);return g.fromEquirectangularTexture(i,u),t.set(u,g),u.addEventListener("dispose",c),o(g.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===lo||d===co,g=d===as||d===Rs;if(m||g){let p=e.get(u),_=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new _h(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return m&&x&&x.height>0||g&&x&&l(x)?(n===null&&(n=new _h(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===lo?u.mapping=as:d===co&&(u.mapping=Rs),u}function l(u){let d=0,m=6;for(let g=0;g<m;g++)u[g]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function e1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ui("WebGLRenderer: "+n+" extension not supported."),s}}}function n1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,g){return s[g.id]!==void 0||(g.addEventListener("dispose",o),s[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(m){let g=m.attributes;for(let p in g)t.update(g[p],i.ARRAY_BUFFER)}function f(m){let g=m.index,p=m.attributes.position,_=0;if(p===void 0)return;let x=g!==null?g.count:p.count-1,b=p.count>=65535?Ga:ka,M=new b(Math.ceil(x/3)*6,1),E=M.array;if(g!==null){let v=g.array;_=g.version;for(let S=0,P=0;S<x;S+=3){let R=v[S+0],U=v[S+1],G=v[S+2];E[P++]=R,E[P++]=U,E[P++]=U,E[P++]=G,E[P++]=G,E[P++]=R}}else{_=p.version;for(let v=0,S=0;v<x;v+=3){let P=v+0,R=v+1,U=v+2;E[S++]=P,E[S++]=R,E[S++]=R,E[S++]=U,E[S++]=U,E[S++]=P}}M.version=_;let y=r.get(m);y&&t.remove(y),r.set(m,M)}function u(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let g=s[m].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function i1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let g=0;for(let p=0;p<d;p++)g+=u[p];e.update(g,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function s1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Jt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r1(i,t,e){let n=new WeakMap,s=new Be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let P=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],b=0;d===!0&&(b=1),m===!0&&(b=2),g===!0&&(b=3);let M=o.attributes.position.count*b,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*E*4*f),v=new Oa(y,M,E,f);v.type=li,v.needsUpdate=!0;let S=b*4;for(let R=0;R<f;R++){let U=p[R],G=_[R],B=x[R],H=M*E*4*R;for(let X=0;X<U.count;X++){let K=X*S;d===!0&&(s.fromBufferAttribute(U,X),y[H+K+0]=s.x,y[H+K+1]=s.y,y[H+K+2]=s.z,y[H+K+3]=0),m===!0&&(s.fromBufferAttribute(G,X),y[H+K+4]=s.x,y[H+K+5]=s.y,y[H+K+6]=s.z,y[H+K+7]=0),g===!0&&(s.fromBufferAttribute(B,X),y[H+K+8]=s.x,y[H+K+9]=s.y,y[H+K+10]=s.z,y[H+K+11]=B.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new pt(M,E)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function a1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var o1={[ju]:"LINEAR_TONE_MAPPING",[Ku]:"REINHARD_TONE_MAPPING",[Qu]:"CINEON_TONE_MAPPING",[tf]:"ACES_FILMIC_TONE_MAPPING",[nf]:"AGX_TONE_MAPPING",[ta]:"NEUTRAL_TONE_MAPPING",[ef]:"CUSTOM_TONE_MAPPING"};function l1(i,t,e,n,s,r){let a=new qn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new We;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let f=new fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ee(h,f),d=new ao(-1,1,1,-1,0,1),m=null,g=null,p=!1,_,x=null,b=[],M=!1,E=performance.now();this.setSize=function(y,v){a.setSize(y,v),o!==null&&o.setSize(y,v),l!==null&&l.setSize(y,v);for(let S=0;S<b.length;S++){let P=b[S];P.setSize&&P.setSize(y,v)}},this.setEffects=function(y){b=y,M=b.length>0&&b[0].isRenderPass===!0;let v=a.width,S=a.height;b.length>0&&o===null&&(o=new qn(v,S,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new qn(v,S,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&b.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new rs(v,S),r===!0&&(c.format=ki,c.type=cr)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<b.length;R++){let U=b[R];U.setSize&&U.setSize(v,S),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,v){if(p||y.toneMapping===zi&&b.length===0)return!1;if(x=v,v!==null){let S=v.width,P=v.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return M===!1&&y.setRenderTarget(a),_=y.toneMapping,y.toneMapping=zi,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=_,p=!0;let v=performance.now(),S=(v-E)/1e3;E=v;let P=a,R=o;for(let U=0;U<b.length;U++){let G=b[U];G.enabled!==!1&&(G.render(y,R,P,S),G.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(m!==y.outputColorSpace||g!==y.toneMapping){m=y.outputColorSpace,g=y.toneMapping,f.defines={},be.getTransfer(m)===De&&(f.defines.SRGB_TRANSFER="");let U=o1[g];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(x),y.render(u,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Hm=new Fn,Wm=new rs(1,1),$m=new Ha(1),Xm=new Oa,qm=new ic,Ym=new Va,bm=[],Sm=[],wm=new Float32Array(16),Tm=new Float32Array(9),Em=new Float32Array(4);function ra(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bm[s];if(r===void 0&&(r=new Float32Array(s),bm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xh(i,t){let e=Sm[t];e===void 0&&(e=new Int32Array(t),Sm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function u1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function d1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Em.set(n),i.uniformMatrix2fv(this.addr,!1,Em),ln(e,n)}}function p1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Tm.set(n),i.uniformMatrix3fv(this.addr,!1,Tm),ln(e,n)}}function m1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;wm.set(n),i.uniformMatrix4fv(this.addr,!1,wm),ln(e,n)}}function g1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function vh(i){return i.version===0&&(i.compareFunction=mf,i.needsUpdate=!0),i}function w1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vh(Wm):r=Hm,e.setTexture2D(t||r,s)}function T1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qm,s)}function E1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vh($m):r=Ym,e.setTextureCube(t||r,s)}function A1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xm,s)}function C1(i){switch(i){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return _1;case 35668:case 35672:return x1;case 35669:case 35673:return v1;case 5125:return y1;case 36294:return M1;case 36295:return b1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return A1}}function R1(i,t){i.uniform1fv(this.addr,t)}function I1(i,t){let e=ra(t,this.size,2);i.uniform2fv(this.addr,e)}function P1(i,t){let e=ra(t,this.size,3);i.uniform3fv(this.addr,e)}function L1(i,t){let e=ra(t,this.size,4);i.uniform4fv(this.addr,e)}function D1(i,t){let e=ra(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N1(i,t){let e=ra(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U1(i,t){let e=ra(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F1(i,t){i.uniform1iv(this.addr,t)}function O1(i,t){i.uniform2iv(this.addr,t)}function B1(i,t){i.uniform3iv(this.addr,t)}function z1(i,t){i.uniform4iv(this.addr,t)}function k1(i,t){i.uniform1uiv(this.addr,t)}function G1(i,t){i.uniform2uiv(this.addr,t)}function V1(i,t){i.uniform3uiv(this.addr,t)}function H1(i,t){i.uniform4uiv(this.addr,t)}function W1(i,t,e){let n=this.cache,s=t.length,r=xh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vh(Wm):a=Hm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $1(i,t,e){let n=this.cache,s=t.length,r=xh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||qm,r[a])}function X1(i,t,e){let n=this.cache,s=t.length,r=xh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vh($m):a=Ym;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function q1(i,t,e){let n=this.cache,s=t.length,r=xh(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xm,r[a])}function Y1(i){switch(i){case 5126:return R1;case 35664:return I1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return N1;case 35676:return U1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return z1;case 5125:return k1;case 36294:return G1;case 36295:return V1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}var Lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C1(e.type)}},Df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y1(e.type)}},Nf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Rf=/(\w+)(\])?(\[|\.)?/g;function Am(i,t){i.seq.push(t),i.map[t.id]=t}function Z1(i,t,e){let n=i.name,s=n.length;for(Rf.lastIndex=0;;){let r=Rf.exec(n),a=Rf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Am(e,c===void 0?new Lf(o,i,t):new Df(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Nf(o),Am(e,f)),e=f}}}var ia=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Z1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J1=37297,j1=0;function K1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rm=new te;function Q1(i){be._getMatrix(Rm,be.workingColorSpace,i);let t=`mat3( ${Rm.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Ua:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Im(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+K1(i.getShaderSource(t),o)}else return r}function tM(i,t){let e=Q1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eM={[ju]:"Linear",[Ku]:"Reinhard",[Qu]:"Cineon",[tf]:"ACESFilmic",[nf]:"AgX",[ta]:"Neutral",[ef]:"Custom"};function nM(i,t){let e=eM[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ph=new D;function iM(){be.getLuminanceCoefficients(ph);let i=ph.x.toFixed(4),t=ph.y.toFixed(4),e=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function rM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function aM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function xo(i){return i!==""}function Pm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var oM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uf(i){return i.replace(oM,lM)}function lM(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uf(e)}var cM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dm(i){return i.replace(cM,hM)}function hM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var uM={[rr]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function fM(i){return uM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dM={[Rs]:"ENVMAP_MODE_REFRACTION"};function pM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mM={[Ju]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};function gM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mM[i.combine]||"ENVMAP_BLENDING_NONE"}function _M(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=fM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pM(e),f=gM(e),u=sM(e),d=rM(r),m=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(xo).join(`
`),p.length>0&&(p+=`
`)):(g=[Nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),p=[Nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?pe.tonemapping_pars_fragment:"",e.toneMapping!==zi?nM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,tM("linearToOutputTexel",e.outputColorSpace),iM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),a=Uf(a),a=Pm(a,e),a=Lm(a,e),o=Uf(o),o=Pm(o,e),o=Lm(o,e),a=Dm(a),o=Dm(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=_+g+a,b=_+p+o,M=Cm(s,s.VERTEX_SHADER,x),E=Cm(s,s.FRAGMENT_SHADER,b);s.attachShader(m,M),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function y(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",G=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(E)||"",H=U.trim(),X=G.trim(),K=B.trim(),$=!0,rt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,E);else{let Z=Im(s,M,"vertex"),at=Im(s,E,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+Z+`
`+at)}else H!==""?Qt("WebGLProgram: Program Info Log:",H):(X===""||K==="")&&(rt=!1);rt&&(R.diagnostics={runnable:$,programLog:H,vertexShader:{log:X,prefix:g},fragmentShader:{log:K,prefix:p}})}s.deleteShader(M),s.deleteShader(E),v=new ia(s,m),S=aM(s,m)}let v;this.getUniforms=function(){return v===void 0&&y(this),v};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,J1)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=E,this}var xM=0,Ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Of(t),e.set(t,n)),n}},Of=class{constructor(t){this.id=xM++,this.code=t,this.usedTimes=0}};function vM(i){return i===Is||i===mo||i===go}function yM(i,t,e,n,s,r){let a=new Hr,o=new Ff,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,P,R,U,G){let B=R.fog,H=U.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,$=t.get(v.envMap||X,K),rt=u[v.type],Z=n.precision;v.precision!==null&&(Z=n.getMaxPrecision(v.precision),Z!==v.precision&&Qt("WebGLProgram.getParameters:",v.precision,"not supported, using",Z,"instead."));let at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,yt=at!==void 0?at.length:0,Rt=0;H.morphAttributes.position!==void 0&&(Rt=1),H.morphAttributes.normal!==void 0&&(Rt=2),H.morphAttributes.color!==void 0&&(Rt=3);let jt,Q,wt,Lt;if(rt){let q=Vi[rt];jt=q.vertexShader,Q=q.fragmentShader}else{jt=v.vertexShader,Q=v.fragmentShader;let q=o.getVertexShaderStage(v),se=o.getFragmentShaderStage(v);o.update(v,q,se),wt=q.id,Lt=se.id}let Gt=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Wt=U.isInstancedMesh===!0,Ne=U.isBatchedMesh===!0,qt=!!v.map,ce=!!v.matcap,Me=!!$,st=Me&&$.isPMREMTexture===!0,gt=!!v.aoMap,dt=!!v.lightMap,Pt=!!v.bumpMap&&v.wireframe===!1,Mt=!!v.normalMap,ie=!!v.displacementMap,zt=!!v.emissiveMap,fe=!!v.metalnessMap,_e=!!v.roughnessMap,we=v.anisotropy>0,O=v.clearcoat>0,qe=v.diffuseRoughness>0,de=v.dispersion>0,Le=v.retroreflectivity>0,_t=v.iridescence>0,Ve=v.sheen>0,Yt=v.transmission>0,Kt=we&&!!v.anisotropyMap,I=O&&!!v.clearcoatMap,w=O&&!!v.clearcoatNormalMap,W=O&&!!v.clearcoatRoughnessMap,lt=qe&&!!v.diffuseRoughnessMap,it=_t&&!!v.iridescenceMap,mt=_t&&!!v.iridescenceThicknessMap,bt=Ve&&!!v.sheenColorMap,tt=Ve&&!!v.sheenRoughnessMap,et=!!v.specularMap,xt=!!v.specularColorMap,Dt=!!v.specularIntensityMap,L=Yt&&!!v.transmissionMap,j=Yt&&!!v.thicknessMap,ct=!!v.gradientMap,ft=!!v.alphaMap,St=v.alphaTest>0,Et=!!v.alphaHash,k=!!v.extensions,ot=zi;v.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Zt=st?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Nt={shaderID:rt,shaderType:v.type,shaderName:v.name,vertexShader:jt,fragmentShader:Q,defines:v.defines,customVertexShaderID:wt,customFragmentShaderID:Lt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Z,batching:Ne,batchingColor:Ne&&U._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&U.instanceColor!==null,instancingMorph:Wt&&U.morphTexture!==null,outputColorSpace:Gt===null?i.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:qt,matcap:ce,envMap:Me,envMapMode:Me&&$.mapping,envMapPMREM:st,envMapMaxLod:st?Zt.length-1:null,envMapSize:st?Zt[0].width:null,aoMap:gt,lightMap:dt,bumpMap:Pt,normalMap:Mt,displacementMap:ie,emissiveMap:zt,normalMapObjectSpace:Mt&&v.normalMapType===Kp,normalMapTangentSpace:Mt&&v.normalMapType===uh,packedNormalMap:Mt&&v.normalMapType===uh&&vM(v.normalMap.format),metalnessMap:fe,roughnessMap:_e,anisotropy:we,anisotropyMap:Kt,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:qe,diffuseRoughnessMap:lt,dispersion:de,retroreflection:Le,iridescence:_t,iridescenceMap:it,iridescenceThicknessMap:mt,sheen:Ve,sheenColorMap:bt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:xt,specularIntensityMap:Dt,transmission:Yt,transmissionMap:L,thicknessMap:j,gradientMap:ct,opaque:v.transparent===!1&&v.blending===Qr&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:St,alphaHash:Et,combine:v.combine,mapUv:qt&&d(v.map.channel),aoMapUv:gt&&d(v.aoMap.channel),lightMapUv:dt&&d(v.lightMap.channel),bumpMapUv:Pt&&d(v.bumpMap.channel),normalMapUv:Mt&&d(v.normalMap.channel),displacementMapUv:ie&&d(v.displacementMap.channel),emissiveMapUv:zt&&d(v.emissiveMap.channel),metalnessMapUv:fe&&d(v.metalnessMap.channel),roughnessMapUv:_e&&d(v.roughnessMap.channel),anisotropyMapUv:Kt&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(v.sheenRoughnessMap.channel),specularMapUv:et&&d(v.specularMap.channel),specularColorMapUv:xt&&d(v.specularColorMap.channel),specularIntensityMapUv:Dt&&d(v.specularIntensityMap.channel),transmissionMapUv:L&&d(v.transmissionMap.channel),thicknessMapUv:j&&d(v.thicknessMap.channel),alphaMapUv:ft&&d(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Mt||we),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(qt||ft),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&Mt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Tt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Rt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(q=>q.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:qt&&v.map.isVideoTexture===!0&&be.getTransfer(v.map.colorSpace)===De,decodeVideoTextureEmissive:zt&&v.emissiveMap.isVideoTexture===!0&&be.getTransfer(v.emissiveMap.colorSpace)===De,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===kn,flipSided:v.side===Bn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:k&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k&&v.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function g(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(S,v),_(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function _(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let S=u[v.type],P;if(S){let R=Vi[S];P=mm.clone(R.uniforms)}else P=v.uniforms;return P}function b(v,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new _M(i,S,v,s),c.push(P),h.set(S,P)),P}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:y}}function MM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Um(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,m,g,p,_){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:m,materialVariant:a(u),groupOrder:g,renderOrder:u.renderOrder,z:p,group:_},i[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=m,x.materialVariant=a(u),x.groupOrder=g,x.renderOrder=u.renderOrder,x.z=p,x.group=_),t++,x}function l(u,d,m,g,p,_,x){x.reversedDepth===!0&&(p=-p);let b=o(u,d,m,g,p,_);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):e.push(b)}function c(u,d,m,g,p,_){let x=o(u,d,m,g,p,_);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,d){e.length>1&&e.sort(u||bM),n.length>1&&n.sort(d||Um),s.length>1&&s.sort(d||Um)}function f(){for(let u=t,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function SM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fm,i.set(n,[a])):s>=r.length?(a=new Fm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function wM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new ne};break;case"SpotLight":e={position:new D,direction:new D,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function TM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var EM=0;function AM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function CM(i){let t=new wM,e=TM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Te,a=new Te;function o(c){let h=0,f=0,u=0,d=0,m=0,g=0,p=0,_=0,x=0,b=0,M=0,E=0,y=0,v=0,S=0,P=0;c.sort(AM);for(let U=0,G=c.length;U<G;U++){let B=c[U],H=B.color,X=B.intensity,K=B.distance,$=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Is?$=B.shadow.map.texture:$=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)h+=H.r*X,f+=H.g*X,u+=H.b*X;else if(B.isSunLight){let rt=t.get(B);if(rt.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,at=e.get(B);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=at,n.sunShadowMap[m]=$;let yt=Z.getViewportCount();for(let Rt=0;Rt<yt;Rt++)n.sunShadowMatrix[g+Rt]=Z.getMatrix(Rt),n.sunShadowCascade[g+Rt]=Z._cascadeData[Rt];g+=yt,m++}n.sun[d]=rt,d++}else if(B.isDirectionalLight){let rt=t.get(B);if(rt.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Z=B.shadow,at=e.get(B);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,n.directionalShadow[p]=at,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=B.shadow.matrix,E++}n.directional[p]=rt,p++}else if(B.isSpotLight){let rt=t.get(B);rt.position.setFromMatrixPosition(B.matrixWorld),rt.color.copy(H).multiplyScalar(X),rt.distance=K,rt.coneCos=Math.cos(B.angle),rt.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),rt.decay=B.decay,n.spot[x]=rt;let Z=B.shadow;if(B.map&&(n.spotLightMap[S]=B.map,S++,Z.updateMatrices(B),B.castShadow&&P++),n.spotLightMatrix[x]=Z.matrix,B.castShadow){let at=e.get(B);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,n.spotShadow[x]=at,n.spotShadowMap[x]=$,v++}x++}else if(B.isRectAreaLight){let rt=t.get(B);rt.color.copy(H).multiplyScalar(X),rt.halfWidth.set(B.width*.5,0,0),rt.halfHeight.set(0,B.height*.5,0),n.rectArea[b]=rt,b++}else if(B.isPointLight){let rt=t.get(B);if(rt.color.copy(B.color).multiplyScalar(B.intensity),rt.distance=B.distance,rt.decay=B.decay,B.castShadow){let Z=B.shadow,at=e.get(B);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,at.shadowCameraNear=Z.camera.near,at.shadowCameraFar=Z.camera.far,n.pointShadow[_]=at,n.pointShadowMap[_]=$,n.pointShadowMatrix[_]=B.shadow.matrix,y++}n.point[_]=rt,_++}else if(B.isHemisphereLight){let rt=t.get(B);rt.skyColor.copy(B.color).multiplyScalar(X),rt.groundColor.copy(B.groundColor).multiplyScalar(X),n.hemi[M]=rt,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==_||R.spotLength!==x||R.rectAreaLength!==b||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=x,n.rectArea.length=b,n.point.length=_,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=p,R.pointLength=_,R.spotLength=x,R.rectAreaLength=b,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=S,n.version=EM++)}function l(c,h){let f=0,u=0,d=0,m=0,g=0,p=0,_=h.matrixWorldInverse;for(let x=0,b=c.length;x<b;x++){let M=c[x];if(M.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(_),f++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),u++}else if(M.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),m++}else if(M.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(_),a.identity(),r.copy(M.matrixWorld),r.premultiply(_),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(_),d++}else if(M.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(_),p++}}}return{setup:o,setupView:l,state:n}}function Om(i){let t=new CM(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function RM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Om(i),t.set(s,[o])):r>=a.length?(o=new Om(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var IM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PM=`uniform sampler2D shadow_pass;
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
}`,LM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],DM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Bm=new Te,_o=new D,If=new D;function NM(i,t,e){let n=new bs,s=new pt,r=new pt,a=new Be,o=new dc,l=new pc,c={},h=e.maxTextureSize,f={[Cs]:Bn,[Bn]:Cs,[kn]:kn},u=new Bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:IM,fragmentShader:PM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new We;m.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ee(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let _=this.type;this.render=function(y,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Rp&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let P=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),G=i.state;G.setBlending(ar),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let B=_!==this.type;B&&v.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(X=>X.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,X=y.length;H<X;H++){let K=y[H],$=K.shadow;if($===void 0){Qt("WebGLShadowMap:",K,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let rt=$.getFrameExtents();s.multiply(rt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,$.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=Z,$.map===null||B===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Kr){if(K.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new qn(s.x,s.y,{format:Is,type:Si,minFilter:Un,magFilter:Un,generateMipmaps:!1}),$.map.texture.name=K.name+".shadowMap",$.map.depthTexture=new rs(s.x,s.y,li),$.map.depthTexture.name=K.name+".shadowMapDepth",$.map.depthTexture.format=Fi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xe,$.map.depthTexture.magFilter=Xe}else K.isPointLight?($.map=new vo(s.x),$.map.depthTexture=new Ha(s.x,bi)):($.map=new qn(s.x,s.y),$.map.depthTexture=new rs(s.x,s.y,bi)),$.map.depthTexture.name=K.name+".shadowMap",$.map.depthTexture.format=Fi,this.type===rr?($.map.depthTexture.compareFunction=Z?pf:df,$.map.depthTexture.minFilter=Un,$.map.depthTexture.magFilter=Un):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xe,$.map.depthTexture.magFilter=Xe);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let at=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();K.isPointLight!==!0&&$.updateMatrices(K,S);let yt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:S.layers;for(let Rt=0;Rt<at;Rt++){let jt=$.getCamera(Rt);if(K.isPointLight){let Q=$.camera,wt=$.matrix,Lt=K.distance||Q.far;Lt!==Q.far&&(Q.far=Lt,Q.updateProjectionMatrix()),_o.setFromMatrixPosition(K.matrixWorld),Q.position.copy(_o),If.copy(Q.position),If.add(LM[Rt]),Q.up.copy(DM[Rt]),Q.lookAt(If),Q.updateMatrixWorld(),wt.makeTranslation(-_o.x,-_o.y,-_o.z),Bm.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Bm,Q.coordinateSystem,Q.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget($.map),i.clear());let Q=$.getViewport(Rt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),G.viewport(a)}n=$.getFrustum(Rt),M(v,S,jt,K,yt,this.type)}$.isPointLightShadow!==!0&&this.type===Kr&&x($,S),$.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(P,R,U)};function x(y,v){let S=t.update(g);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new qn(s.x,s.y,{format:Is,type:Si}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(v,null,S,u,g,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(v,null,S,d,g,null)}function b(y,v,S,P){let R=null,U=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)R=U;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=R.uuid,B=v.uuid,H=c[G];H===void 0&&(H={},c[G]=H);let X=H[B];X===void 0&&(X=R.clone(),H[B]=X,v.addEventListener("dispose",E)),R=X}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Kr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=i.properties.get(R);G.light=S}return R}function M(y,v,S,P,R,U){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===Kr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let H=t.update(y),X=y.material;if(Array.isArray(X)){let K=H.groups;for(let $=0,rt=K.length;$<rt;$++){let Z=K[$],at=X[Z.materialIndex];if(at&&at.visible){let yt=b(y,at,P,U);y.onBeforeShadow(i,y,v,S,H,yt,Z),i.renderBufferDirect(S,null,H,yt,y,Z),y.onAfterShadow(i,y,v,S,H,yt,Z)}}}else if(X.visible){let K=b(y,X,P,U);y.onBeforeShadow(i,y,v,S,H,K,null),i.renderBufferDirect(S,null,H,K,y,null),y.onAfterShadow(i,y,v,S,H,K,null)}}let B=y.children;for(let H=0,X=B.length;H<X;H++)M(B[H],v,S,P,R,U)}function E(y){y.target.removeEventListener("dispose",E);for(let S in c){let P=c[S],R=y.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function UM(i,t){function e(){let L=!1,j=new Be,ct=null,ft=new Be(0,0,0,0);return{setMask:function(St){ct!==St&&!L&&(i.colorMask(St,St,St,St),ct=St)},setLocked:function(St){L=St},setClear:function(St,Et,k,ot,Zt){Zt===!0&&(St*=ot,Et*=ot,k*=ot),j.set(St,Et,k,ot),ft.equals(j)===!1&&(i.clearColor(St,Et,k,ot),ft.copy(j))},reset:function(){L=!1,ct=null,ft.set(-1,0,0,0)}}}function n(){let L=!1,j=!1,ct=null,ft=null,St=null;return{setReversed:function(Et){if(j!==Et){let k=t.get("EXT_clip_control");Et?k.clipControlEXT(k.LOWER_LEFT_EXT,k.ZERO_TO_ONE_EXT):k.clipControlEXT(k.LOWER_LEFT_EXT,k.NEGATIVE_ONE_TO_ONE_EXT),j=Et;let ot=St;St=null,this.setClear(ot)}},getReversed:function(){return j},setTest:function(Et){Et?Tt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(Et){ct!==Et&&!L&&(i.depthMask(Et),ct=Et)},setFunc:function(Et){if(j&&(Et=cm[Et]),ft!==Et){switch(Et){case Wl:i.depthFunc(i.NEVER);break;case $l:i.depthFunc(i.ALWAYS);break;case Xl:i.depthFunc(i.LESS);break;case zr:i.depthFunc(i.LEQUAL);break;case ql:i.depthFunc(i.EQUAL);break;case Yl:i.depthFunc(i.GEQUAL);break;case Zl:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=Et}},setLocked:function(Et){L=Et},setClear:function(Et){St!==Et&&(St=Et,j&&(Et=1-Et),i.clearDepth(Et))},reset:function(){L=!1,ct=null,ft=null,St=null,j=!1}}}function s(){let L=!1,j=null,ct=null,ft=null,St=null,Et=null,k=null,ot=null,Zt=null;return{setTest:function(Nt){L||(Nt?Tt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Nt){j!==Nt&&!L&&(i.stencilMask(Nt),j=Nt)},setFunc:function(Nt,q,se){(ct!==Nt||ft!==q||St!==se)&&(i.stencilFunc(Nt,q,se),ct=Nt,ft=q,St=se)},setOp:function(Nt,q,se){(Et!==Nt||k!==q||ot!==se)&&(i.stencilOp(Nt,q,se),Et=Nt,k=q,ot=se)},setLocked:function(Nt){L=Nt},setClear:function(Nt){Zt!==Nt&&(i.clearStencil(Nt),Zt=Nt)},reset:function(){L=!1,j=null,ct=null,ft=null,St=null,Et=null,k=null,ot=null,Zt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],g=null,p=!1,_=null,x=null,b=null,M=null,E=null,y=null,v=null,S=new ne(0,0,0),P=0,R=!1,U=null,G=null,B=null,H=null,X=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,rt=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),$=rt>=1):Z.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),$=rt>=2);let at=null,yt={},Rt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),Q=new Be().fromArray(Rt),wt=new Be().fromArray(jt);function Lt(L,j,ct,ft){let St=new Uint8Array(4),Et=i.createTexture();i.bindTexture(L,Et),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let k=0;k<ct;k++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,St):i.texImage2D(j+k,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,St);return Et}let Gt={};Gt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(i.DEPTH_TEST),a.setFunc(zr),Mt(!1),ie(Wu),Tt(i.CULL_FACE),dt(ar);function Tt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Wt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ne(L,j){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===j&&u[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),u[i.DRAW_FRAMEBUFFER]=j,u[i.READ_FRAMEBUFFER]=j,!0):u[L]===j?!1:(i.bindFramebuffer(L,j),u[L]=j,!0)}function qt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function ce(L,j){let ct=m,ft=!1;if(L){ct=d.get(j),ct===void 0&&(ct=[],d.set(j,ct));let St=L.textures;if(ct.length!==St.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Et=0,k=St.length;Et<k;Et++)ct[Et]=i.COLOR_ATTACHMENT0+Et;ct.length=St.length,ft=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ct)}function Me(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let st={[or]:i.FUNC_ADD,[Pp]:i.FUNC_SUBTRACT,[Lp]:i.FUNC_REVERSE_SUBTRACT};st[Dp]=i.MIN,st[Np]=i.MAX;let gt={[Up]:i.ZERO,[Fp]:i.ONE,[Op]:i.SRC_COLOR,[Yu]:i.SRC_ALPHA,[Hp]:i.SRC_ALPHA_SATURATE,[Gp]:i.DST_COLOR,[zp]:i.DST_ALPHA,[Bp]:i.ONE_MINUS_SRC_COLOR,[Zu]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[kp]:i.ONE_MINUS_DST_ALPHA,[Wp]:i.CONSTANT_COLOR,[$p]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function dt(L,j,ct,ft,St,Et,k,ot,Zt,Nt){if(L===ar){p===!0&&(Wt(i.BLEND),p=!1);return}if(p===!1&&(Tt(i.BLEND),p=!0),L!==Ip){if(L!==_||Nt!==R){if((x!==or||E!==or)&&(i.blendEquation(i.FUNC_ADD),x=or,E=or),Nt)switch(L){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",L);break}else switch(L){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $u:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xu:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",L);break}b=null,M=null,y=null,v=null,S.set(0,0,0),P=0,_=L,R=Nt}return}St=St||j,Et=Et||ct,k=k||ft,(j!==x||St!==E)&&(i.blendEquationSeparate(st[j],st[St]),x=j,E=St),(ct!==b||ft!==M||Et!==y||k!==v)&&(i.blendFuncSeparate(gt[ct],gt[ft],gt[Et],gt[k]),b=ct,M=ft,y=Et,v=k),(ot.equals(S)===!1||Zt!==P)&&(i.blendColor(ot.r,ot.g,ot.b,Zt),S.copy(ot),P=Zt),_=L,R=!1}function Pt(L,j){L.side===kn?Wt(i.CULL_FACE):Tt(i.CULL_FACE);let ct=L.side===Bn;j&&(ct=!ct),Mt(ct),L.blending===Qr&&L.transparent===!1?dt(ar):dt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ft=L.stencilWrite;o.setTest(ft),ft&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),fe(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(L){U!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),U=L)}function ie(L){L!==Ap?(Tt(i.CULL_FACE),L!==G&&(L===Wu?i.cullFace(i.BACK):L===Cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),G=L}function zt(L){L!==B&&($&&i.lineWidth(L),B=L)}function fe(L,j,ct){L?(Tt(i.POLYGON_OFFSET_FILL),(H!==j||X!==ct)&&(H=j,X=ct,a.getReversed()&&(j=-j,ct=-ct),i.polygonOffset(j,ct))):Wt(i.POLYGON_OFFSET_FILL)}function _e(L){L?Tt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function we(L){L===void 0&&(L=i.TEXTURE0+K-1),at!==L&&(i.activeTexture(L),at=L)}function O(L,j,ct){ct===void 0&&(at===null?ct=i.TEXTURE0+K-1:ct=at);let ft=yt[ct];ft===void 0&&(ft={type:void 0,texture:void 0},yt[ct]=ft),(ft.type!==L||ft.texture!==j)&&(at!==ct&&(i.activeTexture(ct),at=ct),i.bindTexture(L,j||Gt[L]),ft.type=L,ft.texture=j)}function qe(){let L=yt[at];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function _t(){try{i.texSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function Kt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function I(){try{i.texStorage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function w(){try{i.texStorage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){Jt("WebGLState:",L)}}function lt(){try{i.texImage3D(...arguments)}catch(L){Jt("WebGLState:",L)}}function it(L){return f[L]!==void 0?f[L]:i.getParameter(L)}function mt(L,j){f[L]!==j&&(i.pixelStorei(L,j),f[L]=j)}function bt(L){Q.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Q.copy(L))}function tt(L){wt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),wt.copy(L))}function et(L,j){let ct=c.get(j);ct===void 0&&(ct=new WeakMap,c.set(j,ct));let ft=ct.get(L);ft===void 0&&(ft=i.getUniformBlockIndex(j,L.name),i.uniformBlockBinding(j,ft,ft),ct.set(L,ft))}function xt(L,j,ct){let St=c.get(j).get(L);l[St]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,St,ct),l[St]=ct)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},at=null,yt={},u={},l={},d=new WeakMap,m=[],g=null,p=!1,_=null,x=null,b=null,M=null,E=null,y=null,v=null,S=new ne(0,0,0),P=0,R=!1,U=null,G=null,B=null,H=null,X=null,Q.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Wt,bindFramebuffer:Ne,getBoundFramebuffer:qt,drawBuffers:ce,useProgram:Me,setBlending:dt,setMaterial:Pt,setFlipSided:Mt,setCullFace:ie,setLineWidth:zt,setPolygonOffset:fe,setScissorTest:_e,activeTexture:we,bindTexture:O,unbindTexture:qe,compressedTexImage2D:de,compressedTexImage3D:Le,texImage2D:W,texImage3D:lt,pixelStorei:mt,getParameter:it,updateUBOMapping:et,uniformBlockBinding:xt,texStorage2D:I,texStorage3D:w,texSubImage2D:_t,texSubImage3D:Ve,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Kt,scissor:bt,viewport:tt,reset:Dt}}function FM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,g=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,w){return p?new OffscreenCanvas(I,w):Fa("canvas")}function x(I,w,W){let lt=1,it=Kt(I);if((it.width>W||it.height>W)&&(lt=W/Math.max(it.width,it.height)),lt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let mt=Math.floor(lt*it.width),bt=Math.floor(lt*it.height);u===void 0&&(u=_(mt,bt));let tt=w?_(mt,bt):u;return tt.width=mt,tt.height=bt,tt.getContext("2d").drawImage(I,0,0,mt,bt),Qt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+mt+"x"+bt+")."),tt}else return"data"in I&&Qt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function b(I){return I.type===li&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,w,W,lt,it,mt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let bt;lt&&(bt=t.get("EXT_texture_norm16"),bt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===i.RED&&(W===i.FLOAT&&(tt=i.R32F),W===i.HALF_FLOAT&&(tt=i.R16F),W===i.UNSIGNED_BYTE&&(tt=i.R8),W===i.UNSIGNED_SHORT&&bt&&(tt=bt.R16_EXT),W===i.SHORT&&bt&&(tt=bt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.R8UI),W===i.UNSIGNED_SHORT&&(tt=i.R16UI),W===i.UNSIGNED_INT&&(tt=i.R32UI),W===i.BYTE&&(tt=i.R8I),W===i.SHORT&&(tt=i.R16I),W===i.INT&&(tt=i.R32I)),w===i.RG&&(W===i.FLOAT&&(tt=i.RG32F),W===i.HALF_FLOAT&&(tt=i.RG16F),W===i.UNSIGNED_BYTE&&(tt=i.RG8),W===i.UNSIGNED_SHORT&&bt&&(tt=bt.RG16_EXT),W===i.SHORT&&bt&&(tt=bt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RG8UI),W===i.UNSIGNED_SHORT&&(tt=i.RG16UI),W===i.UNSIGNED_INT&&(tt=i.RG32UI),W===i.BYTE&&(tt=i.RG8I),W===i.SHORT&&(tt=i.RG16I),W===i.INT&&(tt=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),W===i.UNSIGNED_INT&&(tt=i.RGB32UI),W===i.BYTE&&(tt=i.RGB8I),W===i.SHORT&&(tt=i.RGB16I),W===i.INT&&(tt=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),W===i.UNSIGNED_INT&&(tt=i.RGBA32UI),W===i.BYTE&&(tt=i.RGBA8I),W===i.SHORT&&(tt=i.RGBA16I),W===i.INT&&(tt=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&bt&&(tt=bt.RGB16_EXT),W===i.SHORT&&bt&&(tt=bt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),w===i.RGBA){let et=mt?Ua:be.getTransfer(it);W===i.FLOAT&&(tt=i.RGBA32F),W===i.HALF_FLOAT&&(tt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(tt=et===De?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&bt&&(tt=bt.RGBA16_EXT),W===i.SHORT&&bt&&(tt=bt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(I,w){let W;return I?w===null||w===bi||w===cr?W=i.DEPTH24_STENCIL8:w===li?W=i.DEPTH32F_STENCIL8:w===ea&&(W=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===bi||w===cr?W=i.DEPTH_COMPONENT24:w===li?W=i.DEPTH_COMPONENT32F:w===ea&&(W=i.DEPTH_COMPONENT16),W}function S(I,w){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Xe&&I.minFilter!==Un?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){let w=new WeakRef(I);n.get(I).__ref=w,m.add(w),g.register(I,w,w)}function R(I){let w=n.get(I).__ref;w!==void 0&&(m.delete(w),g.unregister(w))}function U(I){B(I.target)}function G(I){H(I.target)}function B(I){I.removeEventListener("dispose",U),R(I),K(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function H(I){I.removeEventListener("dispose",G),R(I),rt(I)}function X(){for(let I of m){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?H(w):B(w))}m.clear(),f.clear()}function K(I){let w=n.get(I);if(w.__webglInit===void 0)return;let W=I.source,lt=d.get(W);if(lt){let it=lt[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&$(I),Object.keys(lt).length===0&&d.delete(W)}n.remove(I)}function $(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let W=I.source,lt=d.get(W);delete lt[w.__cacheKey],a.memory.textures--}function rt(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&B(W),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let mt=0;mt<w.__webglFramebuffer[it].length;mt++)i.deleteFramebuffer(w.__webglFramebuffer[it][mt]);else i.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)i.deleteFramebuffer(w.__webglFramebuffer[it]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let lt=I.textures;for(let it=0,mt=lt.length;it<mt;it++){let bt=n.get(lt[it]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(lt[it])}n.remove(I)}let Z=0;function at(){Z=0}function yt(){return Z}function Rt(I){Z=I}function jt(){let I=Z;return I>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,I}function Q(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function wt(I,w){let W=n.get(I);if(I.isVideoTexture&&Ve(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let lt=I.image;if(lt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(W,I,w);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function Lt(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){dt(W,I,w);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function Gt(I,w){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){dt(W,I,w);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function Tt(I,w){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Pt(W,I,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let Wt={[jl]:i.REPEAT,[Ni]:i.CLAMP_TO_EDGE,[Kl]:i.MIRRORED_REPEAT},Ne={[Xe]:i.NEAREST,[Cc]:i.NEAREST_MIPMAP_NEAREST,[rf]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Jp]:i.LINEAR_MIPMAP_NEAREST,[lr]:i.LINEAR_MIPMAP_LINEAR},qt={[tm]:i.NEVER,[mf]:i.ALWAYS,[em]:i.LESS,[df]:i.LEQUAL,[nm]:i.EQUAL,[pf]:i.GEQUAL,[im]:i.GREATER,[sm]:i.NOTEQUAL};function ce(I,w){let W=w.magFilter,lt=w.minFilter;if(w.type===li&&w.format!==Fi&&w.format!==ki&&t.has("OES_texture_float_linear")===!1&&((W!==Xe||lt!==Xe&&lt!==Cc)&&Ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Xe,lt=lt!==Xe&&lt!==Un&&w.mipmaps.length>0?Cc:Xe),i.texParameteri(I,i.TEXTURE_WRAP_S,Wt[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Wt[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Wt[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ne[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ne[lt]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,qt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Xe||w.minFilter!==rf&&w.minFilter!==lr||w.type===li&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Me(I,w){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",U),P(w));let lt=w.source,it=d.get(lt);it===void 0&&(it={},d.set(lt,it));let mt=Q(w);if(mt!==I.__cacheKey){it[mt]===void 0&&(it[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),it[mt].usedTimes++;let bt=it[I.__cacheKey];bt!==void 0&&(it[I.__cacheKey].usedTimes--,bt.usedTimes===0&&$(w)),I.__cacheKey=mt,I.__webglTexture=it[mt].texture}return W}function st(I,w,W){return Math.floor(Math.floor(I/W)/w)}function gt(I,w,W,lt){let mt=I.updateRanges;if(mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,lt,w.data);else{mt.sort((Dt,L)=>Dt.start-L.start);let bt=0;for(let Dt=1;Dt<mt.length;Dt++){let L=mt[bt],j=mt[Dt],ct=L.start+L.count,ft=st(j.start,w.width,4),St=st(L.start,w.width,4);j.start<=ct+1&&ft===St&&st(j.start+j.count-1,w.width,4)===ft?L.count=Math.max(L.count,j.start+j.count-L.start):(++bt,mt[bt]=j)}mt.length=bt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Dt=0,L=mt.length;Dt<L;Dt++){let j=mt[Dt],ct=Math.floor(j.start/4),ft=Math.ceil(j.count/4),St=ct%w.width,Et=Math.floor(ct/w.width),k=ft,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(i.TEXTURE_2D,0,St,Et,k,ot,W,lt,w.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function dt(I,w,W){let lt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(lt=i.TEXTURE_3D);let it=Me(I,w),mt=w.source;e.bindTexture(lt,I.__webglTexture,i.TEXTURE0+W);let bt=n.get(mt);if(mt.version!==bt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ot=be.getPrimaries(be.workingColorSpace),Zt=w.colorSpace===os?null:be.getPrimaries(w.colorSpace),Nt=w.colorSpace===os||ot===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let et=x(w.image,!1,s.maxTextureSize);et=Yt(w,et);let xt=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),L=y(w.internalFormat,xt,Dt,w.normalized,w.colorSpace,w.isVideoTexture);ce(lt,w);let j,ct=w.mipmaps,ft=w.isVideoTexture!==!0,St=bt.__version===void 0||it===!0,Et=mt.dataReady,k=S(w,et);if(w.isDepthTexture)L=v(w.format===ki,w.type),St&&(ft?e.texStorage2D(i.TEXTURE_2D,1,L,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,xt,Dt,null));else if(w.isDataTexture)if(ct.length>0){ft&&St&&e.texStorage2D(i.TEXTURE_2D,k,L,ct[0].width,ct[0].height);for(let ot=0,Zt=ct.length;ot<Zt;ot++)j=ct[ot],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,xt,Dt,j.data):e.texImage2D(i.TEXTURE_2D,ot,L,j.width,j.height,0,xt,Dt,j.data);w.generateMipmaps=!1}else ft?(St&&e.texStorage2D(i.TEXTURE_2D,k,L,et.width,et.height),Et&&gt(w,et,xt,Dt)):e.texImage2D(i.TEXTURE_2D,0,L,et.width,et.height,0,xt,Dt,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ft&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,k,L,ct[0].width,ct[0].height,et.depth);for(let ot=0,Zt=ct.length;ot<Zt;ot++)if(j=ct[ot],w.format!==wi)if(xt!==null)if(ft){if(Et)if(w.layerUpdates.size>0){let Nt=Sf(j.width,j.height,w.format,w.type);for(let q of w.layerUpdates){let se=j.data.subarray(q*Nt/j.data.BYTES_PER_ELEMENT,(q+1)*Nt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,q,j.width,j.height,1,xt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,j.width,j.height,et.depth,xt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,L,j.width,j.height,et.depth,0,j.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,j.width,j.height,et.depth,xt,Dt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,L,j.width,j.height,et.depth,0,xt,Dt,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ft&&St&&e.texStorage2D(i.TEXTURE_2D,k,L,ct[0].width,ct[0].height);for(let ot=0,Zt=ct.length;ot<Zt;ot++)j=ct[ot],w.format!==wi?xt!==null?ft?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,xt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,L,j.width,j.height,0,j.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,j.width,j.height,xt,Dt,j.data):e.texImage2D(i.TEXTURE_2D,ot,L,j.width,j.height,0,xt,Dt,j.data)}else if(w.isDataArrayTexture)if(ft){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,k,L,et.width,et.height,et.depth),Et)if(w.layerUpdates.size>0){let ot=Sf(et.width,et.height,w.format,w.type);for(let Zt of w.layerUpdates){let Nt=et.data.subarray(Zt*ot/et.data.BYTES_PER_ELEMENT,(Zt+1)*ot/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,et.width,et.height,1,xt,Dt,Nt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,xt,Dt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,et.width,et.height,et.depth,0,xt,Dt,et.data);else if(w.isData3DTexture)ft?(St&&e.texStorage3D(i.TEXTURE_3D,k,L,et.width,et.height,et.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,xt,Dt,et.data)):e.texImage3D(i.TEXTURE_3D,0,L,et.width,et.height,et.depth,0,xt,Dt,et.data);else if(w.isFramebufferTexture){if(St)if(ft)e.texStorage2D(i.TEXTURE_2D,k,L,et.width,et.height);else{let ot=et.width,Zt=et.height;for(let Nt=0;Nt<k;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,L,ot,Zt,0,xt,Dt,null),ot>>=1,Zt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ot=i.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ot){ot.appendChild(et),f.add(w),ot.onpaint=se=>{let ge=se.changedElements;for(let Ye of f)ge.includes(Ye.image)&&(Ye.needsUpdate=!0)},ot.requestPaint();return}let Zt;try{Zt=ot.getElementImageDefaultSize(et)}catch(se){if(se.name!=="InvalidStateError")throw se;ot.requestPaint();return}let Nt=Math.ceil(Zt.width),q=Math.ceil(Zt.height);if(Nt===0||q===0)return;(St||I.__width!==Nt||I.__height!==q)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,q,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Nt,I.__height=q),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Nt,height:q}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ft&&St){let ot=Kt(ct[0]);e.texStorage2D(i.TEXTURE_2D,k,L,ot.width,ot.height)}for(let ot=0,Zt=ct.length;ot<Zt;ot++)j=ct[ot],ft?Et&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,xt,Dt,j):e.texImage2D(i.TEXTURE_2D,ot,L,xt,Dt,j);w.generateMipmaps=!1}else if(ft){if(St){let ot=Kt(et);e.texStorage2D(i.TEXTURE_2D,k,L,ot.width,ot.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Dt,et)}else e.texImage2D(i.TEXTURE_2D,0,L,xt,Dt,et);b(w)&&w.mipmapsAutoUpdate===!0&&M(lt),bt.__version=mt.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Pt(I,w,W){if(w.image.length!==6)return;let lt=Me(I,w),it=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let mt=n.get(it);if(it.version!==mt.__version||lt===!0){e.activeTexture(i.TEXTURE0+W);let bt=be.getPrimaries(be.workingColorSpace),tt=w.colorSpace===os?null:be.getPrimaries(w.colorSpace),et=w.colorSpace===os||bt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let xt=w.isCompressedTexture||w.image[0].isCompressedTexture,Dt=w.image[0]&&w.image[0].isDataTexture,L=[];for(let q=0;q<6;q++)!xt&&!Dt?L[q]=x(w.image[q],!0,s.maxCubemapSize):L[q]=Dt?w.image[q].image:w.image[q],L[q]=Yt(w,L[q]);let j=L[0],ct=r.convert(w.format,w.colorSpace),ft=r.convert(w.type),St=y(w.internalFormat,ct,ft,w.normalized,w.colorSpace),Et=w.isVideoTexture!==!0,k=mt.__version===void 0||lt===!0,ot=it.dataReady,Zt=S(w,j);ce(i.TEXTURE_CUBE_MAP,w);let Nt;if(w.isDepthTexture){if(St=v(w.format===ki,w.type),k)if(Et)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,j.width,j.height);else for(let q=0;q<6;q++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,St,j.width,j.height,0,ct,ft,null)}else if(xt){Et&&k&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,St,j.width,j.height);for(let q=0;q<6;q++){Nt=L[q].mipmaps;for(let se=0;se<Nt.length;se++){let ge=Nt[se];w.format!==wi?ct!==null?Et?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se,0,0,ge.width,ge.height,ct,ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se,St,ge.width,ge.height,0,ge.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se,0,0,ge.width,ge.height,ct,ft,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se,St,ge.width,ge.height,0,ct,ft,ge.data)}}}else{if(Nt=w.mipmaps,Et&&k){Nt.length>0&&Zt++;let q=Kt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,St,q.width,q.height)}for(let q=0;q<6;q++)if(Dt){Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,L[q].width,L[q].height,ct,ft,L[q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,St,L[q].width,L[q].height,0,ct,ft,L[q].data);for(let se=0;se<Nt.length;se++){let Ye=Nt[se].image[q].image;Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se+1,0,0,Ye.width,Ye.height,ct,ft,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se+1,St,Ye.width,Ye.height,0,ct,ft,Ye.data)}}else{Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ct,ft,L[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,St,ct,ft,L[q]);for(let se=0;se<Nt.length;se++){let ge=Nt[se];Et?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se+1,0,0,ct,ft,ge.image[q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,se+1,St,ct,ft,ge.image[q])}}}b(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),mt.__version=it.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function Mt(I,w,W,lt,it,mt){let bt=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),et=y(W.internalFormat,bt,tt,W.normalized,W.colorSpace),xt=n.get(w),Dt=n.get(W);if(Dt.__renderTarget=w,!xt.__hasExternalTextures){let L=Math.max(1,w.width>>mt),j=Math.max(1,w.height>>mt);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,mt,et,L,j,w.depth,0,bt,tt,null):e.texImage2D(it,mt,et,L,j,0,bt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),_t(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,it,Dt.__webglTexture,0,Le(w)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,it,Dt.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(I,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let lt=w.depthTexture,it=lt&&lt.isDepthTexture?lt.type:null,mt=v(w.stencilBuffer,it),bt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(w),mt,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(w),mt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,mt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,I)}else{let lt=w.textures;for(let it=0;it<lt.length;it++){let mt=lt[it],bt=r.convert(mt.format,mt.colorSpace),tt=r.convert(mt.type),et=y(mt.internalFormat,bt,tt,mt.normalized,mt.colorSpace);_t(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(w),et,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(w),et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(I,w,W){let lt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(w.depthTexture);it.__renderTarget=w;let mt=lt?w.depthTexture.image[0]:w.depthTexture.image;(!it.__webglTexture||mt.width!==w.width||mt.height!==w.height)&&(mt.width=w.width,mt.height=w.height,w.depthTexture.needsUpdate=!0),lt?Tt(w.depthTexture,0):wt(w.depthTexture,0);let bt=it.__webglTexture,tt=Le(w),et=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,xt=w.depthTexture.format===ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Fi)_t(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,et,bt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,et,bt,0);else if(w.depthTexture.format===ki)_t(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,et,bt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,xt,et,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(I){let w=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let lt=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),lt){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,lt.removeEventListener("dispose",it)};lt.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=lt}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let lt=0;lt<6;lt++)zt(w.__webglFramebuffer[lt],I,lt);else I.texture.mipmaps.length>0?zt(w.__webglFramebuffer[0],I,0):zt(w.__webglFramebuffer,I,0);else if(W){w.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[lt]),w.__webglDepthbuffer[lt]===void 0)w.__webglDepthbuffer[lt]=i.createRenderbuffer(),ie(w.__webglDepthbuffer[lt],I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ie(w.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(I,w,W){let lt=n.get(I);w!==void 0&&Mt(lt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&fe(I)}function we(I){let w=I.texture,W=n.get(I),lt=n.get(w);I.addEventListener("dispose",G),P(I);let it=I.textures,mt=I.isWebGLCubeRenderTarget===!0,bt=it.length>1;if(bt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=w.version,a.memory.textures++),mt){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<w.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=i.createFramebuffer()}else W.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)W.__webglFramebuffer[tt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(bt)for(let tt=0,et=it.length;tt<et;tt++){let xt=n.get(it[tt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&_t(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let et=it[tt];W.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let xt=r.convert(et.format,et.colorSpace),Dt=r.convert(et.type),L=y(et.internalFormat,xt,Dt,et.normalized,et.colorSpace,I.isXRRenderTarget===!0),j=Le(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,L,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),ce(i.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Mt(W.__webglFramebuffer[tt][et],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else Mt(W.__webglFramebuffer[tt],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);b(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let tt=0,et=it.length;tt<et;tt++){let xt=it[tt],Dt=n.get(xt),L=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(L=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Dt.__webglTexture),ce(L,xt),Mt(W.__webglFramebuffer,I,xt,i.COLOR_ATTACHMENT0+tt,L,0),b(xt)&&M(L)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,lt.__webglTexture),ce(tt,w),w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)Mt(W.__webglFramebuffer[et],I,w,i.COLOR_ATTACHMENT0,tt,et);else Mt(W.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,tt,0);b(w)?M(tt):w.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&fe(I)}function O(I){let w=I.textures;for(let W=0,lt=w.length;W<lt;W++){let it=w[W];if(b(it)&&it.mipmapsAutoUpdate===!0){let mt=E(I),bt=n.get(it).__webglTexture;e.bindTexture(mt,bt),M(mt),e.unbindTexture()}}}let qe=[];function de(I){if(I.samples>0){if(_t(I)===!1){let w=I.textures,W=I.width,lt=I.height,it=i.COLOR_BUFFER_BIT,mt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(I),tt=w.length>1;if(tt)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);let Dt=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,W,lt,0,0,W,lt,it,i.NEAREST),l===!0&&(qe.length=0,qe.push(i.COLOR_ATTACHMENT0+xt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&qe.push(mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[xt]);let Dt=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Le(I){return Math.min(s.maxSamples,I.samples)}function _t(I){let w=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ve(I){let w=a.render.frame;h.get(I)!==w&&(h.set(I,w),I.update())}function Yt(I,w){let W=I.colorSpace,lt=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Na&&W!==os&&(be.getTransfer(W)===De?(lt!==wi||it!==Gn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",W)),w}function Kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=jt,this.resetTextureUnits=at,this.getTextureUnits=yt,this.setTextureUnits=Rt,this.setTexture2D=wt,this.setTexture2DArray=Lt,this.setTexture3D=Gt,this.setTextureCube=Tt,this.rebindTextures=_e,this.setupRenderTarget=we,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=_t,this.dispose=X}function OM(i,t){function e(n,s=os){let r,a=be.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===af)return i.BYTE;if(n===of)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===uf)return i.RGB;if(n===wi)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===ki)return i.DEPTH_STENCIL;if(n===ff)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Is)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(a===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===kc||n===Gc||n===Vc||n===Hc||n===mo||n===Wc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===kc)return a===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vc)return r.COMPRESSED_R11_EAC;if(n===Hc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mo)return r.COMPRESSED_RG11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$c||n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===jc||n===Kc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$c)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ih)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return a===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===ah||n===oh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rh)return a===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===ch||n===go||n===hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zM=`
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

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Bi({vertexShader:BM,fragmentShader:zM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new no(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends Oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,g=typeof XRWebGLBinding<"u",p=new Bf,_={},x=e.getContextAttributes(),b=null,M=null,E=[],y=[],v=new pt,S=null,P=null,R=new Tn;R.viewport=new Be;let U=new Tn;U.viewport=new Be;let G=[R,U],B=new Ec,H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let wt=E[Q];return wt===void 0&&(wt=new Wr,E[Q]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(Q){let wt=E[Q];return wt===void 0&&(wt=new Wr,E[Q]=wt),wt.getGripSpace()},this.getHand=function(Q){let wt=E[Q];return wt===void 0&&(wt=new Wr,E[Q]=wt),wt.getHandSpace()};function K(Q){let wt=y.indexOf(Q.inputSource);if(wt===-1)return;let Lt=E[wt];Lt!==void 0&&(Lt.update(Q.inputSource,Q.frame,c||a),Lt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",rt);for(let Q=0;Q<E.length;Q++){let wt=y[Q];wt!==null&&(y[Q]=null,E[Q].disconnect(wt))}H=null,X=null,p.reset();for(let Q in _)delete _[Q];if(t.setRenderTarget(b),d=null,u=null,f=null,s=null,M=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),P!==null){let Q=P.camera;Q.fov=P.fov,Q.zoom=P.zoom,Q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",$),s.addEventListener("inputsourceschange",rt),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Gt=null,Tt=null;x.depth&&(Tt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=x.stencil?ki:Fi,Gt=x.stencil?cr:bi);let Wt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Wt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new qn(u.textureWidth,u.textureHeight,{format:wi,type:Gn,depthTexture:new rs(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Lt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new qn(d.framebufferWidth,d.framebufferHeight,{format:wi,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(Q){for(let wt=0;wt<Q.removed.length;wt++){let Lt=Q.removed[wt],Gt=y.indexOf(Lt);Gt>=0&&(y[Gt]=null,E[Gt].disconnect(Lt))}for(let wt=0;wt<Q.added.length;wt++){let Lt=Q.added[wt],Gt=y.indexOf(Lt);if(Gt===-1){for(let Wt=0;Wt<E.length;Wt++)if(Wt>=y.length){y.push(Lt),Gt=Wt;break}else if(y[Wt]===null){y[Wt]=Lt,Gt=Wt;break}if(Gt===-1)break}let Tt=E[Gt];Tt&&Tt.connect(Lt)}}function Z(Q,wt){wt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(wt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let wt=Q.near,Lt=Q.far;p.texture!==null&&(p.depthNear>0&&(wt=p.depthNear),p.depthFar>0&&(Lt=p.depthFar)),B.near=U.near=R.near=wt,B.far=U.far=R.far=Lt,(H!==B.near||X!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),H=B.near,X=B.far),B.layers.mask=Q.layers.mask|6,R.layers.mask=B.layers.mask&-5,U.layers.mask=B.layers.mask&-3;let Gt=Q.parent,Tt=B.cameras;Z(B,Gt);for(let Wt=0;Wt<Tt.length;Wt++)Z(Tt[Wt],Gt);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Q.isPerspectiveCamera&&(P={camera:Q,fov:Q.fov,zoom:Q.zoom}),at(Q,B,Gt)};function at(Q,wt,Lt){Lt===null?Q.matrix.copy(wt.matrixWorld):(Q.matrix.copy(Lt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(wt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(wt.projectionMatrix),Q.projectionMatrixInverse.copy(wt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=tc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(Q){return _[Q]};let yt=null;function Rt(Q,wt){if(h=wt.getViewerPose(c||a),m=wt,h!==null){let Lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Gt=!1;Lt.length!==B.cameras.length&&(B.cameras.length=0,Gt=!0);for(let qt=0;qt<Lt.length;qt++){let ce=Lt[qt],Me=null;if(d!==null)Me=d.getViewport(ce);else{let gt=f.getViewSubImage(u,ce);Me=gt.viewport,qt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let st=G[qt];st===void 0&&(st=new Tn,st.layers.enable(qt),st.viewport=new Be,G[qt]=st),st.matrix.fromArray(ce.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ce.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Me.x,Me.y,Me.width,Me.height),qt===0&&(B.matrix.copy(st.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Gt===!0&&B.cameras.push(st)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let qt=f.getDepthInformation(Lt[0]);qt&&qt.isValid&&qt.texture&&p.init(qt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let qt=0;qt<Lt.length;qt++){let ce=Lt[qt].camera;if(ce){let Me=_[ce];Me||(Me=new Wa,_[ce]=Me);let st=f.getCameraImage(ce);Me.sourceTexture=st}}}}for(let Lt=0;Lt<E.length;Lt++){let Gt=y[Lt],Tt=E[Lt];Gt!==null&&Tt!==void 0&&Tt.update(Gt,wt,c||a)}yt&&yt(Q,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),m=null}let jt=new zm;jt.setAnimationLoop(Rt),this.setAnimationLoop=function(Q){yt=Q},this.dispose=function(){}}},kM=new Te,Zm=new te;Zm.set(-1,0,0,0,1,0,0,0,1);function GM(i,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,yf(i)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,x,b,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),f(p,_)):_.isMeshPhongMaterial?(r(p,_),h(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),u(p,_),_.isMeshPhysicalMaterial&&d(p,_,M)):_.isMeshMatcapMaterial?(r(p,_),m(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),g(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?l(p,_,x,b):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===Bn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===Bn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let x=t.get(_),b=x.envMap,M=x.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(kM.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zm),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,x,b){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*x,p.scale.value=b*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function f(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function u(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function d(p,_,x){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Bn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function g(p,_){let x=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function VM(i,t,e,n){let s={},r={};function a(x,b){let M=b.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,b){let M=s[x.id];M===void 0&&(m(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",p));let E=b.program;n.updateUBOMapping(x,E);let y=t.render.frame;r[x.id]!==y&&(c(x),r[x.id]=y)}function l(x){let b=i.createBuffer(),M=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(x){let b=s[x.id],M=x.uniforms,E=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let y=0,v=M.length;y<v;y++){let S=M[y];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],y,P,E);else h(S,y,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,M,E){if(u(x,b,M,E)===!0){let y=x.__offset,v=x.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){let R=v[P],U=g(R,!0);f(R,x.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,x.__data)}}function f(x,b,M){typeof x=="number"||typeof x=="boolean"?b[M]=x:x.isMatrix3?(b[M]=x.elements[0],b[M+1]=x.elements[1],b[M+2]=x.elements[2],b[M+3]=0,b[M+4]=x.elements[3],b[M+5]=x.elements[4],b[M+6]=x.elements[5],b[M+7]=0,b[M+8]=x.elements[6],b[M+9]=x.elements[7],b[M+10]=x.elements[8],b[M+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-M),M):x.toArray(b,M)}function u(x,b,M,E){let y=x.value,v=b+"_"+M;if(Array.isArray(y)){E[v]===void 0&&(E[v]=[]);let S=E[v],P=!1;for(let R=0;R<y.length;R++)d(y[R],S,R)===!0&&(P=!0);return P}return d(y,E,v)}function d(x,b,M){if(b[M]===void 0)return typeof x=="number"||typeof x=="boolean"?b[M]=x:ArrayBuffer.isView(x)?b[M]=x.slice():b[M]=x.clone(),!0;{let E=b[M];if(typeof x=="number"||typeof x=="boolean"){if(E!==x)return b[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(E.equals(x)===!1)return E.copy(x),!0}}return!1}function m(x){let b=x.uniforms,M=0,E=16;for(let v=0,S=b.length;v<S;v++){let P=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,U=P.length;R<U;R++){let G=P[R],B=Array.isArray(G.value)?G.value:[G.value],H=Array.isArray(b[v])||Array.isArray(G.value),X=M;for(let $=0,rt=B.length;$<rt;$++){let Z=B[$],at=g(Z,H),yt=M%E,Rt=yt%at.boundary,jt=yt+Rt;M+=Rt,jt!==0&&E-jt<at.storage&&(M+=E-jt),$===0&&(X=M),M+=at.storage}let K=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new K((M-X)/Float32Array.BYTES_PER_ELEMENT),G.__offset=X}}let y=M%E;return y>0&&(M+=E-y),x.__size=M,x.__cache={},this}function g(x,b){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(x){let b=x.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function _(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:_}}var HM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function WM(){return Gi===null&&(Gi=new sc(HM,16,16,Is,Si),Gi.name="DFG_LUT",Gi.minFilter=Un,Gi.magFilter=Un,Gi.wrapS=Ni,Gi.wrapT=Ni,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var yo=class{constructor(t={}){let{canvas:e=am(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Gn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=d,p=new Set([Nc,Dc,Lc]),_=new Set([Gn,bi,ea,cr,Ic,Pc]),x=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,y=null,v=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,G=null,B=null,H=null,X=null;this._outputColorSpace=wn;let K=0,$=0,rt=null,Z=-1,at=null,yt=new Be,Rt=new Be,jt=null,Q=new ne(0),wt=0,Lt=e.width,Gt=e.height,Tt=1,Wt=null,Ne=null,qt=new Be(0,0,Lt,Gt),ce=new Be(0,0,Lt,Gt),Me=!1,st=new bs,gt=new rc,dt=!1,Pt=!1,Mt=new Te,ie=new D,zt=new Be,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function we(){return rt===null?Tt:1}let O=n;function qe(T,F){return e.getContext(T,F)}let de,Le,_t,Ve,Yt,Kt,I,w,W,lt,it,mt,bt,tt,et,xt,Dt,L,j,ct,ft,St,Et;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",q,!1),O===null){let F="webgl2";if(O=qe(F,T),O===null)throw qe(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}k()}catch(T){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",q,!1),Jt("WebGLRenderer: "+T.message),T}function k(){de=new e1(O),de.init(),ft=new OM(O,de),Le=new Wy(O,de,t,ft),_t=new UM(O,de),Le.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),B=O.createFramebuffer(),H=O.createFramebuffer(),X=O.createFramebuffer(),Ve=new s1(O),Yt=new MM,Kt=new FM(O,de,_t,Yt,Le,ft,Ve),I=new t1(R),w=new ix(O),St=new Vy(O,w),W=new n1(O,w,Ve,St),lt=new a1(O,W,w,St,Ve),L=new r1(O,Le,Kt),et=new $y(Yt),it=new yM(R,I,de,Le,St,et),mt=new GM(R,Yt),bt=new SM,tt=new RM(de),Dt=new Gy(R,I,_t,lt,m,l),xt=new NM(R,lt,Le),Et=new VM(O,Ve,Le,_t),j=new Hy(O,de,Ve),ct=new i1(O,de,Ve),Ve.programs=it.programs,R.capabilities=Le,R.extensions=de,R.properties=Yt,R.renderLists=bt,R.shadowMap=xt,R.state=_t,R.info=Ve}g!==Gn&&(P=new l1(g,e.width,e.height,o,s,r));let ot=new zf(R,O);this.xr=ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=de.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=de.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(T){T===void 0||T===Tt||(Tt=T,this.setSize(Lt,Gt,!1))},this.getSize=function(T){return T.set(Lt,Gt)},this.setSize=function(T,F,Y=!0){if(ot.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=T,Gt=F,e.width=Math.floor(T*Tt),e.height=Math.floor(F*Tt),Y===!0&&(e.style.width=T+"px",e.style.height=F+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Lt*Tt,Gt*Tt).floor()},this.setDrawingBufferSize=function(T,F,Y){Lt=T,Gt=F,Tt=Y,e.width=Math.floor(T*Y),e.height=Math.floor(F*Y),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(g===Gn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(yt)},this.getViewport=function(T){return T.copy(qt)},this.setViewport=function(T,F,Y,V){T.isVector4?qt.set(T.x,T.y,T.z,T.w):qt.set(T,F,Y,V),_t.viewport(yt.copy(qt).multiplyScalar(we()).round())},this.getScissor=function(T){return T.copy(ce)},this.setScissor=function(T,F,Y,V){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,F,Y,V),_t.scissor(Rt.copy(ce).multiplyScalar(we()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(T){_t.setScissorTest(Me=T)},this.setOpaqueSort=function(T){Wt=T},this.setTransparentSort=function(T){Ne=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,Y=!0){let V=0;if(T){let A=!1;if(rt!==null){let N=rt.texture.format;A=p.has(N)}if(A){let N=rt.texture.type,z=_.has(N),J=Dt.getClearColor(),nt=Dt.getClearAlpha(),vt=J.r,$t=J.g,he=J.b;z?(x[0]=vt,x[1]=$t,x[2]=he,x[3]=nt,O.clearBufferuiv(O.COLOR,0,x)):(b[0]=vt,b[1]=$t,b[2]=he,b[3]=nt,O.clearBufferiv(O.COLOR,0,b))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),G=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",q,!1),P!==null&&P.dispose(),Dt.dispose(),bt.dispose(),tt.dispose(),Kt.dispose(),Yt.dispose(),I.dispose(),lt.dispose(),W.dispose(),St.dispose(),Et.dispose(),it.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Sa),ot.removeEventListener("sessionend",Ht),ji.stop()};function Zt(T){T.preventDefault(),_f("WebGLRenderer: Context Lost."),U=!0}function Nt(){_f("WebGLRenderer: Context Restored."),U=!1;let T=Ve.autoReset,F=xt.enabled,Y=xt.autoUpdate,V=xt.needsUpdate,A=xt.type;k(),Ve.autoReset=T,xt.enabled=F,xt.autoUpdate=Y,xt.needsUpdate=V,xt.type=A}function q(T){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let F=T.target;F.removeEventListener("dispose",se),ge(F)}function ge(T){Ye(T),Yt.remove(T)}function Ye(T){let F=Yt.get(T).programs;F!==void 0&&(F.forEach(function(Y){it.releaseProgram(Y)}),(T.isShaderMaterial||T.isNodeMaterial)&&it.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,Y,V,A,N){F===null&&(F=fe);let z=A.isMesh&&A.matrixWorld.determinantAffine()<0,J=iu(T,F,Y,V,A);_t.setMaterial(V,z);let nt=Y.index,vt=1;if(V.wireframe===!0){if(nt=W.getWireframeAttribute(Y),nt===void 0)return;vt=2}let $t=Y.drawRange,he=Y.attributes.position,Bt=$t.start*vt,xe=($t.start+$t.count)*vt;N!==null&&(Bt=Math.max(Bt,N.start*vt),xe=Math.min(xe,(N.start+N.count)*vt)),nt!==null?(Bt=Math.max(Bt,0),xe=Math.min(xe,nt.count)):he!=null&&(Bt=Math.max(Bt,0),xe=Math.min(xe,he.count));let Ze=xe-Bt;if(Ze<0||Ze===1/0)return;St.setup(A,V,J,Y,nt);let Oe,Ue=j;if(nt!==null&&(Oe=w.get(nt),Ue=ct,Ue.setIndex(Oe)),A.isMesh)V.wireframe===!0?(_t.setLineWidth(V.wireframeLinewidth*we()),Ue.setMode(O.LINES)):Ue.setMode(O.TRIANGLES);else if(A.isLine){let yn=V.linewidth;yn===void 0&&(yn=1),_t.setLineWidth(yn*we()),A.isLineSegments?Ue.setMode(O.LINES):A.isLineLoop?Ue.setMode(O.LINE_LOOP):Ue.setMode(O.LINE_STRIP)}else A.isPoints?Ue.setMode(O.POINTS):A.isSprite&&Ue.setMode(O.TRIANGLES);if(A.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Ue.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let yn=A._multiDrawStarts,Ut=A._multiDrawCounts,Nn=A._multiDrawCount,Ie=nt?w.get(nt).bytesPerElement:1,Hs=Yt.get(V).currentProgram.getUniforms();for(let Mn=0;Mn<Nn;Mn++)Hs.setValue(O,"_gl_DrawID",Mn),Ue.render(yn[Mn]/Ie,Ut[Mn])}else if(A.isInstancedMesh)Ue.renderInstances(Bt,Ze,A.count);else if(Y.isInstancedBufferGeometry){let yn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,yn);Ue.renderInstances(Bt,Ze,Ut)}else Ue.render(Bt,Ze)};function nl(T,F,Y,V){G!==null&&T.isNodeMaterial&&G.setObject(V,T),dt===!0&&et.setState(T,Y,!1),T.transparent===!0&&T.side===kn&&T.forceSinglePass===!1?(T.side=Bn,T.needsUpdate=!0,ps(T,F,V),T.side=Cs,T.needsUpdate=!0,ps(T,F,V),T.side=kn):ps(T,F,V)}this.compile=function(T,F,Y=null){Y===null&&(Y=T),G!==null&&G.renderStart(T,F,Y),y=tt.get(Y),y.init(F),S.push(y),Y.traverseVisible(function(A){A.isLight&&A.layers.test(F.layers)&&(y.pushLight(A),A.castShadow&&y.pushShadow(A))}),T!==Y&&T.traverseVisible(function(A){A.isLight&&A.layers.test(F.layers)&&(y.pushLight(A),A.castShadow&&y.pushShadow(A))}),y.setupLights(),G!==null&&G.updateLights(y.state.lightsArray),Pt=this.localClippingEnabled,dt=et.init(this.clippingPlanes,Pt),dt===!0&&et.setGlobalState(this.clippingPlanes,F),G!==null&&xt.render(y.state.shadowsArray,Y,F);let V=new Set;return T.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let N=A.material;if(N)if(Array.isArray(N))for(let z=0;z<N.length;z++){let J=N[z];nl(J,Y,F,A),V.add(J)}else nl(N,Y,F,A),V.add(N)}),y=S.pop(),G!==null&&G.renderEnd(),V},this.compileAsync=function(T,F,Y=null){let V=this.compile(T,F,Y);return new Promise(A=>{function N(){if(V.forEach(function(z){let nt=Yt.get(z).currentProgram;(nt===void 0||nt.isReady())&&V.delete(z)}),V.size===0){A(T);return}setTimeout(N,10)}de.get("KHR_parallel_shader_compile")!==null?N():setTimeout(N,10)})};let vn=null;function il(T){vn&&vn(T)}function Sa(){ji.stop()}function Ht(){ji.start()}let ji=new zm;ji.setAnimationLoop(il),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(T){vn=T,ot.setAnimationLoop(T),T===null?ji.stop():ji.start()},ot.addEventListener("sessionstart",Sa),ot.addEventListener("sessionend",Ht),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(T,F);let Y=ot.enabled===!0&&ot.isPresenting===!0,V=P!==null&&(rt===null||Y)&&P.begin(R,rt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(F),F=ot.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,rt),y=tt.get(T,S.length),y.init(F),y.state.textureUnits=Kt.getTextureUnits(),S.push(y),Mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?gt.setFromArrayCamera(F):st.setFromProjectionMatrix(Mt,ai,F.reversedDepth),Pt=this.localClippingEnabled,dt=et.init(this.clippingPlanes,Pt),E=bt.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let z=R.xr.getDepthSensingMesh();z!==null&&Sr(z,F,-1/0,R.sortObjects)}Sr(T,F,0,R.sortObjects),E.finish(),G!==null&&G.updateLights(y.state.lightsArray),R.sortObjects===!0&&E.sort(Wt,Ne),_e=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,_e&&Dt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),dt===!0&&et.beginShadows();let A=y.state.shadowsArray;if(xt.render(A,T,F),dt===!0&&et.endShadows(),(V&&P.hasRenderPass())===!1){let z=E.opaque,J=E.transmissive;if(y.setupLights(),F.isArrayCamera){let nt=F.cameras;if(J.length>0)for(let vt=0,$t=nt.length;vt<$t;vt++){let he=nt[vt];wa(z,J,T,he)}_e&&Dt.render(T);for(let vt=0,$t=nt.length;vt<$t;vt++){let he=nt[vt];sl(E,T,he,he.viewport)}}else J.length>0&&wa(z,J,T,F),_e&&Dt.render(T),sl(E,T,F)}rt!==null&&$===0&&(Kt.updateMultisampleRenderTarget(rt),Kt.updateRenderTargetMipmap(rt)),V&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),St.resetDefaultState(),Z=-1,at=null,S.pop(),S.length>0?(y=S[S.length-1],Kt.setTextureUnits(y.state.textureUnits),dt===!0&&et.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,G!==null&&G.renderEnd()};function Sr(T,F,Y,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)y.pushLight(T),T.castShadow&&y.pushShadow(T);else if(T.isSprite){let z=F.isArrayCamera?gt:st;if(!T.frustumCulled||T.intersectsFrustum(z)){V&&zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let J=lt.update(T),nt=T.material;nt.visible&&E.push(T,J,nt,Y,zt.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let z=F.isArrayCamera?gt:st;if(!T.frustumCulled||T.intersectsFrustum(z)){let J=lt.update(T),nt=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),zt.copy(T.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),zt.copy(J.boundingSphere.center)),zt.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(nt)){let vt=J.groups;for(let $t=0,he=vt.length;$t<he;$t++){let Bt=vt[$t],xe=nt[Bt.materialIndex];xe&&xe.visible&&E.push(T,J,xe,Y,zt.z,Bt,F)}}else nt.visible&&E.push(T,J,nt,Y,zt.z,null,F)}}}let N=T.children;for(let z=0,J=N.length;z<J;z++)Sr(N[z],F,Y,V)}function sl(T,F,Y,V){let{opaque:A,transmissive:N,transparent:z}=T;y.setupLightsView(Y),dt===!0&&et.setGlobalState(R.clippingPlanes,Y),V&&_t.viewport(yt.copy(V)),A.length>0&&wr(A,F,Y),N.length>0&&wr(N,F,Y),z.length>0&&wr(z,F,Y),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function wa(T,F,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[V.id]===void 0){let Bt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[V.id]=new qn(1,1,{generateMipmaps:!0,type:Bt?Si:Gn,minFilter:lr,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let N=y.state.transmissionRenderTarget[V.id],z=V.viewport||yt;N.setSize(z.z*R.transmissionResolutionScale,z.w*R.transmissionResolutionScale);let J=R.getRenderTarget(),nt=R.getActiveCubeFace(),vt=R.getActiveMipmapLevel();R.setRenderTarget(N),R.getClearColor(Q),wt=R.getClearAlpha(),wt<1&&R.setClearColor(16777215,.5),R.clear(),_e&&Dt.render(Y);let $t=R.toneMapping;R.toneMapping=zi;let he=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),y.setupLightsView(V),dt===!0&&et.setGlobalState(R.clippingPlanes,V),wr(T,Y,V),Kt.updateMultisampleRenderTarget(N),Kt.updateRenderTargetMipmap(N),de.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let xe=0,Ze=F.length;xe<Ze;xe++){let Oe=F[xe],{object:Ue,geometry:yn,material:Ut,group:Nn}=Oe;if(Ut.side===kn&&Ue.layers.test(V.layers)){let Ie=Ut.side;Ut.side=Bn,Ut.needsUpdate=!0,rl(Ue,Y,V,yn,Ut,Nn),Ut.side=Ie,Ut.needsUpdate=!0,Bt=!0}}Bt===!0&&(Kt.updateMultisampleRenderTarget(N),Kt.updateRenderTargetMipmap(N))}R.setRenderTarget(J,nt,vt),R.setClearColor(Q,wt),he!==void 0&&(V.viewport=he),R.toneMapping=$t}function wr(T,F,Y){let V=F.isScene===!0?F.overrideMaterial:null;for(let A=0,N=T.length;A<N;A++){let z=T[A],{object:J,geometry:nt,group:vt}=z,$t=z.material;$t.allowOverride===!0&&V!==null&&($t=V),J.layers.test(Y.layers)&&rl(J,F,Y,nt,$t,vt)}}function rl(T,F,Y,V,A,N){G!==null&&A.isNodeMaterial&&G.setObject(T,A),T.onBeforeRender(R,F,Y,V,A,N),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),A.onBeforeRender(R,F,Y,V,T,N),A.transparent===!0&&A.side===kn&&A.forceSinglePass===!1?(A.side=Bn,A.needsUpdate=!0,R.renderBufferDirect(Y,F,V,A,T,N),A.side=Cs,A.needsUpdate=!0,R.renderBufferDirect(Y,F,V,A,T,N),A.side=kn):R.renderBufferDirect(Y,F,V,A,T,N),T.onAfterRender(R,F,Y,V,A,N)}function al(T){let F=0;for(let Y of T)Y.texture!==null&&F++;return F}function ps(T,F,Y){F.isScene!==!0&&(F=fe);let V=Yt.get(T),A=y.state.lights,N=y.state.shadowsArray,z=A.state.version,J=it.getParameters(T,A.state,N,F,Y,y.state.lightProbeGridArray),nt=it.getProgramCacheKey(J),vt=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let $t=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=I.get(T.envMap||V.environment,$t),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,vt===void 0&&(T.addEventListener("dispose",se),vt=new Map,V.programs=vt,V.programVariants=new Map);let he=vt.get(nt);if(he!==void 0){if(V.currentProgram===he&&V.lightsStateVersion===z)return cl(T,J),he}else J.uniforms=it.getUniforms(T),G!==null&&T.isNodeMaterial&&G.build(T,Y,J),T.onBeforeCompile(J,R),he=it.acquireProgram(J,nt),vt.set(nt,he),V.uniforms=J.uniforms;let Bt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=et.uniform),cl(T,J),V.needsLights=Ta(T),V.lightsStateVersion=z,V.needsLights&&(Bt.ambientLightColor.value=A.state.ambient,Bt.sunLights.value=A.state.sun,Bt.sunLightShadows.value=A.state.sunShadow,Bt.directionalLights.value=A.state.directional,Bt.directionalLightShadows.value=A.state.directionalShadow,Bt.spotLights.value=A.state.spot,Bt.spotLightShadows.value=A.state.spotShadow,Bt.rectAreaLights.value=A.state.rectArea,Bt.ltc_1.value=A.state.rectAreaLTC1,Bt.ltc_2.value=A.state.rectAreaLTC2,Bt.pointLights.value=A.state.point,Bt.pointLightShadows.value=A.state.pointShadow,Bt.hemisphereLights.value=A.state.hemi,Bt.sunShadowMatrix.value=A.state.sunShadowMatrix,Bt.sunShadowCascade.value=A.state.sunShadowCascade,Bt.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Bt.spotLightMatrix.value=A.state.spotLightMatrix,Bt.spotLightMap.value=A.state.spotLightMap,Bt.pointShadowMatrix.value=A.state.pointShadowMatrix),V.numLightProbeGrids=al(y.state.lightProbeGridArray),V.currentProgram=he,V.uniformsList=null,he}function ol(T,F,Y,V,A){let N=Yt.get(T),z=N.currentProgram.id+","+V+","+A,J=N.programVariants.get(z);return J===void 0?(J=ps(T,F,Y),N.programVariants.set(z,J)):(N.currentProgram=J,N.uniformsList=null,N.outputColorSpace=V,N.toneMapping=A),J}function ll(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=ia.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function cl(T,F){let Y=Yt.get(T);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function iu(T,F,Y,V,A){F.isScene!==!0&&(F=fe),Kt.resetTextureUnits();let N=F.fog,z=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,J=rt===null?R.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:be.workingColorSpace,nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,vt=I.get(V.envMap||z,nt),$t=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,he=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Bt=!!Y.morphAttributes.position,xe=!!Y.morphAttributes.normal,Ze=!!Y.morphAttributes.color,Oe=zi;V.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Oe=R.toneMapping);let Ue=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yn=Ue!==void 0?Ue.length:0,Ut=Yt.get(V),Nn=y.state.lights;if(dt===!0&&(Pt===!0||T!==at)){let ze=T===at&&V.id===Z;et.setState(V,T,ze)}let Ie=!1,Hs=!1;V.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Nn.state.version||A.isBatchedMesh&&Ut.batching===!1||!A.isBatchedMesh&&Ut.batching===!0||A.isBatchedMesh&&Ut.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&Ut.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&Ut.instancing===!1||!A.isInstancedMesh&&Ut.instancing===!0||A.isSkinnedMesh&&Ut.skinning===!1||!A.isSkinnedMesh&&Ut.skinning===!0||A.isInstancedMesh&&Ut.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&Ut.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&Ut.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&Ut.instancingMorph===!1&&A.morphTexture!==null||Ut.envMap!==vt||V.fog===!0&&Ut.fog!==N||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==et.numPlanes||Ut.numIntersection!==et.numIntersection)||Ut.vertexAlphas!==$t||Ut.vertexTangents!==he||Ut.morphTargets!==Bt||Ut.morphNormals!==xe||Ut.morphColors!==Ze||Ut.morphTargetsCount!==yn||Ut.numLightProbeGrids!==al(y.state.lightProbeGridArray)?Ie=!0:(Ut.outputColorSpace!==J||Ut.toneMapping!==Oe)&&(Hs=!0):(Ie=!0,Ut.__version=V.version);let Mn=Ut.currentProgram;(Ie===!0||Hs===!0)&&(Mn=Hs===!0?ol(V,F,A,J,Oe):ps(V,F,A),G&&V.isNodeMaterial&&G.onUpdateProgram(V,Mn,Ut));let fl=!1,ms=!1,Ws=!1,Ce=Mn.getUniforms(),hn=Ut.uniforms;if(_t.useProgram(Mn.program)&&(fl=!0,ms=!0,Ws=!0),V.id!==Z&&(Z=V.id,ms=!0),fl||at!==T){_t.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ce.setValue(O,"projectionMatrix",T.projectionMatrix),Ce.setValue(O,"viewMatrix",T.matrixWorldInverse);let an=Ce.map.cameraPosition;an!==void 0&&an.setValue(O,ie.setFromMatrixPosition(T.matrixWorld)),Le.logarithmicDepthBuffer&&Ce.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ce.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),at!==T&&(at=T,ms=!0,Ws=!0)}if(Ut.needsLights&&(Nn.state.sunShadowMap.length>0&&Ce.setValue(O,"sunShadowMap",Nn.state.sunShadowMap,Kt),Nn.state.directionalShadowMap.length>0&&Ce.setValue(O,"directionalShadowMap",Nn.state.directionalShadowMap,Kt),Nn.state.spotShadowMap.length>0&&Ce.setValue(O,"spotShadowMap",Nn.state.spotShadowMap,Kt),Nn.state.pointShadowMap.length>0&&Ce.setValue(O,"pointShadowMap",Nn.state.pointShadowMap,Kt)),A.isSkinnedMesh){Ce.setOptional(O,A,"bindMatrix"),Ce.setOptional(O,A,"bindMatrixInverse");let ze=A.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Ce.setValue(O,"boneTexture",ze.boneTexture,Kt))}A.isBatchedMesh&&(Ce.setOptional(O,A,"batchingTexture"),Ce.setValue(O,"batchingTexture",A._matricesTexture,Kt),Ce.setOptional(O,A,"batchingIdTexture"),Ce.setValue(O,"batchingIdTexture",A._indirectTexture,Kt),Ce.setOptional(O,A,"batchingColorTexture"),A._colorsTexture!==null&&Ce.setValue(O,"batchingColorTexture",A._colorsTexture,Kt));let mi=Y.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&L.update(A,Y,Mn),(ms||Ut.receiveShadow!==A.receiveShadow)&&(Ut.receiveShadow=A.receiveShadow,Ce.setValue(O,"receiveShadow",A.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(hn.envMapIntensity.value=F.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=WM()),ms){if(Ce.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ut.needsLights&&hl(hn,Ws),N&&V.fog===!0&&mt.refreshFogUniforms(hn,N),mt.refreshMaterialUniforms(hn,V,Tt,Gt,y.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let ze=M,an=0;for(let Pi of y.state.lightProbeGridArray)Pi.texture!==null&&(ze.textures[an]=Pi.texture,ze.min[an]=Pi.boundingBox.min,ze.max[an]=Pi.boundingBox.max,ze.resolution[an]=Pi.resolution,ze.intensity[an]=Pi.intensity,an++);for(let Pi in ze)ze[Pi].length=an;hn.probesSH.value=ze.textures,hn.probesMin.value=ze.min,hn.probesMax.value=ze.max,hn.probesResolution.value=ze.resolution,hn.probesIntensity.value=ze.intensity}ia.upload(O,ll(Ut),hn,Kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ia.upload(O,ll(Ut),hn,Kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ce.setValue(O,"center",A.center),Ce.setValue(O,"modelViewMatrix",A.modelViewMatrix),Ce.setValue(O,"normalMatrix",A.normalMatrix),Ce.setValue(O,"modelMatrix",A.matrixWorld),V.uniformsGroups!==void 0){let ze=V.uniformsGroups;for(let an=0,Pi=ze.length;an<Pi;an++){let Hd=ze[an];Et.update(Hd,Mn),Et.bind(Hd,Mn)}}return Mn}function hl(T,F){T.ambientLightColor.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Ta(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(T,F,Y){let V=Yt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Yt.get(T.texture).__webglTexture=F,Yt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let Y=Yt.get(T);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,Y=0){rt=T,K=F,$=Y;let V=null,A=!1,N=!1;if(T){let J=Yt.get(T);if(J.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(O.FRAMEBUFFER,J.__webglFramebuffer),yt.copy(T.viewport),Rt.copy(T.scissor),jt=T.scissorTest,_t.viewport(yt),_t.scissor(Rt),_t.setScissorTest(jt),Z=-1;return}else if(J.__webglFramebuffer===void 0)Kt.setupRenderTarget(T);else if(J.__hasExternalTextures)Kt.rebindTextures(T,Yt.get(T.texture).__webglTexture,Yt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let $t=T.depthTexture;if(J.__boundDepthTexture!==$t){if($t!==null&&Yt.has($t)&&(T.width!==$t.image.width||T.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(T)}}let nt=T.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(N=!0);let vt=Yt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(vt[F])?V=vt[F][Y]:V=vt[F],A=!0):T.samples>0&&Kt.useMultisampledRTT(T)===!1?V=Yt.get(T).__webglMultisampledFramebuffer:Array.isArray(vt)?V=vt[Y]:V=vt,yt.copy(T.viewport),Rt.copy(T.scissor),jt=T.scissorTest}else yt.copy(qt).multiplyScalar(Tt).round(),Rt.copy(ce).multiplyScalar(Tt).round(),jt=Me;if(Y!==0&&(V=B),_t.bindFramebuffer(O.FRAMEBUFFER,V)&&_t.drawBuffers(T,V),_t.viewport(yt),_t.scissor(Rt),_t.setScissorTest(jt),A){let J=Yt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,J.__webglTexture,Y)}else if(N){let J=F;for(let nt=0;nt<T.textures.length;nt++){let vt=Yt.get(T.textures[nt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+nt,vt.__webglTexture,Y,J)}}else if(T!==null&&Y!==0){let J=Yt.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,J.__webglTexture,Y)}Z=-1};function ul(T){let F=Yt.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=Le.textureFormatReadable(T.format),F.__typeReadable=Le.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,Y,V,A,N,z,J=0){if(!(T&&T.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=Yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&z!==void 0&&(nt=nt[z]),Array.isArray(nt)&&(nt=nt[0]),nt){let vt=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,nt);try{let $t=T.textures[J],he=$t.format,Bt=$t.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+J);let xe=ul($t);if(xe.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&Y>=0&&Y<=T.height-A&&O.readPixels(F,Y,V,A,ft.convert(he),ft.convert(Bt),N)}finally{_t.bindFramebuffer(O.READ_FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(T,F,Y,V,A,N,z,J=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=Yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&z!==void 0&&(nt=nt[z]),Array.isArray(nt)&&(nt=nt[0]),nt)if(F>=0&&F<=T.width-V&&Y>=0&&Y<=T.height-A){let vt=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,nt);let $t=T.textures[J],he=$t.format,Bt=$t.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+J);let xe=ul($t);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ze),O.bufferData(O.PIXEL_PACK_BUFFER,N.byteLength,O.STREAM_READ),O.readPixels(F,Y,V,A,ft.convert(he),ft.convert(Bt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(O.READ_FRAMEBUFFER,vt);let Oe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await lm(O,Oe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ze),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,N),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ze),O.deleteSync(Oe),N}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,Y=0){let V=Math.pow(2,-Y),A=Math.floor(T.image.width*V),N=Math.floor(T.image.height*V),z=F!==null?F.x:0,J=F!==null?F.y:0;Kt.setTexture2D(T,0),_t.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,z,J,A,N),_t.unbindTexture()},this.copyTextureToTexture=function(T,F,Y=null,V=null,A=0,N=0){let z,J,nt,vt,$t,he,Bt,xe,Ze,Oe=T.isCompressedTexture?T.mipmaps[N]:T.image;if(Y!==null)z=Y.max.x-Y.min.x,J=Y.max.y-Y.min.y,nt=Y.isBox3?Y.max.z-Y.min.z:1,vt=Y.min.x,$t=Y.min.y,he=Y.isBox3?Y.min.z:0;else{let Ce=Math.pow(2,-A);z=Math.floor(T.width*Ce),J=Math.floor(T.height*Ce),T.isDataArrayTexture?nt=Oe.depth:T.isData3DTexture?nt=Math.floor(Oe.depth*Ce):nt=1,vt=0,$t=0,he=0}V!==null?(Bt=V.x,xe=V.y,Ze=V.z):(Bt=0,xe=0,Ze=0);let Ue=ft.convert(F.format),yn=ft.convert(F.type),Ut;F.isData3DTexture?(Kt.setTexture3D(F,0),Ut=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Kt.setTexture2DArray(F,0),Ut=O.TEXTURE_2D_ARRAY):(Kt.setTexture2D(F,0),Ut=O.TEXTURE_2D),_t.activeTexture(O.TEXTURE0),_t.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),_t.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),_t.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Nn=_t.getParameter(O.UNPACK_ROW_LENGTH),Ie=_t.getParameter(O.UNPACK_IMAGE_HEIGHT),Hs=_t.getParameter(O.UNPACK_SKIP_PIXELS),Mn=_t.getParameter(O.UNPACK_SKIP_ROWS),fl=_t.getParameter(O.UNPACK_SKIP_IMAGES);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Oe.width),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Oe.height),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,vt),_t.pixelStorei(O.UNPACK_SKIP_ROWS,$t),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,he);let ms=T.isDataArrayTexture||T.isData3DTexture,Ws=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Ce=Yt.get(T),hn=Yt.get(F),mi=Yt.get(Ce.__renderTarget),ze=Yt.get(hn.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,mi.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let an=0;an<nt;an++)ms&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(T).__webglTexture,A,he+an),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Yt.get(F).__webglTexture,N,Ze+an)),O.blitFramebuffer(vt,$t,vt+z,$t+J,Bt,xe,Bt+z,xe+J,O.DEPTH_BUFFER_BIT,O.NEAREST);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(A!==0||T.isRenderTargetTexture||Yt.has(T)){let Ce=Yt.get(T),hn=Yt.get(F);_t.bindFramebuffer(O.READ_FRAMEBUFFER,H),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let mi=0;mi<nt;mi++)ms?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.__webglTexture,A,he+mi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ce.__webglTexture,A),Ws?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,hn.__webglTexture,N,Ze+mi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,hn.__webglTexture,N),A!==0?O.blitFramebuffer(vt,$t,vt+z,$t+J,Bt,xe,Bt+z,xe+J,O.COLOR_BUFFER_BIT,O.NEAREST):Ws?O.copyTexSubImage3D(Ut,N,Bt,xe,Ze+mi,vt,$t,z,J):O.copyTexSubImage2D(Ut,N,Bt,xe,vt,$t,z,J);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ws?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Ut,N,Bt,xe,Ze,z,J,nt,Ue,yn,Oe.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Ut,N,Bt,xe,Ze,Oe.width,Oe.height,nt,Ue,Oe.data):O.texSubImage3D(Ut,N,Bt,xe,Ze,z,J,nt,Ue,yn,Oe):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,N,Bt,xe,z,J,Ue,yn,Oe.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,N,Bt,xe,Oe.width,Oe.height,Ue,Oe.data):O.texSubImage2D(O.TEXTURE_2D,N,Bt,xe,z,J,Ue,yn,Oe);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Nn),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ie),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Hs),_t.pixelStorei(O.UNPACK_SKIP_ROWS,Mn),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,fl),N===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Ut),_t.unbindTexture()},this.initRenderTarget=function(T){Yt.get(T).__webglFramebuffer===void 0&&Kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Kt.setTextureCube(T,0):T.isData3DTexture?Kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Kt.setTexture2DArray(T,0):Kt.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){K=0,$=0,rt=null,_t.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var Mo=new ne,Jm=new Te,jm=new gn,Mh=new Yn,Km=new D,kf=new D,Pe=class{constructor(){this.g=[]}add(t,e,n=[0,0,0],s=[0,0,0],r=1){return Mh.set(s[0],s[1],s[2]),jm.setFromEuler(Mh),Km.set(...n),Array.isArray(r)?kf.set(...r):kf.set(r,r,r),Jm.compose(Km,jm,kf),this.addM(t,e,Jm)}addM(t,e,n){return this.g.push([t,e,n.clone()]),this}kit(t,e=[0,0,0],n=[0,0,0],s=1){Mh.set(n[0],n[1],n[2]);let r=new gn().setFromEuler(Mh),a=new Te().compose(new D(...e),r,Array.isArray(s)?new D(...s):new D(s,s,s));for(let[o,l,c]of t.g)this.g.push([o,l,new Te().multiplyMatrices(a,c)]);return this}build(){let t=0,e=0;for(let[u]of this.g)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Uint32Array(e),o=0,l=0,c=new D,h=new te;for(let[u,d,m]of this.g){let g=u.attributes.position,p=u.attributes.normal;h.getNormalMatrix(m);let _=typeof d=="function";_||Mo.set(d);let x=m.determinant()<0;for(let M=0;M<g.count;M++){let E=(o+M)*3;c.fromBufferAttribute(g,M).applyMatrix4(m),n[E]=c.x,n[E+1]=c.y,n[E+2]=c.z,_&&Mo.set(d(c.x,c.y,c.z)),c.fromBufferAttribute(p,M).applyMatrix3(h).normalize(),s[E]=c.x,s[E+1]=c.y,s[E+2]=c.z,r[E]=Mo.r,r[E+1]=Mo.g,r[E+2]=Mo.b}let b=u.index?u.index.count:g.count;for(let M=0;M<b;M++){let E=x?M-M%3+[0,2,1][M%3]:M;a[l+M]=o+(u.index?u.index.getX(E):E)}o+=g.count,l+=b}let f=new We;return f.setAttribute("position",new mn(n,3)),f.setAttribute("normal",new mn(s,3)),f.setAttribute("color",new mn(r,3)),f.setIndex(new mn(a,1)),f}},C={s:new nr(1,20,14),sl:new nr(1,10,8),ico:new to(1,1),half:new nr(1,20,10,0,Math.PI*2,0,Math.PI/2),b:new Ss(1,1,1),c:new Zn(1,1,1,20),c6:new Zn(1,1,1,6),k:new Mi(1,1,16),k4:new Mi(1,1,4),tap:new Zn(.7,1,1,20),t:new oi(1,.16,10,32),tt:new oi(1,.07,8,40),sq:new oi(1.15,.15,8,4).rotateZ(Math.PI/4),arcT:new oi(1,.08,8,24,Math.PI),arc:new oi(1,.2,8,18,Math.PI),oct:new eo(1,0),d:new yi(1,24)},Qm=(i,t=.3,e=.08)=>{let n=new Qs(i.map(r=>new pt(...r))),s=new Jr(n,{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2,steps:1});return s.translate(0,0,-t/2),s},$M=(i=5,t=.45)=>{let e=[];for(let n=0;n<i*2;n++){let s=n*Math.PI/i,r=n%2?t:1;e.push([Math.sin(s)*r,Math.cos(s)*r])}return e};C.star=Qm($M());var XM=()=>{let i=[];for(let t=0;t<32;t++){let e=t/32*Math.PI*2;i.push([Math.pow(Math.sin(e),3),(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e))/16])}return i.reverse()};C.heart=Qm(XM());function Se(i,t,e,n=.08){let s=new Qs,r=i/2-n,a=t/2-n;s.absarc(r,a,n,0,Math.PI/2),s.absarc(-r,a,n,Math.PI/2,Math.PI),s.absarc(-r,-a,n,Math.PI,Math.PI*1.5),s.absarc(r,-a,n,Math.PI*1.5,Math.PI*2);let o=Math.min(n,e/2-.001)*.8,l=new Jr(s,{depth:e-2*o,bevelEnabled:!0,bevelSize:.001,bevelThickness:o,bevelSegments:3,curveSegments:5});return l.translate(0,0,-(e-2*o)/2),l}var Ti=new ws({vertexColors:!0,roughness:.62,metalness:0}),Gf=new An({vertexColors:!0});function Ei(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var un=["#ff6b6b","#ff9a3d","#ffcf4a","#a5d94f","#3fb872","#2fc4b2","#4aa8ff","#4b6bff","#8a63f2","#c77dff","#ff7ac2","#b07a4f","#f4efe6","#8d97a8","#33384d"],Ke="#ffffff",Rn="#232338",fn=(i,t,e)=>"#"+new ne(i).lerp(new ne(t),e).getHexString(),aa={b:{n:6},p:{n:7,c:"pc"},e:{n:6},m:{n:6},t:{n:9,c:"tc"},w:{n:8,c:"wc"},h:{n:9,c:"hc"},g:{n:5,c:"gc"},n:{n:5,c:"nc"},k:{n:6,c:"kc"},d:{n:8,c:"dc"},r:{n:13,c:"rc"}},Hf=["b","c","p","pc","e","m","t","tc","w","wc","h","hc","g","gc","n","nc","k","kc","d","dc","r","rc"],n0=i=>aa[i]?aa[i].n:un.length,bh=i=>Hf.map(t=>i[t]|0).join("."),la=i=>{let t=String(i||"").split("."),e={};return Hf.forEach((n,s)=>{let r=parseInt(t[s])||0;e[n]=Math.min(Math.max(r,0),n0(n)-1)}),e};function Sh(i=Math.random){let t=n=>Math.floor(i()*n),e={};Hf.forEach(n=>e[n]=t(n0(n)));for(let n of["g","n","k","d","p"])i()<.68&&(e[n]=0);return i()<.55&&(e.h=0),e.h&&(e.t=0),e.w===7&&(e.w=0),[5,6,7].includes(e.t)&&(e.t=0),(i()<.35||e.h)&&(e.r=0),e}var qM=[{H:1.2,lo:.56,hi:.36,p:2.4,q:2,sq:2},{H:1.08,lo:.56,hi:.56,p:2,q:2,sq:2},{H:1.12,lo:.5,hi:.5,p:7,q:3,sq:5},{H:1.25,lo:.34,hi:.58,p:2.3,q:2,sq:2},{H:1.5,lo:.5,hi:.27,p:3,q:2,sq:2},{H:1,lo:.64,hi:.5,p:3,q:2.4,sq:2.6}],Kn=.13;function Hi(i,t){let e=Math.abs(2*t-1);return(i.lo+(i.hi-i.lo)*t)*Math.pow(Math.max(0,1-Math.pow(e,i.p)),1/i.q)}function Ai(i,t,e,n=0){let s=Hi(i,t)+n,r=Math.sin(e),a=Math.cos(e),o=Math.pow(Math.pow(Math.abs(a),i.sq)+Math.pow(Math.abs(r),i.sq),-1/i.sq);return new D(s*o*r,Kn+i.H*t,s*o*a)}function i0(i,t,e,n){let r=Ai(t,e,n+.01).sub(Ai(t,e,n-.01)),a=Ai(t,Math.min(e+.01,.995),n).sub(Ai(t,Math.max(e-.01,.005),n)),o=new D().crossVectors(r,a).normalize(),l=Ai(t,e,n);return o.x*l.x+o.z*l.z+o.y*(e-.5)*.2<0&&o.negate(),o}function je(i,t,e,n,s={}){let r=s.rows||10,a=s.seg||28,o=s.a0??0,l=s.a1??Math.PI*2,c=l-o>6.28,h=[],f=[];for(let m=0;m<=r;m++){let g=t+(e-t)*m/r,p=(s.flare||0)*Math.pow(1-m/r,1.5);for(let _=0;_<(c?a:a+1);_++){let x=o+(l-o)*_/a,b=Ai(i,Math.min(Math.max(g,.001),.999),x,n+p+(s.wave?Math.sin(x*s.wave)*p*.25:0));h.push(b.x,b.y-(s.drop||0)*(1-m/r),b.z)}}let u=c?a:a+1;for(let m=0;m<r;m++)for(let g=0;g<a;g++){let p=m*u+g,_=m*u+(g+1)%u,x=p+u,b=_+u;f.push(p,_,x,_,b,x)}if(s.cap){let m=u*(r+1);h.push(0,h[1],0,0,h[h.length-2],0);for(let g=0;g<a;g++){let p=(g+1)%u;f.push(m,p,g,m+1,r*u+g,r*u+p)}}let d=new We;if(d.setAttribute("position",new ye(h,3)),d.setIndex(f),d.computeVertexNormals(),s.two){let m=f.length;for(let g=0;g<m;g+=3)f.push(f[g],f[g+2],f[g+1]);d.setIndex(f)}return d}var t0=new D(0,0,1);function re(i,t,e,n,s,r,a,o=0,l=0){let c=i0(null,t,s,r),h=Ai(t,s,r).addScaledVector(c,o),f=new gn().setFromUnitVectors(t0,c);l&&f.multiply(new gn().setFromAxisAngle(t0,l)),i.addM(e,n,new Te().compose(h,f,Array.isArray(a)?new D(...a):new D(a,a,a)))}function YM(i,t,e){let s=t.hi<.3?.5:.38,r=t.hi<.3?.105:.13,a=(o,l,c)=>{re(i,t,C.s,Ke,l,o,[c,c*1.12,c*.55],0),re(i,t,C.s,Rn,l-.004,o*.94,[c*.58,c*.66,c*.3],c*.38),re(i,t,C.sl,Ke,l+c*.28,o*.94+.05,c*.2,c*.66)};if(e===0)a(s,.67,r),a(-s,.67,r);else if(e===1)for(let o of[s,-s])re(i,t,C.s,Rn,.67,o,[r*.62,r*.85,r*.35],0),re(i,t,C.sl,Ke,.67+.035,o+.05,r*.24,r*.3);else if(e===2)for(let o of[s,-s])re(i,t,C.arc,Rn,.67,o,[r*.75,r*.8,r*.6],.01);else if(e===3)a(s*1.35,.67,r*.85),a(-s*1.35,.67,r*.85),a(0,.67+.07,r*.9);else if(e===4)for(let o of[s,-s])re(i,t,C.s,Ke,.67,o,[r*1.1,r*1.2,r*.5],0),re(i,t,C.star,"#6a4bff",.67,o,r*.72,r*.5);else for(let o of[s,-s])a(o,.67,r),re(i,t,C.b,Rn,.67+.13,o,[r*1.5,r*.3,r*.3],.02,o>0?-.25:.25)}function ZM(i,t,e){e===0?re(i,t,C.arc,Rn,.5+.02,0,[.12,.09,.09],.005,Math.PI):e===1?(re(i,t,C.s,"#7a1f3a",.5,0,[.13,.1,.04],0),re(i,t,C.s,"#ff8fa3",.5-.035,0,[.08,.045,.05],.005)):e===2?(re(i,t,C.arc,Rn,.5+.02,0,[.13,.08,.09],.005,Math.PI),re(i,t,C.b,Ke,.5-.05,.03,[.07,.08,.04],.02)):e===3?(re(i,t,C.arc,Rn,.5+.01,.16,[.075,.06,.07],.005,Math.PI),re(i,t,C.arc,Rn,.5+.01,-.16,[.075,.06,.07],.005,Math.PI),re(i,t,C.s,"#ff7a9a",.5+.045,0,[.045,.035,.03],.01)):e===4?re(i,t,C.t,Rn,.5,0,[.055,.065,.1],0):(re(i,t,C.arc,Rn,.5+.03,0,[.13,.08,.09],.005,Math.PI),re(i,t,C.s,"#ff6f91",.5-.06,.09,[.05,.075,.03],.01));for(let s of[.62,-.62])re(i,t,C.s,"#ff9bb0",.5+.05,t.hi<.3?s*1.2:s,[.07,.045,.015],0)}function JM(i,t,e,n,s){let r=Kn+t.H,a=t.hi,o=fn(n,"#000000",.15);if(e===1)for(let l of[1,-1])i.add(C.s,s,[l*a*.42,r+.22,0],[0,0,-l*.18],[.1,.34,.07]),i.add(C.s,n,[l*a*.42,r+.22,.045],[0,0,-l*.18],[.055,.24,.04]);if(e===2)for(let l of[1,-1])i.add(C.k,s,[l*a*.62,r-.02,0],[0,0,-l*.35],[.16,.3,.1]),i.add(C.k,n,[l*a*.62,r-.03,.05],[0,0,-l*.35],[.09,.2,.07]);if(e===3)for(let l of[1,-1])i.add(C.c,Rn,[l*.16,r+.12,0],[0,0,-l*.4],[.02,.34,.02]),i.add(C.s,n,[l*.24,r+.32,0],[0,0,0],.085);if(e===4)for(let l of[1,-1])i.add(C.k,n,[l*a*.6,r+.03,0],[0,0,-l*.5],[.1,.3,.1]);if(e===5)for(let l=0;l<5;l++)i.add(C.s,l%2?o:n,[(l-2)*.11,r+.04-Math.abs(l-2)*.035,.05],[0,0,(2-l)*.3],[.1,.14,.13]);if(e===6)for(let l=0;l<6;l++)i.add(C.k,l%2?o:n,[0,r+.1-Math.pow(l-1.5,2)*.018,.2-l*.11],[-.15*l+.2,0,0],[.06,.34,.1]);if(e===7){for(let l of[1,-1])i.add(C.s,n,[l*(a+.2),r-.28,-.02],[0,0,l*.3],[.13,.24,.13]),i.add(C.s,o,[l*(a*.95),r-.16,0],[0,0,0],.07);i.add(C.half,n,[0,r-.26,-.03],[0,0,0],[a*.98,.33,a*.98])}if(e===8){i.add(C.c,"#3b8f4c",[0,r+.09,0],[0,0,.1],[.022,.22,.022]);for(let l of[1,-1])i.add(C.s,fn(n,"#4fc06a",.35),[l*.12,r+.22,0],[0,0,l*.5],[.15,.06,.09])}}function jM(i,t,e,n,s){if(!e)return;let r=fn(n,"#000000",.16),a=fn(n,"#ffffff",.28),o=Math.max(Hi(t,.84),.26),l=Kn+t.H,c="#ffffff",h=(g,p,_,x=n,b=0)=>{s&&g>.84||re(i,t,C.s,x,g,p,_,b)},f=(g,p,_,x,b=n,M)=>i.add(C.s,b,[g,p,_],M||[0,0,0],x),u=(g=.84)=>{s||i.add(je(t,g,.999,.05,{rows:6,cap:1}),n)},d=(g=5,p=.62,_=.12)=>{if(!s)for(let x=0;x<g;x++){let b=(x/(g-1)-.5)*2*p;h(.84,b,[_*.95,_*.85,_*.55],x%2?a:n,.02)}},m=(g,p=1.15,_=.055)=>{i.add(je(t,g,s?.94:.9,_,{a0:p,a1:Math.PI*2-p,two:1,rows:8,seg:24}),n);let x=9;for(let b=0;b<x;b++){let M=p+(Math.PI*2-2*p)*b/(x-1);re(i,t,C.s,b%2?r:n,g+.01,M,[.125,.1,.085],.02)}};if(e===1){u(),d(6,.75,.12);for(let g of[1,-1])h(.76,g*1.2,[.09,.13,.06])}if(e===2&&(u(),d(6,.7,.125),m(.5)),e===3){if(u(),!s)for(let g of[1,-1])h(.86,g*.38,[.2,.1,.07],n,.01),h(.8,g*.78,[.1,.15,.07]);m(.14,1.25,.07)}if(e===4){u(.82),d(4,.5,.1);let g=l-.02,p=-o*.75;if(!s)i.add(C.t,c,[0,g,p],[.9,0,0],[.1,.1,.28]),f(0,g+.1,p-.12,[.15,.15,.15]),f(0,g-.04,p-.27,[.15,.2,.14],a,[.35,0,0]),f(0,g-.3,p-.3,[.13,.22,.12]),f(0,g-.52,p-.25,[.08,.14,.08],r);else{let _=-Hi(t,.7);f(0,Kn+t.H*.66,_-.1,[.13,.16,.12]),f(0,Kn+t.H*.48,_-.14,[.11,.19,.1],a)}}if(e===5){u(.82),d(5,.6,.11);for(let g of[1,-1]){let p=g*(Hi(t,.78)+.05),_=Kn+t.H*.78;i.add(C.s,c,[p,_,0],[0,0,0],.07),f(p+g*.14,_+.02,0,[.15,.16,.15]),f(p+g*.2,_-.17,0,[.12,.18,.12],a,[0,0,g*.2])}}if(e===6){if(u(.82),!s)for(let g of[1,-1])h(.86,g*.4,[.21,.1,.07],n,.01);for(let g of[1,-1]){for(let _=0;_<5;_++){let x=.7-_*.11,b=Ai(t,Math.max(x,.08),g*1.02,.085);i.add(C.s,_%2?a:n,[b.x,b.y,b.z],[0,0,g*(_%2?.5:-.5)],[.1,.085,.085])}let p=Ai(t,.16,g*1.02,.09);i.add(C.s,c,[p.x,p.y,p.z],[0,0,0],.05),f(p.x,p.y-.08,p.z,[.06,.08,.05],r)}}if(e===7)if(u(.82),d(5,.6,.1),s){let g=-Hi(t,.68);f(0,Kn+t.H*.68,g-.12,.16)}else i.add(C.t,c,[0,l+.03,-.03],[Math.PI/2,0,0],[.13,.13,.3]),f(0,l+.16,-.03,[.2,.18,.2]),f(.05,l+.24,.03,[.11,.07,.11],a);if(e===8){let g=t.sq>3,p=g?1.5:1.22,_=[0,Kn+t.H*(g?.9:.86),g?-.04:-.1];s||f(_[0],_[1]+.1,_[2],[o*p,o*1.02,o*p*.88]);for(let x=0;x<22;x++){let b=x*2.4,M=x/22;if(s&&M>.45)continue;let E=-.35+M*1.35,y=Math.sqrt(Math.max(0,1-Math.pow(M*.95,2))),v=Math.sin(b)*y*o*p,S=Math.cos(b)*y*o*p*.88+_[2];S>.06&&E<(g?.2:.42)||f(v,_[1]+E*o*.95,S,.15,x%3?n:a)}}if(e===9){u();for(let g=0;g<26;g++){let p=.5+g%5*.105,_=.95+g*.618%1*(Math.PI*2-1.9);h(p,_,[.105,.105,.095],[n,a,r][g%3],.05)}if(!s)for(let g=0;g<8;g++)h(.85+g%2*.06,(g/7-.5)*1.7,[.1,.1,.085],g%2?a:n,.03)}if(e===10&&(u(.84),!s))for(let g=0;g<15;g++){let p=g<9,_=p?g/9*6.283:g/6*6.283+.3,x=p?.88:.965,b=i0(null,t,x,_),M=Ai(t,x,_,.02);b.y+=.55,b.normalize(),i.addM(C.k,g%2?a:n,new Te().compose(M.addScaledVector(b,.12),new gn().setFromUnitVectors(new D(0,1,0),b),new D(.1,.34,.1)))}if(e===11&&!s)for(let g=0;g<7;g++){let p=g/6,_=o*(.75-p*1.6),x=l-.06-Math.pow(p-.42,2)*.5;i.add(C.k,g%2?a:n,[0,x+.14,_],[.5-p*1.3,0,0],[.075,.42,.12])}if(e===12&&(u(),d(5,.62,.115),m(.36,1.2,.06),!s)){for(let p of[1,-1])re(i,t,C.s,"#ff5d9e",.86,.85,[.12,.08,.05],.11,p*.5+(p<0?Math.PI:0));let g=Ai(t,.86,.85,.14);for(let p of[1,-1])i.add(C.s,"#ff5d9e",[g.x+p*.09,g.y+.02,g.z],[0,.8,p*.5],[.1,.065,.05]);i.add(C.s,"#ffd34d",[g.x,g.y+.02,g.z+.03],[0,0,0],.045)}}function KM(i,t,e,n){let s=fn(n,"#000000",.18),r=fn(n,"#ffffff",.55);if(e===1&&i.add(je(t,.1,.42,.028),n).add(je(t,.1,.13,.036,{rows:2}),s),e===2)for(let a=0;a<5;a++)i.add(je(t,.1+a*.064,.1+(a+1)*.064,.028,{rows:2}),a%2?Ke:n);if(e===3&&i.add(je(t,.1,.42,.03,{flare:.26,two:1,wave:6,seg:48}),n),e===4&&(i.add(je(t,.1,.42,.028),n),re(i,t,C.star,"#ffd34d",.3,0,.11,.05)),e===5&&(i.add(je(t,.2,.3,.03,{flare:.34,two:1,wave:8,seg:56}),r),i.add(je(t,.22,.3,.04,{flare:.24,two:1,wave:7,seg:56}),n),i.add(je(t,.29,.33,.03,{rows:2}),s)),e===6&&(i.add(je(t,.03,.24,.028),n),i.add(je(t,.22,.26,.036,{rows:2}),s)),e===7){i.add(je(t,.1,.44,.03),n),i.add(je(t,.1,.44,.034,{a0:-.07,a1:.07,seg:3}),Ke);for(let a of[.18,.27,.36])re(i,t,C.s,s,a,0,.028,.045);i.add(je(t,.4,.46,.06,{rows:3}),r)}}function QM(i,t,e,n){let s=Kn+t.H*.86,r=Math.max(Hi(t,.86)*1.06,.27),a=fn(n,"#000000",.2),o=fn(n,"#ffffff",.5);if(e===1&&(i.add(C.half,n,[0,s,0],[0,0,0],[r,r*.85,r]),i.add(C.s,a,[0,s+.02,r*.95],[.12,0,0],[r*.75,.03,r*.6]),i.add(C.s,a,[0,s+r*.85,0],[0,0,0],.045)),e===2){for(let l=0;l<7;l++){let c=l/7*Math.PI*2;i.add(C.k4,"#ffc933",[Math.sin(c)*r*.72,s+.26,Math.cos(c)*r*.72],[0,c,0],[.09,.22,.05]),i.add(C.sl,n,[Math.sin(c)*r*.77,s+.38,Math.cos(c)*r*.77],[0,0,0],.045)}i.add(new Zn(r*.78,r*.78,.16,24,1,!1),"#ffc933",[0,s+.14,0])}if(e===3&&(i.add(C.half,n,[0,s,0],[0,0,0],[r*1.05,r*.95,r*1.05]),i.add(C.t,o,[0,s+.02,0],[Math.PI/2,0,0],[r*1,r*1,.5]),i.add(C.s,Ke,[0,s+r*.98,0],[0,0,0],.12)),e===4){i.add(C.k,n,[0,s+.36,0],[0,0,0],[r*.68,.6,r*.68]),i.add(C.s,Ke,[0,s+.68,0],[0,0,0],.08);for(let l=0;l<6;l++){let c=l*2.1;i.add(C.sl,o,[Math.sin(c)*r*(.55-l*.07),s+.16+l*.07,Math.cos(c)*r*(.55-l*.07)],[0,0,0],.045)}}if(e===5)for(let l=0;l<9;l++){let c=l/9*Math.PI*2,h=Math.sin(c)*r*.95,f=Math.cos(c)*r*.95;i.add(C.s,l%3?n:Ke,[h,s+.1,f],[0,0,0],.09),i.add(C.sl,"#ffd34d",[h*1.16,s+.11,f*1.16],[0,0,0],.045)}if(e===6){i.add(C.arcT,a,[0,s-.1,0],[0,0,0],[r*1.1,r*1.28,r*.3]);for(let l of[1,-1])i.add(C.c,n,[l*r*1.14,s-.14,0],[0,0,Math.PI/2],[.15,.13,.15]),i.add(C.c,o,[l*r*1.14+l*.07,s-.14,0],[0,0,Math.PI/2],[.09,.03,.09])}if(e===7&&(i.add(C.c,a,[0,s+.06,0],[0,0,0],[r*1.5,.045,r*1.5]),i.add(C.tap,n,[0,s+.28,0],[0,0,0],[r*.85,.42,r*.85]),i.add(C.c,o,[0,s+.13,0],[0,0,0],[r*.85,.08,r*.85])),e===8)for(let l of[1,-1])i.add(C.s,n,[r*.5+l*.13,s+.16,r*.45],[0,0,l*.45],[.14,.1,.06]),i.add(C.s,a,[r*.5,s+.16,r*.48],[0,0,0],.05)}function tb(i,t,e,n){let r=t.hi<.3?.5:.38,a=t.hi<.3?.13:.16;if(!(e<1)){for(let o of[r,-r])e===1&&re(i,t,C.sq,n,.67,o,[a*1.12,a*.95,a],.09),e===2&&(re(i,t,C.s,Rn,.67,o,[a*1.05,a*.85,.05],.08),re(i,t,C.t,n,.67,o,[a,a*.82,a*.9],.09)),e===3&&(re(i,t,C.star,n,.67,o,[a*1.25,a*1.25,a*.5],.1),re(i,t,C.s,Rn,.67,o,[a*.5,a*.5,.05],.13)),e===4&&(re(i,t,C.heart,n,.67,o,[a*1.1,a*1.1,a*.5],.1),re(i,t,C.s,Rn,.67,o,[a*.5,a*.45,.05],.13));re(i,t,C.b,n,.67+.01,0,[.12,.03,.03],.12)}}function eb(i,t,e,n){let s=fn(n,"#000000",.2);if(e===1&&(i.add(je(t,.4,.47,.05,{rows:4}),n),re(i,t,Se(.15,.34,.06,.04),n,.33,.35,1,.07),re(i,t,Se(.15,.06,.065,.02),Ke,.26,.35,1,.075)),e===2){for(let r of[1,-1])re(i,t,C.k,n,.43,r*.17,[.09,.16,.05],.06,r*Math.PI/2);re(i,t,C.s,s,.43,0,.045,.07)}if(e===3)for(let r=-5;r<=5;r++)re(i,t,C.sl,r%2?n:Ke,.44-.05*Math.cos(r*.3),r*.24,.05,.045);e===4&&(re(i,t,C.c,"#ffc933",.36,0,[.11,.04,.11],.05),i.add(je(t,.43,.45,.03,{rows:2,a0:-1.5,a1:1.5}),n),re(i,t,C.star,Ke,.36,0,.07,.07))}function nb(i,t,e,n){let s=fn(n,"#000000",.2),r=fn(n,"#ffffff",.5),a=-Hi(t,.4),o=Kn+t.H*.4;if(e===1&&(i.add(Se(.5,.54,.26,.1),n,[0,o,a-.1]),i.add(Se(.34,.22,.1,.05),s,[0,o-.1,a-.26]),i.add(C.s,r,[0,o-.02,a-.32],[0,0,0],.035)),e===2&&i.add(je(t,.02,.46,.07,{a0:Math.PI*.55,a1:Math.PI*1.45,flare:.3,two:1,seg:16}),(l,c)=>c<o-.28?r:n),e===3)for(let l of[1,-1])i.add(C.s,n,[l*.38,o+.2,a-.1],[0,l*.5,l*-.6],[.16,.4,.05]),i.add(C.s,r,[l*.32,o-.14,a-.1],[0,l*.5,l*-1.1],[.12,.27,.045]);if(e===4)for(let l of[1,-1])i.add(C.c,n,[l*.15,o,a-.14],[0,0,0],[.12,.44,.12]),i.add(C.k,s,[l*.15,o+.3,a-.14],[0,0,0],[.12,.18,.12]),i.add(C.k,"#ff9a3d",[l*.15,o-.32,a-.14],[Math.PI,0,0],[.09,.22,.09]);if(e===5){i.add(C.s,n,[0,o,a-.04],[0,0,0],[.44,.46,.22]);for(let l=0;l<6;l++){let c=l/6*6.28;i.add(C.s,s,[Math.sin(c)*.25,o+Math.cos(c)*.26,a-.16],[0,0,0],[.1,.1,.08])}i.add(C.s,s,[0,o,a-.21],[0,0,0],[.12,.12,.08])}}function ib(i,t,e){let n=fn(e,"#ffffff",.5);if(t===1&&(i.add(C.c,"#9aa3b5",[0,.42,.05],[0,0,0],[.01,.8,.01]),i.add(C.s,e,[0,1.02,.05],[0,0,0],[.25,.3,.25]),i.add(C.sl,Ke,[.1,1.14,.2],[0,0,0],.05)),t===2&&(i.add(C.c,"#fff2c9",[0,.16,.08],[.3,0,0],[.022,.46,.022]),i.add(C.star,e,[0,.44,.17],[.3,0,0],.15)),t===3&&(i.add(C.c,"#8a5a3a",[0,.3,.05],[0,0,0],[.02,.8,.02]),i.add(Se(.36,.24,.03,.03),e,[.2,.56,.05]),i.add(C.heart,Ke,[.2,.56,.07],[0,0,0],.07)),t===4&&(i.add(C.k,"#e0a566",[0,.06,.08],[Math.PI,0,0],[.09,.26,.09]),i.add(C.s,e,[0,.22,.08],[0,0,0],.11),i.add(C.s,n,[0,.34,.08],[0,0,0],.085),i.add(C.sl,"#ff4d5e",[0,.43,.08],[0,0,0],.04)),t===5&&(i.add(C.s,e,[0,.03,.16],[0,0,0],.17),i.add(C.t,Ke,[0,.03,.16],[.6,0,0],[.165,.165,.12])),t===6){i.add(C.c,"#3b8f4c",[0,.14,.06],[0,0,0],[.018,.4,.018]);for(let s=0;s<6;s++){let r=s/6*6.28;i.add(C.s,e,[Math.sin(r)*.1,.38+Math.cos(r)*.1,.08],[0,0,0],[.065,.065,.04])}i.add(C.s,"#ffd34d",[0,.38,.1],[0,0,0],.06)}t===7&&(i.add(Se(.3,.36,.08,.03),e,[0,.08,.14]),i.add(Se(.27,.33,.085,.01),Ke,[.015,.08,.14]),i.add(Se(.3,.36,.03,.03),e,[0,.08,.19]),i.add(C.star,"#ffd34d",[0,.1,.21],[0,0,0],.08))}var e0=C.s,s0=(i,t)=>{C.s=i?C.sl:e0;try{return t()}finally{C.s=e0}},sb=(i,t)=>s0(t,()=>rb(i,t));function rb(i,t){let e=qM[i.b],n=un[i.c],s=un[i.pc],r=fn(n,"#ffffff",.55),a=fn(n,"#000000",.14),o=new Pe;if(o.add(je(e,.001,.999,0,t?{rows:14,seg:24,cap:1}:{rows:22,seg:36,cap:1}),n),[1,2,3,4,7].includes(i.w)||re(o,e,C.s,r,.3,0,[Hi(e,.3)*.62,e.H*.24,.05],-.02),i.p===1)for(let[g,p,_]of[[.25,1.3,.11],[.45,2,.13],[.7,1.5,.09],[.3,2.9,.12],[.62,2.9,.14],[.35,-1.4,.12],[.58,-1.9,.1],[.78,-1.3,.07],[.85,2.6,.08],[.22,-2.3,.1]])re(o,e,C.s,s,g,p,[_,_,.02],0);if(i.p===2)for(let g of[.14,.3,.46,.78,.9])o.add(je(e,g,g+.065,.008,{rows:2,a0:g>.1&&g<.5?.62:.01,a1:g>.1&&g<.5?5.66:6.27,seg:30}),s);if(i.p===3&&re(o,e,C.heart,s,.3,0,.15,.02),i.p===4&&re(o,e,C.star,s,.3,0,.17,.02),i.p===5&&["#ff6b6b","#ffb13d","#ffe14a","#4fc06a","#4aa8ff","#a06bff"].forEach((g,p)=>o.add(je(e,.14+p*.05,.19+p*.05,.009,{rows:2}),g)),i.p===6)for(let g=0;g<16;g++)re(o,e,C.star,s,.2+g*37%70/100,.9+g*53%100/100*4.5,.05,.005,g);jM(o,e,i.r,un[i.rc],!!i.h&&![5,6,8].includes(i.h)),JM(o,e,i.h&&i.h!==8&&[5,6].includes(i.t)?0:i.t,un[i.tc],n),KM(o,e,i.w,un[i.wc]),QM(o,e,i.h,un[i.hc]),tb(o,e,i.g,un[i.gc]),eb(o,e,i.n,un[i.nc]),nb(o,e,i.k,un[i.kc]),ZM(o,e,i.m);let l=new Pe;YM(l,e,i.e);let c=[1,2,3,4,7].includes(i.w)?un[i.wc]:null,h=Hi(e,.42),f=(g,p)=>{let _=new Pe;if(_.add(C.s,n,[g*.06,-.14,0],[0,0,g*.35],[.075,.21,.085]),_.add(C.s,n,[g*.13,-.31,0],[0,0,0],.085),c&&_.add(C.s,c,[g*.03,-.06,0],[0,0,g*.35],[.1,.14,.11]),p){let x=new Pe;ib(x,p,un[i.dc]),_.kit(x,[g*.16,-.3,.06])}return _.build()},u=i.w===6?un[i.wc]:a,d=()=>new Pe().add(C.s,u,[0,0,.05],[0,0,0],[.15,.1,.2]).build(),m=Math.max(Hi(e,.14)*.55,.15);return{body:o.build(),eyes:l.build(),eyeY:Kn+e.H*.67,armL:f(-1,0),armR:f(1,i.d),foot:d(),ax:h*.94,ay:Kn+e.H*.43,fx:m,H:Kn+e.H+(i.h||i.t?.35:.05)}}var wh=["","כלב","חתול","ארנב","אוגר","תוכי","צב","דרקון קטן","חד־קרן"],wo=["","🐶","🐱","🐰","🐹","🦜","🐢","🐲","🦄"],bo=["#c98b55","#8a5a3a","#f6f1e7","#3a3a46","#a9b0bd","#ffb35c","#8ed16f","#6fb8ff","#ff9ccb","#a98bff"],r0=9,a0=(i,t,e)=>(i|0)+10*(t|0)+100*(e|0),ab=i=>(i=Math.max(0,i|0),{c:i%10,h:Math.floor(i/10)%10,hc:Math.min(Math.floor(i/100),un.length-1)}),ob={1:[.58,.28,.205],2:[.56,.26,.19],3:[.5,.17,.175],4:[.33,.02,.235],5:[.64,.06,.15],6:[.3,.38,.13],7:[.64,.2,.18],8:[.84,.3,.15]};function lb(i,t,e,n){if(!e)return;let[s,r,a]=ob[t],o=fn(n,"#ffffff",.3),l=fn(n,"#000000",.16),c=new Pe,h=(d,m,g,p)=>c.add(C.s,m,d,p||[0,0,0],g),f=t===8?-.25:0,u=()=>{for(let d=0;d<5;d++)h([(d-2)*.3,.86-Math.abs(d-2)*.1,.5+f],d%2?o:n,[.24,.3,.2],[.5,0,(2-d)*.22])};if(e===1&&u(),e===2){c.add(C.t,"#ffffff",[0,1.02,.1],[Math.PI/2,0,0],[.24,.24,.5]);for(let d=0;d<5;d++){let m=(d-2)*.42;h([Math.sin(m)*.5,1.42+Math.cos(m)*.14,.1],d%2?o:n,[.15,.5,.15],[0,0,-m])}}if(e===3)for(let d of[1,-1])h([d*.66,.86,.05],"#ffffff",.14),h([d*.92,1.02,.05],n,[.3,.34,.3]),h([d*1.18,.8,.05],o,[.2,.34,.2],[0,0,d*.5]);if(e===4)for(let d=0;d<6;d++){let m=-.75+d*.38;c.add(C.k,d%2?o:n,[0,Math.cos(m)*1.14,-Math.sin(m)*1.1],[-m,0,0],[.17,.72,.24])}if(e===5)for(let d=0;d<13;d++){let m=d*2.4,g=d/13,p=Math.sqrt(1-Math.pow(1-g*.55,2));h([Math.sin(m)*p*1.02,(1-g*.55)*1.03,Math.cos(m)*p*.95-.05],[n,o,l][d%3],.29)}if(e===6)for(let d of[1,-1]){for(let m=0;m<4;m++)h([d*(1.02+m*.05),.35-m*.36,.25],m%2?o:n,[.2,.22,.2],[0,0,d*(m%2?.4:-.4)]);h([d*1.18,-1,.25],"#ffffff",.13),h([d*1.18,-1.2,.25],l,[.14,.2,.14]),h([d*.45,.9,.3],n,[.5,.2,.4],[0,0,-d*.45])}if(e===7){for(let d of[1,-1])h([d*.36,1.1,.25],n,[.36,.24,.16],[0,0,d*.45]),h([d*.36,1.1,.38],o,[.2,.11,.06],[0,0,d*.45]);h([0,1.08,.32],l,.16)}if(e===8)for(let d=0;d<18;d++){let m=d/18*6.283,g=d%2?1.2:1.08;h([Math.sin(m)*g,Math.cos(m)*g*.98,-.12],d%2?o:n,[.32,.34,.28])}if(e===9){u(),h([.72,.82,.42+f],"#ff5d9e",.17);for(let d=0;d<5;d++){let m=d/5*6.283;h([.72+Math.sin(m)*.24,.82+Math.cos(m)*.24,.4+f],d%2?"#ffffff":"#ffe3f0",[.15,.15,.09])}}i.kit(c,[0,s,r],[t===1||t===2?-.05:0,0,0],a)}var cb=(i,t,e)=>s0(e,()=>hb(i,t));function hb(i,t){let{c:e,h:n,hc:s}=ab(t),r=bo[e]||bo[0],a=fn(r,"#ffffff",.6),o=fn(r,"#000000",.3),l=new Pe,c=new Pe,h=new Pe,f=new Pe,u=(g,p,_,x=.05)=>{for(let b of[1,-1])l.add(C.s,Rn,[b*_,g,p],[0,0,0],[x,x*1.2,x*.7]),l.add(C.sl,Ke,[b*_+x*.3,g+x*.45,p+x*.5],[0,0,0],x*.3)},d=(g,p,_,x,b=r)=>{c.add(C.s,b,[g,_/2-.01,p],[0,0,0],[x,_*.6,x]).add(C.s,b,[-g,_/2-.01,-p],[0,0,0],[x,_*.6,x]),h.add(C.s,b,[-g,_/2-.01,p],[0,0,0],[x,_*.6,x]).add(C.s,b,[g,_/2-.01,-p],[0,0,0],[x,_*.6,x])};if(i===1){l.add(C.s,r,[0,.34,-.06],[0,0,0],[.2,.2,.32]).add(C.s,r,[0,.58,.28],[0,0,0],[.21,.2,.2]).add(C.s,a,[0,.52,.44],[0,0,0],[.11,.09,.12]).add(C.s,Rn,[0,.56,.55],[0,0,0],[.045,.035,.03]).add(C.s,a,[0,.27,.1],[0,0,0],[.14,.14,.16]);for(let g of[1,-1])l.add(C.s,o,[g*.2,.56,.25],[0,0,g*.25],[.06,.17,.1]);l.add(C.t,"#ff5a5f",[0,.45,.17],[1.1,0,0],[.15,.15,.15]).add(C.s,"#ff7a9a",[0,.45,.5],[.5,0,0],[.04,.06,.02]),u(.63,.44,.09),d(.12,.14,.24,.07),f.add(C.s,r,[0,.12,-.08],[-.6,0,0],[.05,.17,.05])}if(i===2){l.add(C.s,r,[0,.32,-.04],[0,0,0],[.17,.18,.3]).add(C.s,r,[0,.56,.26],[0,0,0],[.21,.18,.18]).add(C.s,a,[0,.5,.4],[0,0,0],[.09,.06,.06]).add(C.s,"#ff7a9a",[0,.53,.45],[0,0,0],.022);for(let g of[1,-1]){l.add(C.k,r,[g*.13,.74,.24],[0,0,-g*.2],[.08,.16,.05]).add(C.k,"#ffb3c6",[g*.13,.73,.27],[0,0,-g*.2],[.045,.1,.03]);for(let p of[0,1])l.add(C.c,Ke,[g*.17,.5+p*.04,.4],[0,0,Math.PI/2+g*(p?.15:-.1)],[.006,.2,.006])}for(let g of[-.18,-.05,.08])l.add(C.s,o,[0,.47,g],[0,0,0],[.1,.04,.035]);u(.6,.41,.09,.048),d(.1,.15,.24,.055),f.add(C.s,r,[0,.2,-.06],[-.3,0,0],[.04,.26,.04]).add(C.s,o,[0,.43,-.13],[0,0,0],.05)}if(i===3){l.add(C.s,r,[0,.27,-.06],[0,0,0],[.2,.22,.26]).add(C.s,r,[0,.5,.17],[0,0,0],[.18,.17,.17]).add(C.s,"#ff8fab",[0,.49,.34],[0,0,0],.025).add(C.b,Ke,[0,.41,.33],[0,0,0],[.05,.06,.02]);for(let g of[1,-1])l.add(C.s,r,[g*.08,.82,.12],[-.15,0,-g*.12],[.055,.24,.045]).add(C.s,"#ffb3c6",[g*.08,.82,.155],[-.15,0,-g*.12],[.03,.17,.03]);u(.54,.31,.08),d(.1,.12,.16,.075),f.add(C.s,Ke,[0,.02,-.02],[0,0,0],.09)}if(i===4){l.add(C.s,r,[0,.28,0],[0,0,0],[.24,.25,.26]).add(C.s,a,[0,.22,.1],[0,0,0],[.17,.17,.18]).add(C.s,"#ff8fab",[0,.34,.27],[0,0,0],.025);for(let g of[1,-1])l.add(C.s,r,[g*.16,.5,.03],[0,0,0],[.07,.07,.04]).add(C.s,"#ffb3c6",[g*.16,.5,.06],[0,0,0],[.04,.04,.02]).add(C.s,a,[g*.13,.28,.22],[0,0,0],.08);u(.39,.23,.09,.042),d(.1,.09,.1,.055,"#ffb3c6"),f.add(C.s,r,[0,0,0],[0,0,0],.05)}if(i===5){l.add(C.s,r,[0,.36,0],[.25,0,0],[.17,.25,.17]).add(C.s,r,[0,.64,.06],[0,0,0],.15).add(C.k,"#ffb13d",[0,.62,.25],[1.9,0,0],[.05,.14,.05]).add(C.s,a,[0,.34,.1],[.2,0,0],[.12,.18,.1]);for(let g=0;g<3;g++)l.add(C.s,["#ff6b6b","#ffcf4a","#4aa8ff"][g],[0,.82-g*.03,-g*.06],[-.4-g*.3,0,0],[.03,.1,.03]);u(.67,.18,.08,.035),c.add(C.s,o,[.18,.42,-.03],[0,0,.2],[.04,.17,.11]),h.add(C.s,o,[-.18,.42,-.03],[0,0,-.2],[.04,.17,.11]),l.add(C.c,"#ffb13d",[.06,.06,0],[0,0,0],[.018,.14,.018]).add(C.c,"#ffb13d",[-.06,.06,0],[0,0,0],[.018,.14,.018]),f.add(C.s,"#4aa8ff",[0,-.05,-.12],[.8,0,0],[.07,.03,.2])}if(i===6){l.add(C.half,o,[0,.16,-.03],[0,0,0],[.3,.28,.34]).add(C.c,r,[0,.15,-.03],[0,0,0],[.31,.06,.35]);for(let g=0;g<5;g++){let p=g/5*6.28;l.add(C.s,r,[Math.sin(p)*.17,.34,-.03+Math.cos(p)*.19],[0,0,0],[.07,.04,.07])}l.add(C.s,r,[0,.43,-.03],[0,0,0],[.08,.03,.08]).add(C.s,r,[0,.3,.38],[0,0,0],[.13,.12,.13]),u(.34,.48,.06,.032),d(.2,.2,.13,.075),f.add(C.k,r,[0,-.05,-.05],[-1.8,0,0],[.04,.13,.04])}if(i===7){l.add(C.s,r,[0,.34,-.03],[0,0,0],[.2,.22,.28]).add(C.s,r,[0,.64,.2],[0,0,0],[.19,.17,.19]).add(C.s,r,[0,.58,.36],[0,0,0],[.12,.09,.1]).add(C.s,a,[0,.3,.1],[0,0,0],[.14,.17,.18]);for(let g of[1,-1])l.add(C.k,"#ffcf4a",[g*.1,.84,.14],[-.3,0,-g*.2],[.04,.15,.04]);for(let g=0;g<4;g++)l.add(C.k4,"#ff8a5c",[0,.62-g*.05,-0-g*.1],[-.5,0,0],[.05,.13,.05]);u(.69,.34,.09,.045),d(.12,.12,.2,.08),c.add(C.s,"#ff8a5c",[.3,.5,-.08],[0,-.3,-.7],[.05,.22,.14]),h.add(C.s,"#ff8a5c",[-.3,.5,-.08],[0,.3,.7],[.05,.22,.14]),f.add(C.k,r,[0,-.04,-.14],[-1.7,0,0],[.08,.34,.08])}if(i===8){l.add(C.s,r,[0,.46,-.06],[0,0,0],[.19,.2,.31]).add(C.s,r,[0,.66,.2],[.5,0,0],[.11,.24,.12]).add(C.s,r,[0,.84,.32],[.4,0,0],[.14,.14,.2]).add(C.s,a,[0,.78,.47],[0,0,0],[.1,.08,.08]).add(C.k,"#ffd34d",[0,1.08,.34],[.25,0,0],[.035,.24,.035]),["#ff7ac2","#ffb13d","#7bd66f","#4aa8ff","#a06bff"].forEach((g,p)=>{l.add(C.s,g,[0,.98-p*.1,.2-p*.06],[0,0,0],[.06,.09,.09])});for(let g of[1,-1])l.add(C.k,r,[g*.09,1,.27],[0,0,-g*.2],[.04,.11,.03]);u(.87,.44,.11,.042),d(.1,.16,.34,.058),["#ff7ac2","#a06bff","#4aa8ff"].forEach((g,p)=>f.add(C.s,g,[(p-1)*.05,0,-.06],[-.5,0,(p-1)*.2],[.045,.2,.06]))}let m={1:[.42,-.34],2:[.36,-.3],3:[.28,-.32],4:[.2,-.26],5:[.24,-.1],6:[.14,-.36],7:[.3,-.28],8:[.5,-.36]}[i]||[0,0];return lb(l,i,n,un[s]),{body:l.build(),la:c.build(),lb:h.build(),tail:f.build(),tp:m,H:({1:.85,2:.9,3:1.1,4:.6,5:.95,6:.5,7:1,8:1.3}[i]||.8)+(n?.12:0)}}var ub=new An({color:"#1a0f3a",transparent:!0,opacity:.2,depthWrite:!1}),fb=new yi(1,20).rotateX(-Math.PI/2),o0=i=>{let t=new Ee(fb,ub);return t.scale.setScalar(i),t.position.y=.045,t.renderOrder=1,t},ls=(i,t=!0)=>{let e=new Ee(i,Ti);return e.castShadow=t,e},Vf=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),l0=(i,t,e,n)=>{let s=(t-i+Math.PI*3)%(Math.PI*2)-Math.PI;return i+s*(1-Math.exp(-e*n))},So=class{constructor(t,e,n="",s){this.type=t,this.name=n,this.g=new En;let r=cb(t,e,s);this.H=r.H,this.in=new En;let a=o0(.36);a.position.y=.04,this.g.add(this.in,a),this.body=ls(r.body),this.la=ls(r.la,!1),this.lb=ls(r.lb,!1),this.tail=ls(r.tail,!1),this.tail.position.set(0,r.tp[0],r.tp[1]),this.in.add(this.body,this.la,this.lb,this.tail),this.t=Math.random()*9,this.yaw=0,this.sp=0}update(t,e,n,s=1.15){this.t+=t;let r=this.g.position,a=e.x-r.x,o=e.z-r.z,l=Math.hypot(a,o);l>9&&r.set(e.x-.8,0,e.z-.5);let c=l>s?Math.min((l-s+.15)*4.5,6.5):0;this.sp=Vf(this.sp,c,9,t),l>.02&&this.sp>.05&&(r.x+=a/l*this.sp*t,r.z+=o/l*this.sp*t,this.yaw=l0(this.yaw,Math.atan2(a,o),10,t)),r.y=Vf(r.y,n?n(r.x,r.z):0,14,t),this.g.rotation.y=this.yaw;let h=Math.min(this.sp/3,1),f=this.t*13,u=this.type===3||this.type===4?Math.abs(Math.sin(f*.5))*.16*h:Math.abs(Math.sin(f))*.04*h;if(this.in.position.y=u+(this.type===5?h*(.35+Math.sin(f)*.06):0),this.type===5){let m=.25+Math.sin(this.t*(h>.2?26:2))*(h>.2?.7:.08);this.la.rotation.z=m*.5,this.lb.rotation.z=-m*.5}else this.type===7?(this.la.rotation.x=Math.sin(f)*.35*h,this.lb.rotation.x=-this.la.rotation.x):(this.la.rotation.x=Math.sin(f)*.5*h,this.lb.rotation.x=-Math.sin(f)*.5*h);this.tail.rotation.y=Math.sin(this.t*(h>.2?14:6))*.45;let d=1+Math.sin(this.t*2.4)*.018*(1-h);this.body.scale.set(1,d,1)}dispose(){this.g.removeFromParent();for(let t of[this.body,this.la,this.lb,this.tail])t.geometry.dispose()}},oa=class{constructor(t,e){this.low=e,this.g=new En,this.in=new En,this.g.add(this.in,o0(.6)),this.t=Math.random()*9,this.yaw=0,this.wantYaw=null,this.sp=0,this.em=null,this.emT=0,this.y=0,this.set(t)}set(t){if(this.P)for(let n of this.in.children.slice())n.removeFromParent(),n.geometry.dispose();let e=this.P=sb(t,this.low);this.look=t,this.H=e.H,this.body=ls(e.body),this.eyes=ls(e.eyes,!1),e.eyes.translate(0,-e.eyeY,0),this.eyes.position.y=e.eyeY,this.aL=ls(e.armL,!1),this.aR=ls(e.armR,t.d>0),this.aL.position.set(-e.ax,e.ay,0),this.aR.position.set(e.ax,e.ay,0),this.fL=ls(e.foot,!1),this.fR=new Ee(e.foot,Ti),this.fL.position.set(-e.fx,.1,.05),this.fR.position.set(e.fx,.1,.05),this.in.add(this.body,this.eyes,this.aL,this.aR,this.fL,this.fR)}emote(t){this.em=t,this.emT=0}update(t,e=0,n=0){this.t+=t,this.sp=Vf(this.sp,e,12,t);let s=Math.min(this.sp/3.2,1),r=this.t*11,a=Math.sin(r),o=this.in,l=Math.abs(a)*.09*s,c=a*.07*s,h=0,f=1+Math.sin(this.t*2.3)*.016*(1-s),u=a*.8*s,d=this.look.d?-.35:-a*.8*s,m=-.12-.06*Math.sin(this.t*2.3),g=-m,p=a,_=-a,x=s;if(this.em){this.emT+=t;let M=this.emT;if(this.em==="wave")d=0,g=2.3+Math.sin(M*13)*.4,c+=Math.sin(M*6)*.05,M>1.7&&(this.em=null);else if(this.em==="jump"){let E=M/.55%1;l+=Math.sin(E*Math.PI)*.75,f*=1+.14*Math.sin(E*Math.PI*2),m=-1.5,g=1.5,M>1.1&&(this.em=null)}else if(this.em==="dance"){let E=M*7;l+=Math.abs(Math.sin(E))*.16,c+=Math.sin(E)*.2,h=Math.sin(E*.5)*.9,m=-1.3-Math.sin(E)*.8,g=1.3-Math.sin(E)*.8,M>3.6&&(this.em=null)}else this.em==="spin"?(h=M*9,l+=Math.sin(Math.min(M/1.4,1)*Math.PI)*.4,m=-1.4,g=1.4,M>1.4&&(this.em=null)):this.em==="sad"&&(f*=.93,c+=Math.sin(M*3)*.06,u=-.2,M>2&&(this.em=null))}l+=n,n>.05&&(m=-1.7,g=1.7),o.position.y=l,o.rotation.set(0,h,c),o.scale.set(2-f,f,2-f),this.aL.rotation.set(u,0,m),this.aR.rotation.set(d,0,g),this.fL.position.y=.1+Math.max(0,p)*.13*x,this.fL.position.z=.05+Math.cos(r)*.13*x,this.fR.position.y=.1+Math.max(0,_)*.13*x,this.fR.position.z=.05-Math.cos(r)*.13*x;let b=this.t*.31%1;this.eyes.scale.y=b>.965?.12:1,this.wantYaw!=null&&(this.yaw=l0(this.yaw,this.wantYaw,11,t)),this.g.rotation.y=this.yaw}dispose(){this.g.removeFromParent();for(let t of this.in.children)t.geometry.dispose()}};var In=(i,t,e)=>"#"+new ne(i).lerp(new ne(t),e).getHexString(),Wf=23,Qe=[{id:3,n:3,g:"odd",x:-9.5,z:3.5,r:2.5},{id:4,n:4,g:"odd",x:9.5,z:3.5,r:2.9}],c0=[[-4.6,8.4],[4.6,8.4],[-11.6,10.4],[11.6,10.4],[-6,14.4],[6,14.4]];function u0(i){Qe.length===2&&i.forEach((t,e)=>Qe.push({id:11+e,n:2,g:t,x:c0[e][0],z:c0[e][1],r:1.75}))}function db(i,t,e){let n=e==="h3"?["#4ee6cf","#ffd34d","#ff8fd0","#8fb0ff","#ff9a5c","#a5f07a"]:["#ff7b6b","#4aa8e8","#ef6fa5","#5fb35a","#ffb13d","#9b7bff"];Qe.filter(s=>s.n===2).forEach((s,r)=>{let a=n[r%6],o=e==="h3"?"#3b2a80":"#fffbe8";i.add(C.c,a,[s.x,.05,s.z],[0,0,0],[s.r,.1,s.r]).add(C.c,o,[s.x,.07,s.z],[0,0,0],[s.r*.86,.1,s.r*.86]),(e==="h3"?t:i).add(C.tt,a,[s.x,.13,s.z],[Math.PI/2,0,0],[s.r*.6,s.r*.6,.6]);for(let l of[1,-1])(e==="h3"?t:i).add(C.d,a,[s.x+l*.85,.135,s.z],[-Math.PI/2,0,0],.42);for(let l of[1,-1])i.add(C.c,In(a,"#000000",.2),[s.x+l*.95,.85,s.z-s.r-.1],[0,0,0],[.07,1.7,.07]).add(C.s,"#ffd34d",[s.x+l*.95,1.75,s.z-s.r-.1],[0,0,0],.14);i.add(Se(2.1,.62,.14,.16),a,[s.x,1.38,s.z-s.r-.1])})}var Wi=[{x:-8,z:-6.5,r:1.5},{x:8,z:-6.5,r:1.5}],h0={x:0,z:-15.2};function f0(i,t){return Math.abs(i)<2&&t<-10.4&&t>-17?t<-13?1.5:Math.ceil((-10.4-t)/.52)*.3:0}var ur={h3:[[0,1,1.75]],hadar:[[0,1,1.65]]};function d0(i){let t=document.createElement("canvas");t.width=4,t.height=256;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);i.forEach(([r,a])=>n.addColorStop(r,a)),e.fillStyle=n,e.fillRect(0,0,4,256);let s=new qr(t);return s.colorSpace=wn,s}function pb(i){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createRadialGradient(128,128,4,128,128,128);n.addColorStop(0,"#fff"),n.addColorStop(.3,i[0]),n.addColorStop(1,i[1]),e.fillStyle=n,e.fillRect(0,0,256,256),e.translate(128,128),e.lineCap="round";for(let r=0;r<5;r++){e.rotate(Math.PI*2/5),e.beginPath();for(let a=6;a<128;a+=3){let o=a*.03;e.lineTo(Math.cos(o)*a,Math.sin(o)*a)}e.strokeStyle="rgba(255,255,255,.55)",e.lineWidth=9,e.stroke()}let s=new qr(t);return s.colorSpace=wn,s}function p0(i){let t=new En,e=new Pe;e.add(C.t,i.ring,[0,1.75,0],[0,0,0],[1.5,1.7,1.3]);for(let r=0;r<10;r++){let a=r/10*6.283;e.add(i.id==="hadar"?C.s:C.oct,i.gems[r%i.gems.length],[Math.sin(a)*1.5,1.75+Math.cos(a)*1.7,.1],[0,0,a],i.id==="hadar"?.21:[.16,.26,.16])}let n=new Ee(e.build(),Ti);n.castShadow=!0;let s=new Ee(new yi(1.42,40),new An({map:pb(i.swirl),side:kn}));return s.position.y=1.75,s.scale.y=1.13,t.add(n,s),t.userData.spin=s,t}var m0={h3:{id:"h3",ring:"#6b56ff",gems:["#5ef2d6","#ff7ac2","#ffd34d"],swirl:["#7df5e3","#5a2bd6"],sky:[[0,"#120a3a"],[.45,"#3b1f86"],[.75,"#b04fb0"],[1,"#ff9e8a"]],fog:"#7a3fa3",hemi:["#cfc4ff","#54308a",1.75],sun:["#ffe3c4",2.3],wall:"#8f7bff",stairs:"#7d69e8"},hadar:{id:"hadar",ring:"#ff9a2e",gems:["#ffd23e","#ff7b2e","#8fd14f"],swirl:["#fff0a0","#ff8a1e"],sky:[[0,"#4fb7f5"],[.55,"#a9e2fb"],[1,"#fff3cf"]],fog:"#cdeefb",hemi:["#ffffff","#9bc76a",1.9],sun:["#fff0cf",2.5],wall:"#ffc46b",stairs:"#f0b873"}};function g0(i,t,e){let n=new ir(t.hemi[0],t.hemi[1],t.hemi[2]),s=new sr(t.sun[0],t.sun[1]);s.position.set(7,14,8),s.castShadow=!0,s.shadow.mapSize.set(1024,1024);let r=s.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=1,r.far=44,s.shadow.bias=-.0012,s.shadow.normalBias=.03,i.add(n,s,s.target),i.userData.sun=s}function _0(i,t,e,n,s){let r=new yi(s,72,0,Math.PI*2);i.add(r,t,[0,0,0],[-Math.PI/2,0,0]);let a=72,o=[],l=[],c=[[s,0],[s+.35,-.35],[s,-1],[s*.86,-3],[s*.55,-7],[s*.2,-11],[0,-12.5]],h=Ei(5),f=[];for(let d=0;d<a;d++)f.push(.9+h()*.2);c.forEach(([d,m],g)=>{for(let p=0;p<a;p++){let _=p/a*6.2832,x=g>2?f[p*(g+3)%a]:1;o.push(Math.sin(_)*d*x,m*(g>2?f[p*g%a]:1),Math.cos(_)*d*x)}});for(let d=0;d<c.length-1;d++)for(let m=0;m<a;m++){let g=d*a+m,p=d*a+(m+1)%a;l.push(g,g+a,p,p,g+a,p+a)}let u=new We;u.setAttribute("position",new ye(o,3)),u.setIndex(l),u.computeVertexNormals(),i.add(u,(d,m)=>m>-1.2?e:In(n,"#000000",Math.min(-m/26,.45)))}function mb(i,t,e){for(let n=0;n<5;n++)i.add(Se(4,.3,.54,.05),n%2?e:t,[0,.15+n*.3,-10.66-n*.52]);for(let n=1;n<5;n++)i.add(C.b,In(t,"#000000",.15),[0,n*.3/2,-10.66-n*.52],[0,0,0],[3.9,n*.3,.5]);i.add(Se(4.6,1.5,4.2,.1),t,[0,.749,-15.1]);for(let n of[1,-1]){i.add(C.c,e,[n*2.1,.9,-10.5],[0,0,0],[.13,1.8,.13]).add(C.s,"#ffd34d",[n*2.1,1.9,-10.5],[0,0,0],.2).add(C.c,e,[n*2.1,2.1,-13.1],[0,0,0],[.13,1.6,.13]).add(C.s,"#ffd34d",[n*2.1,3,-13.1],[0,0,0],.2).add(C.c,e,[n*2.1,2.15,-11.8],[.5,0,0],[.07,.07,.07]);let s=Math.hypot(2.6,1.1);i.add(C.c,e,[n*2.1,2.2,-11.8],[-(Math.PI/2-Math.atan2(1.1,2.6)),0,0],[.07,s,.07])}}var x0=(i,t,e,n,s,r=.06,a=1)=>{let o={3:[[-.35,.8,.35,.8],[.35,.8,.35,0],[-.15,0,.35,0],[.35,0,.35,-.8],[-.35,-.8,.35,-.8]],4:[[-.4,.8,-.4,0],[-.4,0,.4,0],[.4,.8,.4,-.8]]}[t];for(let[l,c,h,f]of o){let u=Math.hypot(h-l,f-c);i.add(Se(.22,u+.22,.1,.09),e,[n+(l+h)/2*a,r,s-(c+f)/2*a],[-Math.PI/2,0,-Math.atan2(h-l,f-c)],a)}};function gb(i,t,e,n){let s="#8fd46a",r="#7cc65c",a="#f6dfa4";_0(i,s,"#6fbb51","#b98552",Wf);for(let x=0;x<26;x++){let b=n()*6.3,M=4+n()*17;i.add(C.d,n()<.5?r:"#9bdc76",[Math.sin(b)*M,.006+x*3e-4,Math.cos(b)*M],[-Math.PI/2,0,n()*6],[1.4+n()*2.4,1+n()*1.7,1])}i.add(new er(4.2,5.7,60),a,[0,.02,1],[-Math.PI/2,0,0]),i.add(C.b,a,[0,.001,-7.4],[0,0,0],[2.6,.045,6.4]);for(let x of[1,-1])i.add(C.b,a,[x*6.6,.001,2.3],[0,-x*.18,0],[3.4,.042,1.5]);let o=new Pe;o.add(C.half,"#ff9326",[0,1.7,1],[Math.PI,0,0],[2.25,1.75,2.25]).add(C.c,"#fff1cf",[0,1.69,1],[0,0,0],[2.25,.07,2.25]).add(C.c,"#ffb13d",[0,1.72,1],[0,0,0],[2,.08,2]);for(let x=0;x<9;x++){let b=x/9*6.283;o.add(C.s,"#ffc65c",[Math.sin(b)*1.22,1.74,1+Math.cos(b)*1.22],[0,b,0],[.34,.07,.72])}o.add(C.c,"#ff5d73",[.75,2.9,.7],[0,0,-.28],[.13,3.1,.13]);for(let x=0;x<5;x++)o.add(C.c,"#ffffff",[.75-0+(-1.1+x*.55)*.28,2.9+(-1.1+x*.55),.7],[0,0,-.28],[.137,.2,.137]);o.add(C.c,"#ff5d73",[1.45,4.45,.7],[0,0,-1.3],[.13,.8,.13]);let l=new Ee(new Pe().kit(o,[0,0,.3],[0,0,0],.7).build(),Ti);l.castShadow=l.receiveShadow=!0,l.userData.mid=1;for(let x of Qe.filter(b=>b.n>2)){let b=x.id===3?["#ff9326","#fff1cf","#ffb547"]:["#f2cf1d","#fffbe0","#ffe867"];i.add(C.c,b[0],[x.x,.05,x.z],[0,0,0],[x.r,.1,x.r]).add(C.c,b[1],[x.x,.06,x.z],[0,0,0],[x.r*.93,.1,x.r*.93]);for(let M=0;M<10;M++){let E=M/10*6.283,y=new Zn(1,1,1,8,1,!1,-.27,.54);i.add(y,b[2],[x.x+Math.sin(E)*.18,.075,x.z+Math.cos(E)*.18],[0,E,0],[x.r*.78,.1,x.r*.78])}x0(i,x.id,"#3c7a3a",x.x,x.z,.17,1.15)}for(let x of Wi){i.add(C.t,"#3aa7e8",[x.x,.3,x.z],[Math.PI/2,0,0],[x.r,x.r,1.1]).add(C.c,"#2b3a67",[x.x,.28,x.z],[0,0,0],[x.r*.97,.08,x.r*.97]).add(C.d,"#ffffff",[x.x,.33,x.z],[-Math.PI/2,0,0],.5);for(let b=0;b<6;b++){let M=b/6*6.28;i.add(C.c,"#ffffff",[x.x+Math.sin(M)*x.r,.13,x.z+Math.cos(M)*x.r],[0,0,0],[.07,.28,.07])}}let c=(x,b,M,E)=>{let y=new Pe;y.add(C.tap,"#9a6a3e",[0,.9,0],[0,0,0],[.24,1.9,.24]);let v=["#3f9d4a","#4fb257","#38913f"];[[0,2.6,0,1.25],[.75,2.2,.3,.85],[-.75,2.25,.2,.9],[.1,2.2,.8,.8],[0,3.35,-.05,.8]].forEach(([S,P,R,U],G)=>y.add(C.ico,v[G%3],[S,P,R],[G,G*2,0],U));for(let S=0;S<9;S++){let P=S*2.4,R=1.9+S*7%10/7;y.add(C.sl,E,[Math.sin(P)*1.62*(1-(R-1.9)*.26),R,Math.cos(P)*1.45*(1-(R-1.9)*.26)+.15],[0,0,0],.19)}i.kit(y,[x,0,b],[0,n()*6,0],M)},h=["#ff8c1a","#ffe23b","#ff8c1a","#b8e04a"],f=0;for(let x=-2.25;x<=2.25;x+=.3){let b=Math.PI+x;if(Math.abs(x)<.22)continue;let M=20.6+n()*1.2;c(Math.sin(b)*M,Math.cos(b)*M,1+n()*.35,h[f++%4])}for(let[x,b]of[[-15,-3],[15,-3],[-5.5,-12.5],[5.5,-12.5]])c(x,b,1,h[f++%4]),ur.hadar.push([x,b,.7]);for(let x=-.9;x<=.9;x+=.16)i.add(C.ico,n()<.5?"#4fb257":"#3f9d4a",[Math.sin(x)*21.6,.25,Math.cos(x)*21.6],[x,x,0],[.9,.6,.8]),i.add(C.sl,h[f++%4],[Math.sin(x)*(21.6-.6),.55,Math.cos(x)*(21.6-.6)],[0,0,0],.14);[[-15.5,-10.5,"#ffe2b8","#ff7d5c"],[15.5,-10.5,"#d9f0ff","#4aa8e8"],[-18,3,"#ffe0ec","#ef6fa5"],[18,3,"#e9f7d2","#5fb35a"]].forEach(([x,b,M,E])=>{let y=new Pe;y.add(Se(3,2.3,2.6,.18),M,[0,1.15,0]).add(C.k4,E,[0,3,0],[0,Math.PI/4,0],[2.6,1.7,2.4]).add(Se(.8,1.35,.1,.3),In(E,"#000000",.25),[0,.68,1.31]).add(C.sl,"#ffd34d",[.25,.7,1.4],[0,0,0],.06);for(let v of[1,-1])y.add(C.c,"#ffffff",[v*.95,1.4,1.3],[Math.PI/2,0,0],[.36,.06,.36]).add(C.c,"#8fdcff",[v*.95,1.4,1.32],[Math.PI/2,0,0],[.27,.06,.27]);y.add(C.b,In(E,"#ffffff",.3),[.9,3.2,-.3],[0,0,0],[.4,1.2,.4]),i.kit(y,[x,0,b],[0,Math.atan2(-x,2-b),0],1.15),ur.hadar.push([x,b,2.1])});let u=0,d=12.2;i.add(C.b,"#ffffff",[u,.03,d],[0,.3,0],[3.4,.05,2.6]);for(let x=0;x<4;x++)for(let b=0;b<3;b++)if((x+b)%2){let M=-1.27+x*.85,E=-.87+b*.87,y=Math.cos(.3),v=Math.sin(.3);i.add(C.b,"#ff7b7b",[u+M*y+E*v,.045,d-M*v+E*y],[0,.3,0],[.85,.05,.87])}i.add(C.half,"#e8546a",[u-.5,.07,d-.2],[0,0,0],[.55,.4,.38]).add(C.s,"#ffb13d",[u+.6,.25,d+.3],[0,0,0],.2).add(C.s,"#ffe23b",[u+1,.22,d-.1],[0,0,.4],[.24,.17,.17]);for(let[x,b,M]of[[-1,17.6,.3],[1,17.9,-.4]]){i.add(Se(1.1,.6,.8,.05),"#c98b4f",[x,.32,b],[0,M,0]);for(let E=0;E<7;E++)i.add(C.sl,h[E%2],[x-.33+E%4*.22,.66+(E>3?.13:0),b-.16+E%3*.16],[0,0,0],.16);ur.hadar.push([x,b,.75])}for(let x=0;x<70;x++){let b=n()*6.3,M=6.5+n()*14,E=Math.sin(b)*M,y=Math.cos(b)*M;if(Math.abs(E)<2.4&&y<-8||Qe.some(S=>Math.hypot(E-S.x,y-S.z)<S.r+.3)||Wi.some(S=>Math.hypot(E-S.x,y-S.z)<2))continue;let v=["#ffffff","#ff8fc0","#ffe14a","#b690ff"][x%4];i.add(C.c6,"#4fa64a",[E,.11,y],[0,0,0],[.02,.22,.02]);for(let S=0;S<5;S++){let P=S/5*6.28;i.add(C.sl,v,[E+Math.sin(P)*.09,.24,y+Math.cos(P)*.09],[0,0,0],[.065,.035,.065])}i.add(C.sl,"#ffb13d",[E,.26,y],[0,0,0],.045)}["#ff7b7b","#ffb35c","#ffe56b","#8fdc7a","#74c6ff","#b690ff"].forEach((x,b)=>t.add(new oi(30-b*1.1,.56,6,60,Math.PI),x,[4,-8,-42]));let m=new Pe;for(let x=0;x<11;x++){let b=n()*6.3,M=30+n()*16,E=Math.sin(b)*M,y=-Math.abs(Math.cos(b)*M)-4,v=5+n()*9;for(let S=0;S<4;S++)m.add(C.sl,"#ffffff",[E+(S-1.5)*1.7,v+S%2*.7,y],[0,0,0],[1.9,1.15,1.2])}let g=new Ee(m.build(),new An({vertexColors:!0,transparent:!0,opacity:.93,fog:!1}));e.push(x=>{g.position.x=Math.sin(x*.05)*4});let p=[];for(let x=0;x<14;x++){let b=new Ee(C.sl,_b);b.userData.p=x/14,p.push(b)}e.push(x=>{for(let b of p){let M=(b.userData.p+x*.42)%1,E=b.userData.p*44;b.position.set(Math.sin(E)*M*1.15,1.3+Math.sin(M*Math.PI)*1.5-M*.1,1+Math.cos(E)*M*1.15),b.scale.setScalar(.12*(1-M*.5))}});let _=[];for(let x=0;x<7;x++){let b=new En,M=new An({color:["#ff8fc0","#ffe14a","#8fd0ff","#c9a2ff"][x%4],side:kn}),E=new Ee(Th,M),y=new Ee(Th,M);y.rotation.y=Math.PI,b.add(E,y),b.userData={a:x*1.7,r:4+x*1.9,w1:E,w2:y},_.push(b)}return e.push(x=>{for(let b of _){let M=b.userData,E=x*.25+M.a;b.position.set(Math.sin(E)*M.r,1.3+Math.sin(x*1.3+M.a)*.5,Math.cos(E*1.3)*M.r+1),b.rotation.y=E;let y=Math.sin(x*14+M.a)*.9;M.w1.rotation.z=y,M.w2.rotation.z=y}}),p.forEach(x=>x.userData.mid=1),[l,g,...p,..._]}var _b=new ws({color:"#ffb02e",roughness:.2,emissive:"#ff8a00",emissiveIntensity:.35}),Th=new yi(.16,10);Th.rotateX(-Math.PI/2);Th.translate(.15,0,0);function xb(i,t,e,n){_0(i,"#6a51c9","#8b6cf0","#5a3a8f",Wf);for(let y=0;y<30;y++){let v=n()*6.3,S=3+n()*18;i.add(C.d,n()<.5?"#614ac0":"#7760d8",[Math.sin(v)*S,.006+y*3e-4,Math.cos(v)*S],[-Math.PI/2,0,n()*6],[1.2+n()*2.2,1+n()*1.8,1])}let s=(y,v,S,P)=>i.add(C.c6,P,[y,.03,v],[0,n()*.3,0],[S,.07,S]);for(let y=0;y<30;y++){let v=y/30*6.283;s(Math.sin(v)*5,1+Math.cos(v)*5,.5,y%2?"#a996ff":"#9480f5")}for(let y=0;y<6;y++)s(.5,-5-y*.92,.5,"#a996ff"),s(-.5,-5.4-y*.92,.5,"#9480f5");for(let y of[1,-1])for(let v=0;v<3;v++)s(y*(5.9+v*0+v*.4),2+v*.5,.42,"#a996ff");let r=new Pe;r.add(C.tap,"#4a358f",[0,.35,1],[0,0,0],[2.5,.7,2.5]).add(C.tap,"#7b62e0",[0,.85,1],[0,0,0],[1.8,.35,1.8]);let a=(y,v,S,P,R,U,G,B=0,H=0)=>{y.add(new Zn(U*.9,U,R*.7,6),(K,$)=>In(G,"#ffffff",Math.min(Math.max(($-S)/R,0),1)*.45),[v,S+R*.35,P],[B,0,H]);let X=new D(0,R*.35+R*.15,0).applyEuler(new Yn(B,0,H));y.add(new Mi(U*.9,R*.3,6),In(G,"#ffffff",.5),[v+X.x,S+R*.35+X.y,P+X.z],[B,0,H])};a(r,0,1,1,3.4,.7,"#4ee6cf"),a(r,.8,.9,1.3,1.9,.42,"#ff7ac2",.15,-.35),a(r,-.8,.9,1.2,2.1,.42,"#8fb0ff",.1,.35),a(r,.1,.9,1.9,1.5,.34,"#ffd34d",.45,0);let o=new Ee(new Pe().kit(r,[0,0,.3],[0,0,0],.7).build(),Ti);o.castShadow=o.receiveShadow=!0,o.userData.mid=1;let l=new Ee(C.tt,new An({color:"#9ffcec"})),c=new Ee(C.tt,new An({color:"#ffb3e0"}));l.scale.set(1,1,.5),c.scale.set(1.25,1.25,.5);for(let y of[l,c])y.position.set(0,2.5,1);e.push(y=>{l.rotation.set(1.3+Math.sin(y*.6)*.25,y*.5,0),c.rotation.set(1.7+Math.cos(y*.5)*.3,-y*.4,.3)});for(let y of Qe.filter(v=>v.n>2)){let v=y.id===3?"#4ee6cf":"#ff8fd0";i.add(C.c,"#3b2a80",[y.x,.05,y.z],[0,0,0],[y.r,.1,y.r]).add(C.c,"#4c38a0",[y.x,.07,y.z],[0,0,0],[y.r*.86,.1,y.r*.86]),t.add(C.tt,v,[y.x,.13,y.z],[Math.PI/2,0,0],[y.r*.95,y.r*.95,1]);for(let S=0;S<y.id;S++){let P=S/y.id*6.283+Math.PI/y.id;t.add(C.d,v,[y.x+Math.sin(P)*y.r*.66,.125,y.z+Math.cos(P)*y.r*.66],[-Math.PI/2,0,0],.28)}x0(t,y.id,v,y.x,y.z,.14,.9)}for(let y of Wi){i.add(C.t,"#ffd34d",[y.x,.28,y.z],[Math.PI/2,0,0],[y.r,y.r,1.1]).add(C.c,"#2a1c66",[y.x,.25,y.z],[0,0,0],[y.r*.97,.08,y.r*.97]),t.add(C.tt,"#ffe89a",[y.x,.31,y.z],[Math.PI/2,0,0],.9).add(C.star,"#ffe89a",[y.x,.31,y.z],[-Math.PI/2,0,0],[.42,.42,.1]);for(let v=0;v<6;v++){let S=v/6*6.28;i.add(C.c,"#8b6cf0",[y.x+Math.sin(S)*y.r,.12,y.z+Math.cos(S)*y.r],[0,0,0],[.08,.26,.08])}}let h=(y,v,S,P)=>{i.add(C.tap,"#e9defc",[y,.7*S,v],[0,0,0],[.2*S,1.4*S,.2*S]).add(C.half,P,[y,1.3*S,v],[0,0,0],[.95*S,.75*S,.95*S]).add(C.c,In(P,"#ffffff",.6),[y,1.3*S,v],[0,0,0],[.93*S,.05*S,.93*S]);for(let R=0;R<6;R++){let U=R*1.05+.3;t.add(C.sl,"#fff3c4",[y+Math.sin(U)*.62*S,1.78*S,v+Math.cos(U)*.62*S],[0,0,0],.11*S)}t.add(C.sl,"#fff3c4",[y,2.04*S,v],[0,0,0],.15*S)},f=["#ff6fae","#4aa8ff","#ff9a5c","#3ecfb0"],u=0;for(let y=-2.25;y<=2.25;y+=.27){let v=Math.PI+y;if(Math.abs(y)<.2)continue;let S=20.4+n()*1.4,P=Math.sin(v)*S,R=Math.cos(v)*S;if(u%2)h(P,R,1.5+n()*.9,f[u%4]);else{let U=["#4ee6cf","#8fb0ff","#ff7ac2","#ffd34d"][u/2%4|0];a(i,P,-.1,R,2.6+n()*2,.5,U,(n()-.5)*.3,(n()-.5)*.4),a(i,P+.7,-.1,R+.4,1.4,.3,U,.1,-.4),a(i,P-.6,-.1,R+.3,1.7,.32,U,.1,.35)}u++}for(let[y,v]of[[-15,-3],[15,-3],[-5.6,-12.3],[5.6,-12.3]])h(y,v,1.35,f[u++%4]),ur.h3.push([y,v,.6]);for(let y=-.9;y<=.9;y+=.17)i.add(C.ico,n()<.5?"#8b6cf0":"#5a3fb8",[Math.sin(y)*21.8,.15,Math.cos(y)*21.8],[y*3,y,0],[.8,.5,.6]);[[-15.5,-10.5,"#ff8fd0"],[-18,3,"#ffd34d"],[18,3,"#4ee6cf"]].forEach(([y,v,S])=>{let P=new Pe;P.add(C.c,"#e8e2ff",[0,.55,0],[0,0,0],[2,1.1,2]).add(C.half,S,[0,1.1,0],[0,0,0],[2,1.8,2]).add(C.t,"#ffffff",[0,1.1,0],[Math.PI/2,0,0],[2,2,1]).add(Se(1,1.4,.3,.45),"#3b2a80",[0,.7,1.95]).add(C.c,"#9aa3b5",[0,3.2,0],[0,0,0],[.04,.8,.04]).add(C.s,"#ff5a7a",[0,3.65,0],[0,0,0],.15);for(let R of[1,-1])P.add(C.s,"#fff3c4",[R*1.15,1.75,1.22],[0,0,0],.34);i.kit(P,[y,0,v],[0,Math.atan2(-y,2-v),0],1.1),ur.h3.push([y,v,2.3])});{let y=new Pe;y.add(C.s,"#f4f0ff",[0,2.5,0],[0,0,0],[1,2.4,1]).add(C.k,"#ff5a7a",[0,4.55,0],[0,0,0],[.62,1,.62]).add(C.c,"#4aa8ff",[0,3.1,.75],[Math.PI/2,0,0],[.36,.4,.36]).add(C.t,"#ffd34d",[0,3.1,.95],[0,0,0],[.38,.38,.5]);for(let v=0;v<4;v++){let S=v/4*6.283+.78;y.add(C.s,"#ff5a7a",[Math.sin(S)*1,.85,Math.cos(S)*1],[0,S,0],[.1,.95,.42])}i.kit(y,[15.5,0,-10.5],[0,-.6,0],1.25),ur.h3.push([15.5,-10.5,1.8])}let d=new Pe;d.add(C.s,(y,v)=>["#ff9d7a","#ffb98a","#ff8a80","#ffc79a"][Math.abs(Math.floor(v*1.3+Math.sin(y)*.2))%4],[0,0,0],[0,0,.3],5.6).add(new er(7,10,70),"#ffd9b0",[0,0,0],[-1.25,.25,0]).add(new er(10.3,11,70),"#ffb3d6",[0,0,0],[-1.25,.25,0]);let m=new Ee(d.build(),new ws({vertexColors:!0,side:kn,roughness:1,fog:!1}));m.position.set(-17,13,-46);let g=[];for(let y=0;y<420;y++){let v=n()*6.3,S=n()*1.3,P=80;g.push(Math.sin(v)*Math.cos(S)*P,Math.sin(S)*P-6,Math.cos(v)*Math.cos(S)*P)}let p=new We;p.setAttribute("position",new ye(g,3));let _=new Xr(p,new Ks({color:"#fff6df",size:2.6,sizeAttenuation:!1,fog:!1}));e.push(y=>{_.rotation.y=y*.006});let x=[];for(let y=0;y<6;y++){let v=new Pe,S=1+n()*1.3;v.add(C.ico,"#5a3fb8",[0,-.6,0],[0,0,0],[1.5*S,1.1*S,1.3*S]).add(C.c,"#8b6cf0",[0,0,0],[0,0,0],[1.45*S,.35,1.3*S]),a(v,0,.1,0,1.3*S,.25*S,["#4ee6cf","#ff7ac2","#ffd34d"][y%3]);let P=new Ee(v.build(),Ti),R=Math.PI+(y-2.5)*.42;P.position.set(Math.sin(R)*(31+n()*6),2+n()*6,Math.cos(R)*(31+n()*6));let U=P.position.y;e.push(G=>{P.position.y=U+Math.sin(G*.5+y*2)*.6,P.rotation.y=G*.06+y}),x.push(P)}let b=new We,M=new Float32Array(180);for(let y=0;y<60;y++){let v=n()*6.3,S=n()*20;M[y*3]=Math.sin(v)*S,M[y*3+1]=.4+n()*3.4,M[y*3+2]=Math.cos(v)*S}b.setAttribute("position",new mn(M,3));let E=new Xr(b,new Ks({color:"#b8fff0",size:.11,transparent:!0,opacity:.9}));return e.push(y=>{E.position.y=Math.sin(y*.7)*.35,E.rotation.y=y*.02}),l.userData.mid=c.userData.mid=1,[o,l,c,m,_,E,...x]}function v0(i){let t=m0[i],e=new ys;e.background=d0(t.sky),e.fog=new Ba(t.fog,34,80),g0(e,t,15);let n=new Pe,s=new Pe,r=[],a=Ei(i==="h3"?11:7),o=(i==="h3"?xb:gb)(n,s,r,a);mb(n,t.stairs,In(t.stairs,"#ffffff",.35)),db(n,s,i);let l=new Ee(n.build(),Ti);l.receiveShadow=!0,l.castShadow=!0;let c=new Ee(s.build(),Gf);e.add(l,c,...o);let h=p0(t);h.position.set(h0.x,1.5,h0.z-.6),e.add(h),r.push(d=>{h.userData.spin.rotation.z=-d*1.1});let f=ur[i],u=o.filter(d=>d.userData.mid);return{scene:e,update:d=>{for(let m of r)m(d)},mid(d){for(let m of u)m.visible=d},fix(d){for(let[p,_,x]of f){let b=d.x-p,M=d.z-_,E=Math.hypot(b,M),y=x+.45;if(E<y){let v=y/(E||.01);d.x=p+b*v,d.z=_+M*v}}d.z<-10.2&&Math.abs(d.x)<2.6&&(Math.abs(d.x)>1.75&&(d.x=Math.sign(d.x)*(Math.abs(d.x)<2.1?1.75:2.65)),d.z<-15.3&&(d.z=-15.3));let m=Math.hypot(d.x,d.z),g=Wf-3.2;return m>g&&(d.x*=g/m,d.z*=g/m),d}}}var ca={wall:["#8f7bff","#ffb38a","#8fd6c0","#8fc4ff","#ff9fc6","#ffe08a","#b9a3ff","#c9d3e0"],floor:["#e0b17c","#c98d5c","#f1e6d6","#9fb7d9","#d9a5c9","#a9cf9a"],items:["בלונים","דגל","אוהל","כדורסל","פסל כוכב","צמח"]};function $f(i,t){let e=m0[i],n=new ys;n.background=d0(e.sky),n.fog=null,g0(n,e,9);let s=new Pe,r=new Pe,a=ca.wall[t.w]||e.wall,o=ca.floor[t.f]||"#e0b17c",l=In(a,"#000000",.12),c=In(a,"#ffffff",.65),h=x=>t.i>>x&1;s.add(Se(6.4,.5,5.4,.08),In(o,"#000000",.25),[0,-.27,0]);for(let x=0;x<8;x++)s.add(C.b,x%2?o:In(o,"#ffffff",.12),[-2.8+x*.8,-.01,0],[0,0,0],[.78,.05,5.36]);s.add(Se(6.4,3.9,.3,.08),a,[0,1.9,-2.7]).add(C.b,c,[0,.16,-2.52],[0,0,0],[6.3,.3,.06]),s.add(Se(5.4,3.9,.3,.08),l,[-3.2,1.9,0],[0,Math.PI/2,0]).add(C.b,c,[-3.02,.16,0],[0,0,0],[.06,.3,5.3]),s.add(Se(1.7,1.5,.16,.3),"#ffffff",[1.5,2.3,-2.55]),r.add(Se(1.42,1.22,.04,.22),i==="h3"?"#4a2aa0":"#9fdcff",[1.5,2.3,-2.45]),i==="h3"?r.add(C.s,"#ffb08a",[1.25,2.5,-2.43],[0,0,0],[.26,.26,.02]).add(C.sl,"#fff",[1.8,2.55,-2.42],[0,0,0],.035).add(C.sl,"#fff",[1.95,2.1,-2.42],[0,0,0],.03):r.add(C.s,"#ffe14a",[1.2,2.55,-2.43],[0,0,0],[.2,.2,.02]).add(C.s,"#7ccf5c",[1.55,1.85,-2.43],[0,0,0],[.6,.16,.02]),s.add(C.b,"#ffffff",[1.5,2.3,-2.42],[0,0,0],[.06,1.3,.05]).add(C.b,"#ffffff",[1.5,2.3,-2.42],[0,0,0],[1.5,.06,.05]);let f=i==="h3"?"#4bc8c0":"#ff9a3d";s.add(Se(1.7,.45,2.6,.1),"#fff6e6",[-2.1,.3,-1.2]).add(Se(1.66,.34,1.75,.16),f,[-2.1,.6,-.75]).add(Se(1.2,.3,.6,.14),"#ffffff",[-2.1,.68,-2.05]).add(Se(1.8,1.3,.2,.3),In(f,"#000000",.15),[-2.1,.65,-2.5]),s.add(Se(1.5,.1,.4,.03),"#fff6e6",[-.35,2.45,-2.4]),["#ff6b6b","#ffcf4a","#4aa8ff","#5fbf6a","#c77dff"].forEach((x,b)=>s.add(Se(.13,.5-b%3*.06,.3,.02),x,[-.85+b*.155,2.74-b%3*.03,-2.4])),s.add(C.s,"#ffb13d",[.15,2.66,-2.38],[0,0,0],.17),s.add(C.c,"#ffffff",[2.7,.03,-2.1],[0,0,0],[.28,.06,.28]).add(C.c,"#ffffff",[2.7,.8,-2.1],[0,0,0],[.04,1.6,.04]),r.add(C.tap,"#ffeeb0",[2.7,1.75,-2.1],[0,0,0],[.38,.5,.38]);let u=i==="h3"?["#4b3aa8","#7f6af0","#5ef2d6"]:["#ff9326","#fff1cf","#ffb547"];if([1.45,1.25,.95].forEach((x,b)=>s.add(C.c,u[b],[.3,.03+b*.012,.55],[0,0,0],[x,.03,x])),h(0)&&[["#ff6b8a",0,0],["#ffd34d",.3,.25],["#5ec8ff",-.25,.35]].forEach(([x,b,M])=>{s.add(C.c,"#ffffff",[-2.9+.35+b*.5,1.9+M*.4,.9],[0,0,b*.3],[.008,1.4,.008]).add(C.s,x,[-2.55+b,2.9+M*.6,.9],[0,0,0],[.26,.31,.26])}),h(1)){s.add(C.b,"#ffffff",[-3.01,3.2,1.1],[0,0,0],[.02,.02,2.6]);for(let x=0;x<6;x++)s.add(C.k4,["#ff6b6b","#ffd34d","#4aa8ff","#5fbf6a"][x%4],[-2.99,3,0+x*.44],[Math.PI,0,0],[.02,.4,.2])}if(h(2)&&s.add(new Mi(.95,1.7,6,1,!0),(x,b,M)=>"#fff3da",[-2.1,.85,1.55],[0,.5,0]).add(new Mi(.97,1.72,6,1,!0,0,1.05),"#ff8f6b",[-2.1,.86,1.55],[0,.55,0]).add(C.c,"#b07a4f",[-2.1,1.8,1.55],[0,0,0],[.03,.5,.03]),h(3)&&s.add(Se(.95,.7,.06,.06),"#ffffff",[.2,3.35,-2.5]).add(C.t,"#ff6a2b",[.2,3.1,-2.2],[Math.PI/2,0,0],[.25,.25,.5]).add(C.s,"#ff8a3c",[1.35,.24,-1.7],[0,0,0],.24).add(C.t,"#3a2a2a",[1.35,.24,-1.7],[.4,.6,0],[.236,.236,.1]),h(4)&&s.add(Se(.6,.5,.6,.06),"#ffffff",[.5,.25,-2.1]).add(C.star,"#ffcf3d",[.5,.98,-2.1],[0,.2,0],.45),h(5)){s.add(C.tap,"#e07a4f",[1.95,.28,-2.15],[Math.PI,0,0],[.3,.55,.3]);for(let x=0;x<7;x++){let b=x*.9;s.add(C.s,x%2?"#3fa552":"#57bf63",[1.95+Math.sin(b)*.22,.95+x%3*.14,-2.15+Math.cos(b)*.18],[Math.cos(b)*.5,0,-Math.sin(b)*.6],[.1,.42,.05])}}let d=e.stairs,m=In(d,"#ffffff",.35);for(let x=0;x<7;x++)s.add(Se(.62,.3+0,2.2,.05),x%2?d:m,[3.5+x*.6,-.18-x*.36,.9]).add(C.b,In(d,"#000000",.2),[3.5+x*.6,-.6-x*.36,.9],[0,0,0],[.58,.7,2.1]);s.add(Se(3.2,.5,3.4,.1),d,[8.9,-2.95,.9]);for(let x of[-.25,2.05])for(let b=0;b<4;b++)s.add(C.c,m,[3.4+b*1.35,.35-b*.81,x],[0,0,0],[.05,1,.05]).add(C.sl,"#ffd34d",[3.4+b*1.35,.9-b*.81,x],[0,0,0],.1);let g=new Ee(s.build(),Ti);g.castShadow=g.receiveShadow=!0;let p=new Ee(r.build(),Gf),_=p0(e);return _.position.set(9.6,-2.75,.9),_.rotation.y=-.95,n.add(g,p,_),{scene:n,update:x=>{_.userData.spin.rotation.z=-x*1.1,_.userData.spin.scale.x=1+Math.sin(x*2)*.02},dispose(){g.geometry.dispose(),p.geometry.dispose()}}}function y0(i,t){if(i<3.2)return .02;let e=Math.min(Math.floor((i-3.2)/.6),7);return e>=7?-2.7:-.03-e*.36}function M0(){let i=new Pe;i.add(Se(.95,.5,.65,.07),"#b5713c",[0,.27,0]).add(C.c,"#c98448",[0,.52,0],[0,0,Math.PI/2],[.325,.93,.325]);for(let e of[-.33,0,.33])i.add(Se(.09,.54,.69,.02),"#ffc933",[e,.27,0]).add(C.c,"#ffc933",[e,.52,0],[0,0,Math.PI/2],[.345,.09,.345]);i.add(Se(.2,.22,.1,.04),"#ffe27a",[0,.46,.34]),i.add(C.star,"#ffe14a",[0,1.35,0],[0,0,0],.26);let t=new Ee(i.build(),Ti);return t.castShadow=!0,t}function b0(){let i=new En,t=new Ee(new oi(.85,.09,8,36),new An({color:"#ff3b4e"}));t.rotation.x=Math.PI/2,t.position.y=.1;let e=new Ee(new Mi(.2,.38,4),new An({color:"#ff3b4e"}));return e.rotation.x=Math.PI,e.name="a",i.add(t,e),i}var S0="10.12.2",Eh={},w0=i=>Eh[i]??(Eh[i]=new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.onload=t,n.onerror=()=>{delete Eh[i],n.remove(),e(new Error("script"))},document.head.append(n)})),T0=(i,t)=>Promise.race([i,new Promise((e,n)=>setTimeout(()=>n(new Error("timeout")),t))]),Xf;async function vb(i,t){await T0((async()=>{await w0("../lib/firebase-app-compat.js?"+S0),await w0("../lib/firebase-database-compat.js?"+S0)})(),12e3),Xf??(Xf=firebase.initializeApp(i,"memad"));let e=Xf.database(),n=r=>e.ref(t+"/"+r),s=()=>{};return{set:(r,a)=>n(r).set(a),update:(r,a)=>n(r).update(a),remove:r=>n(r).remove().catch(s),once:r=>n(r).once("value").then(a=>a.val()),child(r,a,o,l){let c=n(r),h=d=>a(d.key,d.val()),f=d=>o(d.key,d.val()),u=d=>l(d.key);return c.on("child_added",h),c.on("child_changed",f),c.on("child_removed",u),()=>{c.off("child_added",h),c.off("child_changed",f),c.off("child_removed",u)}},val(r,a){let o=n(r),l=c=>a(c.val());return o.on("value",l),()=>o.off("value",l)},disc:(r,a)=>{try{n(r).onDisconnect().set(a===void 0?null:a)}catch{}},undisc:r=>{try{n(r).onDisconnect().cancel()}catch{}},conn(r){let a=e.ref(".info/connected"),o=l=>r(!!l.val());return a.on("value",o),()=>a.off("value",o)}}}function yb(i){let t="memad-net",e=()=>{try{return JSON.parse(localStorage.getItem(t)||"{}")}catch{return{}}},n=new Set,s=(c,h)=>h.split("/").reduce((f,u)=>f&&f[u],c),r=c=>i+"/"+c,a=()=>{let c=e();n.forEach(h=>h(c))};addEventListener("storage",c=>{c.key===t&&a()});let o=(c,h)=>{let f=e(),u=r(c).split("/"),d=f,m=[];for(let p of u.slice(0,-1))m.push([d,p]),d=d[p]=d[p]&&typeof d[p]=="object"?d[p]:{};let g=u.at(-1);h==null?delete d[g]:d[g]=h;for(let[p,_]of m.reverse())Object.keys(p[_]).length||delete p[_];localStorage.setItem(t,JSON.stringify(f)),setTimeout(a)},l={};return addEventListener("pagehide",()=>{for(let c in l)o(c,l[c])}),{set:async(c,h)=>o(c,h),update:async(c,h)=>{for(let f in h)o(c+"/"+f,h[f])},remove:async c=>o(c,null),once:async c=>s(e(),r(c))??null,child(c,h,f,u){let d={},m=g=>{let p=s(g,r(c))||{};for(let _ in d)_ in p||u(_);for(let _ in p){let x=JSON.stringify(p[_]);_ in d?d[_]!==x&&f(_,p[_]):h(_,p[_])}d=Object.fromEntries(Object.entries(p).map(([_,x])=>[_,JSON.stringify(x)]))};return n.add(m),m(e()),()=>n.delete(m)},val(c,h){let f,u=d=>{let m=s(d,r(c))??null,g=JSON.stringify(m);g!==f&&(f=g,h(m))};return n.add(u),u(e()),()=>n.delete(u)},disc(c,h){l[c]=h===void 0?null:h},undisc(c){delete l[c]},conn(c){c(!0)}}}async function E0(i,t,e){let n="worlds/"+t,s=e?yb(n):await vb(i,n);return await T0(s.once("players"),9e3),s}var To=i=>/permission[_ ]denied/i.test(i&&i.code+" "+i.message||"");var Ci={0:["👋","היי!",[0,1,2]],1:["😊","מה שלומך?",[27,28,13]],2:["🤝","שנהיה חברים?",[20,26,23]],3:["🎉","איזה כיף שבאת!",[24,26]],4:["🏠","אני בדרך הביתה, ביי!",[5]],5:["🌟","ביי, נתראה!",[5]],10:["🎨","מה הצבע האהוב עליך?",[40,41,42,43,44,45]],11:["🐾","יש לך חיה בבית?",[50,51,52,53,21]],12:["😋","מה הכי טעים?",[60,61,62,63,64]],13:["🎒","איך היה היום?",[29,28,65]],14:["🎮","משחקים משהו?",[20,23,37]],15:["📚","יש שיעורי בית?",[20,21,22]],16:["⚽","מה עושים בהפסקה?",[66,67,68]],17:["🚀","איזה כוח־על הכי שווה?",[70,71,72,73]],20:["👍","כן!",[31,26]],21:["🙅","לא",[26,27]],22:["🤷","אין לי מושג",[30]],23:["⏳","עוד מעט",[26]],24:["🙏","תודה!",[26]],25:["💙","סליחה",[27,26]],26:["💛","בכיף!",[24]],27:["😄","הכול טוב!",[31]],28:["😐","ככה ככה",[74,14]],29:["🥳","היה כיף!",[31]],30:["😂","חחחח",[30]],31:["🤩","וואו!",[24]],32:["😎","איזה עיצוב מגניב!",[24,32]],33:["🥰","איזו חיה חמודה!",[24,33]],34:["🏆","כל הכבוד!",[24]],35:["🏃","בואו אחריי!",[20,23]],36:["🤸","בואו לקפוץ בטרמפולינה!",[20,23]],37:["✋","בואו ל״מ־3 יוצא 1״!",[20,23]],38:["🖐️","בואו ל״מ־4 יוצא 1״!",[20,23]],40:["❤️","אדום",[31]],41:["💙","כחול",[31]],42:["💜","סגול",[31]],43:["💚","ירוק",[31]],44:["🩷","ורוד",[31]],45:["🧡","כתום",[31]],50:["🐶","יש לי כלב",[33,31]],51:["🐱","יש לי חתול",[33,31]],52:["🐹","יש לי חיה קטנה",[33,31]],53:["💭","אין לי, אבל בא לי",[31]],60:["🍕","פיצה",[75]],61:["🍦","גלידה",[75]],62:["🍝","פסטה",[75]],63:["🍉","אבטיח",[75]],64:["🍫","שוקולד",[75]],65:["🥱","קצת משעמם",[14]],66:["⚽","כדור",[75]],67:["🏃","תופסת",[75]],68:["💬","סתם מדברים",[75]],70:["🦅","לעוף",[31,75]],71:["👻","להיות שקוף",[31,75]],72:["⏰","לעצור את הזמן",[31,75]],73:["🐾","לדבר עם חיות",[31,75]],74:["🤗","שולחים לך חיבוק",[24]],75:["✨","גם אצלי!",[31]],80:["✌️","בואו לאבן נייר ומספריים!",[26,20,23]],81:["🔢","בואו לחשבון זריז!",[26,20,23]],82:["🔲","בואו לנקודות וריבועים!",[26,20,23]],83:["🔵","בואו לארבע בשורה!",[26,20,23]],84:["💪","בואו למשיכת חבל!",[26,20,23]],85:["🔍","בואו למצוא את השונה!",[26,20,23]],86:["🎲","בואו לסולמות ומגלשות!",[26,20,23]],87:["🙈","בואו למחבואים!",[26,20,23]],88:["🃏","בואו לזיכרון!",[26,20,23]],90:["🏃","מי בא לתופסת?",[20,23]],91:["💎","מי בא לחפש את המטמון?",[20,23]],89:["♟️","בואו לשחק שחמט!",[26,20,23]],92:["🏆","מי בא לטורניר שחמט?",[20,23]]},Eo={80:"rps",81:"math",82:"dots",83:"four",84:"tug",85:"find",86:"ladder",87:"hide",88:"mem",89:"chess"},A0={h3:[["שלום",[0,1,3,2,5,4]],["בואו",[35,36,89,80,81,82,83,84,85,37,38]],["שאלות",[14,10,11,12,13,15,16,17]],["תשובות",[20,21,23,22,24,26,25,27,28]],["כיף",[30,31,32,33,34,74]]],hadar:[["שלום",[0,1,2,5]],["בואו",[35,36,80,86,87,85,83,88,37,38]],["שאלות",[14,10,11,12]],["תשובות",[20,21,24,26]],["כיף",[30,31,33,74]]]},C0={h3:{name:"ממד ה׳3",who:"של כיתה ה׳3",bots:["נובה","פיקסל","קוסמו","זיגי","טופי","ברק"]},hadar:{name:"ממד גן הדר",who:"של גן הדר",voice:!0,bots:["קלמנטינה","לימונצ׳יק","פומלה","תפוזי","אשכול","ליים"]}},Mb=["זונה","שרמוט","כוס","זין","חרא","מניאק","מטומט","מפגר","בןזונה","טיז","fuck","shit","bitch","sex","סקס","תחת","הומו","נאצי","היטלר"];function Ah(i){i=String(i||"").replace(/[^\u0590-\u05ffA-Za-z׳״'\- ]/g,"").replace(/\s+/g," ").replace(/^[\s-]+|-+\s*$/g,"").trim().slice(0,12);let t=i.toLowerCase().replace(/[^a-zא-ת]/g,"");return Mb.some(e=>t===e||e.length>3&&t.includes(e))?"":i}var bb=["זונה","זונות","שרמוט","כוסאמק","כוסעמק","כוסאמא","זיון","זיונ","חרא","מניאק","מטומט","מפגר","אידיוט","דביל","טמבל","סתומ","מכוער","בןזונה","מזדיין","מזדין","שמנה","נאצי","היטלר","התאבד","תתאבד","להתאבד","פורנו","סקס","קקי","fuck","shit","bitch","porn","sex","idiot","stupid"],Sb=["זין","הומו","תמות","תמותי","תמותו","טיז","מת","ass","kys"],wb=["כוס אמק","כוס אמא","בן זונה","בת זונה","שונא אותך","שונאת אותך","שונאים אותך","לך תמות","לכי תמותי","סתום ת","סתמי ת","תסתום","תסתמי"],Tb={ך:"כ",ם:"מ",ן:"נ",ף:"פ",ץ:"צ"},Ch=i=>i.toLowerCase().replace(/[\u0591-\u05c7]/g,"").replace(/[ךםןףץ]/g,t=>Tb[t]).replace(/(.)\1{2,}/g,"$1"),Eb=bb.map(Ch),Ab=new Set(Sb.filter(i=>i!=="מת").map(Ch)),Cb=wb.map(Ch);function qf(i){let t=String(i||"").replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e\u2066-\u2069<>]/g," ").replace(/\s+/g," ").trim().slice(0,60);if(!t)return{t:"",why:"empty"};if(/\d(?:[\s\-.\/()]*\d){4,}/.test(t)||/@|https?:|www\.|\.(com|co|net|org|il|me)\b/i.test(t))return{t:"",why:"info"};let e=Ch(t),n=e.replace(/[^a-z\u05d0-\u05ea ]/g,""),s=n.split(" ").filter(Boolean),r=s.filter(o=>o.length===1).join(""),a=o=>{for(let l=0;l<3&&l<o.length-1;l++){let c=o.slice(l);if(Eb.some(h=>c.startsWith(h))||Ab.has(c))return!0;if(!"והבלשכמ".includes(o[l]))break}return!1};return s.some(a)||Cb.some(o=>(" "+n).includes(" "+o))||r.length>2&&a(r)?{t:"",why:"bad"}:{t,why:""}}function Yf(i){let t=e=>e.some(n=>i.includes(n));return t(["שחמט","שח מט"])?89:t(["אבן","נייר","מספרי"])?80:t(["חשבון"])?81:t(["ריבוע","נקודות"])?82:t(["ארבע בשורה","4 בשורה"])?83:t(["חבל"])?84:t(["שונה"])?85:t(["סולמות","מגלש"])?86:t(["מחבוא"])?87:t(["זיכרון","זכרון"])?88:t(["טרמפולינ","לקפוץ"])?36:t(["יוצא"])&&t(["4","ארבע"])?38:t(["יוצא"])?37:t(["בוא","תבוא","לבוא","אחרי","אליי","אלי","איתי"])?35:t(["לשחק","משחק"])?14:null}function Rb(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function Ib(i,t,e,n,s){let r={move:i,variations:s};return t&&(r.suffix=t),e&&(r.nag=e),n!==null&&(r.comment=n),r}function Pb(...i){let[t,...e]=i,n=t;for(let s of e)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return t}function Lb(i,t){if(t.marker&&t.marker.comment){let e=t.root;for(;;){let n=e.variations[0];if(!n){e.comment=t.marker.comment;break}e=n}}return{headers:i,root:t.root,result:(t.marker&&t.marker.result)??void 0}}function Db(i,t){function e(){this.constructor=i}e.prototype=t.prototype,i.prototype=new e}function ua(i,t,e,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,ua.prototype),s.expected=t,s.found=e,s.location=n,s.name="SyntaxError",s}Db(ua,Error);function Zf(i,t,e){return e=e||" ",i.length>t?i:(t-=i.length,e+=e.repeat(t),i+e.slice(0,t))}ua.prototype.format=function(i){var t="Error: "+this.message;if(this.location){var e=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){e=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,a=this.location.source+":"+r.line+":"+r.column;if(e){var o=this.location.end,l=Zf("",r.line.toString().length," "),c=e[s.line-1],h=s.line===o.line?o.column:c.length+1,f=h-s.column||1;t+=`
 --> `+a+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+Zf("",s.column-1," ")+Zf("",f,"^")}else t+=`
 at `+a}return t};ua.buildMessage=function(i,t){var e={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var h=c.parts.map(function(f){return Array.isArray(f)?r(f[0])+"-"+r(f[1]):r(f)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function a(c){return e[c.type](c)}function o(c){var h=c.map(a),f,u;if(h.sort(),h.length>0){for(f=1,u=1;f<h.length;f++)h[f-1]!==h[f]&&(h[u]=h[f],u++);h.length=u}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+o(i)+" but "+l(t)+" found."};function Nb(i,t){t=t!==void 0?t:{};var e={},n=t.grammarSource,s={pgn:Sr},r=Sr,a="[",o='"',l="]",c=".",h="O-O-O",f="O-O",u="0-0-0",d="0-0",m="$",g="{",p="}",_=";",x="(",b=")",M="1-0",E="0-1",y="1/2-1/2",v="*",S=/^[a-zA-Z]/,P=/^[^"]/,R=/^[0-9]/,U=/^[.]/,G=/^[a-zA-Z1-8\-=]/,B=/^[+#]/,H=/^[!?]/,X=/^[^}]/,K=/^[^\r\n]/,$=/^[ \t\r\n]/,rt=vn("tag pair"),Z=ge("[",!1),at=ge('"',!1),yt=ge("]",!1),Rt=vn("tag name"),jt=Ye([["a","z"],["A","Z"]],!1,!1),Q=vn("tag value"),wt=Ye(['"'],!0,!1),Lt=vn("move number"),Gt=Ye([["0","9"]],!1,!1),Tt=ge(".",!1),Wt=Ye(["."],!1,!1),Ne=vn("standard algebraic notation"),qt=ge("O-O-O",!1),ce=ge("O-O",!1),Me=ge("0-0-0",!1),st=ge("0-0",!1),gt=Ye([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),dt=Ye(["+","#"],!1,!1),Pt=vn("suffix annotation"),Mt=Ye(["!","?"],!1,!1),ie=vn("NAG"),zt=ge("$",!1),fe=vn("brace comment"),_e=ge("{",!1),we=Ye(["}"],!0,!1),O=ge("}",!1),qe=vn("rest of line comment"),de=ge(";",!1),Le=Ye(["\r",`
`],!0,!1),_t=vn("variation"),Ve=ge("(",!1),Yt=ge(")",!1),Kt=vn("game termination marker"),I=ge("1-0",!1),w=ge("0-1",!1),W=ge("1/2-1/2",!1),lt=ge("*",!1),it=vn("whitespace"),mt=Ye([" ","	","\r",`
`],!1,!1),bt=function(A,N){return Lb(A,N)},tt=function(A){return Object.fromEntries(A)},et=function(A,N){return[A,N]},xt=function(A,N){return{root:A,marker:N}},Dt=function(A,N){return Pb(Rb(A),...N.flat())},L=function(A,N,z,J,nt){return Ib(A,N,z,J,nt)},j=function(A){return A},ct=function(A){return A.replace(/[\r\n]+/g," ")},ft=function(A){return A.trim()},St=function(A){return A},Et=function(A,N){return{result:A,comment:N}},k=t.peg$currPos|0,ot=[{line:1,column:1}],Zt=k,Nt=t.peg$maxFailExpected||[],q=t.peg$silentFails|0,se;if(t.startRule){if(!(t.startRule in s))throw new Error(`Can't start parsing from rule "`+t.startRule+'".');r=s[t.startRule]}function ge(A,N){return{type:"literal",text:A,ignoreCase:N}}function Ye(A,N,z){return{type:"class",parts:A,inverted:N,ignoreCase:z}}function nl(){return{type:"end"}}function vn(A){return{type:"other",description:A}}function il(A){var N=ot[A],z;if(N)return N;if(A>=ot.length)z=ot.length-1;else for(z=A;!ot[--z];);for(N=ot[z],N={line:N.line,column:N.column};z<A;)i.charCodeAt(z)===10?(N.line++,N.column=1):N.column++,z++;return ot[A]=N,N}function Sa(A,N,z){var J=il(A),nt=il(N),vt={source:n,start:{offset:A,line:J.line,column:J.column},end:{offset:N,line:nt.line,column:nt.column}};return vt}function Ht(A){k<Zt||(k>Zt&&(Zt=k,Nt=[]),Nt.push(A))}function ji(A,N,z){return new ua(ua.buildMessage(A,N),A,N,z)}function Sr(){var A,N,z;return A=k,N=sl(),z=al(),A=bt(N,z),A}function sl(){var A,N,z;for(A=k,N=[],z=wa();z!==e;)N.push(z),z=wa();return z=V(),A=tt(N),A}function wa(){var A,N,z,J,nt,vt,$t;return q++,A=k,V(),i.charCodeAt(k)===91?(N=a,k++):(N=e,q===0&&Ht(Z)),N!==e?(V(),z=wr(),z!==e?(V(),i.charCodeAt(k)===34?(J=o,k++):(J=e,q===0&&Ht(at)),J!==e?(nt=rl(),i.charCodeAt(k)===34?(vt=o,k++):(vt=e,q===0&&Ht(at)),vt!==e?(V(),i.charCodeAt(k)===93?($t=l,k++):($t=e,q===0&&Ht(yt)),$t!==e?A=et(z,nt):(k=A,A=e)):(k=A,A=e)):(k=A,A=e)):(k=A,A=e)):(k=A,A=e),q--,A===e&&q===0&&Ht(rt),A}function wr(){var A,N,z;if(q++,A=k,N=[],z=i.charAt(k),S.test(z)?k++:(z=e,q===0&&Ht(jt)),z!==e)for(;z!==e;)N.push(z),z=i.charAt(k),S.test(z)?k++:(z=e,q===0&&Ht(jt));else N=e;return N!==e?A=i.substring(A,k):A=N,q--,A===e&&(N=e,q===0&&Ht(Rt)),A}function rl(){var A,N,z;for(q++,A=k,N=[],z=i.charAt(k),P.test(z)?k++:(z=e,q===0&&Ht(wt));z!==e;)N.push(z),z=i.charAt(k),P.test(z)?k++:(z=e,q===0&&Ht(wt));return A=i.substring(A,k),q--,N=e,q===0&&Ht(Q),A}function al(){var A,N,z;return A=k,N=ps(),V(),z=Y(),z===e&&(z=null),V(),A=xt(N,z),A}function ps(){var A,N,z,J;for(A=k,N=Ta(),N===e&&(N=null),z=[],J=ol();J!==e;)z.push(J),J=ol();return A=Dt(N,z),A}function ol(){var A,N,z,J,nt,vt,$t,he;if(A=k,V(),ll(),V(),N=cl(),N!==e){for(z=iu(),z===e&&(z=null),J=[],nt=hl();nt!==e;)J.push(nt),nt=hl();for(nt=V(),vt=Ta(),vt===e&&(vt=null),$t=[],he=F();he!==e;)$t.push(he),he=F();A=L(N,z,J,vt,$t)}else k=A,A=e;return A}function ll(){var A,N,z,J,nt,vt;for(q++,A=k,N=[],z=i.charAt(k),R.test(z)?k++:(z=e,q===0&&Ht(Gt));z!==e;)N.push(z),z=i.charAt(k),R.test(z)?k++:(z=e,q===0&&Ht(Gt));if(i.charCodeAt(k)===46?(z=c,k++):(z=e,q===0&&Ht(Tt)),z!==e){for(J=V(),nt=[],vt=i.charAt(k),U.test(vt)?k++:(vt=e,q===0&&Ht(Wt));vt!==e;)nt.push(vt),vt=i.charAt(k),U.test(vt)?k++:(vt=e,q===0&&Ht(Wt));N=[N,z,J,nt],A=N}else k=A,A=e;return q--,A===e&&(N=e,q===0&&Ht(Lt)),A}function cl(){var A,N,z,J,nt,vt;if(q++,A=k,N=k,i.substr(k,5)===h?(z=h,k+=5):(z=e,q===0&&Ht(qt)),z===e&&(i.substr(k,3)===f?(z=f,k+=3):(z=e,q===0&&Ht(ce)),z===e&&(i.substr(k,5)===u?(z=u,k+=5):(z=e,q===0&&Ht(Me)),z===e&&(i.substr(k,3)===d?(z=d,k+=3):(z=e,q===0&&Ht(st)),z===e))))if(z=k,J=i.charAt(k),S.test(J)?k++:(J=e,q===0&&Ht(jt)),J!==e){if(nt=[],vt=i.charAt(k),G.test(vt)?k++:(vt=e,q===0&&Ht(gt)),vt!==e)for(;vt!==e;)nt.push(vt),vt=i.charAt(k),G.test(vt)?k++:(vt=e,q===0&&Ht(gt));else nt=e;nt!==e?(J=[J,nt],z=J):(k=z,z=e)}else k=z,z=e;return z!==e?(J=i.charAt(k),B.test(J)?k++:(J=e,q===0&&Ht(dt)),J===e&&(J=null),z=[z,J],N=z):(k=N,N=e),N!==e?A=i.substring(A,k):A=N,q--,A===e&&(N=e,q===0&&Ht(Ne)),A}function iu(){var A,N,z;for(q++,A=k,N=[],z=i.charAt(k),H.test(z)?k++:(z=e,q===0&&Ht(Mt));z!==e;)N.push(z),N.length>=2?z=e:(z=i.charAt(k),H.test(z)?k++:(z=e,q===0&&Ht(Mt)));return N.length<1?(k=A,A=e):A=N,q--,A===e&&(N=e,q===0&&Ht(Pt)),A}function hl(){var A,N,z,J,nt;if(q++,A=k,V(),i.charCodeAt(k)===36?(N=m,k++):(N=e,q===0&&Ht(zt)),N!==e){if(z=k,J=[],nt=i.charAt(k),R.test(nt)?k++:(nt=e,q===0&&Ht(Gt)),nt!==e)for(;nt!==e;)J.push(nt),nt=i.charAt(k),R.test(nt)?k++:(nt=e,q===0&&Ht(Gt));else J=e;J!==e?z=i.substring(z,k):z=J,z!==e?A=j(z):(k=A,A=e)}else k=A,A=e;return q--,A===e&&q===0&&Ht(ie),A}function Ta(){var A;return A=ul(),A===e&&(A=T()),A}function ul(){var A,N,z,J,nt;if(q++,A=k,i.charCodeAt(k)===123?(N=g,k++):(N=e,q===0&&Ht(_e)),N!==e){for(z=k,J=[],nt=i.charAt(k),X.test(nt)?k++:(nt=e,q===0&&Ht(we));nt!==e;)J.push(nt),nt=i.charAt(k),X.test(nt)?k++:(nt=e,q===0&&Ht(we));z=i.substring(z,k),i.charCodeAt(k)===125?(J=p,k++):(J=e,q===0&&Ht(O)),J!==e?A=ct(z):(k=A,A=e)}else k=A,A=e;return q--,A===e&&(N=e,q===0&&Ht(fe)),A}function T(){var A,N,z,J,nt;if(q++,A=k,i.charCodeAt(k)===59?(N=_,k++):(N=e,q===0&&Ht(de)),N!==e){for(z=k,J=[],nt=i.charAt(k),K.test(nt)?k++:(nt=e,q===0&&Ht(Le));nt!==e;)J.push(nt),nt=i.charAt(k),K.test(nt)?k++:(nt=e,q===0&&Ht(Le));z=i.substring(z,k),A=ft(z)}else k=A,A=e;return q--,A===e&&(N=e,q===0&&Ht(qe)),A}function F(){var A,N,z,J;return q++,A=k,V(),i.charCodeAt(k)===40?(N=x,k++):(N=e,q===0&&Ht(Ve)),N!==e?(z=ps(),z!==e?(V(),i.charCodeAt(k)===41?(J=b,k++):(J=e,q===0&&Ht(Yt)),J!==e?A=St(z):(k=A,A=e)):(k=A,A=e)):(k=A,A=e),q--,A===e&&q===0&&Ht(_t),A}function Y(){var A,N,z;return q++,A=k,i.substr(k,3)===M?(N=M,k+=3):(N=e,q===0&&Ht(I)),N===e&&(i.substr(k,3)===E?(N=E,k+=3):(N=e,q===0&&Ht(w)),N===e&&(i.substr(k,7)===y?(N=y,k+=7):(N=e,q===0&&Ht(W)),N===e&&(i.charCodeAt(k)===42?(N=v,k++):(N=e,q===0&&Ht(lt))))),N!==e?(V(),z=Ta(),z===e&&(z=null),A=Et(N,z)):(k=A,A=e),q--,A===e&&(N=e,q===0&&Ht(Kt)),A}function V(){var A,N;for(q++,A=[],N=i.charAt(k),$.test(N)?k++:(N=e,q===0&&Ht(mt));N!==e;)A.push(N),N=i.charAt(k),$.test(N)?k++:(N=e,q===0&&Ht(mt));return q--,N=e,q===0&&Ht(it),A}if(se=r(),t.peg$library)return{peg$result:se,peg$currPos:k,peg$FAILED:e,peg$maxFailExpected:Nt,peg$maxFailPos:Zt};if(se!==e&&k===i.length)return se;throw se!==e&&k<i.length&&Ht(nl()),ji(Nt,Zt<i.length?i.charAt(Zt):null,Zt<i.length?Sa(Zt,Zt+1):Sa(Zt,Zt))}var Ih=0xffffffffffffffffn;function Jf(i,t){return(i<<t|i>>64n-t)&0xffffffffffffffffn}function R0(i,t){return i*t&Ih}function Ub(i){return function(){let t=BigInt(i&Ih),e=BigInt(i>>64n&Ih),n=R0(Jf(R0(t,5n),7n),9n);return e^=t,t=(Jf(t,24n)^e^e<<16n)&Ih,e=Jf(e,37n),i=e<<64n|t,n}}var Dh=Ub(0xa187eb39cdcaed8f31c4b365b102e01en),Fb=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Dh()))),Ob=Array.from({length:8},()=>Dh()),Bb=Array.from({length:16},()=>Dh()),jf=Dh(),Pn="w",Qn="b",rn="p",nd="n",Ph="b",Co="r",Ds="q",cn="k",Kf="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",ha=class{constructor(t,e){He(this,"color");He(this,"from");He(this,"to");He(this,"piece");He(this,"captured");He(this,"promotion");He(this,"flags");He(this,"san");He(this,"lan");He(this,"before");He(this,"after");let{color:n,piece:s,from:r,to:a,flags:o,captured:l,promotion:c}=e,h=dn(r),f=dn(a);this.color=n,this.piece=s,this.from=h,this.to=f,this.san=t._moveToSan(e,t._moves({legal:!0})),this.lan=h+f,this.before=t.fen(),t._makeMove(e),this.after=t.fen(),t._undoMove(),this.flags="";for(let u in ae)ae[u]&o&&(this.flags+=fr[u]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(fr.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(fr.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(fr.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(fr.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(fr.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(fr.BIG_PAWN)>-1}},_n=-1,fr={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var ae={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},id={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},zb={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},kb={...id,...zb},ee={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Qf={b:[16,32,17,15],w:[-16,-32,-17,-15]},I0={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Gb=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],Vb=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],Hb={p:1,n:2,b:4,r:8,q:16,k:32},Wb="pnbrqkPNBRQK",P0=[nd,Ph,Co,Ds],$b=7,Xb=6,qb=1,Yb=0,Rh={[cn]:ae.KSIDE_CASTLE,[Ds]:ae.QSIDE_CASTLE},Ps={w:[{square:ee.a1,flag:ae.QSIDE_CASTLE},{square:ee.h1,flag:ae.KSIDE_CASTLE}],b:[{square:ee.a8,flag:ae.QSIDE_CASTLE},{square:ee.h8,flag:ae.KSIDE_CASTLE}]},Zb={b:qb,w:Xb},td="--";function dr(i){return i>>4}function Ro(i){return i&15}function D0(i){return"0123456789".indexOf(i)!==-1}function dn(i){let t=Ro(i),e=dr(i);return"abcdefgh".substring(t,t+1)+"87654321".substring(e,e+1)}function Ao(i){return i===Pn?Qn:Pn}function Jb(i){let t=i.split(/\s+/);if(t.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let e=parseInt(t[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(t[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(t[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(t[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(t[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=t[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<s.length;a++){let o=0,l=!1;for(let c=0;c<s[a].length;c++)if(D0(s[a][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};o+=parseInt(s[a][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[a][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};o+=1,l=!1}if(o!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(t[3][1]=="3"&&t[1]=="w"||t[3][1]=="6"&&t[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:a,regex:o}of r){if(!o.test(t[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((t[0].match(o)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(s[0]+s[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function jb(i,t){let e=i.from,n=i.to,s=i.piece,r=0,a=0,o=0;for(let l=0,c=t.length;l<c;l++){let h=t[l].from,f=t[l].to,u=t[l].piece;s===u&&e!==h&&n===f&&(r++,dr(e)===dr(h)&&a++,Ro(e)===Ro(h)&&o++)}return r>0?a>0&&o>0?dn(e):o>0?dn(e).charAt(1):dn(e).charAt(0):""}function Ls(i,t,e,n,s,r=void 0,a=ae.NORMAL){let o=dr(n);if(s===rn&&(o===$b||o===Yb))for(let l=0;l<P0.length;l++){let c=P0[l];i.push({color:t,from:e,to:n,piece:s,captured:r,promotion:c,flags:a|ae.PROMOTION})}else i.push({color:t,from:e,to:n,piece:s,captured:r,flags:a})}function L0(i){let t=i.charAt(0);return t>="a"&&t<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:rn:(t=t.toLowerCase(),t==="o"?cn:t)}function ed(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Lh=class{constructor(t=Kf,{skipValidation:e=!1}={}){He(this,"_board",new Array(128));He(this,"_turn",Pn);He(this,"_header",{});He(this,"_kings",{w:_n,b:_n});He(this,"_epSquare",-1);He(this,"_halfMoves",0);He(this,"_moveNumber",0);He(this,"_history",[]);He(this,"_comments",{});He(this,"_castling",{w:0,b:0});He(this,"_hash",0n);He(this,"_positionCount",new Map);this.load(t,{skipValidation:e})}clear({preserveHeaders:t=!1}={}){this._board=new Array(128),this._kings={w:_n,b:_n},this._turn=Pn,this._castling={w:0,b:0},this._epSquare=_n,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=t?this._header:{...kb},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(t,{skipValidation:e=!1,preserveHeaders:n=!1}={}){let s=t.split(/\s+/);if(s.length>=2&&s.length<6){let o=["-","-","0","1"];t=s.concat(o.slice(-(6-s.length))).join(" ")}if(s=t.split(/\s+/),!e){let{ok:o,error:l}=Jb(t);if(!o)throw new Error(l)}let r=s[0],a=0;this.clear({preserveHeaders:n});for(let o=0;o<r.length;o++){let l=r.charAt(o);if(l==="/")a+=8;else if(D0(l))a+=parseInt(l,10);else{let c=l<"a"?Pn:Qn;this._put({type:l.toLowerCase(),color:c},dn(a)),a++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=ae.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=ae.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=ae.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=ae.QSIDE_CASTLE),this._epSquare=s[3]==="-"?_n:ee[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(t),this._incPositionCount()}fen({forceEnpassantSquare:t=!1}={}){let e=0,n="";for(let a=ee.a8;a<=ee.h1;a++){if(this._board[a]){e>0&&(n+=e,e=0);let{color:o,type:l}=this._board[a];n+=o===Pn?l.toUpperCase():l.toLowerCase()}else e++;a+1&136&&(e>0&&(n+=e),a!==ee.h1&&(n+="/"),e=0,a+=8)}let s="";this._castling[Pn]&ae.KSIDE_CASTLE&&(s+="K"),this._castling[Pn]&ae.QSIDE_CASTLE&&(s+="Q"),this._castling[Qn]&ae.KSIDE_CASTLE&&(s+="k"),this._castling[Qn]&ae.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==_n)if(t)r=dn(this._epSquare);else{let a=this._epSquare+(this._turn===Pn?16:-16),o=[a+1,a-1];for(let l of o){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===rn){this._makeMove({color:c,from:l,to:this._epSquare,piece:rn,captured:rn,flags:ae.EP_CAPTURE});let h=!this._isKingAttacked(c);if(this._undoMove(),h){r=dn(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(t){if(!this._board[t])return 0n;let{color:e,type:n}=this._board[t],s={w:0,b:1}[e],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return Fb[s][r][t]}_epKey(){return this._epSquare===_n?0n:Ob[this._epSquare&7]}_castlingKey(){let t=this._castling.w>>5|this._castling.b>>3;return Bb[t]}_computeHash(){let t=0n;for(let e=ee.a8;e<=ee.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(t^=this._pieceKey(e))}return t^=this._epKey(),t^=this._castlingKey(),this._turn==="b"&&(t^=jf),t}_updateSetup(t){this._history.length>0||(t!==Kf?(this._header.SetUp="1",this._header.FEN=t):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Kf)}get(t){return this._board[ee[t]]}findPiece(t){let e=[];for(let n=ee.a8;n<=ee.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==t.color||this._board[n].color===t.color&&this._board[n].type===t.type&&e.push(dn(n))}return e}put({type:t,color:e},n){return this._put({type:t,color:e},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(t,e){this._hash^=this._pieceKey(t),this._board[t]=e,this._hash^=this._pieceKey(t)}_put({type:t,color:e},n){if(Wb.indexOf(t.toLowerCase())===-1||!(n in ee))return!1;let s=ee[n];if(t==cn&&!(this._kings[e]==_n||this._kings[e]==s))return!1;let r=this._board[s];return r&&r.type===cn&&(this._kings[r.color]=_n),this._set(s,{type:t,color:e}),t===cn&&(this._kings[e]=s),!0}_clear(t){this._hash^=this._pieceKey(t),delete this._board[t]}remove(t){let e=this.get(t);return this._clear(ee[t]),e&&e.type===cn&&(this._kings[e.color]=_n),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();let t=this._board[ee.e1]?.type===cn&&this._board[ee.e1]?.color===Pn,e=this._board[ee.e8]?.type===cn&&this._board[ee.e8]?.color===Qn;(!t||this._board[ee.a1]?.type!==Co||this._board[ee.a1]?.color!==Pn)&&(this._castling.w&=-65),(!t||this._board[ee.h1]?.type!==Co||this._board[ee.h1]?.color!==Pn)&&(this._castling.w&=-33),(!e||this._board[ee.a8]?.type!==Co||this._board[ee.a8]?.color!==Qn)&&(this._castling.b&=-65),(!e||this._board[ee.h8]?.type!==Co||this._board[ee.h8]?.color!==Qn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===_n)return;let t=this._epSquare+(this._turn===Pn?-16:16),e=this._epSquare+(this._turn===Pn?16:-16),n=[e+1,e-1];if(this._board[t]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==Ao(this._turn)||this._board[e]?.type!==rn){this._hash^=this._epKey(),this._epSquare=_n;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===rn;n.some(s)||(this._hash^=this._epKey(),this._epSquare=_n)}_attacked(t,e,n){let s=[];for(let r=ee.a8;r<=ee.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==t)continue;let a=this._board[r],o=r-e;if(o===0)continue;let l=o+119;if(Gb[l]&Hb[a.type]){if(a.type===rn){if(o>0&&a.color===Pn||o<=0&&a.color===Qn)if(n)s.push(dn(r));else return!0;continue}if(a.type==="n"||a.type==="k")if(n){s.push(dn(r));continue}else return!0;let c=Vb[l],h=r+c,f=!1;for(;h!==e;){if(this._board[h]!=null){f=!0;break}h+=c}if(!f)if(n){s.push(dn(r));continue}else return!0}}return n?s:!1}attackers(t,e){return e?this._attacked(e,ee[t],!0):this._attacked(this._turn,ee[t],!0)}_isKingAttacked(t){let e=this._kings[t];return e===-1?!1:this._attacked(Ao(t),e)}hash(){return this._hash.toString(16)}isAttacked(t,e){return this._attacked(e,ee[t])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let t={b:0,n:0,r:0,q:0,k:0,p:0},e=[],n=0,s=0;for(let r=ee.a8;r<=ee.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let a=this._board[r];a&&(t[a.type]=a.type in t?t[a.type]+1:1,a.type===Ph&&e.push(s),n++)}if(n===2)return!0;if(n===3&&(t[Ph]===1||t[nd]===1))return!0;if(n===t[Ph]+2){let r=0,a=e.length;for(let o=0;o<a;o++)r+=e[o];if(r===0||r===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:t=!1,square:e=void 0,piece:n=void 0}={}){let s=this._moves({square:e,piece:n});return t?s.map(r=>new ha(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:t=!0,piece:e=void 0,square:n=void 0}={}){let s=n?n.toLowerCase():void 0,r=e?.toLowerCase(),a=[],o=this._turn,l=Ao(o),c=ee.a8,h=ee.h1,f=!1;if(s)if(s in ee)c=h=ee[s],f=!0;else return[];for(let d=c;d<=h;d++){if(d&136){d+=7;continue}if(!this._board[d]||this._board[d].color===l)continue;let{type:m}=this._board[d],g;if(m===rn){if(r&&r!==m)continue;g=d+Qf[o][0],this._board[g]||(Ls(a,o,d,g,rn),g=d+Qf[o][1],Zb[o]===dr(d)&&!this._board[g]&&Ls(a,o,d,g,rn,void 0,ae.BIG_PAWN));for(let p=2;p<4;p++)g=d+Qf[o][p],!(g&136)&&(this._board[g]?.color===l?Ls(a,o,d,g,rn,this._board[g].type,ae.CAPTURE):g===this._epSquare&&Ls(a,o,d,g,rn,rn,ae.EP_CAPTURE))}else{if(r&&r!==m)continue;for(let p=0,_=I0[m].length;p<_;p++){let x=I0[m][p];for(g=d;g+=x,!(g&136);){if(!this._board[g])Ls(a,o,d,g,m);else{if(this._board[g].color===o)break;Ls(a,o,d,g,m,this._board[g].type,ae.CAPTURE);break}if(m===nd||m===cn)break}}}}if((r===void 0||r===cn)&&(!f||h===this._kings[o])){if(this._castling[o]&ae.KSIDE_CASTLE){let d=this._kings[o],m=d+2;!this._board[d+1]&&!this._board[m]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,d+1)&&!this._attacked(l,m)&&Ls(a,o,this._kings[o],m,cn,void 0,ae.KSIDE_CASTLE)}if(this._castling[o]&ae.QSIDE_CASTLE){let d=this._kings[o],m=d-2;!this._board[d-1]&&!this._board[d-2]&&!this._board[d-3]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,d-1)&&!this._attacked(l,m)&&Ls(a,o,this._kings[o],m,cn,void 0,ae.QSIDE_CASTLE)}}if(!t||this._kings[o]===-1)return a;let u=[];for(let d=0,m=a.length;d<m;d++)this._makeMove(a[d]),this._isKingAttacked(o)||u.push(a[d]),this._undoMove();return u}move(t,{strict:e=!1}={}){let n=null;if(typeof t=="string")n=this._moveFromSan(t,e);else if(t===null)n=this._moveFromSan(td,e);else if(typeof t=="object"){let r=this._moves();for(let a=0,o=r.length;a<o;a++)if(t.from===dn(r[a].from)&&t.to===dn(r[a].to)&&(!("promotion"in r[a])||t.promotion===r[a].promotion)){n=r[a];break}}if(!n)throw typeof t=="string"?new Error(`Invalid move: ${t}`):new Error(`Invalid move: ${JSON.stringify(t)}`);if(this.isCheck()&&n.flags&ae.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new ha(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(t){this._history.push({move:t,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(t,e){this._hash^=this._pieceKey(t),this._board[e]=this._board[t],delete this._board[t],this._hash^=this._pieceKey(e)}_makeMove(t){let e=this._turn,n=Ao(e);if(this._push(t),t.flags&ae.NULL_MOVE){e===Qn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=_n;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),t.captured&&(this._hash^=this._pieceKey(t.to)),this._movePiece(t.from,t.to),t.flags&ae.EP_CAPTURE&&(this._turn===Qn?this._clear(t.to-16):this._clear(t.to+16)),t.promotion&&(this._clear(t.to),this._set(t.to,{type:t.promotion,color:e})),this._board[t.to].type===cn){if(this._kings[e]=t.to,t.flags&ae.KSIDE_CASTLE){let s=t.to-1,r=t.to+1;this._movePiece(r,s)}else if(t.flags&ae.QSIDE_CASTLE){let s=t.to+1,r=t.to-2;this._movePiece(r,s)}this._castling[e]=0}if(this._castling[e]){for(let s=0,r=Ps[e].length;s<r;s++)if(t.from===Ps[e][s].square&&this._castling[e]&Ps[e][s].flag){this._castling[e]^=Ps[e][s].flag;break}}if(this._castling[n]){for(let s=0,r=Ps[n].length;s<r;s++)if(t.to===Ps[n][s].square&&this._castling[n]&Ps[n][s].flag){this._castling[n]^=Ps[n][s].flag;break}}if(this._hash^=this._castlingKey(),t.flags&ae.BIG_PAWN){let s;e===Qn?s=t.to-16:s=t.to+16,!(t.to-1&136)&&this._board[t.to-1]?.type===rn&&this._board[t.to-1]?.color===n||!(t.to+1&136)&&this._board[t.to+1]?.type===rn&&this._board[t.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=_n}else this._epSquare=_n;t.piece===rn?this._halfMoves=0:t.flags&(ae.CAPTURE|ae.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===Qn&&this._moveNumber++,this._turn=n,this._hash^=jf}undo(){let t=this._hash,e=this._undoMove();if(e){let n=new ha(this,e);return this._decPositionCount(t),n}return null}_undoMove(){let t=this._history.pop();if(t===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let e=t.move;this._kings=t.kings,this._turn=t.turn,this._castling=t.castling,this._epSquare=t.epSquare,this._halfMoves=t.halfMoves,this._moveNumber=t.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=jf;let n=this._turn,s=Ao(n);if(e.flags&ae.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:n})),e.captured)if(e.flags&ae.EP_CAPTURE){let r;n===Qn?r=e.to-16:r=e.to+16,this._set(r,{type:rn,color:s})}else this._set(e.to,{type:e.captured,color:s});if(e.flags&(ae.KSIDE_CASTLE|ae.QSIDE_CASTLE)){let r,a;e.flags&ae.KSIDE_CASTLE?(r=e.to+1,a=e.to-1):(r=e.to-2,a=e.to+1),this._movePiece(a,r)}return e}pgn({newline:t=`
`,maxWidth:e=0}={}){let n=[],s=!1;for(let u in this._header)this._header[u]&&n.push(`[${u} "${this._header[u]}"]`+t),s=!0;s&&this._history.length&&n.push(t);let r=u=>{let d=this._comments[this.fen()];if(typeof d<"u"){let m=u.length>0?" ":"";u=`${u}${m}{${d}}`}return u},a=[];for(;this._history.length>0;)a.push(this._undoMove());let o=[],l="";for(a.length===0&&o.push(r(""));a.length>0;){l=r(l);let u=a.pop();if(!u)break;if(!this._history.length&&u.color==="b"){let d=`${this._moveNumber}. ...`;l=l?`${l} ${d}`:d}else u.color==="w"&&(l.length&&o.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(u,this._moves({legal:!0})),this._makeMove(u)}if(l.length&&o.push(r(l)),o.push(this._header.Result||"*"),e===0)return n.join("")+o.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(u,d){for(let m of d.split(" "))if(m){if(u+m.length>e){for(;c();)u--;n.push(t),u=0}n.push(m),u+=m.length,n.push(" "),u++}return c()&&u--,u},f=0;for(let u=0;u<o.length;u++){if(f+o[u].length>e&&o[u].includes("{")){f=h(f,o[u]);continue}f+o[u].length>e&&u!==0?(n[n.length-1]===" "&&n.pop(),n.push(t),f=0):u!==0&&(n.push(" "),f++),n.push(o[u]),f+=o[u].length}return n.join("")}header(...t){for(let e=0;e<t.length;e+=2)typeof t[e]=="string"&&typeof t[e+1]=="string"&&(this._header[t[e]]=t[e+1]);return this._header}setHeader(t,e){return this._header[t]=e??id[t]??null,this.getHeaders()}removeHeader(t){return t in this._header?(this._header[t]=id[t]||null,!0):!1}getHeaders(){let t={};for(let[e,n]of Object.entries(this._header))n!==null&&(t[e]=n);return t}loadPgn(t,{strict:e=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(t=t.replace(new RegExp(n,"g"),`
`));let s=Nb(t);this.reset();let r=s.headers,a="";for(let c in r)c.toLowerCase()==="fen"&&(a=r[c]),this.header(c,r[c]);if(!e)a&&this.load(a,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let o=s.root;for(;o;){if(o.move){let c=this._moveFromSan(o.move,e);if(c==null)throw new Error(`Invalid move in PGN: ${o.move}`);this._makeMove(c),this._incPositionCount()}o.comment!==void 0&&(this._comments[this.fen()]=o.comment),o=o.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(t,e){let n="";if(t.flags&ae.KSIDE_CASTLE)n="O-O";else if(t.flags&ae.QSIDE_CASTLE)n="O-O-O";else{if(t.flags&ae.NULL_MOVE)return td;if(t.piece!==rn){let s=jb(t,e);n+=t.piece.toUpperCase()+s}t.flags&(ae.CAPTURE|ae.EP_CAPTURE)&&(t.piece===rn&&(n+=dn(t.from)[0]),n+="x"),n+=dn(t.to),t.promotion&&(n+="="+t.promotion.toUpperCase())}return this._makeMove(t),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(t,e=!1){let n=ed(t);if(e||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==td)return{color:this._turn,from:0,to:0,piece:"k",flags:ae.NULL_MOVE};let s=L0(n),r=this._moves({legal:!0,piece:s});for(let u=0,d=r.length;u<d;u++)if(n===ed(this._moveToSan(r[u],r)))return r[u];if(e)return null;let a,o,l,c,h,f=!1;if(o=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),o?(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(f=!0)):(o=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),o&&(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(f=!0))),s=L0(n),r=this._moves({legal:!0,piece:a||s}),!c)return null;for(let u=0,d=r.length;u<d;u++)if(l){if((!a||a.toLowerCase()==r[u].piece)&&ee[l]==r[u].from&&ee[c]==r[u].to&&(!h||h.toLowerCase()==r[u].promotion))return r[u];if(f){let m=dn(r[u].from);if((!a||a.toLowerCase()==r[u].piece)&&ee[c]==r[u].to&&(l==m[0]||l==m[1])&&(!h||h.toLowerCase()==r[u].promotion))return r[u]}}else if(n===ed(this._moveToSan(r[u],r)).replace("x",""))return r[u];return null}ascii(){let t=`   +------------------------+
`;for(let e=ee.a8;e<=ee.h1;e++){if(Ro(e)===0&&(t+=" "+"87654321"[dr(e)]+" |"),this._board[e]){let n=this._board[e].type,r=this._board[e].color===Pn?n.toUpperCase():n.toLowerCase();t+=" "+r+" "}else t+=" . ";e+1&136&&(t+=`|
`,e+=8)}return t+=`   +------------------------+
`,t+="     a  b  c  d  e  f  g  h",t}perft(t){let e=this._moves({legal:!1}),n=0,s=this._turn;for(let r=0,a=e.length;r<a;r++)this._makeMove(e[r]),this._isKingAttacked(s)||(t-1>0?n+=this.perft(t-1):n++),this._undoMove();return n}setTurn(t){return this._turn==t?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let t=[],e=[];for(let n=ee.a8;n<=ee.h1;n++)this._board[n]==null?e.push(null):e.push({square:dn(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(t.push(e),e=[],n+=8);return t}squareColor(t){if(t in ee){let e=ee[t];return(dr(e)+Ro(e))%2===0?"light":"dark"}return null}history({verbose:t=!1}={}){let e=[],n=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){let s=e.pop();if(!s)break;t?n.push(new ha(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(t){return this._positionCount.get(t)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(t){let e=this._positionCount.get(t)??0;e===1?this._positionCount.delete(t):this._positionCount.set(t,e-1)}_pruneComments(){let t=[],e={},n=s=>{s in this._comments&&(e[s]=this._comments[s])};for(;this._history.length>0;)t.push(this._undoMove());for(n(this.fen());;){let s=t.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(t){this._comments[this.fen()]=t.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let t=this._comments[this.fen()];return delete this._comments[this.fen()],t}getComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>({fen:t,comment:this._comments[t]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(t=>{let e=this._comments[t];return delete this._comments[t],{fen:t,comment:e}})}setCastlingRights(t,e){for(let s of[cn,Ds])e[s]!==void 0&&(e[s]?this._castling[t]|=Rh[s]:this._castling[t]&=~Rh[s]);this._updateCastlingRights();let n=this.getCastlingRights(t);return(e[cn]===void 0||e[cn]===n[cn])&&(e[Ds]===void 0||e[Ds]===n[Ds])}getCastlingRights(t){return{[cn]:(this._castling[t]&Rh[cn])!==0,[Ds]:(this._castling[t]&Rh[Ds])!==0}}moveNumber(){return this._moveNumber}};var U0="abcdefgh",Po=i=>U0[i%8]+(8-(i>>3)),fa=i=>U0.indexOf(i[0])+8*(8-+i[1]),Io={p:1,n:3,b:3.1,r:5,q:9,k:0},Kb={p:'<circle cx="22.5" cy="14" r="6"/><path d="M14 37h17c0-8-5-9-5.5-17h-6C19 28 14 29 14 37z"/>',r:'<path d="M12 37h21v-4h-2.5V19H34V9h-5v4h-4V9h-5v4h-4V9h-5v10h3.5v14H12z"/>',n:'<path d="M13 37h20c1.5-12-1-22-10-27l-1-4-4 4c-5 4-8 9-9 14l3 4 5-3 4-1c-2 5-8 7-8 13z"/><circle cx="18" cy="16" r="1.8" class="e"/>',b:'<circle cx="22.5" cy="7.5" r="3"/><path d="M22.5 10.5c-8 6-10 13-4.5 20h9c5.5-7 3.5-14-4.5-20zM12.5 37h20l-3-5.5h-14z"/><path d="M22.5 17v7M19 20.5h7" class="l"/>',q:'<path d="M11 37h23l4-22-7.5 8L27 10l-4.5 12L18 10l-3.5 13L7 15z"/><circle cx="7" cy="13" r="2.5"/><circle cx="18" cy="8.5" r="2.5"/><circle cx="27" cy="8.5" r="2.5"/><circle cx="38" cy="13" r="2.5"/>',k:'<path d="M13 37h19l5-14c-4-6.5-11-4-14.5 1C19 19 12 16.5 8 23z"/><path d="M22.5 6v13M17.5 11h10" class="c"/>'},Qb=(i,t)=>`<svg viewBox="2 2 41 38" class="pc ${t?"w":"b"}" aria-hidden="true">${Kb[i]}</svg>`,tS={p:"רגלי",n:"פרש",b:"רץ",r:"צריח",q:"מלכה",k:"מלך"},$i={};function sd(i){let t=[];for(let n=0;n<700;n++){let s=i.mv(n),r=Object.keys(s);if(!r.length)break;t.push(s[r[0]])}let e=i.seed+"."+i.g;for(($i.key!==e||$i.n>t.length)&&($i={key:e,n:0,ch:new Lh,last:null});$i.n<t.length;$i.n++){let n=t[$i.n];try{$i.last=$i.ch.move({from:Po(n&63),to:Po(n>>6&63),promotion:"q"})}catch{}}return{ch:$i.ch,n:t.length,last:$i.last}}var Lo=i=>i.g%2,N0=(i,t)=>t.turn()==="w"?Lo(i):1-Lo(i),F0=i=>{let t=0;for(let e of i.board())for(let n of e)n&&(t+=(n.color==="w"?1:-1)*Io[n.type]);return t},rd=i=>{let{ch:t}=sd(i);return F0(t)>0?Lo(i):1-Lo(i)},O0={name:"שחמט",icon:"♟️",how:"לוחצים על כלי ואז על המקום שלו.",view(i,t){let{ch:e,n,last:s}=sd(i),r=N0(i,e),a=Lo(i)===i.me,o=e.isCheckmate(),l=!o&&e.isGameOver(),c=o||l,h=!c&&r===i.me,f=a?"w":"b";t.n!==n&&(t.n=n,t.sel=null);let u=t.sel!=null&&h?e.moves({square:Po(t.sel),verbose:!0}).map(_=>fa(_.to)):[],d=e.board(),m=e.isCheck(),g=[];for(let _=0;_<64;_++){let x=a?_:63-_,b=d[x>>3][x%8],E=[((x>>3)+x%8)%2===0?"l":"d",s&&(fa(s.from)===x||fa(s.to)===x)?"lm":"",t.sel===x?"sl":"",u.includes(x)?b?"cp":"mv":"",m&&b&&b.type==="k"&&b.color===e.turn()?"ck":""].join(" ");g.push(`<button class="${E}" data-q="${x}" aria-label="${Po(x)}${b?" "+tS[b.type]+(b.color==="w"?" לבן":" שחור"):""}">${b?Qb(b.type,b.color==="w"):""}</button>`)}let p=F0(e)*(a?1:-1);return{key:n,turn:c?null:r,over:o?1-r:l?-1:void 0,msg:h?(m?"שח! צריך להציל את המלך":"התור שלך")+(a?" (לבן)":" (שחור)"):`התור של ${i.names[r]}${m?" · שח!":""}`,html:`<div class="chs" dir="ltr">${g.join("")}</div>${Math.abs(p)>=1?`<p class="sm ct">${p>0?`יתרון שלך: ${Math.round(p)}+`:`יתרון ל${i.names[1-i.me]}: ${Math.round(-p)}+`}</p>`:""}`,bind(_){h&&_.querySelectorAll("[data-q]").forEach(x=>x.onclick=()=>{let b=+x.dataset.q,M=e.get(Po(b));if(t.sel!=null&&u.includes(b)){let E=t.sel|b<<6;t.sel=null,i.send(n,E);return}t.sel=M&&M.color===f&&t.sel!==b?b:null,i.draw()})}}},bot(i,t){let{ch:e,n}=sd(i);if(e.isGameOver()||N0(i,e)!==t)return null;let s=e.turn(),r=null,a=-1e9;for(let o of e.moves({verbose:!0})){let l=Math.random()*(Math.random()<.18?6:1.3)+(o.captured?Io[o.captured]:0)+(o.promotion?8:0),c=fa(o.to);if(l+=(3.5-Math.abs(c%8-3.5))*.06+((o.piece==="n"||o.piece==="b")&&n<20?.25:0)-(o.piece==="k"&&n<30&&!o.san.startsWith("O")?.6:0)-(o.piece==="q"&&n<8?.5:0)+(o.san.startsWith("O")?.8:0),e.move(o),e.isCheckmate())l+=900;else if(e.isDraw())l-=2;else{e.isCheck()&&(l+=.3);let h=0;for(let f of e.moves({verbose:!0}))if(f.captured){let u=Io[f.captured];Io[f.piece]>u&&e.isAttacked(f.to,s)&&(u-=Io[f.piece]*.8),h=Math.max(h,u)}l-=h*.92}e.undo(),l>a&&(a=l,r=o)}return r?[n,fa(r.from)|fa(r.to)<<6,900]:null}};var Nh=["✊","✋","✌️"],B0=["אבן","נייר","מספריים"];function pr(i,t,e,n=1900){let s=0;for(;e(s).every(a=>i.mv(s)[a]!=null)&&(s++,!(s>90)););t.seen??(t.seen=0);let r=s>t.seen;return r&&!t.tm&&(t.tm=setTimeout(()=>{t.tm=null,t.seen++,i.draw()},n)),{r:t.seen,rev:r}}var da=()=>[0,1],ad=(i,t)=>{let e=[22,37,52,67],n=[38,44,40,30],s=t?"#9a6bff":"#ffc78f",r=t?"#c9adff":"#ffe3c4",a=t?"#6d3fd6":"#e59a58",o=l=>l<Math.min(i,4);return`<svg viewBox="2 0 106 100" class="fg" aria-hidden="true"><g stroke="${a}" stroke-width="3" stroke-linejoin="round">${i>4?`<rect x="76" y="46" width="14" height="32" rx="7" fill="${s}" transform="rotate(38 83 74)"/>`:""}${e.map((l,c)=>o(c)?`<rect x="${l-7}" y="${52-n[c]}" width="14" height="${n[c]+12}" rx="7" fill="${s}"/>`:`<rect x="${l-7}" y="44" width="14" height="16" rx="7" fill="${s}"/>`).join("")}<rect x="14" y="50" width="62" height="44" rx="18" fill="${s}"/></g>${t?e.map((l,c)=>`<rect x="${l-4}" y="${56-n[c]}" width="8" height="9" rx="4" fill="${r}"/>`).join(""):`<path d="M26 66q18 10 38-2M30 80q14 5 24-2" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"/>`}</svg>`},pa=(i,t,e,n=3)=>{let s=[0,0],r=null;for(let a=0;a<t&&r===null;a++){let o=e(i.mv(a),a);o>=0&&(s[o]++,s[o]>=n&&(r=o))}return{s,end:r}},cs=(i,t,e)=>`<div class="vs"><div class="hand me">${t}</div><div class="hand ot">${e}</div></div>`,ma=(i,t)=>{let e=0;for(;i.mv(e)[t]!=null;)e++;if(e>0){for(let n=0;n<i.n;n++)if(i.mv(e-1)[n]==null&&!i.left[n])return null}return e},od=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],eS=["🍊","🚀","🐶","🌈","🍕","⚽","🦄","🎸","🍉","⭐"],z0=i=>{let t=Ei(i),e=s=>{for(let r=s.length-1;r>0;r--){let a=Math.floor(t()*(r+1));[s[r],s[a]]=[s[a],s[r]]}return s},n=e(eS.slice()).slice(0,6);return e([...n,...n])},Xi=i=>{let t=[];for(let e=0;e<200;e++){let n=i.mv(e),s=Object.keys(n);if(!s.length)break;t.push([+s[0],n[s[0]]])}return t};function ld(i){for(let t=0;t<6;t++)for(let e=0;e<7;e++){let n=i[t*7+e];if(n!=null)for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=[];for(let o=0;o<4;o++){let l=e+s*o,c=t+r*o;if(l<0||l>6||c<0||c>5||i[c*7+l]!==n)break;a.push(c*7+l)}if(a.length===4)return{p:n,q:a}}}return null}var Ln={rps:{name:"אבן נייר ומספריים",icon:"✌️",how:"בוחרים יחד. ראשון ל־3 מנצח.",view(i,t){let{r:e,rev:n}=pr(i,t,da),s=1-i.me,r=c=>c[0]===c[1]?-1:(c[0]-c[1]+3)%3===1?0:1,{s:a,end:o}=pa(i,e+(n?1:0),r);if(n){let c=i.mv(e),h=r(c);return{score:a,html:cs(i,Nh[c[i.me]],Nh[c[s]]),msg:h<0?"תיקו, עוד פעם!":h===i.me?`${B0[c[i.me]]} מנצח! נקודה לך`:`נקודה ל${i.names[s]}`,pop:h===i.me}}if(o!==null)return{score:a,over:o,html:""};let l=i.mv(e)[i.me];return{score:a,key:e,msg:l==null?"מה בוחרים?":`מחכים ל${i.names[s]}…`,html:l==null?`<div class="row3">${Nh.map((c,h)=>`<button class="tok" data-v="${h}"><b>${c}</b><span>${B0[h]}</span></button>`).join("")}</div>`:cs(i,Nh[l],'<i class="dots"></i>')}},bot:(i,t)=>{let e=ma(i,t);return e==null?null:[e,Math.random()*3|0]}},ttt:{name:"איקס עיגול",icon:"❌",how:"שלושה ברצף מנצחים.",view(i){let t=Array(9).fill(null),e=Xi(i);e.forEach(([a,o])=>t[o]??(t[o]=a));let n=(i.g+e.length)%2,s=od.find(a=>t[a[0]]!=null&&a.every(o=>t[o]===t[a[0]])),r=t.every(a=>a!=null);return{key:e.length,turn:s||r?null:n,over:s?t[s[0]]:r?-1:void 0,msg:n===i.me?"התור שלך":`התור של ${i.names[n]}`,html:`<div class="ttt">${t.map((a,o)=>`<button ${a==null&&n===i.me&&!s?`data-v="${o}"`:"disabled"} class="${s&&s.includes(o)?"win":""}">${a==null?"":a===0?'<i class="x"></i>':'<i class="o"></i>'}</button>`).join("")}</div>`}},bot(i,t){let e=Xi(i),n=Array(9).fill(null);if(e.forEach(([r,a])=>n[a]=r),(i.g+e.length)%2!==t)return null;let s=n.map((r,a)=>r==null?a:-1).filter(r=>r>=0);if(!s.length||od.some(r=>n[r[0]]!=null&&r.every(a=>n[a]===n[r[0]])))return null;for(let r of[t,1-t])if(Math.random()<.75)for(let a of s){n[a]=r;let o=od.some(l=>l.every(c=>n[c]===r));if(n[a]=null,o)return[e.length,a]}return[e.length,s[Math.random()*s.length|0]]}},mem:{name:"זיכרון",icon:"🃏",how:"מצאתם זוג? עוד תור!",view(i,t){let e=z0(i.seed),n=Xi(i),s=Array(12).fill(null),r=i.g%2,a=[],o=[0,0],l=null;for(let[,h]of n)a.push(h),l=null,a.length===2&&(e[a[0]]===e[a[1]]&&a[0]!==a[1]?(s[a[0]]=s[a[1]]=r,o[r]++):(l=a,r=1-r),a=[]);l&&t.hid!==n.length?(t.w!==n.length&&(t.w=n.length,setTimeout(()=>{t.hid=n.length,i.draw()},1300)),a=l):l=null;let c=o[0]+o[1]===6;return{score:o,key:n.length,turn:c?null:r,over:c?o[0]===o[1]?-1:o[0]>o[1]?0:1:void 0,msg:r===i.me?"התור שלך, הופכים שני קלפים":`התור של ${i.names[r]}`,html:`<div class="mem">${e.map((h,f)=>{let u=s[f]!=null||a.includes(f);return`<button class="${u?"up":""} ${s[f]!=null?"got"+(s[f]===i.me?" mine":""):""}" ${!u&&!l&&r===i.me?`data-v="${f}"`:"disabled"}><span>${u?h:""}</span></button>`}).join("")}</div>`}},bot(i,t,e){let n=z0(i.seed),s=Xi(i),r=new Set,a=i.g%2,o=[];for(let[,c]of s)o.push(c),o.length===2&&(n[o[0]]===n[o[1]]?(r.add(o[0]),r.add(o[1])):a=1-a,o=[]);if(a!==t||r.size===12)return null;let l=n.map((c,h)=>h).filter(c=>!r.has(c)&&!o.includes(c));if(o.length&&Math.random()<.35){let c=l.find(h=>n[h]===n[o[0]]);if(c!=null)return[s.length,c]}return[s.length,l[Math.random()*l.length|0]]}},fast:{name:"מי יותר זריז",icon:"⚡",how:"לוחצים ברגע שהכוכב מופיע.",view(i,t){let{r:e,rev:n}=pr(i,t,da,2100),s=1-i.me,r=h=>h[0]===h[1]?-1:h[0]<h[1]?0:1,{s:a,end:o}=pa(i,e+(n?1:0),r),l=h=>h>=5e3?"🙈":(h/1e3).toFixed(2);if(n){let h=i.mv(e),f=r(h);return{score:a,html:cs(i,`<em>${l(h[i.me])}</em>`,`<em>${l(h[s])}</em>`),msg:f<0?"תיקו!":f===i.me?"הכי זריז! נקודה לך":`נקודה ל${i.names[s]}`,pop:f===i.me}}if(o!==null)return{score:a,over:o,html:""};let c=i.mv(e)[i.me];if(c!=null)return{score:a,msg:c>=5e3?"מוקדם מדי! ננסה בסיבוב הבא":`מחכים ל${i.names[s]}…`,html:cs(i,`<em>${l(c)}</em>`,'<i class="dots"></i>')};if(t.r!==e){t.r=e,t.on=0,clearTimeout(t.a),clearTimeout(t.z);let h=1600+Ei(i.seed+e*77)()*3200;t.a=setTimeout(()=>{t.on=performance.now(),i.draw(),t.z=setTimeout(()=>{i.mv(e)[i.me]==null&&i.send(e,4999)},4e3)},h)}return{score:a,msg:t.on?"עכשיו!":"מחכים לכוכב…",html:`<button class="fast ${t.on?"on":""}" data-fast>${t.on?"⭐":"✋"}</button>`,fast:()=>i.send(e,t.on?Math.min(Math.round(performance.now()-t.on),4998):5e3)}},bot:(i,t)=>{let e=ma(i,t);return e==null?null:[e,380+Math.random()*520|0,3200]}},four:{name:"ארבע בשורה",icon:"🔵",how:"ארבעה ברצף מנצחים.",view(i){let t=Array(42).fill(null),e=Xi(i),n=null;for(let[o,l]of e)for(let c=5;c>=0;c--)if(t[c*7+l]==null){t[c*7+l]=o,n=c*7+l;break}let s=(i.g+e.length)%2,r=ld(t),a=e.length>=42;return{key:e.length,turn:r||a?null:s,over:r?r.p:a?-1:void 0,msg:s===i.me?"התור שלך, בוחרים טור":`התור של ${i.names[s]}`,html:`<div class="c4">${t.map((o,l)=>`<button ${!r&&s===i.me&&t[l%7]==null?`data-v="${l%7}"`:"disabled"} class="${o==null?"":o===0?"a":"b"} ${l===n?"new":""} ${r&&r.q.includes(l)?"win":""}"></button>`).join("")}</div>`}},bot(i,t){let e=Xi(i);if((i.g+e.length)%2!==t||e.length>=42)return null;let n=Array(42).fill(null),s=(a,o)=>{for(let l=5;l>=0;l--)if(n[l*7+a]==null)return n[l*7+a]=o,l*7+a;return-1};if(e.forEach(([a,o])=>s(o,a)),ld(n))return null;let r=[0,1,2,3,4,5,6].filter(a=>n[a]==null);for(let a of[t,1-t])for(let o of r){let l=s(o,a),c=ld(n);if(n[l]=null,c&&Math.random()<.85)return[e.length,o]}return r.sort((a,o)=>Math.abs(a-3)-Math.abs(o-3)+(Math.random()-.5)*4),[e.length,r[0]]}},pair:{name:"זוג או פרט",icon:"🖐️",how:"מראים אצבעות וסופרים יחד.",view(i,t){let{r:e,rev:n}=pr(i,t,da,2600),s=1-i.me,r=i.g%2,a=d=>(d[0]+d[1])%2===0?r:1-r,{s:o,end:l}=pa(i,e+(n?1:0),a),c=[0,1,2,3,4,5].map(d=>ad(d)),h=i.me===r?"זוג":"פרט",f=d=>`${c[d]}<u>${d}</u>`;if(n){let d=i.mv(e),m=a(d),g=d[0]+d[1];return{score:o,html:cs(i,f(d[i.me]),f(d[s])),msg:`${d[i.me]} ועוד ${d[s]} הם ${g}, ${g%2?"פרט":"זוג"}! ${m===i.me?"נקודה לך":`נקודה ל${i.names[s]}`}`,pop:m===i.me}}if(l!==null)return{score:o,over:l,html:""};let u=i.mv(e)[i.me];return{score:o,key:e,msg:u==null?`יש לך ${h}. כמה אצבעות?`:`מחכים ל${i.names[s]}…`,html:u==null?`<div class="row5">${[1,2,3,4,5].map(d=>`<button class="tok" data-v="${d}"><b>${c[d]}</b><span>${d}</span></button>`).join("")}</div>`:cs(i,f(u),'<i class="dots"></i>')}},bot:(i,t)=>{let e=ma(i,t);return e==null?null:[e,1+Math.random()*5|0]}},odd:{name:"יוצא 1",icon:"✋",group:1,how:"כף או גב? מי שלבד – יוצא.",calc(i,t){let e=[...Array(i.n).keys()],n=[];for(let s=0;s<t;s++){let r=i.mv(s),a=e.filter(h=>r[h]!=null||!i.left[h]),o=a.filter(h=>r[h]===0),l=a.filter(h=>r[h]===1),c=null;if(e=a,e.length>2&&(o.length===1?c=o[0]:l.length===1&&(c=l[0])),c!=null&&(e=e.filter(h=>h!==c)),n.push({out:c,pl:a,m:r}),e.length<=2)break}return{al:e,log:n}},view(i,t){let e=f=>{let{al:u}=this.calc(i,f);return u.length<=2?[-1]:u.filter(d=>i.mv(f)[d]!=null||!i.left[d])},{r:n,rev:s}=pr(i,t,e,2500),r=[ad(5),ad(5,1)],a=["כף","גב"],o=this.calc(i,n),l=(f,u,d)=>`<div class="crew">${f.map(m=>`<div class="${m===d?"out":""} ${m===i.me?"self":""}"><img src="${i.faces[m]}" alt=""><b>${u&&u[m]!=null?r[u[m]]:u?"":'<i class="dots"></i>'}</b><span>${i.names[m]}</span></div>`).join("")}</div>`;if(s){let f=this.calc(i,n+1).log.at(-1);return{html:l(f.pl,f.m,f.out),msg:f.out==null?"אף אחד לא לבד, עוד פעם!":f.out===i.me?`מ־${f.pl.length} יצא 1, וזה הפעם התור שלך לצאת`:`מ־${f.pl.length} יוצא 1: ${i.names[f.out]} בחוץ!`}}if(o.al.length<=2)return{over:o.al,html:l(o.al,{})};let c=i.mv(n)[i.me],h=o.al.includes(i.me);return{key:n,msg:h?c==null?`מ־${o.al.length} יוצא 1! כף או גב?`:"מחכים לכולם…":`עכשיו מ־${o.al.length} יוצא 1. מי ייצא?`,html:h&&c==null?`<div class="row2">${r.map((f,u)=>`<button class="tok" data-v="${u}"><b>${f}</b><span>${a[u]}</span></button>`).join("")}</div>`:l(o.al,null)}},bot(i,t){let e=0;for(;i.mv(e)[t]!=null;)e++;let{al:n}=this.calc(i,e);return n.length<=2||!n.includes(t)||e>0&&this.calc(i,e-1).al.some(r=>i.mv(e-1)[r]==null&&!i.left[r])?null:[e,Math.random()*2|0,e?3200:900]}}},k0=[["🐶","🐻"],["🍎","🍅"],["⭐","🌟"],["🍊","🍑"],["🚗","🚕"],["🐱","🦊"],["🌷","🌹"],["😀","😁"],["🐸","🐢"],["🎈","🍓"],["🐰","🐭"],["🌝","🌞"]],cd=i=>i>=1e4?"✗":(i/1e3).toFixed(1),G0=i=>i[0]>=1e4&&i[1]>=1e4||i[0]===i[1]?-1:i[0]<i[1]?0:1;function V0(i,t,e,n,s){let{r,rev:a}=pr(i,t,da,2600),o=1-i.me,{s:l,end:c}=pa(i,r+(a?1:0),G0,e);if(!a&&c!==null)return{score:l,over:c,html:""};let h=n(r);if(a){let u=i.mv(r),d=G0(u);return{score:l,html:cs(i,`<em>${cd(u[i.me])}</em>`,`<em>${cd(u[o])}</em>`),msg:`${h.sol} ${d<0?"אין נקודה הפעם":d===i.me?"נקודה לך!":`נקודה ל${i.names[o]}`}`,pop:d===i.me}}let f=i.mv(r)[i.me];return f!=null?{score:l,msg:f>=1e4?`לא בדיוק. ${h.sol}`:`נכון! מחכים ל${i.names[o]}…`,html:cs(i,`<em>${cd(f)}</em>`,'<i class="dots"></i>')}:(t.q!==r&&(t.q=r,t.t=performance.now(),clearTimeout(t.z),t.z=setTimeout(()=>{i.mv(r)[i.me]==null&&i.send(r,10099)},25e3)),{score:l,key:r,msg:h.msg,html:h.html,val:u=>u===h.ok?Math.min(Math.round(performance.now()-t.t),9999):1e4+u})}var nS=(i,t)=>{let e=Ei(i.seed+t*313+7),n=(u,d)=>u+Math.floor(e()*(d-u+1)),s,r,a,o,l="";if(i.kid)o=n(2,7),l=`<div class="cnte">${["🍊","🍋","🐥","🌸","🍓"][n(0,4)].repeat(o)}</div>`,a="כמה יש פה?";else{let u=n(0,2);u===0?(s=n(3,9),r=n(3,9),o=s*r,a=`${s} × ${r}`):u===1?(s=n(12,58),r=n(7,39),o=s+r,a=`${s} + ${r}`):(s=n(31,90),r=n(6,29),o=s-r,a=`${s} − ${r}`)}let c=new Set([o]),h=0;for(;c.size<(i.kid?3:4)&&h++<60;){let u=o+(i.kid?n(-2,2):[1,-1,2,-2,10,-10,3][n(0,6)]);u>0&&c.add(u)}let f=[...c].map(u=>[e(),u]).sort((u,d)=>u[0]-d[0]).map(u=>u[1]);return{ok:o,msg:i.kid?a:`<bdi dir="ltr">${a}</bdi>`,sol:i.kid?`יש ${o}.`:`<bdi dir="ltr">${a} = ${o}</bdi>.`,html:l+`<div class="${i.kid?"row3":"row4"}">${f.map(u=>`<button class="tok num" data-v="${u}"><b>${u}</b></button>`).join("")}</div>`}},iS=(i,t)=>{let e=Ei(i.seed+t*101+3),n=i.kid?9:20,s=k0[Math.floor(e()*k0.length)],r=e()<.5,a=Math.floor(e()*n);return{ok:a,msg:"איפה זה ששונה מכולם?",sol:`השונה היה ${s[r?1:0]}.`,html:`<div class="fnd ${i.kid?"k":""}">${Array.from({length:n},(o,l)=>`<button data-v="${l}">${s[l===a===r?1:0]}</button>`).join("")}</div>`}},H0=(i,t,e)=>(n,s)=>{let r=ma(n,s);return r==null?null:[r,Math.random()<e?10001:Math.round(i+Math.random()*(t-i)),n.kid?3200:2600]},Uh={3:8,6:13,11:16},Fh={10:4,15:9,18:12},Ns=20,W0=i=>{let t=[0,0],e=Xi(i),n=null;for(let s=0;s<e.length;s++){let r=e[s][0],a=1+Math.floor(Ei(i.seed+s*977+5)()*6),o=Math.min(Ns,t[r]+a),l=Uh[o]||Fh[o]||o;if(t[r]=l,n={s:r,d:a,a:o,b:l},l>=Ns)break}return{p:t,n:e.length,last:n,t:(i.g+e.length)%2}},ud=Array.from({length:9},(i,t)=>{let e=t/3|0,n=t%3;return[e*3+n,(e+1)*3+n,12+e*4+n,12+e*4+n+1]}),$0=i=>{let t={},e=Array(9).fill(null),n=[0,0],s=i.g%2,r=-1;for(let[,a]of Xi(i)){if(t[a]!=null)continue;t[a]=s,r=a;let o=0;ud.forEach((l,c)=>{e[c]==null&&l.every(h=>t[h]!=null)&&(e[c]=s,n[s]++,o=1)}),o||(s=1-s)}return{L:t,own:e,s:n,t:s,last:r,n:Object.keys(t).length}},hd=["🌳","⛺","📦","🪨"];Object.assign(Ln,{math:{name:"חשבון זריז",icon:"🔢",how:"מי שעונה נכון ומהר מקבל נקודה.",view:(i,t)=>V0(i,t,4,e=>nS(i,e)),bot:H0(2600,7500,.18)},find:{name:"מצאו את השונה",icon:"🔍",how:"לוחצים על מה ששונה מכולם.",view:(i,t)=>V0(i,t,3,e=>iS(i,e)),bot:H0(1900,5200,.1)},ladder:{name:"סולמות ומגלשות",icon:"🎲",how:"זורקים קובייה. מי מגיע ראשון לסוף?",view(i){let{p:t,n:e,last:n,t:s}=W0(i),r=t[0]>=Ns?0:t[1]>=Ns?1:null,a=[];for(let c=3;c>=0;c--)for(let h=0;h<5;h++)a.push(c*5+(c%2?4-h:h)+1);let o=["","⚀","⚁","⚂","⚃","⚄","⚅"],l=n?`${n.s===i.me?"יצא לך":`ל${i.names[n.s]} יצא`} ${n.d}${n.b>n.a?", ועולים בסולם!":n.b<n.a?", אופס, מגלשה!":""}`:"";return{key:e,turn:r==null?s:null,over:r??void 0,msg:l||(s===i.me?"התור שלך לזרוק":`התור של ${i.names[s]}`),html:`<div class="ldr" dir="ltr">${a.map(c=>`<div class="${Uh[c]?"up":Fh[c]?"dn":""} ${c===Ns?"end":""}"><small>${c===Ns?"🏁":c}</small>${Uh[c]?`<s>🪜${Uh[c]}</s>`:Fh[c]?`<s>🛝${Fh[c]}</s>`:""}<span>${[0,1].filter(h=>t[h]===c).map(h=>`<img src="${i.faces[h]}" alt="">`).join("")}</span></div>`).join("")}</div>${r==null?`<button class="btn dice ${s===i.me?"hot":"pale"}" ${s===i.me?'data-v="1"':"disabled"}><b>${n?o[n.d]:"🎲"}</b> ${s===i.me?"לזרוק!":`התור של ${i.names[s]}`}</button>`:""}`}},bot(i,t){let{p:e,n,t:s}=W0(i);return s!==t||e[0]>=Ns||e[1]>=Ns?null:[n,1,900]}},dots:{name:"נקודות וריבועים",icon:"🔲",how:"מי שסוגר ריבוע מקבל אותו, ועוד תור.",view(i){let{L:t,own:e,s:n,t:s,last:r,n:a}=$0(i),o=a>=24,l=f=>f===0?"var(--hot)":"var(--mint)",c=f=>24+f*84,h=Array.from({length:24},(f,u)=>{let d=u<12,m=d?u/3|0:(u-12)/4|0,g=d?u%3:(u-12)%4,p=c(g),_=c(m),x=d?[p,_,p+84,_]:[p,_,p,_+84],b=t[u]!=null,M=!b&&s===i.me&&!o;return`<line x1="${x[0]}" y1="${x[1]}" x2="${x[2]}" y2="${x[3]}" stroke="${b?l(t[u]):"var(--line)"}" stroke-width="${b?11:7}" stroke-linecap="round" ${u===r?'class="nw"':""}/>${M?`<rect data-v="${u}" role="button" aria-label="קו ${u+1}" x="${d?p+14:p-21}" y="${d?_-21:_+14}" width="${d?56:42}" height="${d?42:56}" fill="transparent"/>`:""}`}).join("");return{score:n,key:Xi(i).length,turn:o?null:s,over:o?n[0]>n[1]?0:1:void 0,msg:s===i.me?"התור שלך, מציירים קו":`התור של ${i.names[s]}`,html:`<svg class="dts" viewBox="0 0 300 300">${e.map((f,u)=>f==null?"":`<rect x="${c(u%3)+6}" y="${c(u/3|0)+6}" width="72" height="72" rx="12" fill="${l(f)}" opacity=".3"/><image href="${i.faces[f]}" x="${c(u%3)+14}" y="${c(u/3|0)+14}" width="56" height="56"/>`).join("")}${h}${Array.from({length:16},(f,u)=>`<circle cx="${c(u%4)}" cy="${c(u/4|0)}" r="9" fill="var(--ink)"/>`).join("")}</svg>`}},bot(i,t){let{L:e,own:n,t:s,n:r}=$0(i);if(s!==t||r>=24)return null;let a=Array.from({length:24},(f,u)=>u).filter(f=>e[f]==null),o=f=>f.filter(u=>e[u]!=null).length,l=a.find(f=>ud.some(u=>u.includes(f)&&o(u)===3)),c=a.filter(f=>!ud.some(u=>u.includes(f)&&o(u)===2)),h=l!=null&&Math.random()<.85?[l]:c.length?c:a;return[Xi(i).length,h[Math.random()*h.length|0]]}},hide:{name:"מחבואים",icon:"🙈",how:"אחד מתחבא ואחד מחפש. אחר כך מתחלפים.",view(i,t){let{r:e,rev:n}=pr(i,t,da,2700),s=1-i.me,r=u=>(u+i.g)%2,a=i.kid?3:4,o=(u,d)=>u[0]===u[1]?1-r(d):-1,{s:l,end:c}=pa(i,e+(n?1:0),o,2),h=r(e)===i.me;if(n){let u=i.mv(e),d=u[r(e)],m=u[1-r(e)],g=d===m;return{score:l,pop:g&&!h,msg:g?h?`מצאו אותך! נקודה ל${i.names[s]}`:"מצאת! נקודה לך":h?"לא מצאו אותך!":`לא שם! ${i.names[s]} מאחורי ${hd[d]}`,html:`<div class="row${a}">${hd.slice(0,a).map((p,_)=>`<div class="tok spot ${_===d?"hit":""}"><b>${_===d?`<img src="${i.faces[r(e)]}" alt="">`:p}</b><span>${_===m?"🔦":"&nbsp;"}</span></div>`).join("")}</div>`}}if(c!==null)return{score:l,over:c,html:""};let f=i.mv(e)[i.me];return{score:l,key:e,msg:f!=null?h?"שקט… מחפשים אותך":`מחכים ל${i.names[s]}…`:h?"איפה להתחבא?":`איפה ${i.names[s]}? מחפשים!`,html:`<div class="row${a}">${hd.slice(0,a).map((u,d)=>`<button class="tok spot ${f===d?"sel":""}" ${f==null?`data-v="${d}"`:"disabled"}><b>${u}</b></button>`).join("")}</div>`}},bot:(i,t)=>{let e=ma(i,t);return e==null?null:[e,Math.random()*(i.kid?3:4)|0,e?3200:1200]}},tug:{name:"משיכת חבל",icon:"💪",how:"לוחצים הכי מהר שאפשר, 5 שניות.",view(i,t){let{r:e,rev:n}=pr(i,t,da,2800),s=1-i.me,r=h=>h[0]===h[1]?-1:h[0]>h[1]?0:1,{s:a,end:o}=pa(i,e+(n?1:0),r,2),l=h=>`<div class="rope" dir="ltr"><img src="${i.faces[s]}" alt=""><div><i style="left:${50+Math.max(-42,Math.min(42,h*4))}%">🚩</i></div><img src="${i.faces[i.me]}" alt=""></div>`;if(n){let h=i.mv(e),f=r(h);return{score:a,pop:f===i.me,html:l(h[i.me]-h[s])+cs(i,`<em>${h[i.me]}</em>`,`<em>${h[s]}</em>`),msg:f<0?"תיקו! איזה כוח":f===i.me?"החבל אצלך! נקודה":`החבל אצל ${i.names[s]}`}}if(o!==null)return{score:a,over:o,html:""};let c=i.mv(e)[i.me];return c!=null?{score:a,msg:`${c} משיכות! מחכים ל${i.names[s]}…`,html:l(0)}:(t.k!==e&&(t.k=e,t.c=0,t.go=0),{score:a,msg:"לוחצים מהר על הכפתור!",html:l(0)+'<button class="fast tug">💪</button>',bind(h){let f=h.querySelector(".tug"),u=h.querySelector(".msg");t.go&&(f.textContent=t.c),f.onpointerdown=d=>{d.preventDefault(),!(i.mv(e)[i.me]!=null||t.end===e)&&(t.go||(t.go=performance.now(),t.z=setTimeout(()=>{t.end=e,i.send(e,t.c)},5e3)),t.c++,f.textContent=t.c,f.style.transform=`scale(${.94+t.c%2*.05})`,u&&(u.textContent="מושכים!"))}}})},bot:(i,t)=>{let e=ma(i,t);return e==null?null:[e,(i.kid?14:22)+Math.random()*16|0,5200]}}});Ln.chess=O0;var fd={h3:["chess","rps","math","dots","four","tug","find","ttt","hide","pair","fast","mem","ladder"],hadar:["rps","ladder","hide","find","four","mem","math","tug","ttt","fast","pair"]},X0={h3:["rps","math","dots","four","tug","find"],hadar:["rps","ladder","hide","find","four","mem"]};var md={};Wg(md,{decode:()=>Z0,encode:()=>Y0,play:()=>pd,record:()=>Oh});var q0=[7,8,9,10,11,12,13,14,16,17,19,21,23,25,28,31,34,37,41,45,50,55,60,66,73,80,88,97,107,118,130,143,157,173,190,209,230,253,279,307,337,371,408,449,494,544,598,658,724,796,876,963,1060,1166,1282,1411,1552,1707,1878,2066,2272,2499,2749,3024,3327,3660,4026,4428,4871,5358,5894,6484,7132,7845,8630,9493,10442,11487,12635,13899,15289,16818,18500,20350,22385,24623,27086,29794,32767],sS=[-1,-1,-1,-1,2,4,6,8],dd=(i,t)=>{let e=q0[i.i],n=e>>3;return t&4&&(n+=e),t&2&&(n+=e>>1),t&1&&(n+=e>>2),i.p=Math.max(-32768,Math.min(32767,i.p+(t&8?-n:n))),i.i=Math.max(0,Math.min(88,i.i+sS[t&7])),i.p};function Y0(i){let t={p:0,i:0},e=new Uint8Array(i.length+1>>1);for(let s=0;s<i.length;s++){let a=Math.max(-1,Math.min(1,i[s]))*32767-t.p,o=0;a<0&&(o=8,a=-a);let l=q0[t.i];a>=l&&(o|=4,a-=l),l>>=1,a>=l&&(o|=2,a-=l),l>>=1,a>=l&&(o|=1),dd(t,o),e[s>>1]|=s&1?o<<4:o}let n="";for(let s=0;s<e.length;s+=4096)n+=String.fromCharCode(...e.subarray(s,s+4096));return btoa(n)}function Z0(i){let t=atob(i),e={p:0,i:0},n=new Float32Array(t.length*2);for(let s=0;s<t.length;s++){let r=t.charCodeAt(s);n[s*2]=dd(e,r&15)/32768,n[s*2+1]=dd(e,r>>4)/32768}return n}async function Oh(i){let t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}});i.state==="suspended"&&await i.resume();let e=i.createMediaStreamSource(t),n=i.createScriptProcessor(4096,1,1),s=i.createGain(),r=[];return s.gain.value=0,n.onaudioprocess=a=>r.push(new Float32Array(a.inputBuffer.getChannelData(0))),e.connect(n),n.connect(s),s.connect(i.destination),{stop(){n.onaudioprocess=null;try{e.disconnect(),n.disconnect(),s.disconnect()}catch{}t.getTracks().forEach(m=>m.stop());let a=r.reduce((m,g)=>m+g.length,0);if(!a)return"";let o=new Float32Array(a),l=0;for(let m of r)o.set(m,l),l+=m.length;let c=i.sampleRate/8e3,h=Math.min(Math.floor(a/c),8e3*6.4),f=new Float32Array(h),u=0;for(let m=0;m<h;m++){let g=Math.floor(m*c),p=Math.max(g+1,Math.floor((m+1)*c)),_=0;for(let x=g;x<p;x++)_+=o[x]||0;f[m]=_/(p-g),u=Math.max(u,Math.abs(f[m]))}if(h<2400||u<.008)return"";let d=Math.min(.9/u,7);for(let m=0;m<h;m++)f[m]*=d;return Y0(f)}}}function pd(i,t,e=1){let n=Z0(t),s=n.length,r=i.createBuffer(1,s*3,24e3),a=r.getChannelData(0);for(let h=0;h<s;h++){let f=n[h],u=n[h+1]??f;a[h*3]=f,a[h*3+1]=f+(u-f)/3,a[h*3+2]=f+(u-f)*2/3}let o=i.createBufferSource(),l=i.createGain(),c=i.createBiquadFilter();return c.type="lowpass",c.frequency.value=3600,l.gain.value=e,o.buffer=r,o.connect(c),c.connect(l),l.connect(i.destination),o.start(),{dur:s/8e3,stop(){try{o.stop()}catch{}},done:new Promise(h=>{o.onended=h,setTimeout(h,s/8+600)})}}var rS=window.MEMAD_FB||{apiKey:"AIzaSyD7sKuUAYOaeJZ2M5Ks--g-6fIpmHuo49Y",authDomain:"nba-quiz-edushow.firebaseapp.com",databaseURL:"https://nba-quiz-edushow-default-rtdb.europe-west1.firebasedatabase.app",projectId:"nba-quiz-edushow",appId:"1:611165713148:web:17052baac7c11c6e789d79"},nn=window.MEMAD_DIM,Nd=C0[nn],dg=new URLSearchParams(location.search),aS=dg.get("net")==="local";u0(X0[nn]);var Ct=(i,t=document)=>t.querySelector(i),Os=(i,t=document)=>[...t.querySelectorAll(i)],le=Ct("#ui"),pg=Ct("#labels"),Re=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ge={get(i,t){try{return JSON.parse(localStorage.getItem("memad-"+nn+"-"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("memad-"+nn+"-"+i,JSON.stringify(t))}catch{}}},Zo=dg.has("practice"),oS=i=>/^\d{6}$/.test(i),fi=Ge.get("code","");oS(fi)||(fi="");location.hash&&history.replaceState(null,"",location.pathname+location.search);var Jh=i=>E0(rS,nn+"-"+i,aS),ut={name:Ge.get("name",""),look:la(Ge.get("look","")),pet:Ge.get("pet",{t:0,c:0,n:"",w:1}),room:Ge.get("room",{w:nn==="h3"?0:5,f:0,i:nn==="h3"?24:33}),friends:Ge.get("friends",[]),snd:Ge.get("snd",1)};Ge.get("look","")||(ut.look=Sh());var Ud=(i={})=>{let t={...ut.pet,...i};return a0(t.c,t.h,t.hc)},ti=()=>{Ge.set("name",ut.name),Ge.set("look",bh(ut.look)),Ge.set("pet",ut.pet),Ge.set("room",ut.room),Ge.set("friends",ut.friends.slice(-60)),Ge.set("snd",ut.snd)},Bo="";try{Bo=localStorage.getItem("memad-dev")||""}catch{}if(!/^[a-z0-9]{8}$/.test(Bo)){Bo=(Math.random().toString(36).slice(2)+"00000000").slice(0,8);try{localStorage.setItem("memad-dev",Bo)}catch{}}var kt="u"+Bo+Math.random().toString(36).slice(2,6),di=Ge.get("block",[]),ds={has:i=>di.some(t=>t.d===String(i).slice(0,9))};function lS(i,t){ds.has(i)||(di.push({d:i.slice(0,9),n:t}),Ge.set("block",di))}function mg(i){di=di.filter(t=>t.d!==i),Ge.set("block",di)}var ni,Jo=()=>{try{ni??(ni=new(window.AudioContext||window.webkitAudioContext)),ni.state==="suspended"&&ni.resume()}catch{}};addEventListener("pointerdown",Jo,{passive:!0});function hs(i,t="sine",e=.12,n=.13){!ut.snd||!ni||i.forEach((s,r)=>{let a=ni.createOscillator(),o=ni.createGain(),l=ni.currentTime+r*.085;a.type=t,a.frequency.setValueAtTime(s,l),o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(e,l+.012),o.gain.exponentialRampToValueAtTime(8e-4,l+n),a.connect(o).connect(ni.destination),a.start(l),a.stop(l+n+.02)})}var Vt={tap:()=>hs([620],"triangle",.07,.07),pop:()=>hs([520,780],"sine",.1),msg:()=>hs([880,1174],"sine",.09),win:()=>hs([523,659,784,1046],"triangle",.13,.22),pt:()=>hs([784,1046],"triangle",.11),lose:()=>hs([440,370],"sine",.07,.2),go:()=>hs([392,523,659,784,1046,1318],"sine",.09,.25),boing:()=>hs([300,520],"sine",.06,.1)};function xn(i){if(!(!ut.snd||!Nd.voice||!window.speechSynthesis))try{speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(i.replace(/״/g,"").replace(/מ־/g,"מ "));t.lang="he-IL",t.rate=.92;let e=speechSynthesis.getVoices().find(n=>/^(he|iw)/i.test(n.lang));e&&(t.voice=e),speechSynthesis.speak(t)}catch{}}{let i=!1;try{i=!!document.createElement("canvas").getContext("webgl2")}catch{}if(!i)throw le.innerHTML='<div class="sheet"><h2>הממד הוא בתלת ממד, והדפדפן הזה לא מצליח להציג אותו</h2><p class="sm">אפשר לנסות דפדפן אחר או מכשיר אחר.</p></div>',new Error("no webgl2")}var Ji=new yo({canvas:Ct("#c"),antialias:!0,powerPreference:"high-performance"});Ji.toneMapping=ta;Ji.toneMappingExposure=1.06;Ji.shadowMap.enabled=!0;Ji.shadowMap.type=rr;var zn=new Tn(42,1,.1,160),Dn=1,tn=1,kh=Math.min(devicePixelRatio||1,2),Fd=()=>{Dn=innerWidth,tn=innerHeight,Ji.setPixelRatio(kh),Ji.setSize(Dn,tn,!1),zn.aspect=Dn/tn,zn.updateProjectionMatrix()};addEventListener("resize",Fd);Fd();var It={look:new D(0,1,0),d:9,pitch:.5,yaw:0,ox:0,oy:0,tl:new D(0,1,0),td:9,tp:.5,ty:0,snap:1};function cS(i){let t=It.snap?1:1-Math.exp(-4.5*i);It.snap=0,It.look.lerp(It.tl,t),It.d+=(It.td-It.d)*t,It.pitch+=(It.tp-It.pitch)*t,It.yaw+=(It.ty-It.yaw)*t;let e=Ct(".sheet",le),n=0,s=0;if(e){let a=e.getBoundingClientRect();Dn>=820&&Dn>tn||tn<=480?n=a.right/2:s=(tn-e.offsetHeight>0?e.offsetHeight:0)/2}It.ox+=(n-It.ox)*t,It.oy+=(s-It.oy)*t,zn.setViewOffset(Dn,tn,-It.ox,It.oy,Dn,tn);let r=Math.cos(It.pitch);zn.position.set(It.look.x+Math.sin(It.yaw)*r*It.d,It.look.y+Math.sin(It.pitch)*It.d,It.look.z+Math.cos(It.yaw)*r*It.d),zn.lookAt(It.look)}var Wh=new yo({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Wh.setSize(144,144,!1);Wh.toneMapping=ta;var $h=new ys,gd=new Tn(26,1,.1,30);$h.add(new ir("#ffffff","#a99ad6",2.1));{let i=new sr("#fff",2.1);i.position.set(2,4,5),$h.add(i)}function yd(i,t,e,n=0){return $h.add(i),gd.position.set(Math.sin(n)*e,t+e*.12,Math.cos(n)*e),gd.lookAt(0,t,0),Wh.render($h,gd),i.removeFromParent(),Wh.domElement}var _d={};function Vs(i){if(_d[i])return _d[i];let t=new oa(la(i),1);t.update(.016);let e=yd(t.g,1,4.1,.22).toDataURL();return t.dispose(),_d[i]=e}var me="",Ri=null,pi=null,Bs=null,Xt=null,ii=!1,ht=null;var Ft=0,oe=null,Ae=null,J0=null,Md=0,Ot=new Map,j0=0,ei=new D;function bd(i,t){let e=document.createElement("div");return e.className="lb "+i,e.innerHTML=`<b>${Re(t)}</b>`,pg.append(e),e}function Sd(i,t,e,n,s=1){ei.set(t,e,n).project(zn);let r=ei.z<1&&Math.abs(ei.x)<1.3&&Math.abs(ei.y)<1.3;if(i.style.display=r?"":"none",r){let a=(ei.x+1)/2*Dn,o=(1-ei.y)/2*tn;i.style.transform=`translate(${a.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,-100%) scale(${s.toFixed(2)})`,i.style.zIndex=Math.round((1-ei.z)*1e5)}}var mr=class{constructor(t,e,n={}){this.id=t,this.bot=n.bot,this.me=n.me,this.r=e,this.mini=new oa(la(e.l),!n.me),this.pos=this.mini.g.position,this.pos.set(e.x||0,0,e.z||0),this.tg=new D(e.tx??e.x??0,0,e.tz??e.z??0),this.sp=0,this.air=0,this.lb=bd(n.me?"me":"",e.n),this.petSet(e),this.sk=e.s&&e.s.k,this.ek=e.e&&e.e.k,this.seen=performance.now(),Ri.add(this.mini.g)}petSet(t){let e=`${t.pt||0}.${t.pc||0}.${t.pn||""}`;e!==this.pk&&(this.pk=e,this.pet&&(this.pet.dispose(),this.pl?.remove(),this.pet=null),t.pt&&(this.pet=new So(t.pt,t.pc,t.pn,!this.me),this.pet.g.position.set(this.pos.x-.9,0,this.pos.z-.4),Ri.add(this.pet.g),this.pl=t.pn?bd("pet",t.pn):null,this.v=void 0))}upd(t){let e=this.r;this.r=t,this.seen=performance.now(),t.l!==e.l&&this.mini.set(la(t.l)),t.n!==e.n&&(this.lb.firstChild.textContent=t.n),this.petSet(t),t.tx!=null&&(t.x!==e.x||t.z!==e.z||t.tx!==e.tx||t.tz!==e.tz)&&(this.tg.set(t.tx,0,t.tz),Math.hypot(t.x-this.pos.x,t.z-this.pos.z)>3.5&&this.pos.set(t.x,0,t.z)),t.s&&t.s.k!==this.sk&&(this.sk=t.s.k,Ug(this,t.s)),t.e&&t.e.k!==this.ek&&(this.ek=t.e.k,t.e.i&&this.mini.emote(t.e.i)),this.lb.classList.toggle("busy",!!t.b)}bubble(t,e){let n=e?["✏️",e]:Ci[t];if(!n)return;this.lb.querySelector("p")?.remove();let s=document.createElement("p");s.textContent=e||n[0]+" "+n[1],this.lb.prepend(s),clearTimeout(this.bt),this.bt=setTimeout(()=>s.remove(),5200)}tick(t){let e=this.tg.x-this.pos.x,n=this.tg.z-this.pos.z,s=Math.hypot(e,n),r=0;if(s>.07){r=Math.min(this.spd||(me==="home"?3.1:4.6),s*5+.6);let l=Math.min(r*t,s);this.pos.x+=e/s*l,this.pos.z+=n/s*l,this.mini.wantYaw=Math.atan2(e,n)}else this.mv&&this.me&&me==="world"&&setTimeout(()=>ya(1),60),this.faceTo!=null&&(this.mini.wantYaw=this.faceTo);this.mv=s>.07,pi&&me==="world"&&pi.fix(this.pos),this.me&&s>.07&&(this.stuck=Math.hypot(this.pos.x-(this.lx??0),this.pos.z-(this.lz??0))<.006?(this.stuck||0)+t:0,this.lx=this.pos.x,this.lz=this.pos.z,this.stuck>.35&&(this.tg.copy(this.pos),this.stuck=0,ya(1)));let a=me==="world"?f0:y0;this.pos.y+=(a(this.pos.x,this.pos.z)-this.pos.y)*(1-Math.exp(-16*t));let o=0;if(me==="world")if(Wi.find(c=>Math.hypot(this.pos.x-c.x,this.pos.z-c.z)<c.r)){this.tt=(this.tt||0)+t;let c=Math.abs(Math.sin(this.tt*3.6));o=.3+c*2.1,this.me&&c<.12&&this.tt-(this.tb||0)>.4&&(this.tb=this.tt,Vt.boing())}else this.tt=this.tb=0;this.mini.update(t,r,o),this.pet&&this.petStep(t,a)}petStep(t,e){let n=this.pet.g.position,s=this.pos,r=1.15;if(me==="world"){let a=Wi.find(o=>Math.hypot(this.pos.x-o.x,this.pos.z-o.z)<o.r+.5);if(a){let o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l)||1,h=a.r+.95;c>9&&n.set(a.x+h,0,a.z+.4),s={x:a.x+o/c*h,z:a.z+l/c*h},r=.25}}if(this.pet.update(t,s,e,r),me==="world")for(let a of Wi){let o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l),h=a.r+.7;c<h&&(n.x=a.x+(c?o/c:1)*h,n.z=a.z+(c?l/c:0)*h)}}tags(){let t=zn.position.distanceTo(this.pos),e=Math.min(1.1,Math.max(.8,13/t)),n=this.pos.y+this.mini.H+this.mini.in.position.y+.22;if(this.top=n,Sd(this.lb,this.pos.x,n,this.pos.z,e),this.pl)if(t<15&&(this.me||me==="home"||t<13)){let s=this.pet.g.position;Sd(this.pl,s.x,s.y+this.pet.H+.12+this.pet.in.position.y,s.z,e)}else this.pl.style.display="none"}vis(t){t!==this.v&&(this.v=t,this.mini.g.visible=t,this.pet&&(this.pet.g.visible=t),this.lb.style.visibility=t?"":"hidden",this.pl&&(this.pl.style.visibility=t?"":"hidden"))}drop(){this.mini.dispose(),this.pet?.dispose(),this.lb.remove(),this.pl?.remove(),clearTimeout(this.bt)}},Od=()=>({n:ut.name,l:bh(ut.look),pt:ut.pet.w?ut.pet.t:0,pc:Ud(),pn:ut.pet.w&&ut.pet.t?ut.pet.n:""});function gg(){for(let i of Ot.values())i.drop();Ot.clear(),Os(".lb",pg).forEach(i=>i.remove())}var wd=performance.now(),Gh=0,K0=0;function _g(i){requestAnimationFrame(_g);let t=(i-wd)/1e3;wd=i;let e=Math.min(t,.05);if(Ft+=e,t<.5&&(Gh+=(t-Gh)*.03,Ft-K0>4&&(K0=Ft,Gh>.034&&(kh>1?(kh=Math.max(1,kh-.5),Fd()):Ji.shadowMap.enabled&&(Ji.shadowMap.enabled=!1,Ri?.traverse(n=>{n.material&&(n.material.needsUpdate=!0)}))))),!!Ri){me==="world"?Tg(e):hS(e);for(let n of Ot.values())n.tick(e);if((me==="world"?pi:Bs).update(Ft),me==="world"){let n=Ri.userData.sun;n.target.position.copy(It.look),n.position.set(It.look.x+7,14,It.look.z+8)}cS(e),Ji.render(Ri,zn);for(let n of Ot.values())n.tags();if(me==="world")for(let n of Qe)n.lb&&(Fe||oe&&oe.pl.includes(kt)&&Ho(ht,n)?n.lb.style.display="none":Sd(n.lb,n.x,n.n>2?.9:2.05,n.n>2?n.z-n.r*.6:n.z-n.r,Math.min(1,15/zn.position.distanceTo(ei.set(n.x,0,n.z)))))}}var gr=[],zo=null;function Bd(i){Je(),pS(),me="home",gg(),Bs?.dispose(),Bs=$f(nn,ut.room),Ri=Bs.scene,ht=new mr("me",{...Od(),pt:ut.pet.t,pn:ut.pet.t?ut.pet.n:"",x:.3,z:.6},{me:1}),ht.mini.yaw=.15,ht.faceTo=.15,Ot.set("me",ht),It.snap=1,i?xa():jh(),vg()}function Q0(){let i=$f(nn,ut.room);for(let t of Ot.values())i.scene.add(t.mini.g),t.pet&&i.scene.add(t.pet.g);Bs.dispose(),Bs=i,Ri=i.scene}function hS(){let i=Ct(".design",le);if(gr.length){let t=gr[0];if(ht.tg.set(t[0],0,t[1]),Math.hypot(ht.pos.x-t[0],ht.pos.z-t[1])<.25&&(gr.shift(),!gr.length&&zo)){let e=zo;zo=null,e()}It.tl.set(ht.pos.x,ht.pos.y+1,ht.pos.z*.5+.4),It.td=_a(6),It.tp=.32,It.ty=.15}else if(i){let t=i.dataset.tab==="room",e=i.dataset.tab==="pet";t?(It.tl.set(-.1,1.6,-.4),It.td=_a(6.6),It.tp=.34,It.ty=.2):(It.tl.set(ht.pos.x-(e?.35:0),.92,ht.pos.z),It.td=_a(e?3.3:2.5,3.1),It.tp=.13,It.ty=0),ht.faceTo=i.dataset.tab==="k"?Math.PI-.55:Math.sin(Ft*.7)*.35}else It.tl.set(.35,1.35,0),It.td=_a(6.9),It.tp=.34,It.ty=.16,ht.faceTo=.15}function _a(i,t=0){let e=Ct(".sheet",le),n=e&&(Dn>=820&&Dn>tn||tn<=480),s=n?Dn-e.getBoundingClientRect().right:Dn,r=e&&!n?tn-e.offsetHeight:tn,a=Math.tan(zn.fov*Math.PI/360);return Math.max(i/2/(a*s/tn),i*.62/2/(a*r/tn),t)}function jo(i=""){return`<div class="top"><h1>${Nd.name}</h1><span class="sp"></span>${i}<button class="ic" data-a="snd" aria-label="צלילים">${ut.snd?"🔊":"🔇"}</button></div>`}function jh(){if(le.innerHTML=jo('<span class="cnt" hidden></span>')+`<div class="homeb"><p class="here" role="status" hidden></p><button class="btn hot big" data-a="enter">להיכנס לממד ✨</button><div class="r"><button class="btn pale" data-a="design">🎨 לעצב</button><button class="btn pale" data-a="pet">${ut.pet.t?wo[ut.pet.t]+" "+(ut.pet.w?"באה איתי":"נשארת בבית"):"🐾 להביא חיה"}</button><button class="btn pale" data-a="room">🛋️ החדר</button>${di.length?`<button class="btn pale" data-a="blocked">🙈 חסומים (${di.length})</button>`:""}</div></div>`,_r(),ut.pet.t){let i=Ct("[data-a=pet]",le);i.textContent=`${wo[ut.pet.t]} ${ut.pet.n||wh[ut.pet.t]}`}}var xg=[["b","🫧","גוף",["b","p"]],["e","👀","פנים",["e","m"]],["r","💇","תסרוקת",["r"]],["t","🐰","אוזניים",["t"]],["w","👕","בגדים",["w"]],["h","🧢","כובעים",["h"]],["g","🕶️","משקפיים",["g"]],["n","🎀","צוואר",["n"]],["k","🎒","על הגב",["k"]],["d","🎈","ביד",["d"]],["pet","🐾","חיה",[]],["room","🛋️","החדר",[]]],Yi="b",Xh=0;function xa(i){i&&(Yi=i);let t=!ut.name;le.innerHTML=jo('<span class="cnt" hidden></span><button class="ic" data-a="dice" aria-label="הפתעה">🎲</button>')+`<div class="sheet design" data-tab="${Yi}"><div class="field"><input id="nm" maxlength="12" autocomplete="off" placeholder="השם שלך (רק שם פרטי)" value="${Re(ut.name)}" aria-label="שם פרטי"><button class="btn mint" data-a="done">${t?"זה אני!":"סיימתי"}</button></div><div class="tabs">${xg.map(e=>`<button data-tab="${e[0]}" class="${e[0]===Yi?"on":""}">${e[1]} ${e[2]}</button>`).join("")}</div><div class="opts"></div></div>`,Ct("#nm").oninput=e=>{ut.name=Ah(e.target.value),ht.lb.firstChild.textContent=ut.name||"?",Ct(".field").classList.remove("bad"),ti()},_r(),Ct("#nm").onkeydown=e=>{e.key==="Enter"&&e.target.blur()},Us()}var ga=(i,t,e=un)=>`<div class="strip">${e.map((n,s)=>`<button class="sw ${s===t?"on":""}" style="background:${n}" data-f="${i}" data-i="${s}" aria-label="צבע ${s+1}"></button>`).join("")}</div>`;function Us(i){let t=Ct(".opts",le);if(!t)return;let e=i?Os(".strip",t).map(c=>c.scrollLeft):[],n=i?t.scrollTop:0,s=xg.find(c=>c[0]===Yi),r="";if(Yi==="pet")r=`<div class="strip">${wh.map((c,h)=>`<button class="op ${h===ut.pet.t?"on":""}" data-pet="${h}"><div>${h?wo[h]:"✖️"}<span>${h?c:"בלי חיה"}</span></div></button>`).join("")}</div>`,ut.pet.t&&(r+=ga("petc",ut.pet.c,bo)+`<p class="sm">💇 תסרוקת לחיה</p><div class="strip">${Array.from({length:r0+1},(c,h)=>`<button class="op ${(ut.pet.h|0)===h?"on":""}" data-ph="${h}" aria-label="תסרוקת ${h}"><canvas width="144" height="144"></canvas></button>`).join("")}</div>`+(ut.pet.h?ga("phc",ut.pet.hc|0):"")+`<div class="field"><input id="pn" maxlength="10" autocomplete="off" placeholder="איך קוראים לחיה?" value="${Re(ut.pet.n)}" aria-label="שם החיה"></div><button class="btn ${ut.pet.w?"mint":"pale"}" data-a="petgo">${ut.pet.w?"✓ באים יחד לממד":"החיה מחכה בבית"}</button>`);else if(Yi==="room")r=`<p class="sm">קירות</p>${ga("rw",ut.room.w,ca.wall)}<p class="sm">רצפה</p>${ga("rf",ut.room.f,ca.floor)}<div class="strip">${ca.items.map((c,h)=>`<button class="op ${ut.room.i>>h&1?"on":""}" data-ri="${h}"><div>${["🎈","🚩","⛺","🏀","🏆","🪴"][h]}<span>${c}</span></div></button>`).join("")}</div>`;else for(let c of s[3]){r+=`<div class="strip">${Array.from({length:aa[c].n},(f,u)=>c==="t"&&u>4&&u<8&&ut.look.t!==u?"":`<button class="op ${ut.look[c]===u?"on":""}" data-f="${c}" data-i="${u}" aria-label="אפשרות ${u+1}"><canvas width="144" height="144"></canvas></button>`).join("")}</div>`,c==="b"&&(r+=ga("c",ut.look.c));let h=aa[c].c;h&&ut.look[c]&&(r+=ga(h,ut.look[h]))}t.innerHTML=r,Os(".strip",t).forEach((c,h)=>c.scrollLeft=e[h]||0),t.scrollTop=n;let a=Ct("#pn");a&&(a.oninput=()=>{ut.pet.n=Ah(a.value).slice(0,10),ti(),Fo()});let o=++Xh,l=Os("canvas",t).map(c=>[c,c.parentNode.dataset]);(function c(){if(o!==Xh||!l.length)return;let[h,f]=l.shift();if(f.ph!==void 0){let g=new So(ut.pet.t,Ud({h:+f.ph}),"",1);return g.update(.016,{x:0,z:.1}),g.g.rotation.y=.5,h.getContext("2d").drawImage(yd(g.g,g.H*.52,1.55+g.H*1.55),0,0),g.dispose(),void requestAnimationFrame(c)}let u={...ut.look,[f.f]:+f.i};(f.f==="t"||f.f==="r")&&(u.h=0),f.f==="e"&&(u.g=0);let d=new oa(u,1);d.update(.016);let m={e:[1,2.5],m:[.85,2.3],g:[1,2.7],h:[1.15,3.5],t:[1.1,3.6],r:[1.02,3.5,.55],n:[.8,2.9],k:[.85,3.8,2.6],d:[.95,4]}[f.f]||[.85,3.7];h.getContext("2d").drawImage(yd(d.g,...m),0,0),d.dispose(),requestAnimationFrame(c)})()}function Fo(){ht.petSet({pt:ut.pet.t,pc:Ud(),pn:ut.pet.t?ut.pet.n:""})}function tg(){ht.mini.set(ut.look),ti()}var qi=new Map,zd={},Mr=null,Do=0;async function vg(){if(!(Mr||Do||!fi||Zo)){Do=1;try{let i=await Jh(fi);if(me!=="home"){Do=0;return}qi.clear();let t=1;setTimeout(()=>{t=0},1500),Mr=i.child("players",(e,n)=>{e===kt||!n||!n.n||(qi.set(e,{n:n.n,l:n.l,s:performance.now()}),_r(),t||yg(n))},(e,n)=>{let s=qi.get(e);s&&n?(s.s=performance.now(),n.n&&(s.n=n.n)):n&&n.n&&e!==kt&&(qi.set(e,{n:n.n,l:n.l,s:performance.now()}),_r())},e=>{let n=qi.get(e);n&&(zd[n.n]=performance.now()),qi.delete(e),_r()}),_r()}catch(i){if(To(i)&&(fi="",Ge.set("code",""),me==="home"))return Do=0,Kh("הקוד התחלף. מה הקוד החדש?")}Do=0}}function uS(){Mr?.(),Mr=null}setInterval(()=>{if(me!=="home"||!Mr||document.hidden)return;let i=performance.now(),t=0;for(let[e,n]of qi)i-n.s>8e4&&(qi.delete(e),t=1);t&&_r()},1e4);function _r(){if(me!=="home")return;let i=qi.size,t=Ct(".cnt",le),e=Ct(".here",le);if(t&&(t.hidden=!Mr,t.textContent="👥 "+i),e){e.hidden=!Mr;let n=[...qi.values()].map(s=>Re(s.n));e.innerHTML=i?`<b>${i===1?"ילד אחד בממד עכשיו":i+" ילדים בממד עכשיו"}</b><br>${n.slice(0,4).join(", ")}${i>4?` ועוד ${i-4}`:""}`:"אין כרגע ילדים בממד. אפשר להיכנס ראשונים!"}}function yg(i){performance.now()-(zd[i.n]||-1e9)<2e4||oe||Ae||Ct(".gate",le)||Ct(".inv",le)||(Vt.msg(),en(`<img src="${Vs(i.l)}" alt=""><div><b>${Re(i.n)}</b> בממד עכשיו!</div>`,3e3))}var Vn="",Bh=0,zh=0;function Kh(i){Bd(),Vn="",Oo(i)}function Oo(i,t){let e=nn==="h3"?"הכיתה":"הגן";le.innerHTML=jo()+`<div class="sheet gate"><h2>${i||`מה הקוד של ${e}?`}</h2><div class="pin ${t?"bad":""}" dir="ltr" role="status" aria-label="הוקלדו ${Vn.length} ספרות מתוך 6">${[0,1,2,3,4,5].map(n=>`<i class="${n<Vn.length?"f":""}">${Vn[n]||""}</i>`).join("")}</div><div class="pad" dir="ltr">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join("")}<span></span><button data-k="0">0</button><button data-k="x" aria-label="מחיקה">⌫</button></div></div>`}async function Td(i){if(Bh||!Ct(".gate",le)||(i==="x"?Vn=Vn.slice(0,-1):Vn.length<6&&(Vn+=i),Vt.tap(),Oo(),Vn.length<6))return;Bh=1,Oo("בודקים…");let t=null;try{await Jh(Vn)}catch(s){t=s}if(!t){fi=Vn,Ge.set("code",Vn),zh=0,Bh=0,Vn="",Vt.win(),ht.mini.emote("dance"),ut.name?jh():xa(),vg();return}let e=To(t);e||console.warn("memad: gate",t.message),e&&zh++,Vn="",Vt.lose(),ht.mini.emote("sad");let n=e?"הקוד לא נכון. ננסה שוב?":"אין חיבור. בודקים את האינטרנט ומנסים שוב.";Oo(n,1),xn(n),e&&zh>=5&&(await Vo(15e3),zh=3,Ct(".gate",le)&&Oo()),Bh=0}addEventListener("keydown",i=>{Ct(".gate",le)&&(/^\d$/.test(i.key)?Td(i.key):i.key==="Backspace"&&Td("x"))});var us=Ct("#fade"),Vo=i=>new Promise(t=>setTimeout(t,i));async function fS(){if(!ut.name)return dS();le.innerHTML=jo(),Vt.go(),ht.petSet(Od());let i=Mg();gr=[[2.7,.95],[7.7,.95],[9.35,.95]],await new Promise(t=>{zo=t,setTimeout(t,6500)}),us.textContent="",us.style.background=nn==="h3"?"#d9ccff":"#ffe9b8",us.classList.add("on"),await Vo(430),us.textContent="נכנסים…",await i,gr=[],zo=null,!Xt&&!ii?Kh("הקוד התחלף. מה הקוד החדש?"):kd(),await Vo(200),us.textContent="",us.classList.remove("on")}function dS(){xa("b"),Ct(".field").classList.add("bad"),Ct("#nm").focus(),xn("איך קוראים לך?")}async function Mg(){if(ii=!1,Xt=null,Zo){ii=!0;return}try{Xt=await Jh(fi)}catch(i){if(To(i)){fi="",Ge.set("code","");return}console.warn("memad: offline",i&&i.message),ii=!0}}var xr=[];function kd(){Je(),me="world",gg(),Bs?.dispose(),Bs=null,pi??(pi=v0(nn)),Ri=pi.scene;let i={...Od(),x:0,z:-15,tx:(Math.random()-.5)*4,tz:-6.2+Math.random(),b:0,pad:0};ht=new mr(kt,i,{me:1}),ht.mini.yaw=0,Ot.set(kt,ht),Md=Ft;for(let e of Qe)e.lb=bd("pad",""),e.txt="";if(It.snap=1,It.zoom=It.zoom||1,It.tl.set(0,1,-9),Tg(0),mS(),Vt.pop(),Xt){Zi=0;let e=bg=()=>{if(!Xt)return;let n=Ge.get("mine",[]);for(let s of n)s!==kt&&Xt.remove("players/"+s);Ge.set("mine",[kt]),Xt.disc("players/"+kt),Xt.set("players/"+kt,{...ht.r,x:+ht.pos.x.toFixed(2),z:+ht.pos.z.toFixed(2)}).then(()=>{let s=Xt;if(s)return Wo?s.vo||(s.vo=1,sg(s)):s.set("voice/"+kt,{k:"0",a:""}).then(()=>{Wo=!0,s.remove("voice/"+kt),Xt===s&&!s.vo&&(s.vo=1,sg(s))}).catch(()=>{}),Pd||s.set("players/"+kt+"/s",{i:-1,k:"0",t:"·"}).then(()=>{Pd=!0})}).catch(()=>{})};xr.push(Xt.conn(n=>{for(let s of Ot.values())s.seen=performance.now();n&&me==="world"&&!Zi&&e()})),xr.push(Xt.child("players",(n,s)=>{n!==kt&&s&&s.n&&!Ot.has(n)&&me==="world"&&Ot.size<48&&(Ot.set(n,new mr(n,s)),vr(),Ft-Md>3&&yg(s))},(n,s)=>{if(n!==kt&&s&&s.n){let r=Ot.get(n);r?r.upd(s):Ot.set(n,new mr(n,s))}},n=>{if(n!==kt&&Ot.get(n)&&(zd[Ot.get(n).r.n]=performance.now()),n===kt){!Zi&&!document.hidden&&setTimeout(()=>{me==="world"&&!Zi&&e()},600);return}let s=Ot.get(n);s&&(s.drop(),Ot.delete(n),vr(),Ae===n&&Je())})),xr.push(Xt.child("inv/"+kt,(n,s)=>NS(n,s),()=>{},()=>{J0&&(J0=null,Ct(".inv")?.remove())})),Xt.disc("inv/"+kt),Xt.once("games").then(n=>{for(let s in n||{})n[s].c>Date.now()-3*36e5||Xt.remove("games/"+s)}).catch(()=>{})}wS(),uS(),(ii?[...rg,...Nd.bots.slice(0,3).map(e=>({n:e}))]:rg).forEach((e,n)=>{let s=e.l?{...la(""),...e.l}:Sh(),r=n*2.3+1,a=e.l?0:1+n%8,o=new mr("z"+n,{n:e.n,l:bh(s),x:Math.sin(r)*5,z:Math.cos(r)*4+2,pt:a,pc:n%bo.length,pn:""},{bot:1});o.nx=Ft+1+n,Ot.set("z"+n,o)}),vr(),ii&&en(`<p class="sm">${Zo?"זה ממד לאימון.":"אין כרגע חיבור לחברים."} בינתיים משחקים עם ממדונים של המחשב.</p>`,7e3)}function pS(){me==="world"&&(oe&&yr(!0),Fe&&tu(),Hn?.r&&Hn.r.stop(),Hn=null,ko?.stop?.(),Xt&&Wo&&Xt.remove("voice/"+kt),xr.splice(0).forEach(i=>i&&i()),Xt&&(Xt.undisc("players/"+kt),Xt.remove("players/"+kt),Xt.remove("inv/"+kt)),Xt=null,Ae=null,Qe.forEach(i=>i.lb=null))}var Zi=0,bg=null,Ed=null,eg=0;function Sg(){me!=="world"||!Xt||Zi||(oe&&yr(!0),Fe&&tu(),Zi=1,Xt.remove("players/"+kt),Xt.remove("inv/"+kt))}function wg(){clearTimeout(Ed);for(let i of Ot.values())i.seen=performance.now();Zi&&(Zi=0,me==="world"&&Xt&&bg?.())}addEventListener("pagehide",Sg);addEventListener("pageshow",i=>{i.persisted&&wg()});document.addEventListener("visibilitychange",()=>{clearTimeout(Ed),document.hidden?Ed=setTimeout(Sg,12e3):wg()});setInterval(()=>{let i=performance.now(),t=i-eg;if(eg=i,!(me!=="world"||!Xt||Zi||document.hidden)){Ii({e:{i:"",k:Math.random().toString(36).slice(2,6)}});for(let e of[...Ot.values()])e.me||e.bot||(t>32e3?e.seen=i:i-(e.seen||i)>75e3&&Xt.remove("players/"+e.id))}},2e4);async function Qh(){me!=="world"||us.classList.contains("on")||(us.classList.add("on"),await Vo(400),Bd(),await Vo(120),us.classList.remove("on"))}var Ii=i=>{Object.assign(ht.r,i),Zi||Xt?.update("players/"+kt,i).catch(()=>{})},ng=0,ig=null;function ya(i){let t=performance.now();if(clearTimeout(ig),!i&&t-ng<330){ig=setTimeout(()=>ya(1),340);return}ng=t,me==="world"&&Ii({x:+ht.pos.x.toFixed(2),z:+ht.pos.z.toFixed(2),tx:+ht.tg.x.toFixed(2),tz:+ht.tg.z.toFixed(2)})}function ks(i,t){if(oe&&oe.st==="play")return;let e={x:i,z:t};pi.fix(e),ht.tg.set(e.x,0,e.z),ht.faceTo=null,ya()}var Ko=()=>[...Ot.values()].filter(i=>!ds.has(i.id));function vr(){let i=Ct(".cnt");i&&(i.textContent=ii?"🤖 אימון":"👥 "+[...Ot.values()].filter(t=>!t.bot).length)}var xd=0;setInterval(async()=>{if(!(!ii||Zo||!fi||me!=="world"||oe||Ae||xd||document.hidden)){xd=1;try{let i=await Jh(fi);ii&&me==="world"&&!oe&&!Ae&&(ii=!1,Xt=i,kd(),en('<p class="sm">התחברנו! עכשיו רואים את כולם.</p>'))}catch(i){To(i)&&(fi="",Ge.set("code",""),Qh().then(()=>Kh("הקוד התחלף. מה הקוד החדש?")))}xd=0}},15e3);function mS(){le.innerHTML=jo('<span class="cnt"></span>').replace("<h1>",'<button class="ic" data-a="home" aria-label="הביתה">🏠</button><h1>')+`<div class="ems" hidden>${[["wave","👋","נפנוף"],["jump","🦘","קפיצה"],["dance","🕺","ריקוד"],["spin","🌀","סיבוב"]].map(([i,t,e])=>`<button class="ic" data-em="${i}" aria-label="${e}">${t}</button>`).join("")}</div><div class="dock"><button class="ic" data-a="ems" aria-label="תנועות">🕺</button><button class="ic" data-a="sayall" aria-label="לדבר">💬</button><button class="ic" data-a="games" aria-label="משחקים לכולם">🎮</button></div>`,vr()}var ci={};addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(ci[i.key]=1)});addEventListener("keyup",i=>{delete ci[i.key]});addEventListener("blur",()=>{for(let i in ci)delete ci[i]});var hi=null;function Tg(i){let t=(ci.ArrowRight||ci.d?1:0)-(ci.ArrowLeft||ci.a?1:0),e=(ci.ArrowDown||ci.s?1:0)-(ci.ArrowUp||ci.w?1:0);if((t||e)&&!Ae){let a=Math.hypot(t,e);ks(ht.pos.x+t/a*1.6,ht.pos.z+e/a*1.6)}else if(hi&&hi.move){let a=Dd(hi.x,hi.y);a&&ks(a.x,a.z)}let n=_a(Dn<tn?8.2:13,10.5),s=!1,r=oe?Ko().filter(a=>oe.pl.includes(a.id)):Ae&&Ot.get(Ae)?[ht,Ot.get(Ae)]:null;if(r&&r.length>1){let a=0,o=0;r.forEach(l=>{a+=l.pos.x/r.length,o+=l.pos.z/r.length}),It.tl.set(a,1.3,o),It.td=_a(r.length>2?6.6:4.6,6),s=o<1&&Math.abs(a)<5,It.tp=.3;for(let l of r)l.faceTo=r.length>2?Math.atan2(a-l.pos.x,o-l.pos.z)*.5:Math.atan2(a-l.pos.x,o-l.pos.z+.9)}else It.tl.set(ht.pos.x*.94,1+ht.pos.y*.6,ht.pos.z-.6),It.td=n*It.zoom,It.tp=.62;pi.mid(!s);for(let a of Ot.values()){let o=r&&r.length>1&&!r.includes(a)&&a.pos.z>It.tl.z+.6&&a.pos.z<It.tl.z+It.td&&Math.abs(a.pos.x-It.tl.x)<4;a.vis(!o&&!ds.has(a.id))}ht.pos.z<-14.5&&ht.tg.z<-14.5&&Math.abs(ht.pos.x)<1.4&&Ft-Md>4&&Qh(),Fe?SS(i):gS(i),!Fe&&Ft-j0>.3&&(j0=Ft,_S())}function sg(i){i.disc("voice/"+kt),xr.push(i.val("voice/"+kt,Pg))}var rg=[{n:"רובי 🤖",l:{b:2,c:13,t:3,tc:0,e:0,m:0,p:4,pc:2}},{n:"רובינה 🤖",l:{b:0,c:13,e:0,m:0,h:0,w:5,wc:10,n:3,nc:9,r:12,rc:9}},{n:"גיזמו 🤖",l:{b:4,c:13,t:3,tc:5,e:3,m:2,n:2,nc:6}}];function Gd(i,t,e){if(!i||i.busy)return;let n=s=>{let r=[...Ot.values()].filter(o=>o.bot&&o.goal&&o.goal.p===s).length,a=r*2.1+.6;i.goal={p:s,x:s.x+Math.sin(a)*s.r*.45,z:s.z+Math.cos(a)*s.r*.45,t:Ft+30},i.follow=0,e&&ks(s.x-s.r*.4,s.z+.2)};if(t===35)i.goal=null,i.follow=Ft+40;else if(t===36){let s=Wi.slice().sort((r,a)=>Math.hypot(r.x-ht.pos.x,r.z-ht.pos.z)-Math.hypot(a.x-ht.pos.x,a.z-ht.pos.z))[0];i.follow=0,i.goal={x:s.x+.5,z:s.z,t:Ft+14},e&&ks(s.x-.5,s.z)}else if(t===37||t===38)n(Qe.find(s=>s.id===t-34));else if(Eo[t]){let s=Qe.find(r=>r.g===Eo[t]);if(s)n(s);else if(fd[nn].includes(Eo[t]))i.goal={x:ht.pos.x+1.7,z:ht.pos.z,t:Ft+6},setTimeout(()=>{!oe&&!Fe&&!i.busy&&me==="world"&&el(Eo[t],[ht,i])},1800);else return!1}else if(t===14)n(Qe.filter(s=>s.n===2).sort((s,r)=>Math.hypot(s.x-ht.pos.x,s.z-ht.pos.z)-Math.hypot(r.x-ht.pos.x,r.z-ht.pos.z))[0]);else return!1;return!0}function qh(i,t,e){i.r.s={i:t,to:e,k:Math.random()},Ug(i,i.r.s)}function gS(){for(let n of Ot.values())n.spd&&(n.spd=0);let i=[...Ot.values()].filter(n=>n.bot),t=i.filter(n=>!n.busy&&Ae!==n.id),e=Qe.find(n=>n.id===ht.r.pad);if(!e||oe)ht.pt0=Ft;else if(Ft-(ht.pt0??Ft)>(ii?.6:3)){let n=Ko().filter(r=>r.me||(r.bot?r.goal&&r.goal.p===e:r.r.pad===e.id&&!r.r.b)).length,s=e.n-n;for(let r of t)if(s>0&&!(r.goal&&r.goal.p===e)){Gd(r,0);let a=e.n-s;r.goal={p:e,x:e.x+Math.cos(a*2.1)*e.r*.5,z:e.z+Math.sin(a*2.1)*e.r*.4,t:Ft+20},r.follow=0,s--}}for(let n of i){if(n.busy)continue;if(n.goal&&Ft>n.goal.t&&(n.goal=null),n.follow&&Ft>n.follow&&(n.follow=0),n.goal){n.tg.set(n.goal.x,0,n.goal.z),n.faceTo=null,n.nx=Ft+2;continue}if(n.follow){let r=n.pos.x-ht.pos.x,a=n.pos.z-ht.pos.z,o=Math.hypot(r,a)||1;o>1.7&&n.tg.set(ht.pos.x+r/o*1.45,0,ht.pos.z+a/o*1.45),n.nx=Ft+2;continue}if(Ft<n.nx||Ae===n.id)continue;n.nx=Ft+3.5+Math.random()*6,n.faceTo=null;let s=Math.random();if(s<.16)n.mini.emote(["wave","jump","dance","spin"][Math.random()*4|0]);else if(s<.27)qh(n,[0,30,31,14,3][Math.random()*5|0]);else if(s<.36){let r=Wi[Math.random()*2|0];n.tg.set(r.x,0,r.z)}else{let r={x:(Math.random()-.5)*20,z:(Math.random()-.4)*12};pi.fix(r),Qe.some(a=>Math.hypot(r.x-a.x,r.z-a.z)<a.r+.4)||n.tg.set(r.x,0,r.z)}}}var Ho=(i,t)=>Math.hypot(i.pos.x-t.x,i.pos.z-t.z)<t.r*.95;function _S(){let i=Qe.find(e=>Ho(ht,e)),t=i&&!oe?i.id:0;ht.r.pad!==t&&Ii({pad:t});for(let e of Qe){let n=Ko().filter(o=>!o.r.b&&!o.busy&&Ho(o,e)&&(o.me?!oe:o.bot?o.goal&&o.goal.p===e:o.r.pad===e.id)).sort((o,l)=>o.id<l.id?-1:1),s=n.filter(o=>!o.bot).length,r=e.n>2?`מ־${e.n} יוצא 1`:`${Ln[e.g].icon} ${Ln[e.g].name}`,a=r+(n.length?`  ${Math.min(n.length,e.n)}/${e.n}`:"");e.txt!==a&&e.lb&&(e.txt=a,e.lb.firstChild.textContent=a),s&&n.length>=e.n&&n[0]===ht&&!oe?(e.w=(e.w||0)+1,e.w>(e.n>2?4:2)&&(e.w=0,el(e.g,n.slice(0,e.n),!0))):e.w=0}}var va={20:["🏃","תופסת","אחד תופס וכולם בורחים"],21:["💎","חפש את המטמון","מחפשים תיבות מוסתרות. קר, חם, רותח!"]},Fe=null,Qo=i=>Ko().filter(t=>!t.me&&!t.bot&&t.r.pad===i);function xS(){oe||Fe||(Vt.tap(),Je(),ba(`<div class="hd"><div><h2>משחקים לכולם</h2></div><button class="x" data-a="close" aria-label="סגירה">✕</button></div><div class="opts">${[20,21].map(i=>{let t=Qo(i).length;return`<button class="pty" data-p="${i}"><b>${va[i][0]}</b><span><strong>${va[i][1]}</strong><small>${t?`${t} משחקים עכשיו, אפשר להצטרף`:va[i][2]}</small></span></button>`}).join("")}${nn==="h3"?`<button class="pty" data-a="tour"><b>♟️</b><span><strong>טורניר שחמט</strong><small>${ue&&!tl()?ue.st==="play"?"יש טורניר עכשיו, אפשר להציץ":`${Object.keys(ue.pl||{}).length} כבר נרשמו`:"אחד נגד השני, עד הגביע"}</small></span></button>`:""}</div>`,"talk"))}function Eg(i){if(oe||Fe||me!=="world")return;if(ue&&ue.st==="play"&&!tl()&&eu()>=0){en('<p class="sm">יש לך טורניר שחמט. עוד רגע תורך!</p>');return}Je(),Ct(".inv")?.remove();let t=Xt?{set:(n,s)=>Xt.set("games/"+i+"x/"+n,s).catch(()=>{}),on:n=>Xt.val("games/"+i+"x",n),all:n=>Xt.set("games/"+i+"x",n).catch(()=>{}),del:()=>Xt.remove("games/"+i+"x")}:{...Vd(),all(n){this.set("root",n)},del(){}};Fe={k:i,st:t,d:null,t0:Ft,free:Ft,best:0,boxes:[],ring:null,chk:0,beep:0,ready:0},Ii({pad:i}),Fe.off=t.on(n=>{if(!Fe)return;let s=Xt?n:n&&n.root?{...n.root,pl:{...n.root.pl||{},...n.pl||{}}}:null,r=!Fe.ready;Fe.ready=1,vS(s,r)});for(let n of Ot.values())n.bot&&(n.goal=null,n.follow=0);let e=document.createElement("div");e.className="phud",e.innerHTML=`<b class="pi">${va[i][0]}</b><div class="pt"></div><button class="x" data-a="pout" aria-label="יציאה מהמשחק">✕</button>`,le.append(e),Vt.go(),xn(va[i][1]+". "+va[i][2]),Xt&&!Qo(i).length&&Ii({s:{i:i===20?90:91,k:Math.random().toString(36).slice(2,7)}})}function tu(i){let t=Fe;if(!t)return;Fe=null,t.off&&t.off();let e=Qo(t.k);t.k===20&&!e.length||t.k===21&&!e.length?t.st.del():t.k===20&&t.it===kt&&e.length&&t.st.all({t:"tag",c:Date.now(),pl:[e[Math.random()*e.length|0].id]}),t.ring?.removeFromParent();for(let n of t.boxes)n.m?.removeFromParent();if(Ct(".phud",le)?.remove(),me==="world"){Ii({pad:0}),Je();for(let n of Ot.values())n.spd=0,n.bot&&(n.nx=Ft+1)}}function vS(i,t){let e=Fe;if(e.k===20){let n=i&&i.pl&&i.pl[0];if(n&&n!==e.it||i&&i.c!==e.c&&n){e.c=i.c;let s=e.it;e.it=n,e.frz=Ft+(t?0:1.9),e.chk=Ft,n===kt?(e.best=Math.max(e.best,Ft-e.free),Vt.lose(),Gs("spin"),xn("תפסו אותך! עכשיו תורך לתפוס")):s===kt?(e.free=Ft,Vt.pt(),Gs("dance")):Vt.pop(),s&&!t&&Ot.get(n)?.mini.emote("spin")}}else{if(!i||!i.c){(!Qo(21).length||t&&!i)&&Ag();return}if(i.c!==e.c){e.c=i.c;for(let s of e.boxes)s.m?.removeFromParent();e.boxes=yS(i.c).map(([s,r])=>({x:s,z:r,by:null})),e.over=0,e.nm={},Ct(".hend")&&Je()}let n=i.pl||{};e.nm=i.nm||e.nm||{},e.boxes.forEach((s,r)=>{let a=n[r];if(a&&!s.by){s.by=a;let o=Ot.get(a);o&&!ds.has(a)&&(s.nm=o.r.n),t||MS(s,a)}else a&&(s.by=a)}),e.boxes.length&&e.boxes.every(s=>s.by)&&!e.over&&(e.over=1,setTimeout(()=>{Fe===e&&e.over&&bS()},1500))}}var yS=i=>{let t=Ei(i%1e9),e=[],n=0;for(;e.length<6&&n++<900;){let s=t()*6.283,r=4+t()*14.5,a={x:Math.sin(s)*r,z:Math.cos(s)*r},o=a.x,l=a.z;l<-9&&Math.abs(o)<4||Qe.some(c=>Math.hypot(o-c.x,l-c.z)<c.r+.6)||Wi.some(c=>Math.hypot(o-c.x,l-c.z)<c.r+.8)||e.some(c=>Math.hypot(o-c[0],l-c[1])<5)||(pi.fix(a),!(Math.hypot(a.x-o,a.z-l)>.01)&&e.push([o,l]))}return e};function Ag(){let i=Fe;!i||i.k!==21||i.st.all({t:"hunt",c:Date.now(),pl:null})}function MS(i,t){let e=i.m||(i.m=M0());if(e.position.set(i.x,0,i.z),Ri.add(e),i.pop=Ft,t===kt)Vt.win(),qo(),Gs("dance"),xn("מצאת אוצר!");else{Vt.pop();let n=Ot.get(t);n&&(n.mini.emote("dance"),en(`<p class="sm">💎 האוצר הזה של ${Re(n.r.n)}!</p>`,2200))}setTimeout(()=>e.removeFromParent(),2600)}function bS(){let i=Fe,t={};for(let a of i.boxes)t[a.by]=(t[a.by]||0)+1;let e=a=>a===kt?"אני":Ot.get(a)?.r.n||i.boxes.find(o=>o.by===a&&o.nm)?.nm||"מישהו שיצא",n=Object.entries(t).sort((a,o)=>o[1]-a[1]),s=n[0][1],r=(t[kt]||0)===s;r&&(Vt.win(),qo()),ba(`<h2 class="ct">${r?n.filter(a=>a[1]===s).length>1?"תיקו בראש! 🎉":"הכי הרבה אוצרות אצלך! 🎉":`הכי הרבה אוצרות: ${Re(e(n[0][0]))}!`}</h2><div class="rk">${n.map(([a,o])=>`<div class="${a===kt?"me":""}"><b>${Re(e(a))}</b><span>${"💎".repeat(o)}</span></div>`).join("")}</div><div class="endr"><button class="btn mint" data-a="pnew">עוד סיבוב!</button><button class="btn pale" data-a="pout">לצאת</button></div>`,"hend")}function SS(i){let t=Fe,e=Qo(t.k),n=[ht,...e],s=!e.length,r=[...Ot.values()].filter(o=>o.bot&&!ds.has(o.id)),a=Ct(".pt",le);if(!(Ft-t.t0<1||!t.ready))if(t.k===20){let o=s?[ht,...r]:n,l=o.find(h=>h.id===t.it);if(!l){Ft-t.chk>1.2&&n.slice().sort((h,f)=>h.id<f.id?-1:1)[0]===ht&&(t.chk=Ft,t.st.all({t:"tag",c:Date.now(),pl:[o[Math.random()*o.length|0].id]})),a&&(a.textContent="מי יהיה התופס?");return}let c=Ft<t.frz;for(let h of o)h.spd=h===l?c?.01:h.bot?nn==="hadar"?3.3:4.2:5.5:h.bot?nn==="hadar"?2.9:3.7:0;if(t.ring||(t.ring=b0(),Ri.add(t.ring)),t.ring.position.set(l.pos.x,l.pos.y,l.pos.z),t.ring.scale.setScalar(1+Math.sin(Ft*6)*.07),t.ring.getObjectByName("a").position.y=l.mini.H+1.05+Math.sin(Ft*5)*.1,t.ring.rotation.y=Ft*2,!c&&(l===ht||l.bot&&s)){for(let h of o)if(h!==l&&Math.hypot(h.pos.x-l.pos.x,h.pos.z-l.pos.z)<1.35){t.chk=Ft,t.frz=Ft+2,t.st.all({t:"tag",c:Date.now(),pl:[h.id]});break}}if(s){for(let h of r)if(h===l){let f=o.filter(u=>u!==h).sort((u,d)=>Math.hypot(u.pos.x-h.pos.x,u.pos.z-h.pos.z)-Math.hypot(d.pos.x-h.pos.x,d.pos.z-h.pos.z))[0];c||h.tg.set(f.pos.x,0,f.pos.z)}else if(Ft>(h.pn||0)){h.pn=Ft+.45+Math.random()*.5;let f=h.pos.x-l.pos.x,u=h.pos.z-l.pos.z,d=Math.hypot(f,u)||1,m=Math.atan2(f,u)+(Math.random()-.5)*1.5;if(d>9){if(Math.random()<.6)continue;m=Math.random()*6.283}let g={x:h.pos.x+Math.sin(m)*4,z:h.pos.z+Math.cos(m)*4};if(Math.hypot(g.x,g.z)>18){let p=Math.atan2(-h.pos.x,-h.pos.z)+(Math.random()<.5?1:-1);g.x=h.pos.x+Math.sin(p)*4,g.z=h.pos.z+Math.cos(p)*4}g.z<-9&&(g.z=-8),pi.fix(g),h.tg.set(g.x,0,g.z)}}a&&(a.innerHTML=l===ht?c?"<b>תפסו אותך!</b><br>עוד רגע רצים…":'<b class="rd">תורך לתפוס!</b><br>רצים אחרי כולם':`<b>בורחים מ${Re(l.r.n)}!</b><br>⏱️ ${Math.floor(Ft-t.free)} שניות בחופש${t.best>1?` · שיא ${Math.floor(Math.max(t.best,Ft-t.free))}`:""}`)}else{let o=t.boxes.filter(f=>!f.by);for(let f of t.boxes)if(f.pop){let u=Ft-f.pop;f.m.position.y=Math.sin(Math.min(u*2,1)*Math.PI/2)*.5,f.m.rotation.y=u*3}if(!o.length){a&&(a._h=a.textContent=t.boxes.length?"כל האוצרות נמצאו! 💎":"מחביאים אוצרות…");return}let l=null,c=1e9;for(let f of o){let u=Math.hypot(f.x-ht.pos.x,f.z-ht.pos.z);u<c&&(c=u,l=f)}c<1.1&&!l.ask&&(l.ask=1,setTimeout(()=>{l.ask=0},1500),t.st.set("pl/"+t.boxes.indexOf(l),kt));let h=c<2.6?4:c<5?3:c<8.5?2:c<12?1:0;if(Ft>t.beep&&(t.beep=Ft+[2.4,1.7,1.1,.6,.3][h],hs([[260],[330],[440],[620],[880]][h],"sine",.05,.07)),a){let f=["קר כקרח ❄️","קריר 🌬️","פושר 🌤️","חם! ☀️","רותח!!! 🔥"][h],u=`<b class="l${h}">${f}</b><div class="bar"><i style="width:${[8,28,52,76,100][h]}%" class="l${h}"></i></div><small>💎 ${t.boxes.length-o.length} מתוך ${t.boxes.length} נמצאו</small>`;a._h!==u&&(a.innerHTML=a._h=u)}if(s){for(let f of r)if(!(Ft<(f.pn||0))){if(f.pn=Ft+5+Math.random()*4,f.hb&&!f.hb.by&&Math.hypot(f.pos.x-f.hb.x,f.pos.z-f.hb.z)<1.3){t.st.set("pl/"+t.boxes.indexOf(f.hb),f.id),f.hb=null;continue}if(Math.random()<.24&&Ft-t.t0>12)f.hb=o[Math.random()*o.length|0],f.tg.set(f.hb.x,0,f.hb.z);else{f.hb=null;let u={x:(Math.random()-.5)*26,z:(Math.random()-.4)*20};pi.fix(u),f.tg.set(u.x,0,u.z)}}}}}var ue=null,si=null,No=0,Uo=0,Ad="",pn=i=>String(i).slice(0,9),Vh=i=>String(i)[0]==="z",Cd=i=>Vh(i)?Ot.get(i):[...Ot.values()].find(t=>!t.bot&&pn(t.id)===pn(i)),vd="games/chT";function wS(){if(ue=null,Ad="",nn==="h3")if(Xt){let i=Xt;si={set:(t,e)=>i.set(vd+"/"+t,e).catch(()=>{}),all:t=>i.set(vd,t).catch(()=>{})},xr.push(i.val(vd,ag))}else{let i=Vd(),t=null;si={set:(e,n)=>i.set(e,n),all(e){i.set("root",null),i.set("pl",{}),i.set("nm",{}),i.set("mv",{});for(let n in e)i.set(n,e[n])}},xr.push(i.on(e=>ag(e.c?e:null)))}}var br=i=>{let t=e=>{let n=i.c%1e9|0;for(let s of e)n=Math.imul(n^s.charCodeAt(0),16777619)>>>0;return n};return Object.keys(i.pl||{}).filter(e=>i.pl[e]).sort((e,n)=>t(e)-t(n)||(e<n?-1:1))};function Ma(i){let t=br(i),e=t.length,n=2;for(;n<e;)n*=2;let s=i.mv&&i.mv.w||{},r=[],a=[];for(let l=0;l<n/2;l++){let c=l,h=n-1-l<e?n-1-l:null;r.push({i:l,r:0,a:c,b:h,w:h===null?c:s[l]??null})}a=r.slice();let o=1;for(;a.length>1;){let l=[];for(let c=0;c<a.length;c+=2){let h={i:r.length,r:o,a:a[c].w,b:a[c+1].w,w:null};h.w=h.a!=null&&h.b!=null?s[h.i]??null:null,r.push(h),l.push(h)}a=l,o++}return{p:t,M:r,rounds:o,champ:a[0].w}}var Yh=(i,t)=>i.nm?.[t]||Cd(t)?.r.n||"?",eu=()=>ue?br(ue).findIndex(i=>pn(i)===pn(kt)):-1,tl=()=>!!ue&&ue.st==="play"&&Ma(ue).champ!=null;function ag(i){let t=ue;if(ue=i&&i.c&&i.c>Date.now()-4*36e5?i:null,Ct(".tour",le)&&Hh(),ue&&ue.st==="play"&&t&&t.st==="wait"&&t.c===ue.c&&eu()>=0&&!oe&&Hh(),tl()){let e=Ma(ue),n=e.p[e.champ],s=ue.c+"";if(Ad!==s){if(t&&t.c===ue.c&&t.st==="play"){let r=pn(n)===pn(kt);r&&(Vt.win(),qo()),setTimeout(()=>{oe||Hh(),en(`<b>🏆 הגביע של טורניר השחמט: ${r?"שלך!":Re(Yh(ue,n))}</b>`,6e3),r&&(qo(),Gs("dance"))},r?2600:900)}Ad=s}}}var TS=()=>{Vt.pop(),si.all({t:"tour",st:"wait",c:Date.now(),pl:{[kt]:kt},nm:{[kt]:ut.name}}),Ii({s:{i:92,k:Math.random().toString(36).slice(2,7)}})};function ES(){!ue||ue.st!=="wait"||br(ue).length>=8||(Vt.pop(),si.set("pl/"+kt,kt),si.set("nm/"+kt,ut.name))}function AS(){let i=br(ue).find(t=>pn(t)===pn(kt));i&&ue.st==="wait"&&(Vt.tap(),si.set("pl/"+i,null),si.set("nm/"+i,null))}function CS(){let i=[...Ot.values()].find(t=>t.bot&&!ue.pl[t.id]);i&&br(ue).length<8&&(Vt.pop(),si.set("pl/"+i.id,i.id),si.set("nm/"+i.id,i.r.n))}function RS(){br(ue).length<2||(Vt.go(),si.set("st","play"))}function Hh(){if(oe||Fe||ue&&tl()&&Ct(".tour",le)?.dataset.n)return;let i=ba("","tour talk"),t=ue,e='<button class="x" data-a="close" aria-label="סגירה">✕</button>';if(!t){i.innerHTML=`<div class="hd"><div><h2>♟️ טורניר שחמט</h2></div>${e}</div><p class="sm">נרשמים, משחקים אחד נגד השני, ומי שמנצח עולה שלב עד הגביע. עד 8 משתתפים, ואפשר להוסיף רובוטים.</p><button class="btn hot" data-a="tnew">לפתוח טורניר!</button>`;return}let n=eu()>=0;if(t.st==="wait"){let l=br(t);i.innerHTML=`<div class="hd"><div><h2>♟️ טורניר שחמט</h2><p class="sm">${l.length} מתוך 8 נרשמו</p></div>${e}</div><div class="opts"><div class="rk">${l.map(c=>`<div class="${pn(c)===pn(kt)?"me":""}"><b>${Re(Yh(t,c))}</b></div>`).join("")}</div></div><div class="endr">${n?`<button class="btn hot" data-a="tgo" ${l.length<2?"disabled":""}>מתחילים!</button><button class="btn pale" data-a="tbot">🤖 רובוט</button><button class="btn pale" data-a="tout">לצאת</button>`:`<button class="btn mint" data-a="tjoin" ${l.length>7?"disabled":""}>אני בפנים!</button>`}</div>`;return}let s=Ma(t),r=l=>["גמר","חצי גמר","רבע גמר"][s.rounds-1-l]||"",a=l=>l==null?"…":Re(Yh(t,s.p[l])),o="";for(let l=0;l<s.rounds;l++)o+=`<p class="sm"><b>${r(l)}</b></p>${s.M.filter(c=>c.r===l).map(c=>`<div class="mt"><span class="${c.w===c.a&&c.w!=null?"win":""}">${a(c.a)}</span><i>${c.b===null&&c.r===0?"":"⚔️"}</i><span class="${c.w===c.b&&c.w!=null?"win":""}">${c.b===null&&c.r===0?"עולה ישר":a(c.b)}</span></div>`).join("")}`;i.innerHTML=`<div class="hd"><div><h2>${s.champ!=null?"🏆 "+a(s.champ):"♟️ טורניר שחמט"}</h2></div>${e}</div><div class="opts">${o}</div>${s.champ!=null?'<button class="btn hot" data-a="tnew">טורניר חדש!</button>':`<p class="sm ct">${n?"כשיגיע תורך, המשחק ייפתח לבד.":"אפשר לעודד את השחקנים!"}</p>`}`}function Cg(i,t,e){if(!ue||ue.st!=="play"||t==null)return;let n=Ma(ue),s=n.M.find(a=>a.w==null&&a.a!=null&&a.b!=null&&i.every(o=>[n.p[a.a],n.p[a.b]].some(l=>pn(l)===pn(o))));if(!s)return;let r=i[t===-1?rd(e):t];si.set("mv/w/"+s.i,[s.a,s.b].find(a=>pn(n.p[a])===pn(r)))}var IS=i=>{if(!ue||ue.st!=="play")return!1;let t=Ma(ue);return t.M.some(e=>e.b!=null&&e.a!=null&&i.every(n=>[t.p[e.a],t.p[e.b]].some(s=>pn(s)===pn(n))))};setInterval(()=>{if(me!=="world"||!ue||ue.st!=="play"||document.hidden)return;let i=Ma(ue);if(i.champ!=null)return;let t=i.p.find(o=>!Vh(o)&&Cd(o)),e=eu();for(let o of i.M)o.w==null&&o.a!=null&&o.b!=null&&Vh(i.p[o.a])&&Vh(i.p[o.b])&&t&&pn(t)===pn(kt)&&Math.random()<.2&&si.set("mv/w/"+o.i,Math.random()<.5?o.a:o.b);let n=i.M.find(o=>o.w==null&&o.a!=null&&o.b!=null&&(o.a===e||o.b===e));if(!n||e<0||oe||Fe){No=0;return}let s=n.a===e?n.b:n.a,r=i.p[s],a=Cd(r);if(!a){Uo=Uo||Ft,Ft-Uo>40&&(Uo=0,si.set("mv/w/"+n.i,e),en(`<p class="sm">${Re(Yh(ue,r))} לא כאן, אז עולים שלב!</p>`));return}if(Uo=0,!(a.r.b||a.busy||a.r.pad>=20)){if(!No){No=Ft+6,Vt.msg(),xn("הגיע תורך בטורניר"),en(`<b>♟️ הגיע תורך בטורניר! נגד ${Re(a.r.n)}</b>`,5500);return}Ft>No&&(a.bot||e<s)&&(No=Ft+12,Je(),el("chess",e<s?[ht,a]:[ht,a],!a.bot))}},1e3);var Wo=!1,Hn=null,Rg=null,ko=null,Ig=0;function Pg(i){if(!i||!i.a)return;Xt?.remove("voice/"+kt);let t=i.a.indexOf("|"),e=i.a.slice(0,t),n=i.a.slice(t+1);if(t<5||ds.has(e))return;let s=Ot.get(e);if(!(!s||s.bot))if(nu(e,0,-2,"",n),Vt.msg(),Ae===e)ui(e),!Hn&&ut.snd&&Rd(n);else{let r=en(`<img src="${Vs(s.r.l)}" alt=""><div><b>${Re(s.r.n)}</b><br>🎙️ הודעה קולית</div><button class="btn mint" data-vl>▶ לשמוע</button>`,15e3);Ct("[data-vl]",r).onclick=()=>{r.remove(),Jo(),!oe&&!Fe&&(Xo(e),zs="say",ui(e)),Rd(n)}}}function Rd(i){Jo();try{return ko?.stop?.(),ko=pd(ni,i),ko}catch{}}function PS(){Vt.tap();let i=Ae,t=Ot.get(i)?.r.n||"",e=ba(`<h2>🎙️ הודעה קולית</h2><p class="sm">מחזיקים את הכפתור, מדברים עד 6 שניות ועוזבים. <b>ההודעה מגיעה רק אל ${Re(t)}</b>, והיא לא נשמרת.</p><p class="sm">לא אומרים שם משפחה, כתובת או מספר טלפון. אם מישהו אומר משהו לא נעים, לוחצים 🙈 ומספרים למבוגר.</p><div class="endr"><button class="btn mint" data-ok>ההורים מרשים</button><button class="btn pale" data-no>לא עכשיו</button></div>`);xn("לפני שמדברים, שואלים את ההורים");let n=()=>{Ot.has(i)?(Ae=i,zs="say",ui(i)):Je()};Ct("[data-no]",e).onclick=n,Ct("[data-ok]",e).onclick=async()=>{Jo();try{(await Oh(ni)).stop(),Ge.set("vok",1),n(),en('<p class="sm">מוכן! מחזיקים את הכפתור ומדברים.</p>')}catch{n(),en('<p class="sm">אין גישה למיקרופון. אפשר לאשר אותו בהגדרות הדפדפן.</p>',6e3)}}}async function LS(i){if(Hn||oe||!Ae)return;if(!Ge.get("vok",0))return PS();if(performance.now()-Ig<1200)return;Jo(),ko?.stop?.();let t=Hn={to:Ae};i.classList.add("on"),Ct("span",i).textContent="רגע…";try{let e=await Oh(ni);if(Hn!==t||t.up){e.stop(),Hn===t&&(Hn=null),Id();return}t.r=e,Rg=setTimeout(Lg,6e3),Ct("span",i).textContent="מקשיבים… עוזבים כדי לשלוח"}catch{Hn=null,Id(),en('<p class="sm">אין גישה למיקרופון. אפשר לאשר אותו בהגדרות הדפדפן.</p>',6e3)}}var Id=()=>{let i=Ct(".mic",le);i&&(i.classList.remove("on"),Ct("span",i).textContent=i.dataset.l)};function Lg(){clearTimeout(Rg);let i=Hn;if(!i)return;if(!i.r){i.up=1;return}Hn=null,Id();let t=i.r.stop();if(Ig=performance.now(),!t){en('<p class="sm">לא שמענו. מחזיקים את הכפתור ומדברים קצת יותר קרוב.</p>');return}if(!Xt||!Ot.has(i.to)){en('<p class="sm">ההודעה לא נשלחה, כי הצד השני כבר לא בממד.</p>');return}Xt.set("voice/"+i.to,{k:Math.random().toString(36).slice(2,7),a:kt+"|"+t}).then(()=>{Vt.pop(),nu(i.to,1,-2,"",t),Ae===i.to&&ui(i.to)}).catch(()=>en('<p class="sm">ההודעה לא נשלחה. ננסה שוב?</p>'))}addEventListener("pointerdown",i=>{let t=i.target.closest?.(".mic");t&&(i.preventDefault(),LS(t))});for(let i of["pointerup","pointercancel"])addEventListener(i,()=>{Hn&&Lg()});document.addEventListener("contextmenu",i=>{i.target.closest?.(".mic")&&i.preventDefault()});var fs={},Pd=!1,$o="",og=0,Dg=(i,t,e,n)=>e?`<button class="vp" data-vp="${n}">▶ הודעה קולית</button>`:t?Re(t):`${Ci[i][0]} ${Ci[i][1]}`,Ng=[20,21,30,31,26,14];function nu(i,t,e,n,s){(fs[i]??(fs[i]=[])).push([t,e,n||"",s||""]),fs[i]=fs[i].slice(-12)}function Ug(i,t){if(ds.has(i.id))return;let e="";if(t.t){if(t.t==="·"||(e=qf(t.t).t,!e))return}else if(!Ci[t.i])return;t.to&&t.to!==kt?i.bubble(-1,"💬 …"):i.bubble(t.i,e),t.to===kt&&(nu(i.id,0,t.i,e),Vt.msg(),xn(e||Ci[t.i][1]),Ae===i.id?ui(i.id):oe||en(`<img src="${Vs(i.r.l)}" alt=""><div><b>${Re(i.r.n)}</b><br>${Dg(t.i,e)}</div><button class="btn mint" data-t="${i.id}">לענות</button>`,7e3))}function Fg(i,t,e){let n={i,k:Math.random().toString(36).slice(2,7)};if(t&&(n.to=t),e&&(n.t=e),Ii({s:n}),ht.bubble(i,e),Vt.pop(),xn(e||Ci[i][1]),t){nu(t,1,i,e);let s=Ot.get(t);if(s&&s.bot){let r=e?Yf(e):i;if(r!=null&&Gd(s,r,r!==35)){Je(),s.faceTo=null,setTimeout(()=>{Ot.get(t)===s&&qh(s,26,kt)},700);return}let a=e?Ng:Ci[i][2];setTimeout(()=>{Ot.get(t)===s&&qh(s,a[Math.random()*a.length|0]??30,kt)},1300+Math.random()*900)}}}function Og(i,t){let e=t?Yf(t):i;if(e==null)return;let n=[...Ot.values()].filter(a=>a.bot&&!a.busy),s=e===37?2:e===38?3:1,r=0;for(let a of n)if(r<s&&Gd(a,e)){let o=500+r++*350;setTimeout(()=>qh(a,26),o)}}function Bg(){let i=Ct("#tx");if(!i)return;let t=performance.now(),e=qf(i.value);if(e.why==="empty")return i.focus();if(t-og<1200)return;if(e.why){Vt.lose();let s=e.why==="info"?"בלי מספרי טלפון, כתובות וקישורים. שומרים על עצמנו.":"אי אפשר לשלוח את זה. ננסה במילים נעימות?";Ct(".wr").classList.remove("bad"),i.offsetWidth,Ct(".wr").classList.add("bad"),Ct(".wn").textContent=s,xn(s);return}og=t,$o="",i.value="";let n=Ae;Fg(-1,n,e.t),n?Ae&&ui(n):(i.blur(),Je(),Og(-1,e.t))}var zs="play",Ld=0;function Xo(i){let t=Ot.get(i);if(!t||oe||Fe)return;Ae!==i&&($o=""),Ae=i,zs=(fs[i]||[]).some(r=>!r[0])?"say":"play";let e=ht.pos.x-t.pos.x,n=ht.pos.z-t.pos.z,s=Math.hypot(e,n)||1;if(s>2||s<1.2){let r=ht.pos.x>=t.pos.x?1:-1;ks(t.pos.x+r*1.75,t.pos.z+.25)}t.bot&&(t.tg.copy(t.pos),t.nx=Ft+30),Vt.tap(),ui(i)}var DS=i=>(Wo&&Xt&&!i.bot?`<button class="btn hot mic" data-l="מחזיקים ומדברים אל ${Re(i.r.n)}">🎙️ <span>מחזיקים ומדברים אל ${Re(i.r.n)}</span></button>`:"")+(Pd||ii?'<div class="field wr"><input id="tx" maxlength="60" autocomplete="off" enterkeyhint="send" placeholder="לכתוב משהו…" aria-label="לכתוב הודעה"><button class="btn mint" data-a="send">שליחה</button></div><p class="wn sm" role="status"></p>':""),lg=(i,t="")=>`<div class="say ${t}">${i.map(e=>`<button data-s="${e}"><i>${Ci[e][0]}</i>${Ci[e][1]}</button>`).join("")}</div>`;function ui(i){if(Hn)return void setTimeout(()=>{Ae===i&&ui(i)},400);let t=Ot.get(i),e=document.activeElement?.id==="tx";Ct(".sheet",le)?.remove(),Ct(".dock")?.style.setProperty("display","none");let n=i?fs[i]||[]:[],s=n.at(-1),r=document.createElement("div");r.className="sheet talk";let a=A0[nn],o=i&&zs==="play"?`<div class="gl">${fd[nn].map(c=>`<button data-g="${c}"><b>${Ln[c].icon}</b>${Ln[c].name}</button>`).join("")}</div>`:`${n.length?`<div class="log">${n.slice(-3).map(([c,h,f,u],d)=>`<p class="${c?"m":""}">${Dg(h,f,u,Math.max(0,n.length-3)+d)}</p>`).join("")}</div>`:""}${i?DS(t):""}${s&&!s[0]?lg(s[2]||s[3]?Ng:Ci[s[1]][2],"rep"):""}<div class="tabs">${a.map((c,h)=>`<button data-c="${h}" class="${h===Ld?"on":""}">${c[0]}</button>`).join("")}</div>${lg(a[Ld][1])}`;r.innerHTML=(i?`<div class="hd"><img src="${Vs(t.r.l)}" alt=""><div><h2>${Re(t.r.n)}</h2>${t.r.pt?`<p class="sm">${wo[t.r.pt]} ${Re(t.r.pn||wh[t.r.pt])}</p>`:""}</div>${t.bot?"":'<button class="x" data-a="hide" aria-label="להסתיר את הממדון הזה">🙈</button>'}<button class="x" data-a="close" aria-label="סגירה">✕</button></div><div class="seg"><button data-seg="play" class="${zs==="play"?"on":""}">🎮 לשחק</button><button data-seg="say" class="${zs==="say"?"on":""}">💬 לדבר</button></div>`:'<div class="hd"><div><h2>להגיד לכולם</h2></div><button class="x" data-a="close" aria-label="סגירה">✕</button></div>')+`<div class="opts">${o}${!i&&di.length?`<button class="btn pale" data-a="blocked">🙈 חסומים (${di.length})</button>`:""}</div>`,le.append(r);let l=Ct("#tx",r);l&&(l.value=$o,l.oninput=()=>{$o=l.value,Ct(".wn",r).textContent=""},l.onkeydown=c=>{c.key==="Enter"&&(c.preventDefault(),Bg())},e&&l.focus())}function ba(i,t=""){Ct(".sheet",le)?.remove(),Ct(".dock")?.style.setProperty("display","none");let e=document.createElement("div");return e.className="sheet "+t,e.innerHTML=i,le.append(e),e}function zg(){Vt.tap();let i=me,t=ba(`<div class="hd"><div><h2>🙈 חסומים</h2></div><button class="x" data-x aria-label="סגירה">✕</button></div><div class="opts">${di.length?di.map(n=>`<div class="bl"><b>${Re(n.n)}</b><button class="btn mint" data-d="${n.d}">להחזיר</button></div>`).join(""):'<p class="sm">אין אף אחד חסום.</p>'}</div>`),e=()=>{i==="home"?jh():Je()};Ct("[data-x]",t).onclick=e,Os("[data-d]",t).forEach(n=>n.onclick=()=>{mg(n.dataset.d),Vt.pop(),vr(),zg()})}function Je(){Ae=null,Xh++,Ct(".sheet",le)?.remove(),Ct(".dock")?.style.removeProperty("display"),me==="world"&&ht&&(ht.faceTo=null)}var cg;function en(i,t=4e3,e=""){Ct(".toast:not(.inv)",le)?.remove();let n=document.createElement("div");return n.className="toast "+e,n.innerHTML=i,le.append(n),t&&(clearTimeout(cg),cg=setTimeout(()=>n.remove(),t)),n}function Vd(){let i={},t=new Set;return{set(e,n){let s=e.split("/"),r=i;for(let a of s.slice(0,-1))r=r[a]??(r[a]={});r[s.at(-1)]=n,setTimeout(()=>t.forEach(a=>a(i)))},on(e){return t.add(e),setTimeout(()=>e(i)),()=>t.delete(e)}}}function kg(i){let t=Xt;return{set:(e,n)=>t.set(`games/${i}/${e}`,n).catch(()=>{}),on:e=>t.val(`games/${i}`,e)}}function el(i,t,e){if(oe||i!=="odd"&&t.length<2)return;let n=t.map(l=>l.id),s=t.every(l=>l.me||l.bot),r="g"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);Je();let a={t:i,pl:n,nm:t.map(l=>l.r.n),fc:t.map(l=>l.r.l),st:s||e?"play":"wait",c:Date.now()};for(let l of t)l.bot&&(l.busy=1);if(s){let l=Vd();if(Zh(r,l,a,t),!e){let c=t[1];ht.tg.copy(ht.pos),Math.hypot(c.pos.x-ht.pos.x,c.pos.z-ht.pos.z)>2.4&&c.tg.set(ht.pos.x+1.75,0,ht.pos.z)}for(let c in a)l.set(c,a[c]);return}let o=kg(r);Xt.set("games/"+r,a).then(()=>{}).catch(()=>{}),Zh(r,o,a,t);for(let l of t)!l.me&&!l.bot&&Xt.set(`inv/${l.id}/${kt}`,{g:r,t:i,n:ut.name,a:e?1:0}).catch(()=>{});if(!e){let l=t[1];Gg(`<div class="hd"><img src="${Vs(l.r.l)}" alt=""><div><h2>מחכים לתשובה של ${Re(l.r.n)}</h2><p class="sm">${Ln[i].icon} ${Ln[i].name}</p></div></div><button class="btn pale" data-a="cancel">ביטול</button>`),oe.to=setTimeout(()=>{oe&&oe.st==="wait"&&(en(`<p class="sm">${Re(l.r.n)} עוד לא כאן. אפשר להזמין מישהו אחר.</p>`),yr(!0))},25e3)}}function NS(i,t){if(!t||!t.g||!Ln[t.t]||ds.has(i)){Xt.remove(`inv/${kt}/${i}`);return}let e=Ot.get(i);Xt.remove(`inv/${kt}/${i}`);let n=kg(t.g);if(oe||Fe){n.set("st","busy");return}if(t.a){Je(),Zh(t.g,n,null,[]);return}Vt.msg(),xn(`${t.n} רוצה לשחק איתך ${Ln[t.t].name}`),Ct(".inv")?.remove();let s=en(`${e?`<img src="${Vs(e.r.l)}" alt="">`:""}<div><b>${Re(e?e.r.n:t.n)}</b><br>${Ln[t.t].icon} ${Ln[t.t].name}?</div><button class="btn mint" data-y>כן!</button><button class="btn pale" data-n>לא</button>`,0,"inv"),r=()=>{clearTimeout(a),o(),s.remove()},a=setTimeout(r,24e3),o=n.on(l=>{(l===null||l&&(l.left||l.st==="no"))&&r()});Ct("[data-y]",s).onclick=()=>{r(),Je();let l=Ot.get(i);l&&(ht.tg.set(l.pos.x+(ht.pos.x>=l.pos.x?1.75:-1.75),0,l.pos.z),ya(1)),n.set("st","play"),Zh(t.g,n,null,[])},Ct("[data-n]",s).onclick=()=>{r(),n.set("st","no")}}function Zh(i,t,e){oe={gid:i,store:t,g:0,sts:{},pl:e?e.pl:[],st:e?e.st:"",t0:Ft},Ii({b:1,pad:0}),ht.r.b=1,oe.off=t.on(n=>US(n))}function US(i){let t=oe;if(!t)return;if(!i||!i.pl){t.seen&&yr();return}t.seen=1,t.d=i;let e=t.st;if(t.st=i.st,t.pl=Object.values(i.pl),t.me=t.pl.indexOf(kt),t.me<0)return yr();if(i.st==="no"||i.st==="busy")return en(`<p class="sm">${Re(i.nm[1-t.me])} ${i.st==="busy"?"באמצע משחק אחר":"לא כרגע"}. אפשר לנסות שוב אחר כך.</p>`),yr();if(i.st==="play"){if(!t.on){t.on=1,clearTimeout(t.to),Xt&&t.pl.some(n=>n[0]==="u"&&n!==kt)&&Xt.disc(`games/${t.gid}/left/${t.me}`,1);for(let n of t.pl){let s=Ot.get(n);s?.bot&&(s.busy=1,s.goal=null,s.follow=0)}FS(t),Vt.pop(),xn(Ln[i.t].name+". "+Ln[i.t].how),t.names=Object.values(i.nm).map((n,s)=>s===t.me?"אני":n),t.fc=Object.values(i.fc).map(Vs);for(let n of t.pl)if(n!==kt){let s=Ot.get(n)?.r.n;s&&!ut.friends.includes(n[0]==="z"?"":s)&&n[0]!=="z"&&(ut.friends.push(s),ti())}}Vg()}}function FS(i){let t=i.pl.length,e=Qe.find(n=>Ho(ht,n));e&&(i.spot=e,i.pl.forEach((n,s)=>{let r=Ot.get(n);if(!(!r||!(r.me||r.bot)))if(t>2){let a=(s-(t-1)/2)*(t>3?.78:.95);r.tg.set(e.x+Math.sin(a)*1.9,0,e.z-Math.cos(a)*1.5+.5)}else r.tg.set(e.x+(s?.9:-.9),0,e.z)}),ya(1))}function OS(i){let t=i.d,e=i.g;return{me:i.me,kid:nn==="hadar",n:i.pl.length,g:e,seed:t.c%1e9+e*131,names:i.names.map(Re),faces:i.fc,left:t.left||{},mv:n=>{let s={},r=t.mv?.[e+"_"+n];for(let a in r||{})r[a]!=null&&(s[a]=r[a]);return s},send:(n,s)=>i.store.set(`mv/${e}_${n}/${i.me}`,s),draw:()=>{oe===i&&Vg()}}}function Gg(i){Ct(".sheet",le)?.remove(),Ct(".dock")?.style.setProperty("display","none");let t=document.createElement("div");return t.className="sheet play",t.innerHTML=i,le.append(t),t}function Vg(){var x,b;let i=oe,t=i.d,e=Ln[t.t];for(;t.again&&t.again[i.g]&&i.pl.every((M,E)=>t.again[i.g][E]);)i.g++,i.ov=0;let n=OS(i),s=(x=i.sts)[b=i.g]??(x[b]={}),r=i.pl.map((M,E)=>E).filter(M=>M!==i.me&&n.left[M]),a=e.view(n,s),o=a.over!==void 0,l=i.pl.length===2,c=r.length&&(l||i.pl.length-r.length<2),h=a.score,f=a.msg||"";if(o){let M=a.over,E=Array.isArray(M)?M.includes(i.me):M===i.me;if(f=M===-1?"תיקו! שניכם אלופים":Array.isArray(M)?E?"נשארת בפנים! ניצחון! 🎉":`הניצחון של ${M.map(y=>n.names[y]).join(" ושל ")}!`:E?"ניצחת! 🎉":`הניצחון של ${n.names[M]}!`,!i.ov){i.ov=1,E||M===-1?(Vt.win(),qo(),Gs("dance")):Vt.lose();for(let y of i.pl){let v=Ot.get(y);v&&v.bot&&v.mini.emote((Array.isArray(M)?M.includes(i.pl.indexOf(y)):M===i.pl.indexOf(y))?"dance":"sad")}xn(f.replace("🎉",""))}}else c&&(f=`${n.names[r[0]]} כבר לא כאן. המשחק נגמר`);let u=t.t==="chess"&&l&&IS(i.pl)||i.tm;u&&(i.tm=1),u&&!i.tr&&(o||c)&&(i.tr=1,Cg(i.pl,o?a.over:1-r[0],n)),u&&a.over===-1&&(f=`תיקו! לפי הכלים שנשארו, ${rd(n)===i.me?"עולים שלב! 🎉":n.names[1-i.me]+" בשלב הבא"}`),a.pop&&i.pk!==i.g+"."+s.seen&&(i.pk=i.g+"."+s.seen,Vt.pt(),Gs("jump"));let d=t.again?.[i.g]?.[i.me],m=`<div class="hd"><div><h2>${e.icon} ${e.group?`מ־${i.pl.length} יוצא 1`:e.name}</h2></div><button class="x" data-a="quit" aria-label="יציאה מהמשחק">✕</button></div>${l?`<div class="sc">${[i.me,1-i.me].map(M=>`<div class="${a.turn===M?"t":""}"><img src="${i.fc[M]}" alt=""><span>${n.names[M]}</span>${h?`<u>${h[M]}</u>`:""}</div>`).join("")}</div>`:""}<p class="msg">${f}</p>${a.html}${o||c?`<div class="endr">${c||u?"":d?'<p class="msg">מחכים לתשובה…</p>':'<button class="btn mint" data-a="again">עוד פעם!</button>'}<button class="btn pale" data-a="quit">לפגוש עוד ממדונים</button></div>`:""}`,g=Ct(".sheet.play",le);if((!g||!i.sh)&&(g=Gg(""),i.sh=1),g._h!==m){let M=g.scrollTop;g._h=m,g.innerHTML=m,g.scrollTop=M}Os("[data-v]",g).forEach(M=>M.onclick=()=>{Vt.tap(),Os("[data-v]",g).forEach(E=>{E.onclick=null}),n.send(a.key,a.val?a.val(+M.dataset.v):+M.dataset.v)});let p=Ct("[data-fast]",g);p&&(p.onpointerdown=M=>{M.preventDefault(),p.onpointerdown=null,a.fast()}),a.bind?.(g);let _=i.pl.findIndex((M,E)=>M[0]==="u"&&!n.left[E])===i.me;!o&&_?i.pl.forEach((M,E)=>{let y=Ot.get(M);if(!y||!y.bot||i["b"+E])return;let v=e.bot(n,E);v&&(i["b"+E]=1,setTimeout(()=>{i["b"+E]=0,oe===i&&i.store.set(`mv/${i.g}_${v[0]}/${E}`,v[1])},(v[2]||700)+Math.random()*700))}):o&&_&&i.pl.forEach((M,E)=>{Ot.get(M)?.bot&&d&&!t.again[i.g][E]&&i.store.set(`again/${i.g}/${E}`,1)})}function yr(i){let t=oe;if(t){t.tm&&!t.tr&&i&&t.d&&t.d.st==="play"&&(t.tr=1,Cg(t.pl,1-t.me,null)),oe=null,clearTimeout(t.to),t.off&&t.off();for(let e of Object.values(t.sts))clearTimeout(e.tm),clearTimeout(e.a),clearTimeout(e.z);for(let e of t.pl){let n=Ot.get(e);n&&(n.faceTo=null,n.bot&&(n.busy=0,n.nx=Ft+1+Math.random()*3))}if(Xt&&t.pl.some(e=>e[0]==="u"&&e!==kt)){let e=t.gid,n=t.d?.left||{};Xt.undisc(`games/${e}/left/${t.me}`),t.pl.every((s,r)=>r===t.me||n[r]||s[0]==="z")||t.st==="no"||t.st==="busy"?Xt.remove("games/"+e):t.me>=0&&t.me!=null?Xt.set(`games/${e}/left/${t.me}`,1).catch(()=>{}):Xt.remove("games/"+e)}if(me==="world"){Ii({b:0,pad:0}),Je();let e=Qe.find(n=>Ho(ht,n));if(e){let n=-e.x,s=2.5-e.z,r=Math.hypot(n,s)||1;ks(e.x+n/r*(e.r+1.1),e.z+s/r*(e.r+1.1))}}}}function Gs(i){ht.mini.emote(i),Ii({e:{i,k:Math.random().toString(36).slice(2,6)}})}function qo(){if(!matchMedia("(prefers-reduced-motion:reduce)").matches)for(let i=0;i<46;i++){let t=document.createElement("i");t.className="conf",t.style.cssText=`left:${Dn/2}px;top:${tn*.38}px;background:${un[i%11]}`,document.body.append(t);let e=Math.random()*6.3,n=120+Math.random()*260;t.animate([{transform:"none",opacity:1},{transform:`translate(${Math.cos(e)*n}px,${Math.sin(e)*n-120}px) rotate(${n}deg)`,opacity:1,offset:.45,easing:"ease-in"},{transform:`translate(${Math.cos(e)*n*1.25}px,${tn*.7}px) rotate(${n*4}deg)`,opacity:0}],{duration:1500+Math.random()*700,easing:"ease-out"}).onfinish=()=>t.remove()}}var hg=new oo,BS=new Xn(new D(0,1,0),0),ug=new pt;function Dd(i,t){ug.set(i/Dn*2-1,1-t/tn*2),hg.setFromCamera(ug,zn);let e=new D;return hg.ray.intersectPlane(BS,e)}function fg(i,t){let e=null,n=1e9;for(let s of Ko())for(let[r,a]of[[.35,.5],[1,.6],[1.5,.45]]){ei.set(s.pos.x,s.pos.y+r+s.mini.in.position.y,s.pos.z);let o=zn.position.distanceTo(ei);ei.project(zn);let l=(ei.x+1)/2*Dn,c=(1-ei.y)/2*tn,h=Math.max(a*tn/(2*Math.tan(zn.fov*Math.PI/360)*o),24);Math.hypot(l-i,c-t)<h&&o-.5<n&&(n=o,e=s)}return e}var Yo=Ct("#c"),Fs=new Map,Go=0;Yo.addEventListener("pointerdown",i=>{if(document.activeElement?.blur?.(),Yo.setPointerCapture?.(i.pointerId),Fs.set(i.pointerId,[i.clientX,i.clientY]),Fs.size===2){let[n,s]=[...Fs.values()];Go=Math.hypot(n[0]-s[0],n[1]-s[1]),hi=null;return}if(me==="home"){if(gr.length)return;if(fg(i.clientX,i.clientY))ht.mini.emote(["jump","wave","dance","spin"][Math.random()*4|0]),Vt.pop();else if(!Ct(".sheet",le)){let n=Dd(i.clientX,i.clientY);n&&n.x>-1.1&&n.x<2.7&&n.z>-1.9&&n.z<2.3&&ht.tg.set(n.x,0,n.z)}return}if(me!=="world"||oe)return;Ct(".ems",le)&&(Ct(".ems",le).hidden=!0);let t=Fe?null:fg(i.clientX,i.clientY);if(t&&t!==ht)return Xo(t.id);if((Ae||Ct(".talk"))&&Je(),t===ht){Gs("jump"),Vt.pop();return}hi={x:i.clientX,y:i.clientY,t:Ft};let e=Dd(i.clientX,i.clientY);e&&ks(e.x,e.z),setTimeout(()=>{hi&&(hi.move=1)},220)});Yo.addEventListener("pointermove",i=>{if(Fs.has(i.pointerId))if(Fs.set(i.pointerId,[i.clientX,i.clientY]),Fs.size===2){let[t,e]=[...Fs.values()],n=Math.hypot(t[0]-e[0],t[1]-e[1]);Go&&(It.zoom=Math.min(1.7,Math.max(.6,(It.zoom||1)*Go/n))),Go=n}else hi&&(hi.x=i.clientX,hi.y=i.clientY)});for(let i of["pointerup","pointercancel"])Yo.addEventListener(i,t=>{Fs.delete(t.pointerId),hi=null,Go=0});Yo.addEventListener("wheel",i=>{It.zoom=Math.min(1.7,Math.max(.6,(It.zoom||1)*(1+Math.sign(i.deltaY)*.08)))},{passive:!0});document.addEventListener("gesturestart",i=>i.preventDefault());le.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.k!==void 0)return void Td(e.k);if(e.tab)return Yi=e.tab,Vt.tap(),Ct(".design").dataset.tab=Yi,Os(".design .tabs button").forEach(n=>n.classList.toggle("on",n===t)),t.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),Us();if(e.f!==void 0){let n=+e.i;Vt.tap(),e.f==="petc"?(ut.pet.c=n,Fo(),ti()):e.f==="phc"?(ut.pet.hc=n,Fo(),ti()):e.f==="rw"||e.f==="rf"?(ut.room[e.f[1]]=n,Q0(),ti()):(ut.look[e.f]=n,e.f==="t"&&n&&[5,6].includes(n)&&ut.look.h!==8&&(ut.look.h=0),e.f==="r"&&n&&ut.look.h&&![5,6,8].includes(ut.look.h)&&(ut.look.h=0),e.f==="h"&&n&&n!==8&&[5,6].includes(ut.look.t)&&(ut.look.t=0),tg(),/c$/.test(e.f)||ht.mini.emote("jump")),(!/c$/.test(e.f)||e.f==="c"||Yi==="pet"||aa[Yi])&&Us(1);return}if(e.ph!==void 0)return ut.pet.h=+e.ph,ut.pet.hc===void 0&&(ut.pet.hc=11),ti(),Fo(),Vt.pop(),Us(1);if(e.pet!==void 0)return ut.pet.t=+e.pet,ut.pet.w=1,ti(),Fo(),Vt.pop(),Us(1);if(e.ri!==void 0)return ut.room.i^=1<<+e.ri,ti(),Q0(),Vt.pop(),Us(1);if(e.em)return Vt.pop(),Gs(e.em);if(e.t)return Ct(".toast",le)?.remove(),Xo(e.t);if(e.s!==void 0){let n=Ae;return Fg(+e.s,n),n?Ae?ui(n):0:(Je(),Og(+e.s))}if(e.c!==void 0)return Ld=+e.c,Vt.tap(),ui(Ae);if(e.seg)return zs=e.seg,Vt.tap(),ui(Ae);if(e.p)return Eg(+e.p);if(e.vp!==void 0){let n=(fs[Ae]||[])[+e.vp];n&&n[3]&&Rd(n[3]);return}if(e.g){let n=Ot.get(Ae);if(n){if(n.r.b||n.busy||n.r.pad>=20){en(`<p class="sm">${Re(n.r.n)} באמצע משחק. עוד רגע אפשר לנסות שוב.</p>`);return}el(e.g,[ht,n])}return}switch(e.a){case"snd":ut.snd=ut.snd?0:1,ti(),t.textContent=ut.snd?"🔊":"🔇",ut.snd||window.speechSynthesis?.cancel();break;case"enter":fS();break;case"design":Vt.tap(),xa("b");break;case"pet":Vt.tap(),xa("pet");break;case"room":Vt.tap(),xa("room");break;case"dice":{let n=Sh();ut.look=n,tg(),ht.mini.emote("spin"),Vt.pop(),Us(1);break}case"petgo":ut.pet.w=ut.pet.w?0:1,ti(),Vt.tap(),Us(1);break;case"done":if(ut.name=Ah(Ct("#nm").value),!ut.name){Ct(".field").classList.remove("bad"),t.offsetWidth,Ct(".field").classList.add("bad"),Ct("#nm").focus(),xn("איך קוראים לך?");break}ti(),Vt.win(),Xh++,ht.mini.emote("dance"),ht.lb.firstChild.textContent=ut.name,jh();break;case"home":Qh();break;case"close":$o="",Je();break;case"send":Bg();break;case"ems":{let n=Ct(".ems",le);n.hidden=!n.hidden,Vt.tap();break}case"games":xS();break;case"pout":tu();break;case"tour":Vt.tap(),Hh();break;case"tjoin":ES();break;case"tout":AS();break;case"tbot":CS();break;case"tgo":RS();break;case"tnew":TS();break;case"pnew":Je(),Ag();break;case"mic":break;case"sayall":Vt.tap(),Ae=null,zs="say",ui(null);break;case"hide":{let n=Ot.get(Ae);if(n){Vt.tap();let s=n.id,r=n.r.n,a=ba(`<div class="hd"><img src="${Vs(n.r.l)}" alt=""><div><h2>לחסום את ${Re(r)}?</h2></div></div><p class="sm">לא נראה ולא נשמע יותר את ${Re(r)}, ולא נקבל הודעות והזמנות. אפשר לבטל מתי שרוצים.</p><div class="endr"><button class="btn mint" data-no>לא, חזרה</button><button class="btn hot" data-yes>🙈 לחסום</button></div>`);xn("לחסום את "+r+"?"),Ct("[data-no]",a).onclick=()=>{Je(),Xo(s)},Ct("[data-yes]",a).onclick=()=>{lS(s,r),Je(),vr();let o=en(`<p class="sm">חסמת את ${Re(r)}.</p><button class="btn pale" data-un>ביטול</button>`,8e3);Ct("[data-un]",o).onclick=()=>{mg(s.slice(0,9)),o.remove(),vr()}}}break}case"blocked":zg();break;case"cancel":case"quit":yr(!0);break;case"again":oe&&(Vt.tap(),oe.store.set(`again/${oe.g}/${oe.me}`,1));break}});if(window.visualViewport){let i=()=>{let t=visualViewport,e=Math.max(0,innerHeight-t.height-t.offsetTop),n=e>90;le.style.bottom=n?e+"px":"",le.style.top=n?t.offsetTop+"px":"",document.body.classList.toggle("kb",n)};visualViewport.addEventListener("resize",i),visualViewport.addEventListener("scroll",i)}document.addEventListener("visibilitychange",()=>{if(wd=performance.now(),!document.hidden&&me==="world")for(let i of Ot.values())i.bot||i.pos.set(i.tg.x,i.pos.y,i.tg.z)});window.__M={PADS:Qe,V:md,startParty:Eg,endParty:tu,voiceIn:Pg,logs:fs,get s(){return{party:Fe,tour:ue,tourOver:tl,canVoice:Wo,AC:ni,mode:me,practice:ii,ents:Ot,me:ht,play:oe,talk:Ae,C:It,slow:Gh,info:Ji.info.render,hidden:ds}},begin:el,openTalk:Xo,go:ks,startWorld:kd,startNet:Mg,ST:ut,goHome:Qh,cam:zn};requestAnimationFrame(_g);!fi&&!Zo?(Kh(),xn(nn==="h3"?"מה הקוד?":"מה הקוד של הגן?")):(Bd(!ut.name),ut.name||xn("בואו נעצב ממדון!"));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/
