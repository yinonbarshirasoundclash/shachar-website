(()=>{var Jd=0,bh=1,jd=2;var Ts=1,Qd=2,xr=3,ts=0,gn=1,Sn=2,As=0,vr=1,wh=2,Th=3,Ah=4,Kd=5;var Es=100,tf=101,ef=102,nf=103,sf=104,rf=200,af=201,of=202,lf=203,Eh=204,Rh=205,cf=206,hf=207,uf=208,df=209,ff=210,pf=211,mf=212,gf=213,_f=214,Io=0,Po=1,Lo=2,rr=3,Do=4,No=5,Uo=6,Fo=7,Ch=0,xf=1,vf=2,di=0,Ih=1,Ph=2,Lh=3,Dh=4,Nh=5,Uh=6,yr=7;var Fh=300,Ci=301,es=302,ba=303,wa=304,Oo=1e3,ai=1001,Bo=1002,Fe=1003,pl=1004;var Oh=1005;var fn=1006,yf=1007;var Rs=1008;var bn=1009,Bh=1010,zh=1011,Mr=1012,ml=1013,jn=1014,zn=1015,Qn=1016,gl=1017,_l=1018,Cs=1020,kh=35902,Gh=35899,Vh=1021,Hh=1022,Kn=1023,li=1026,fi=1027,Wh=1028,xl=1029,ns=1030,vl=1031;var yl=1033,Ta=33776,Aa=33777,Ea=33778,Ra=33779,Ml=35840,Sl=35841,bl=35842,wl=35843,Tl=36196,Al=37492,El=37496,Rl=37488,Cl=37489,Ca=37490,Il=37491,Pl=37808,Ll=37809,Dl=37810,Nl=37811,Ul=37812,Fl=37813,Ol=37814,Bl=37815,zl=37816,kl=37817,Gl=37818,Vl=37819,Hl=37820,Wl=37821,Xl=36492,$l=36494,ql=36495,Yl=36283,Zl=36284,Ia=36285,Jl=36286;var Yr=2300,zo=2301,Ro=2302,hh=2303,uh=2400,dh=2401,fh=2402;var Mf=3200;var jl=0,Sf=1,Ii="",nn="srgb",Zr="srgb-linear",Jr="linear",be="srgb";var Co=7680;var bf=519,wf=512,Tf=513,Af=514,Xh=515,Ef=516,Rf=517,$h=518,qh=519,Cf=35044;var Yh="300 es",Bn=2e3,ar=2001;function qm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ym={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ym.Float16Array=Float16Array);function Zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){let i=jr("canvas");return i.style.display="block",i}var pd={},or=null;function Zh(...i){let t="THREE."+i.shift();or?or("log",t,...i):console.log(t,...i)}function Pf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ht(...i){i=Pf(i);let t="THREE."+i.shift();if(or)or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=Pf(i);let t="THREE."+i.shift();if(or)or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function oi(...i){let t=i.join(" ");t in pd||(pd[t]=!0,Ht(...i))}function Lf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Df={[Io]:Io,[Lo]:Uo,[Do]:Do,[rr]:No,[Po]:Po,[Uo]:Lo,[Fo]:Fo,[No]:rr},ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oc=Math.PI/180,ko=180/Math.PI;function Sr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function Jm(i,t){return(i%t+t)%t}function Bc(i,t,e){return(1-e)*i+e*t}function Ql(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var nu=class nu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nu.prototype.isVector2=!0;var rt=nu,rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==m){let g=l*u+c*f+h*m+d*y;g<0&&(u=-u,f=-f,m=-m,y=-y,g=-g);let _=1-o;if(g<.9995){let x=Math.acos(g),S=Math.sin(x);_=Math.sin(_*x)/S,o=Math.sin(o*x)/S,l=l*_+u*o,c=c*_+f*o,h=h*_+m*o,d=d*_+y*o}else{l=l*_+u*o,c=c*_+f*o,h=h*_+m*o,d=d*_+y*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+l*f-c*u,t[e+1]=l*m+h*u+c*d-o*f,t[e+2]=c*m+h*f+o*u-l*d,t[e+3]=h*m-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},iu=class iu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zc.copy(this).projectOnVector(t),this.sub(zc)}reflect(t){return this.sub(zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};iu.prototype.isVector3=!0;var L=iu,zc=new L,md=new rn,su=class su{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],y=s[0],g=s[3],_=s[6],x=s[1],S=s[4],M=s[7],A=s[2],v=s[5],p=s[8];return r[0]=a*y+o*x+l*A,r[3]=a*g+o*S+l*v,r[6]=a*_+o*M+l*p,r[1]=c*y+h*x+d*A,r[4]=c*g+h*S+d*v,r[7]=c*_+h*M+d*p,r[2]=u*y+f*x+m*A,r[5]=u*g+f*S+m*v,r[8]=u*_+f*M+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(t,e)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};su.prototype.isMatrix3=!0;var Xt=su,kc=new Xt,gd=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Km(){let i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===be&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===be&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:be,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var he=Km();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,Go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Xs===void 0&&(Xs=jr("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},t0=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=Sr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gc(s[a].image)):r.push(Gc(s[a]))}else r=Gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var e0=0,Vc=new L,pn=class i extends ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ai,s=ai,r=fn,a=Rs,o=Kn,l=bn,c=i.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Sr(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oo:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oo:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Fh;pn.DEFAULT_ANISOTROPY=1;var ru=class ru{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],y=l[2],g=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,M=(f+1)/2,A=(_+1)/2,v=(h+u)/4,p=(d+y)/4,b=(m+g)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=v/n,r=p/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-y)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ru.prototype.isVector4=!0;var Ce=ru,Vo=class extends ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fl=class fl{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,y,g)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,m,y,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=u,_[3]=f,_[7]=m,_[11]=y,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),a=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,y=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+m*c,e[5]=u-y*c,e[9]=-o*l,e[2]=y-u*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,m=c*h,y=c*d;e[0]=u+y*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=y+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,m=c*h,y=c*d;e[0]=u-y*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,y=o*d;e[0]=l*h,e[4]=m*c-f,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=y-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+m,e[10]=u-y*d}else if(t.order==="XZY"){let u=a*l,f=a*c,m=o*l,y=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(n0,t,i0)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Vi.crossVectors(n,An),Vi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Vi.crossVectors(n,An)),Vi.normalize(),Qa.crossVectors(An,Vi),s[0]=Vi.x,s[4]=Qa.x,s[8]=An.x,s[1]=Vi.y,s[5]=Qa.y,s[9]=An.y,s[2]=Vi.z,s[6]=Qa.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],y=n[6],g=n[10],_=n[14],x=n[3],S=n[7],M=n[11],A=n[15],v=s[0],p=s[4],b=s[8],I=s[12],C=s[1],D=s[5],O=s[9],F=s[13],B=s[2],H=s[6],q=s[10],V=s[14],K=s[3],X=s[7],tt=s[11],ft=s[15];return r[0]=a*v+o*C+l*B+c*K,r[4]=a*p+o*D+l*H+c*X,r[8]=a*b+o*O+l*q+c*tt,r[12]=a*I+o*F+l*V+c*ft,r[1]=h*v+d*C+u*B+f*K,r[5]=h*p+d*D+u*H+f*X,r[9]=h*b+d*O+u*q+f*tt,r[13]=h*I+d*F+u*V+f*ft,r[2]=m*v+y*C+g*B+_*K,r[6]=m*p+y*D+g*H+_*X,r[10]=m*b+y*O+g*q+_*tt,r[14]=m*I+y*F+g*V+_*ft,r[3]=x*v+S*C+M*B+A*K,r[7]=x*p+S*D+M*H+A*X,r[11]=x*b+S*O+M*q+A*tt,r[15]=x*I+S*F+M*V+A*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],y=t[7],g=t[11],_=t[15],x=l*f-c*u,S=o*f-c*d,M=o*u-l*d,A=a*f-c*h,v=a*u-l*h,p=a*d-o*h;return e*(y*x-g*S+_*M)-n*(m*x-g*A+_*v)+s*(m*S-y*A+_*p)-r*(m*M-y*v+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],y=t[13],g=t[14],_=t[15],x=e*o-n*a,S=e*l-s*a,M=e*c-r*a,A=n*l-s*o,v=n*c-r*o,p=s*c-r*l,b=h*y-d*m,I=h*g-u*m,C=h*_-f*m,D=d*g-u*y,O=d*_-f*y,F=u*_-f*g,B=x*F-S*O+M*D+A*C-v*I+p*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return t[0]=(o*F-l*O+c*D)*H,t[1]=(s*O-n*F-r*D)*H,t[2]=(y*p-g*v+_*A)*H,t[3]=(u*v-d*p-f*A)*H,t[4]=(l*C-a*F-c*I)*H,t[5]=(e*F-s*C+r*I)*H,t[6]=(g*M-m*p-_*S)*H,t[7]=(h*p-u*M+f*S)*H,t[8]=(a*O-o*C+c*b)*H,t[9]=(n*C-e*O-r*b)*H,t[10]=(m*v-y*M+_*x)*H,t[11]=(d*M-h*v-f*x)*H,t[12]=(o*I-a*D-l*b)*H,t[13]=(e*D-n*I+s*b)*H,t[14]=(y*S-m*A-g*x)*H,t[15]=(h*A-d*S+u*x)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,y=a*h,g=a*d,_=o*d,x=l*c,S=l*h,M=l*d,A=n.x,v=n.y,p=n.z;return s[0]=(1-(y+_))*A,s[1]=(f+M)*A,s[2]=(m-S)*A,s[3]=0,s[4]=(f-M)*v,s[5]=(1-(u+_))*v,s[6]=(g+x)*v,s[7]=0,s[8]=(m+S)*p,s[9]=(g-x)*p,s[10]=(1-(u+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=$s.set(s[0],s[1],s[2]).length(),o=$s.set(s[4],s[5],s[6]).length(),l=$s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let c=1/a,h=1/o,d=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=d,Xn.elements[9]*=d,Xn.elements[10]*=d,e.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Bn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ar)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Bn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===ar)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};fl.prototype.isMatrix4=!0;var ge=fl,$s=new L,Xn=new ge,n0=new L(0,0,0),i0=new L(1,1,1),Vi=new L,Qa=new L,An=new L,xd=new ge,vd=new rn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vd.setFromEuler(this),this.setFromQuaternion(vd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},s0=0,yd=new L,qs=new rn,Mi=new ge,Ka=new L,Gr=new L,r0=new L,a0=new rn,Md=new L(1,0,0),Sd=new L(0,1,0),bd=new L(0,0,1),wd={type:"added"},o0={type:"removed"},Ys={type:"childadded",child:null},Hc={type:"childremoved",child:null},Wc=!0,Xc=!0,mn=class i extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new In,n=new rn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Xt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Wc,this.matrixWorldAutoUpdate=Xc,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Md,t)}rotateY(t){return this.rotateOnAxis(Sd,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return yd.copy(t).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Md,t)}translateY(t){return this.translateOnAxis(Sd,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Gr,Ka,this.up):Mi.lookAt(Ka,Gr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(Mi),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wd),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),Hc.child=t,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wd),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,r0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,a0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xc=t}};mn.DEFAULT_UP=new L(0,1,0);var dn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},l0={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),_=this._getHandJoint(c,y);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(l0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},us={h:0,s:0,l:0};function $c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Jm(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$c(a,r,t+1/3),this.g=$c(a,r,t),this.b=$c(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Nf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return he.workingToColorSpace(en.copy(this),t),Math.round(ae(en.r*255,0,255))*65536+Math.round(ae(en.g*255,0,255))*256+Math.round(ae(en.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(en.copy(this),e);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=nn){he.workingToColorSpace(en.copy(this),t);let e=en.r,n=en.g,s=en.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(us),$n.s===0&&($n.h=us.h),us.s===0&&(us.h=$n.h);let n=Bc($n.h,us.h,e),s=Bc($n.s,us.s,e),r=Bc($n.l,us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new qt;qt.NAMES=Nf;var Kr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$i=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new L,Si=new L,qc=new L,bi=new L,Zs=new L,Js=new L,Td=new L,Yc=new L,Zc=new L,Jc=new L,jc=new Ce,Qc=new Ce,Kc=new Ce,ta=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),Si.subVectors(n,e),qc.subVectors(t,e);let a=qn.dot(qn),o=qn.dot(Si),l=qn.dot(qc),c=Si.dot(Si),h=Si.dot(qc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return jc.setScalar(0),Qc.setScalar(0),Kc.setScalar(0),jc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,n),Kc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(jc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),Si.subVectors(t,e),qn.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),qn.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,n),Js.subVectors(r,n),Yc.subVectors(t,n);let l=Zs.dot(Yc),c=Js.dot(Yc);if(l<=0&&c<=0)return e.copy(n);Zc.subVectors(t,s);let h=Zs.dot(Zc),d=Js.dot(Zc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Zs,a);Jc.subVectors(t,r);let f=Zs.dot(Jc),m=Js.dot(Jc);if(m>=0&&f<=m)return e.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Js,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Td.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Td,o);let _=1/(g+y+u);return a=y*_,o=u*_,e.copy(n).addScaledVector(Zs,a).addScaledVector(Js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Yn):Yn.fromBufferAttribute(r,a),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),to.copy(n.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),eo.subVectors(this.max,Vr),js.subVectors(t.a,Vr),Qs.subVectors(t.b,Vr),Ks.subVectors(t.c,Vr),!th(c0,js,Qs,Ks,eo)))return!1;Hi.subVectors(Qs,js),Wi.subVectors(Ks,Qs),ds.subVectors(js,Ks);let e=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-ds.z,ds.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,ds.z,0,-ds.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-ds.y,ds.x,0];return th(e,js,Qs,Ks,eo)?(no.crossVectors(Hi,Wi),e=[no.x,no.y,no.z],th(e,js,Qs,Ks,eo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new L,new L,new L,new L,new L,new L,new L,new L],Yn=new L,to=new qi,js=new L,Qs=new L,Ks=new L,Hi=new L,Wi=new L,ds=new L,Vr=new L,eo=new L,no=new L,fs=new L,c0=[1,0,0,0,1,0,0,0,1];function th(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var He=new L,io=new rt,h0=0,je=class extends ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cf,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qm(t,this.array)}};var ea=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var na=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},u0=new qi,Hr=new L,eh=new L,_s=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):u0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(eh)),this.expandByPoint(Hr.copy(t.center).sub(eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},d0=0,On=new ge,nh=new mn,tr=new L,En=new qi,Wr=new qi,si=new L,so=new L,ro=new L,Ne=class i extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qm(t)?na:ea)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,n){return On.makeTranslation(t,e,n),this.applyMatrix4(On),this}scale(t,e,n){return On.makeScale(t,e,n),this.applyMatrix4(On),this}lookAt(t){return nh.lookAt(t),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,En.min),ro.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(ro)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(so.addVectors(En.min,Wr.min),ro.addVectors(En.max,Wr.max),En.expandByPoint(so),En.expandByPoint(ro)):(En.expandByPoint(Wr.min),En.expandByPoint(Wr.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)si.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(si));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)si.fromBufferAttribute(o,c),l&&(tr.fromBufferAttribute(t,c),si.add(tr)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;let h=new L,d=new L,u=new L,f=new rt,m=new rt,y=new rt,g=new L,_=new L;function x(I,C,D){c[I]=c[C]=c[D]=1,h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,D),d.sub(h),u.sub(h),m.sub(f),y.sub(f);let O=1/(m.x*y.y-y.x*m.y);isFinite(O)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(O),_.copy(u).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(O),o[I].add(g),o[C].add(g),o[D].add(g),l[I].add(_),l[C].add(_),l[D].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,C=S.length;I<C;++I){let D=S[I],O=D.start,F=D.count;for(let B=O,H=Math.min(t.count,O+F);B<H;B+=3)x(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new L,A=new L,v=new L,p=new L;function b(I){v.fromBufferAttribute(s,I),p.copy(v);let C=o[I];M.copy(C),M.sub(v.multiplyScalar(v.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),A.crossVectors(p,C);let O=A.dot(l[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,C=n.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let _=0;_<h;_++)u[m++]=c[f++]}return new je(u,h,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ih=new L,f0=new L,p0=new Xt,Rn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ih.subVectors(n,e).cross(f0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||p0.getNormalMatrix(t),s=this.coplanarPoint(ih).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},m0=0,Ei=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=vr,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eh,this.blendDst=Rh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ti=new L,sh=new L,ao=new L,oo=new L,ur=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){sh.copy(t).add(e).multiplyScalar(.5),ao.copy(e).sub(t).normalize(),oo.copy(this.origin).sub(sh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),c=oo.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sh).addScaledVector(ao,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,m=e.x-a.x,y=e.y-a.y,g=e.z-a.z,_=n.x-a.x,x=n.y-a.y,S=n.z-a.z,M=Math.abs(l),A=Math.abs(c),v=Math.abs(h),p,b,I,C,D,O,F,B,H,q,V,K;if(M>=A&&M>=v?(I=l,O=d,H=m,K=_,l>=0?(p=c,b=h,C=u,D=f,F=y,B=g,q=x,V=S):(p=h,b=c,C=f,D=u,F=g,B=y,q=S,V=x)):A>=v?(I=c,O=u,H=y,K=x,c>=0?(p=h,b=l,C=f,D=d,F=g,B=m,q=S,V=_):(p=l,b=h,C=d,D=f,F=m,B=g,q=_,V=S)):(I=h,O=f,H=g,K=S,h>=0?(p=l,b=c,C=d,D=u,F=m,B=y,q=_,V=x):(p=c,b=l,C=u,D=d,F=y,B=m,q=x,V=_)),I===0)return null;let X=p/I,tt=b/I,ft=1/I,At=C-X*O,Zt=D-tt*O,Y=F-X*H,vt=B-tt*H,Rt=q-X*K,Ft=V-tt*K,yt=Rt*vt-Ft*Y,Ot=At*Ft-Zt*Rt,Pe=Y*Zt-vt*At;if(s){if(yt<0||Ot<0||Pe<0)return null}else if((yt<0||Ot<0||Pe<0)&&(yt>0||Ot>0||Pe>0))return null;let Bt=yt+Ot+Pe;if(Bt===0)return null;let ne=ft*(yt*O+Ot*H+Pe*K);return(Bt>0?ne<0:ne>0)?null:this.at(ne/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ad=new ge,ps=new ur,lo=new _s,Ed=new L,co=new L,ho=new L,uo=new L,Rd=new L,Cd=new L,Id=new L,fo=new rt,po=new rt,mo=new rt,rh=new Ce,go=new Ce,Pd=new L,_o=new L,Me=class extends mn{constructor(t=new Ne,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){go.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(rh.fromBufferAttribute(a[c],e),o?go.addScaledVector(rh,d):go.addScaledVector(rh.sub(n),d))}n.add(go)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(lo.containsPoint(ps.origin)===!1&&(ps.intersectSphere(lo,Ed)===null||ps.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(Ad.copy(r).invert(),ps.copy(t.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],_=a[g.materialIndex],x=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,A=S;M<A;M+=3){let v=o.getX(M),p=o.getX(M+1),b=o.getX(M+2);s=xo(this,_,t,n,c,h,d,v,p,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=m,_=y;g<_;g+=3){let x=o.getX(g),S=o.getX(g+1),M=o.getX(g+2);s=xo(this,a,t,n,c,h,d,x,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let g=u[m],_=a[g.materialIndex],x=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=x,A=S;M<A;M+=3){let v=M,p=M+1,b=M+2;s=xo(this,_,t,n,c,h,d,v,p,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,_=y;g<_;g+=3){let x=g,S=g+1,M=g+2;s=xo(this,a,t,n,c,h,d,x,S,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function g0(i,t,e,n,s,r,a,o){let l;if(t.side===gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ts,o),l===null)return null;_o.copy(o),_o.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_o);return c<e.near||c>e.far?null:{distance:c,point:_o.clone(),object:i}}function xo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,co),i.getVertexAttribute("position",l,ho),i.getVertexAttribute("position",c,uo);let h=g0(i,t,e,n,co,ho,uo,Pd);if(h){let d=new L;ta.getBarycoord(Pd,co,ho,uo,d),s&&(i.getVertexAttribute("uv",o,fo),i.getVertexAttribute("uv",l,po),i.getVertexAttribute("uv",c,mo),h.uv=new rt().addScaledVector(fo,d.x).addScaledVector(po,d.y).addScaledVector(mo,d.z)),r&&(i.getVertexAttribute("uv1",o,fo),i.getVertexAttribute("uv1",l,po),i.getVertexAttribute("uv1",c,mo),h.uv1=new rt().addScaledVector(fo,d.x).addScaledVector(po,d.y).addScaledVector(mo,d.z)),a&&(i.getVertexAttribute("normal",o,Rd),i.getVertexAttribute("normal",l,Cd),i.getVertexAttribute("normal",c,Id),h.normal=new L().addScaledVector(Rd,d.x).addScaledVector(Cd,d.y).addScaledVector(Id,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};ta.getNormal(co,ho,uo,u.normal),h.face=u,h.barycoord=d}return h}var Wo=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fe,h=Fe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=new _s,_0=new rt(.5,.5),vo=new L,Yi=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],y=r[9],g=r[10],_=r[11],x=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,_-m,A-x).normalize(),s[1].setComponents(c+a,f+h,_+m,A+x).normalize(),s[2].setComponents(c+o,f+d,_+y,A+S).normalize(),s[3].setComponents(c-o,f-d,_-y,A-S).normalize(),n)s[4].setComponents(l,u,g,M).normalize(),s[5].setComponents(c-l,f-u,_-g,A-M).normalize();else if(s[4].setComponents(c-l,f-u,_-g,A-M).normalize(),e===Bn)s[5].setComponents(c+l,f+u,_+g,A+M).normalize();else if(e===ar)s[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=_0.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new ge,Xo=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Yi),n[s].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Yi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var xs=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dd=new ge,ph=new ur,yo=new _s,Mo=new L,dr=class extends mn{constructor(t=new Ne,e=new xs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,t.ray.intersectsSphere(yo)===!1)return;Dd.copy(s).invert(),ph.copy(t.ray).applyMatrix4(Dd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,y=f;m<y;m++){let g=c.getX(m);Mo.fromBufferAttribute(d,g),Nd(Mo,g,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,y=f;m<y;m++)Mo.fromBufferAttribute(d,m),Nd(Mo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nd(i,t,e,n,s,r,a){let o=ph.distanceSqToPoint(i);if(o<e){let l=new L;ph.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ia=class extends pn{constructor(t=[],e=Ci,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fr=class extends pn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ri=class extends pn{constructor(t,e,n=jn,s,r,a,o=Fe,l=Fe,c,h=li,d=1){if(h!==li&&h!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},sa=class extends Ri{constructor(t,e=jn,n=Ci,s,r,a=Fe,o=Fe,l,c=li){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ra=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zi=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function m(y,g,_,x,S,M,A,v,p,b,I){let C=M/p,D=A/b,O=M/2,F=A/2,B=v/2,H=p+1,q=b+1,V=0,K=0,X=new L;for(let tt=0;tt<q;tt++){let ft=tt*D-F;for(let At=0;At<H;At++){let Zt=At*C-O;X[y]=Zt*x,X[g]=ft*S,X[_]=B,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[_]=v>0?1:-1,h.push(X.x,X.y,X.z),d.push(At/p),d.push(1-tt/b),V+=1}}for(let tt=0;tt<b;tt++)for(let ft=0;ft<p;ft++){let At=u+ft+H*tt,Zt=u+ft+H*(tt+1),Y=u+(ft+1)+H*(tt+1),vt=u+(ft+1)+H*tt;l.push(At,Zt,vt),l.push(Zt,Y,vt),K+=6}o.addGroup(f,K,I),f+=K,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zn=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pn=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,y=[],g=n/2,_=0;x(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function x(){let M=new L,A=new L,v=0,p=(e-t)/n;for(let b=0;b<=r;b++){let I=[],C=b/r,D=C*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,B=F*l+o,H=Math.sin(B),q=Math.cos(B);A.x=D*H,A.y=-C*n+g,A.z=D*q,d.push(A.x,A.y,A.z),M.set(H,p,q).normalize(),u.push(M.x,M.y,M.z),f.push(F,1-C),I.push(m++)}y.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=y[I][b],D=y[I+1][b],O=y[I+1][b+1],F=y[I][b+1];(t>0||I!==0)&&(h.push(C,D,F),v+=3),(e>0||I!==r-1)&&(h.push(D,O,F),v+=3)}c.addGroup(_,v,0),_+=v}function S(M){let A=m,v=new rt,p=new L,b=0,I=M===!0?t:e,C=M===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*C,0),u.push(0,C,0),f.push(.5,.5),m++;let D=m;for(let O=0;O<=s;O++){let B=O/s*l+o,H=Math.cos(B),q=Math.sin(B);p.x=I*q,p.y=g*C,p.z=I*H,d.push(p.x,p.y,p.z),u.push(0,C,0),v.x=H*.5+.5,v.y=q*.5*C+.5,f.push(v.x,v.y),m++}for(let O=0;O<s;O++){let F=A+O,B=D+O;M===!0?h.push(B,B+1,F):h.push(B+1,B,F),b+=3}c.addGroup(_,b,M===!0?1:2),_+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hi=class i extends Pn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},aa=class i extends Ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new L,M=new L,A=new L;for(let v=0;v<e.length;v+=3)f(e[v+0],S),f(e[v+1],M),f(e[v+2],A),l(S,M,A,x)}function l(x,S,M,A){let v=A+1,p=[];for(let b=0;b<=v;b++){p[b]=[];let I=x.clone().lerp(M,b/v),C=S.clone().lerp(M,b/v),D=v-b;for(let O=0;O<=D;O++)O===0&&b===v?p[b][O]=I:p[b][O]=I.clone().lerp(C,O/D)}for(let b=0;b<v;b++)for(let I=0;I<2*(v-b)-1;I++){let C=Math.floor(I/2);I%2===0?(u(p[b][C+1]),u(p[b+1][C]),u(p[b][C])):(u(p[b][C+1]),u(p[b+1][C+1]),u(p[b+1][C]))}}function c(x){let S=new L;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(x),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let x=new L;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let M=g(x)/2/Math.PI+.5,A=_(x)/Math.PI+.5;a.push(M,1-A)}m(),d()}function d(){for(let x=0;x<a.length;x+=6){let S=a[x+0],M=a[x+2],A=a[x+4],v=Math.max(S,M,A),p=Math.min(S,M,A);v>.9&&p<.1&&(S<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,S){let M=x*3;S.x=t[M+0],S.y=t[M+1],S.z=t[M+2]}function m(){let x=new L,S=new L,M=new L,A=new L,v=new rt,p=new rt,b=new rt;for(let I=0,C=0;I<r.length;I+=9,C+=6){x.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),v.set(a[C+0],a[C+1]),p.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),A.copy(x).add(S).add(M).divideScalar(3);let D=g(A);y(v,C+0,x,D),y(p,C+2,S,D),y(b,C+4,M,D)}}function y(x,S,M,A){A<0&&x.x===1&&(a[S]=x.x-1),M.x===0&&M.z===0&&(a[S]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function _(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ge;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$o=class extends pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ud=new L,Fd=new L,ah=new jh,oh=new jh,lh=new jh,qo=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Fd.subVectors(s[0],s[1]).add(s[0]),c=Fd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ud.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ud),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),ah.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,m,y,g),oh.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,m,y,g),lh.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),oh.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),lh.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ah.calc(l),oh.calc(l),lh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Od(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function x0(i,t){let e=1-i;return e*e*t}function v0(i,t){return 2*(1-i)*i*t}function y0(i,t){return i*i*t}function $r(i,t,e,n){return x0(i,t)+v0(i,e)+y0(i,n)}function M0(i,t){let e=1-i;return e*e*e*t}function S0(i,t){let e=1-i;return 3*e*e*i*t}function b0(i,t){return 3*(1-i)*i*i*t}function w0(i,t){return i*i*i*t}function qr(i,t,e,n,s){return M0(i,t)+S0(i,e)+b0(i,n)+w0(i,s)}var oa=class extends Ln{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yo=class extends Ln{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y),qr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends Ln{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends Ln{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Ln{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends Ln{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set($r(t,s.x,r.x,a.x),$r(t,s.y,r.y,a.y),$r(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Od(o,l.x,c.x,h.x,d.x),Od(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},mh=Object.freeze({__proto__:null,ArcCurve:$o,CatmullRomCurve3:qo,CubicBezierCurve:oa,CubicBezierCurve3:Yo,EllipseCurve:pr,LineCurve:la,LineCurve3:Zo,QuadraticBezierCurve:ca,QuadraticBezierCurve3:Jo,SplineCurve:ha}),jo=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new mh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ua=class extends jo{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new la(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ca(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new oa(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ha(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new pr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vs=class extends ua{constructor(t){super(t),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ua().fromJSON(s))}return this}};function T0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Uf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=I0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],m=i[u+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>d&&(d=m)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return da(r,a,e,o,l,c,0),a}function Uf(i,t,e,n,s){let r;if(s===G0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Bd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Bd(a/n|0,i[a],i[a+1],r);return r&&mr(r,r.next)&&(pa(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function da(i,t,e,n,s,r,a){if(!i)return;!a&&r&&U0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?E0(i,n,s,r):A0(i)){t.push(l.i,i.i,c.i),pa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=R0(ys(i),t),da(i,t,e,n,s,r,2)):a===2&&C0(i,t,e,n,s,r):da(ys(i),t,e,n,s,r,1);break}}}function A0(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&Xr(s,o,r,l,a,c,m.x,m.y)&&Ue(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function E0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),m=Math.min(h,d,u),y=Math.max(o,l,c),g=Math.max(h,d,u),_=gh(f,m,t,e,n),x=gh(y,g,t,e,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=_&&M&&M.z<=x;){if(S.x>=f&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Xr(o,h,l,d,c,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Xr(o,h,l,d,c,u,M.x,M.y)&&Ue(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=_;){if(S.x>=f&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Xr(o,h,l,d,c,u,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=x;){if(M.x>=f&&M.x<=y&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Xr(o,h,l,d,c,u,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function R0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!mr(n,s)&&Of(n,e,e.next,s)&&fa(n,s)&&fa(s,n)&&(t.push(n.i,e.i,s.i),pa(e),pa(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function C0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&B0(a,o)){let l=Bf(a,o);a=ys(a,a.next),l=ys(l,l.next),da(a,t,e,n,s,r,0),da(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function I0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Uf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(O0(c))}s.sort(P0);for(let r=0;r<s.length;r++)e=L0(s[r],e);return e}function P0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function L0(i,t){let e=D0(i,t);if(!e)return t;let n=Bf(e,i);return ys(n,n.next),ys(e,e.next)}function D0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(mr(i,e))return e;do{if(mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ff(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);fa(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&N0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function N0(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function U0(i,t,e,n){let s=i;do s.z===0&&(s.z=gh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,F0(s)}function F0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function gh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function O0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ff(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ff(i,t,e,n,s,r,a,o)}function B0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!z0(i,t)&&(fa(i,t)&&fa(t,i)&&k0(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||mr(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mr(i,t){return i.x===t.x&&i.y===t.y}function Of(i,t,e,n){let s=bo(Ue(i,t,e)),r=bo(Ue(i,t,n)),a=bo(Ue(e,n,i)),o=bo(Ue(e,n,t));return!!(s!==r&&a!==o||s===0&&So(i,e,t)||r===0&&So(i,n,t)||a===0&&So(e,i,n)||o===0&&So(e,t,n))}function So(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function bo(i){return i>0?1:i<0?-1:0}function z0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fa(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function k0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bf(i,t){let e=_h(i.i,i.x,i.y),n=_h(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bd(i,t,e,n){let s=_h(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _h(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function G0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xh=class{static triangulate(t,e,n=2){return T0(t,e,n)}},gs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];zd(t),kd(n,t);let a=t.length;e.forEach(zd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,kd(n,e[l]);let o=xh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function zd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var gr=class i extends Ne{constructor(t=new vs([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:V0,S,M=!1,A,v,p,b;if(_){S=_.getSpacedPoints(h),M=!0,u=!1;let Q=_.isCatmullRomCurve3?_.closed:!1;A=_.computeFrenetFrames(h,Q),v=new L,p=new L,b=new L}u||(g=0,f=0,m=0,y=0);let I=o.extractPoints(c),C=I.shape,D=I.holes;!gs.isClockWise(C)&&(C=C.reverse());for(let Q=0,ht=D.length;Q<ht;Q++){let ot=D[Q];gs.isClockWise(ot)&&(D[Q]=ot.reverse())}function F(Q){let ot=10000000000000001e-36,Et=Q[0];for(let _t=1;_t<=Q.length;_t++){let Jt=_t%Q.length,Nt=Q[Jt],ie=Nt.x-Et.x,le=Nt.y-Et.y,xe=ie*ie+le*le,U=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Et.x),Math.abs(Et.y)),Ge=ot*U*U;if(xe<=Ge){Q.splice(Jt,1),_t--;continue}Et=Nt}}F(C),D.forEach(F);let B=D.length,H=C;for(let Q=0;Q<B;Q++){let ht=D[Q];C=C.concat(ht)}function q(Q,ht,ot){return ht||kt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ht,ot)}let V=C.length;function K(Q,ht,ot){let Et,_t,Jt,Nt=Q.x-ht.x,ie=Q.y-ht.y,le=ot.x-Q.x,xe=ot.y-Q.y,U=Nt*Nt+ie*ie,Ge=Nt*xe-ie*le;if(Math.abs(Ge)>Number.EPSILON){let se=Math.sqrt(U),Ae=Math.sqrt(le*le+xe*xe),lt=ht.x-ie/se,Oe=ht.y+Nt/se,zt=ot.x-xe/Ae,$t=ot.y+le/Ae,R=((zt-lt)*xe-($t-Oe)*le)/(Nt*xe-ie*le);Et=lt+Nt*R-Q.x,_t=Oe+ie*R-Q.y;let w=Et*Et+_t*_t;if(w<=2)return new rt(Et,_t);Jt=Math.sqrt(w/2)}else{let se=!1;Nt>Number.EPSILON?le>Number.EPSILON&&(se=!0):Nt<-Number.EPSILON?le<-Number.EPSILON&&(se=!0):Math.sign(ie)===Math.sign(xe)&&(se=!0),se?(Et=-ie,_t=Nt,Jt=Math.sqrt(U)):(Et=Nt,_t=ie,Jt=Math.sqrt(U/2))}return new rt(Et/Jt,_t/Jt)}let X=[];for(let Q=0,ht=H.length,ot=ht-1,Et=Q+1;Q<ht;Q++,ot++,Et++)ot===ht&&(ot=0),Et===ht&&(Et=0),X[Q]=K(H[Q],H[ot],H[Et]);let tt=[],ft,At=X.concat();for(let Q=0,ht=B;Q<ht;Q++){let ot=D[Q];ft=[];for(let Et=0,_t=ot.length,Jt=_t-1,Nt=Et+1;Et<_t;Et++,Jt++,Nt++)Jt===_t&&(Jt=0),Nt===_t&&(Nt=0),ft[Et]=K(ot[Et],ot[Jt],ot[Nt]);tt.push(ft),At=At.concat(ft)}let Zt;if(g===0)Zt=gs.triangulateShape(H,D);else{let Q=[],ht=[];for(let ot=0;ot<g;ot++){let Et=ot/g,_t=f*Math.cos(Et*Math.PI/2),Jt=m*Math.sin(Et*Math.PI/2)+y;for(let Nt=0,ie=H.length;Nt<ie;Nt++){let le=q(H[Nt],X[Nt],Jt);Ot(le.x,le.y,-_t),Et===0&&Q.push(le)}for(let Nt=0,ie=B;Nt<ie;Nt++){let le=D[Nt];ft=tt[Nt];let xe=[];for(let U=0,Ge=le.length;U<Ge;U++){let se=q(le[U],ft[U],Jt);Ot(se.x,se.y,-_t),Et===0&&xe.push(se)}Et===0&&ht.push(xe)}}Zt=gs.triangulateShape(Q,ht)}let Y=Zt.length,vt=m+y;for(let Q=0;Q<V;Q++){let ht=u?q(C[Q],At[Q],vt):C[Q];M?(p.copy(A.normals[0]).multiplyScalar(ht.x),v.copy(A.binormals[0]).multiplyScalar(ht.y),b.copy(S[0]).add(p).add(v),Ot(b.x,b.y,b.z)):Ot(ht.x,ht.y,0)}for(let Q=1;Q<=h;Q++)for(let ht=0;ht<V;ht++){let ot=u?q(C[ht],At[ht],vt):C[ht];M?(p.copy(A.normals[Q]).multiplyScalar(ot.x),v.copy(A.binormals[Q]).multiplyScalar(ot.y),b.copy(S[Q]).add(p).add(v),Ot(b.x,b.y,b.z)):Ot(ot.x,ot.y,d/h*Q)}for(let Q=g-1;Q>=0;Q--){let ht=Q/g,ot=f*Math.cos(ht*Math.PI/2),Et=m*Math.sin(ht*Math.PI/2)+y;for(let _t=0,Jt=H.length;_t<Jt;_t++){let Nt=q(H[_t],X[_t],Et);Ot(Nt.x,Nt.y,d+ot)}for(let _t=0,Jt=D.length;_t<Jt;_t++){let Nt=D[_t];ft=tt[_t];for(let ie=0,le=Nt.length;ie<le;ie++){let xe=q(Nt[ie],ft[ie],Et);M?Ot(xe.x,xe.y+S[h-1].y,S[h-1].x+ot):Ot(xe.x,xe.y,d+ot)}}}Rt(),Ft();function Rt(){let Q=s.length/3;if(u){let ht=0,ot=V*ht;for(let Et=0;Et<Y;Et++){let _t=Zt[Et];Pe(_t[2]+ot,_t[1]+ot,_t[0]+ot)}ht=h+g*2,ot=V*ht;for(let Et=0;Et<Y;Et++){let _t=Zt[Et];Pe(_t[0]+ot,_t[1]+ot,_t[2]+ot)}}else{for(let ht=0;ht<Y;ht++){let ot=Zt[ht];Pe(ot[2],ot[1],ot[0])}for(let ht=0;ht<Y;ht++){let ot=Zt[ht];Pe(ot[0]+V*h,ot[1]+V*h,ot[2]+V*h)}}n.addGroup(Q,s.length/3-Q,0)}function Ft(){let Q=s.length/3,ht=0;yt(H,ht),ht+=H.length;for(let ot=0,Et=D.length;ot<Et;ot++){let _t=D[ot];yt(_t,ht),ht+=_t.length}n.addGroup(Q,s.length/3-Q,1)}function yt(Q,ht){let ot=Q.length;for(;--ot>=0;){let Et=ot,_t=ot-1;_t<0&&(_t=Q.length-1);for(let Jt=0,Nt=h+g*2;Jt<Nt;Jt++){let ie=V*Jt,le=V*(Jt+1),xe=ht+Et+ie,U=ht+_t+ie,Ge=ht+_t+le,se=ht+Et+le;Bt(xe,U,Ge,se)}}}function Ot(Q,ht,ot){l.push(Q),l.push(ht),l.push(ot)}function Pe(Q,ht,ot){ne(Q),ne(ht),ne(ot);let Et=s.length/3,_t=x.generateTopUV(n,s,Et-3,Et-2,Et-1);fe(_t[0]),fe(_t[1]),fe(_t[2])}function Bt(Q,ht,ot,Et){ne(Q),ne(ht),ne(Et),ne(ht),ne(ot),ne(Et);let _t=s.length/3,Jt=x.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);fe(Jt[0]),fe(Jt[1]),fe(Jt[3]),fe(Jt[1]),fe(Jt[2]),fe(Jt[3])}function ne(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function fe(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return H0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new mh[s.type]().fromJSON(s)),new i(n,t.options)}},V0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],_=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-m),new rt(y,1-_)]:[new rt(o,1-l),new rt(h,1-d),new rt(f,1-m),new rt(g,1-_)]}};function H0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ma=class i extends aa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ga=class i extends aa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},_a=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],m=[],y=[],g=[];for(let _=0;_<h;_++){let x=_*u-a;for(let S=0;S<c;S++){let M=S*d-r;m.push(M,-x,0),y.push(0,0,1),g.push(S/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<o;x++){let S=x+c*_,M=x+c*(_+1),A=x+1+c*(_+1),v=x+1+c*_;f.push(S,M,v),f.push(M,A,v)}this.setIndex(f),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(y,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ms=class i extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new L,m=new rt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let _=r+g/n*a;f.x=d*Math.cos(_),f.y=d*Math.sin(_),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let _=0;_<n;_++){let x=_+g,S=x,M=x+n+1,A=x+n+2,v=x+1;o.push(S,M,v),o.push(M,A,v)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ss=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,f=[],m=[],y=[],g=[];for(let _=0;_<=n;_++){let x=[],S=_/n,M=a+S*o,A=t*Math.cos(M),v=Math.sqrt(t*t-A*A),p=0;_===0&&a===0?p=.5/e:_===n&&l===Math.PI&&(p=-.5/e);for(let b=0;b<=e;b++){let I=b/e,C=s+I*r;d.x=-v*Math.cos(C),d.y=A,d.z=v*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(I+p,1-S),x.push(c++)}h.push(x)}for(let _=0;_<n;_++)for(let x=0;x<e;x++){let S=h[_][x+1],M=h[_][x],A=h[_+1][x],v=h[_+1][x+1];(_!==0||a>0)&&f.push(S,M,v),(_!==n-1||l<Math.PI)&&f.push(M,A,v)}this.setIndex(f),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(y,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jn=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new L,f=new L,m=new L;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let _=0;_<=s;_++){let x=_/s*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(_/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let _=(s+1)*y+g-1,x=(s+1)*(y-1)+g-1,S=(s+1)*(y-1)+g,M=(s+1)*y+g;l.push(_,x,M),l.push(x,S,M)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Gd(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Gd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=Is(i[e]);for(let s in n)t[s]=n[s]}return t}function Gd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function W0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var zf={clone:Is,merge:an},X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=$0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=W0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qo=class extends ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ji=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ko=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tl=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},el=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dh:r=t,o=2*e-n;break;case fh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:a=t,l=2*n-e;break;case fh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),y=m*m,g=y*m,_=-u*g+2*u*y-u*m,x=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,S=(-1-f)*g+(1.5+f)*y+.5*m,M=f*g-f*y;for(let A=0;A!==o;++A)r[A]=_*a[h+A]+x*a[c+A]+S*a[l+A]+M*a[d+A];return r}},nl=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},il=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sl=class extends ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-e)/(s-e),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let u=o*2,f=t-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],_=f*u+m*2,x=d[_],S=d[_+1],M=t*u+m*2,A=h[M],v=h[M+1],p=Y0(n,e,x,A,s);r[m]=kf(p,y,S,v,g)}return r}};function kf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function q0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Y0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=kf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=q0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wo(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ht("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wo(this.settings)&&(Vd(this.settings.inTangents,t),Vd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wo(this.settings)&&(Hd(this.settings.inTangents,t),Hd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let y=e[d+m];if(y!==e[u+m]||y!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Hd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=zo;var Qi=class extends Dn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Yr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="color";var al=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="number";var ol=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xa=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Dn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Yr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Dn{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gf=new cl,hl=class{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var va=class extends mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},bs=class extends va{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ch=new ge,Wd=new L,Xd=new L,ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wd),Xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},To=new L,Ao=new rn,ri=new L,ya=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(To,Ao,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,ri.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(To,Ao,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Ao,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xi=new L,$d=new rt,qd=new rt,sn=class extends ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,$d,qd),e.subVectors(qd,$d)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ma=class extends ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vh=class extends ul{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var nr=-90,ir=1,_r=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new sn(nr,ir,t,e);r.layers=this.layers,this.add(r);let a=new sn(nr,ir,t,e);a.layers=this.layers,this.add(a);let o=new sn(nr,ir,t,e);o.layers=this.layers,this.add(o);let l=new sn(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new sn(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},dl=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",Z0=new RegExp("["+Kh+"]","g"),tu="[^"+Kh+"]",J0="[^"+Kh.replace("\\.","")+"]",j0=/((?:WC+[\/:])*)/.source.replace("WC",tu),Q0=/(WCOD+)?/.source.replace("WCOD",J0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),eg=new RegExp("^"+j0+Q0+K0+tg+"$"),ng=["material","materials","bones","map"],Eo=["__proto__","constructor","prototype"],yh=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(t){let e=eg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Eo.includes(n)||Eo.includes(e.objectIndex)||Eo.includes(s)||Eo.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=yh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);var Yd=new ge,Sa=class{constructor(t,e,n=0,s=1/0){this.ray=new ur(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(t,e=!0,n=[]){return Mh(t,this,n,e),n.sort(Zd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mh(t[s],this,n,e);return n.sort(Zd),n}};function Zd(i,t){return i.distance-t.distance}function Mh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Mh(r[a],t,e,!0)}}var au=class au{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};au.prototype.isMatrix2=!0;var Sh=au;function eu(i,t,e,n){let s=ig(n);switch(e){case Vh:return i*t;case Wh:return i*t/s.components*s.byteLength;case xl:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case vl:return i*t*2/s.components*s.byteLength;case Hh:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case yl:return i*t*4/s.components*s.byteLength;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case wl:return Math.max(i,16)*Math.max(t,8)/4;case Ml:case bl:return Math.max(i,8)*Math.max(t,8)/2;case Tl:case Al:case Rl:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case El:case Ca:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xl:case $l:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case Jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ig(i){switch(i){case bn:case Bh:return{byteLength:1,components:1};case Mr:case zh:case Qn:return{byteLength:2,components:1};case gl:case _l:return{byteLength:2,components:4};case jn:case ml:case zn:return{byteLength:4,components:1};case kh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function rg(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let m=1;m<u.length;m++){let y=u[f],g=u[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let m=0,y=u.length;m<y;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dg=`#ifdef USE_AOMAP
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
#endif`,fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jg=`#ifdef USE_ANISOTROPY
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,t_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n_=`PhysicalMaterial material;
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
#endif`,i_=`uniform sampler2D dfgLUT;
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
}`,s_=`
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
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
#endif`,a_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m_=`#if defined( USE_POINTS_UV )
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
#endif`,g_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,__=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v_=`#if defined( USE_MORPHCOLORS )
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
#endif`,y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`#ifdef USE_MORPHTARGETS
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
#endif`,S_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,W_=`float getShadowMask() {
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
}`,X_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,Z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ax=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`uniform float scale;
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
}`,xx=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,bx=`#define MATCAP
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
}`,wx=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Ex=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Dx=`uniform float size;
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,te={alphahash_fragment:ag,alphahash_pars_fragment:og,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:dg,aomap_pars_fragment:fg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:_g,bsdfs:xg,iridescence_fragment:vg,bumpmap_pars_fragment:yg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:wg,color_fragment:Tg,color_pars_fragment:Ag,color_pars_vertex:Eg,color_vertex:Rg,common:Cg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Pg,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ng,colorspace_fragment:Ug,colorspace_pars_fragment:Fg,envmap_fragment:Og,envmap_common_pars_fragment:Bg,envmap_pars_fragment:zg,envmap_pars_vertex:kg,envmap_physical_pars_fragment:jg,envmap_vertex:Gg,fog_vertex:Vg,fog_pars_vertex:Hg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:qg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Zg,lights_pars_begin:Jg,lights_toon_fragment:Qg,lights_toon_pars_fragment:Kg,lights_phong_fragment:t_,lights_phong_pars_fragment:e_,lights_physical_fragment:n_,lights_physical_pars_fragment:i_,lights_fragment_begin:s_,lights_fragment_maps:r_,lights_fragment_end:a_,lightprobes_pars_fragment:o_,logdepthbuf_fragment:l_,logdepthbuf_pars_fragment:c_,logdepthbuf_pars_vertex:h_,logdepthbuf_vertex:u_,map_fragment:d_,map_pars_fragment:f_,map_particle_fragment:p_,map_particle_pars_fragment:m_,metalnessmap_fragment:g_,metalnessmap_pars_fragment:__,morphinstance_vertex:x_,morphcolor_vertex:v_,morphnormal_vertex:y_,morphtarget_pars_vertex:M_,morphtarget_vertex:S_,normal_fragment_begin:b_,normal_fragment_maps:w_,normal_pars_fragment:T_,normal_pars_vertex:A_,normal_vertex:E_,normalmap_pars_fragment:R_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:I_,clearcoat_pars_fragment:P_,iridescence_pars_fragment:L_,opaque_fragment:D_,packing:N_,premultiplied_alpha_fragment:U_,project_vertex:F_,dithering_fragment:O_,dithering_pars_fragment:B_,roughnessmap_fragment:z_,roughnessmap_pars_fragment:k_,shadowmap_pars_fragment:G_,shadowmap_pars_vertex:V_,shadowmap_vertex:H_,shadowmask_pars_fragment:W_,skinbase_vertex:X_,skinning_pars_vertex:$_,skinning_vertex:q_,skinnormal_vertex:Y_,specularmap_fragment:Z_,specularmap_pars_fragment:J_,tonemapping_fragment:j_,tonemapping_pars_fragment:Q_,transmission_fragment:K_,transmission_pars_fragment:tx,uv_pars_fragment:ex,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ax,backgroundCube_vert:ox,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:dx,distance_vert:fx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:_x,linedashed_frag:xx,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:Mx,meshlambert_frag:Sx,meshmatcap_vert:bx,meshmatcap_frag:wx,meshnormal_vert:Tx,meshnormal_frag:Ax,meshphong_vert:Ex,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Ix,meshtoon_vert:Px,meshtoon_frag:Lx,points_vert:Dx,points_frag:Nx,shadow_vert:Ux,shadow_frag:Fx,sprite_vert:Ox,sprite_frag:Bx},Da=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:As});r.uniforms.tEquirect.value=e;let a=new Me(s,r),o=e.minFilter;return e.minFilter===Rs&&(e.minFilter=fn),new _r(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ec=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new _r(1,10,null),this._boxMesh=new Me(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ci||t.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(i,t,e){return new Da(i,{minFilter:Rs,generateMipmaps:t,type:Qn,colorSpace:Zr,depthBuffer:e})}function wr(i,t,e){return new ui({name:i,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:gn,blending:As,depthTest:!1,depthWrite:!1})}function Vf(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hf(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zx=256,Wf=256,kx=512,cu=class{constructor(t){this._cubeMapGenerator=new ec(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ql(6/r),16),zx),o=Math.min(2*a,Wf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nc(a,!1,!1),n.texture.minFilter=fn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ci||t.mapping===es?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ql(s),Wf),kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gx(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},mi={basic:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:an([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:an([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:an([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new qt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:an([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:an([bt.points,bt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:an([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:an([bt.common,bt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:an([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:an([bt.sprite,bt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:an([bt.common,bt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:an([bt.lights,bt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};mi.physical={uniforms:an([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Kl={r:0,b:0,g:0},Vx=new ge,hp=new Xt;hp.set(-1,0,0,0,1,0,0,0,1);function Hx(i,t,e,n,s,r){let a=new qt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,m=null;function y(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture){let p=v.mapping;(p===Ci||p===es||p===ba||p===wa)&&A.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(A):v=t.get(v)}return v}function g(A){let v=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let b=A.backgroundBlurriness;if(p.texture!==v||p.version!==v.pmremVersion||p.blurriness!==b){let I=v.image;if(!(I&&(v.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new cu(i)),p.renderTarget=m.fromTexture(v,b,p.renderTarget),p.texture!==v&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),v.addEventListener("dispose",p.onTextureDispose),p.texture=v),p.version=v.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function _(A){let v=!1,p=y(A);p===null?S(a,o):p&&p.isColor&&(S(p,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,v){let p=y(v);p&&p.isCubeTexture?(c===void 0&&(c=new Me(new Zi(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Is(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hp),c.material.toneMapped=he.getTransfer(p.colorSpace)!==be,(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Me(new _a(2,2),new ui({name:"BackgroundMaterial",uniforms:Is(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=he.getTransfer(p.colorSpace)!==be,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,v){A.getRGB(Kl,Qh(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),o=v,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:_,addToRenderList:x,dispose:M}}function Wx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,O,F,B,H){let q=!1,V=d(D,B,F,O);r!==V&&(r=V,c(r.object)),q=f(D,B,F,H),q&&m(D,B,F,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(D,O,F,B),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,O,F,B){let H=B.wireframe===!0,q=n[O.id];q===void 0&&(q={},n[O.id]=q);let V=D.isInstancedMesh===!0?D.id:0,K=q[V];K===void 0&&(K={},q[V]=K);let X=K[F.id];X===void 0&&(X={},K[F.id]=X);let tt=X[H];return tt===void 0&&(tt=u(l()),X[H]=tt),tt}function u(D){let O=[],F=[],B=[];for(let H=0;H<e;H++)O[H]=0,F[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:B,object:D,attributes:{},index:null}}function f(D,O,F,B){let H=r.attributes,q=O.attributes,V=0,K=F.getAttributes();for(let X in K)if(K[X].location>=0){let ft=H[X],At=q[X];if(At===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(At=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(At=D.instanceColor)),ft===void 0||ft.attribute!==At||At&&ft.data!==At.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function m(D,O,F,B){let H={},q=O.attributes,V=0,K=F.getAttributes();for(let X in K)if(K[X].location>=0){let ft=q[X];ft===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(ft=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(ft=D.instanceColor));let At={};At.attribute=ft,ft&&ft.data&&(At.data=ft.data),H[X]=At,V++}r.attributes=H,r.attributesNum=V,r.index=B}function y(){let D=r.newAttributes;for(let O=0,F=D.length;O<F;O++)D[O]=0}function g(D){_(D,0)}function _(D,O){let F=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;F[D]=1,B[D]===0&&(i.enableVertexAttribArray(D),B[D]=1),H[D]!==O&&(i.vertexAttribDivisor(D,O),H[D]=O)}function x(){let D=r.newAttributes,O=r.enabledAttributes;for(let F=0,B=O.length;F<B;F++)O[F]!==D[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function S(D,O,F,B,H,q,V){V===!0?i.vertexAttribIPointer(D,O,F,H,q):i.vertexAttribPointer(D,O,F,B,H,q)}function M(D,O,F,B){y();let H=B.attributes,q=F.getAttributes(),V=O.defaultAttributeValues;for(let K in q){let X=q[K];if(X.location>=0){let tt=H[K];if(tt===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let ft=tt.normalized,At=tt.itemSize,Zt=t.get(tt);if(Zt===void 0)continue;let Y=Zt.buffer,vt=Zt.type,Rt=Zt.bytesPerElement,Ft=vt===i.INT||vt===i.UNSIGNED_INT||tt.gpuType===ml;if(tt.isInterleavedBufferAttribute){let yt=tt.data,Ot=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,Pe=tt.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Bt=0;Bt<X.locationSize;Bt++)_(X.location+Bt,yt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Bt=0;Bt<X.locationSize;Bt++)g(X.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Bt=0;Bt<X.locationSize;Bt++)S(X.location+Bt,At/X.locationSize,vt,ft,Ot*Rt,(Pe+At/X.locationSize*Bt)*Rt,Ft)}else{if(tt.isInstancedBufferAttribute){for(let yt=0;yt<X.locationSize;yt++)_(X.location+yt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let yt=0;yt<X.locationSize;yt++)g(X.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let yt=0;yt<X.locationSize;yt++)S(X.location+yt,At/X.locationSize,vt,ft,At*Rt,At/X.locationSize*yt*Rt,Ft)}}else if(V!==void 0){let ft=V[K];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(X.location,ft);break;case 3:i.vertexAttrib3fv(X.location,ft);break;case 4:i.vertexAttrib4fv(X.location,ft);break;default:i.vertexAttrib1fv(X.location,ft)}}}}x()}function A(){I();for(let D in n){let O=n[D];for(let F in O){let B=O[F];for(let H in B){let q=B[H];for(let V in q)h(q[V].object),delete q[V];delete B[H]}}delete n[D]}}function v(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let F in O){let B=O[F];for(let H in B){let q=B[H];for(let V in q)h(q[V].object),delete q[V];delete B[H]}}delete n[D.id]}function p(D){for(let O in n){let F=n[O];for(let B in F){let H=F[B];if(H[D.id]===void 0)continue;let q=H[D.id];for(let V in q)h(q[V].object),delete q[V];delete H[D.id]}}}function b(D){for(let O in n){let F=n[O],B=D.isInstancedMesh===!0?D.id:0,H=F[B];if(H!==void 0){for(let q in H){let V=H[q];for(let K in V)h(V[K].object),delete V[K];delete H[q]}delete F[B],Object.keys(F).length===0&&delete n[O]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:x}}function Xx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function $x(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Kn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let b=p===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==bn&&p!==zn&&!b&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:v}}function qx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Rn,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,_=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,S=x*4,M=_.clippingState||null;l.value=M,M=h(m,u,S,f);for(let A=0;A!==S;++A)M[A]=e[A];_.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let _=f+y*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<_)&&(g=new Float32Array(_));for(let S=0,M=f;S!==y;++S,M+=4)a.copy(d[S]).applyMatrix4(x,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Xf=256,Yx=3,Zx=20,up=256,dp=16,Jx=3,jx=new L,Qx=new qt,ic=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ec(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=jx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Qx));let g=new _r(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xf,Ql(t))}_fromTexture(t,e){t.mapping===Ci||t.mapping===es?this._setSize(t.image.length===0?Xf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nc(t,!1,!1),n=Math.log2(t)-Yx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kx(),this._integrationMaterial=tv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Jx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(up*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ev());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Kx(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${up}u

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
	`)}function tv(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dp}},`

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
	`)}function ev(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zx}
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
	`)}function nv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ba||f===wa)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Da(m.height);return y.fromEquirectangularTexture(i,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===ba||f===wa,y=f===Ci||f===es;if(m||y){let g=e.get(u),_=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return n===null&&(n=new ic(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return m&&x&&x.height>0||y&&x&&l(x)?(n===null&&(n=new ic(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===ba?u.mapping=Ci:f===wa&&(u.mapping=es),u}function l(u){let f=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function iv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&oi("WebGLRenderer: "+n+" extension not supported."),s}}}function sv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function d(m){let y=m.index,g=m.attributes.position,_=0;if(g===void 0)return;let x=y!==null?y.count:g.count-1,S=g.count>=65535?na:ea,M=new S(Math.ceil(x/3)*6,1),A=M.array;if(y!==null){let p=y.array;_=y.version;for(let b=0,I=0;b<x;b+=3){let C=p[b+0],D=p[b+1],O=p[b+2];A[I++]=C,A[I++]=D,A[I++]=D,A[I++]=O,A[I++]=O,A[I++]=C}}else{_=g.version;for(let p=0,b=0;p<x;p+=3){let I=p+0,C=p+1,D=p+2;A[b++]=I,A[b++]=C,A[b++]=C,A[b++]=D,A[b++]=D,A[b++]=I}}M.version=_;let v=r.get(m);v&&t.remove(v),r.set(m,M)}function u(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function rv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function av(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ov(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;f===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let M=o.attributes.position.count*S,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let v=new Float32Array(M*A*4*d),p=new Qr(v,M,A,d);p.type=zn,p.needsUpdate=!0;let b=S*4;for(let C=0;C<d;C++){let D=g[C],O=_[C],F=x[C],B=M*A*4*C;for(let H=0;H<D.count;H++){let q=H*b;f===!0&&(s.fromBufferAttribute(D,H),v[B+q+0]=s.x,v[B+q+1]=s.y,v[B+q+2]=s.z,v[B+q+3]=0),m===!0&&(s.fromBufferAttribute(O,H),v[B+q+4]=s.x,v[B+q+5]=s.y,v[B+q+6]=s.z,v[B+q+7]=0),y===!0&&(s.fromBufferAttribute(F,H),v[B+q+8]=s.x,v[B+q+9]=s.y,v[B+q+10]=s.z,v[B+q+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new rt(M,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function lv(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var cv={[Ih]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Dh]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[yr]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function hv(i,t,e,n,s,r){let a=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let d=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Me(h,d),f=new Ma(-1,1,1,-1,0,1),m=null,y=null,g=!1,_,x=null,S=[],M=!1,A=performance.now();this.setSize=function(v,p){a.setSize(v,p),o!==null&&o.setSize(v,p),l!==null&&l.setSize(v,p);for(let b=0;b<S.length;b++){let I=S[b];I.setSize&&I.setSize(v,p)}},this.setEffects=function(v){S=v,M=S.length>0&&S[0].isRenderPass===!0;let p=a.width,b=a.height;S.length>0&&o===null&&(o=new Cn(p,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(p,b,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&S.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ri(p,b),r===!0&&(c.format=fi,c.type=Cs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<S.length;C++){let D=S[C];D.setSize&&D.setSize(p,b),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(v,p){if(g||v.toneMapping===di&&S.length===0)return!1;if(x=p,p!==null){let b=p.width,I=p.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return M===!1&&v.setRenderTarget(a),_=v.toneMapping,v.toneMapping=di,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=_,g=!0;let p=performance.now(),b=(p-A)/1e3;A=p;let I=a,C=o;for(let D=0;D<S.length;D++){let O=S[D];O.enabled!==!1&&(O.render(v,C,I,b),O.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(m!==v.outputColorSpace||y!==v.toneMapping){m=v.outputColorSpace,y=v.toneMapping,d.defines={},he.getTransfer(m)===be&&(d.defines.SRGB_TRANSFER="");let D=cv[y];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,v.setRenderTarget(x),v.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var fp=new pn,pp=new Ri(1,1),mp=new sa(1),gp=new Qr,_p=new Ho,xp=new ia,$f=[],qf=[],Yf=new Float32Array(16),Zf=new Float32Array(9),Jf=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$f[s];if(r===void 0&&(r=new Float32Array(s),$f[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sc(i,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Jf.set(n),i.uniformMatrix2fv(this.addr,!1,Jf),Ye(e,n)}}function gv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),Ye(e,n)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;Yf.set(n),i.uniformMatrix4fv(this.addr,!1,Yf),Ye(e,n)}}function xv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function Sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function rc(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function Av(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rc(pp):r=fp,e.setTexture2D(t||r,s)}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_p,s)}function Rv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rc(mp):r=xp,e.setTextureCube(t||r,s)}function Cv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gp,s)}function Iv(i){switch(i){case 5126:return uv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return _v;case 5124:case 35670:return xv;case 35667:case 35671:return vv;case 35668:case 35672:return yv;case 35669:case 35673:return Mv;case 5125:return Sv;case 36294:return bv;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Cv}}function Pv(i,t){i.uniform1fv(this.addr,t)}function Lv(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Dv(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function Nv(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function Uv(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fv(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ov(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bv(i,t){i.uniform1iv(this.addr,t)}function zv(i,t){i.uniform2iv(this.addr,t)}function kv(i,t){i.uniform3iv(this.addr,t)}function Gv(i,t){i.uniform4iv(this.addr,t)}function Vv(i,t){i.uniform1uiv(this.addr,t)}function Hv(i,t){i.uniform2uiv(this.addr,t)}function Wv(i,t){i.uniform3uiv(this.addr,t)}function Xv(i,t){i.uniform4uiv(this.addr,t)}function $v(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rc(pp):a=fp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function qv(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_p,r[a])}function Yv(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rc(mp):a=xp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Zv(i,t,e){let n=this.cache,s=t.length,r=sc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gp,r[a])}function Jv(i){switch(i){case 5126:return Pv;case 35664:return Lv;case 35665:return Dv;case 35666:return Nv;case 35674:return Uv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return Bv;case 35667:case 35671:return zv;case 35668:case 35672:return kv;case 35669:case 35673:return Gv;case 5125:return Vv;case 36294:return Hv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return Zv}}var hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jv(e.type)}},du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function jf(i,t){i.seq.push(t),i.map[t.id]=t}function jv(i,t,e){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),a=ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jf(e,c===void 0?new hu(o,i,t):new uu(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new du(o),jf(e,d)),e=d}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);jv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qv=37297,Kv=0;function ty(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Kf=new Xt;function ey(i){he._getMatrix(Kf,he.workingColorSpace,i);let t=`mat3( ${Kf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Jr:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ty(i.getShaderSource(t),o)}else return r}function ny(i,t){let e=ey(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iy={[Ih]:"Linear",[Ph]:"Reinhard",[Lh]:"Cineon",[Dh]:"ACESFilmic",[Uh]:"AgX",[yr]:"Neutral",[Nh]:"Custom"};function sy(i,t){let e=iy[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tc=new L;function ry(){he.getLuminanceCoefficients(tc);let i=tc.x.toFixed(4),t=tc.y.toFixed(4),e=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ay(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function oy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ly(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function La(i){return i!==""}function ep(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(cy,hy)}function hy(i,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fu(e)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(uy,dy)}function dy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var fy={[Ts]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function py(i){return fy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var my={[es]:"ENVMAP_MODE_REFRACTION"};function gy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":my[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _y={[Ch]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function xy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_y[i.combine]||"ENVMAP_BLENDING_NONE"}function vy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=py(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gy(e),d=xy(e),u=ay(e),f=oy(r),m=s.createProgram(),y,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(La).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(La).join(`
`),g.length>0&&(g+=`
`)):(y=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),g=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?te.tonemapping_pars_fragment:"",e.toneMapping!==di?sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,ny("linearToOutputTexel",e.outputColorSpace),ry(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=fu(a),a=ep(a,e),a=np(a,e),o=fu(o),o=ep(o,e),o=np(o,e),a=ip(a),o=ip(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=_+y+a,S=_+g+o,M=Qf(s,s.VERTEX_SHADER,x),A=Qf(s,s.FRAGMENT_SHADER,S);s.attachShader(m,M),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(A)||"",B=D.trim(),H=O.trim(),q=F.trim(),V=!0,K=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,A);else{let X=tp(s,M,"vertex"),tt=tp(s,A,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+X+`
`+tt)}else B!==""?Ht("WebGLProgram: Program Info Log:",B):(H===""||q==="")&&(K=!1);K&&(C.diagnostics={runnable:V,programLog:B,vertexShader:{log:H,prefix:y},fragmentShader:{log:q,prefix:g}})}s.deleteShader(M),s.deleteShader(A),p=new br(s,m),b=ly(s,m)}let p;this.getUniforms=function(){return p===void 0&&v(this),p};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,Qv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var yy=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mu(t),e.set(t,n)),n}},mu=class{constructor(t){this.id=yy++,this.code=t,this.usedTimes=0}};function My(i){return i===ns||i===Ca||i===Ia}function Sy(i,t,e,n,s,r){let a=new cr,o=new pu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,b,I,C,D,O){let F=C.fog,B=D.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,V=t.get(p.envMap||H,q),K=u[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&Ht("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let tt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ft=tt!==void 0?tt.length:0,At=0;B.morphAttributes.position!==void 0&&(At=1),B.morphAttributes.normal!==void 0&&(At=2),B.morphAttributes.color!==void 0&&(At=3);let Zt,Y,vt,Rt;if(K){let St=mi[K];Zt=St.vertexShader,Y=St.fragmentShader}else{Zt=p.vertexShader,Y=p.fragmentShader;let St=o.getVertexShaderStage(p),Kt=o.getFragmentShaderStage(p);o.update(p,St,Kt),vt=St.id,Rt=Kt.id}let Ft=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Ot=D.isInstancedMesh===!0,Pe=D.isBatchedMesh===!0,Bt=!!p.map,ne=!!p.matcap,fe=!!V,Q=fe&&V.isPMREMTexture===!0,ht=!!p.aoMap,ot=!!p.lightMap,Et=!!p.bumpMap&&p.wireframe===!1,_t=!!p.normalMap,Jt=!!p.displacementMap,Nt=!!p.emissiveMap,ie=!!p.metalnessMap,le=!!p.roughnessMap,xe=p.anisotropy>0,U=p.clearcoat>0,Ge=p.diffuseRoughness>0,se=p.dispersion>0,Ae=p.retroreflectivity>0,lt=p.iridescence>0,Oe=p.sheen>0,zt=p.transmission>0,$t=xe&&!!p.anisotropyMap,R=U&&!!p.clearcoatMap,w=U&&!!p.clearcoatNormalMap,z=U&&!!p.clearcoatRoughnessMap,et=Ge&&!!p.diffuseRoughnessMap,j=lt&&!!p.iridescenceMap,ct=lt&&!!p.iridescenceThicknessMap,pt=Oe&&!!p.sheenColorMap,Z=Oe&&!!p.sheenRoughnessMap,J=!!p.specularMap,ut=!!p.specularColorMap,Ct=!!p.specularIntensityMap,P=zt&&!!p.transmissionMap,$=zt&&!!p.thicknessMap,nt=!!p.gradientMap,st=!!p.alphaMap,xt=p.alphaTest>0,Mt=!!p.alphaHash,Vt=!!p.extensions,it=di;p.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(it=i.toneMapping);let Qt=Q?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Dt={shaderID:K,shaderType:p.type,shaderName:p.name,vertexShader:Zt,fragmentShader:Y,defines:p.defines,customVertexShaderID:vt,customFragmentShaderID:Rt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:Pe,batchingColor:Pe&&D._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&D.instanceColor!==null,instancingMorph:Ot&&D.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Bt,matcap:ne,envMap:fe,envMapMode:fe&&V.mapping,envMapPMREM:Q,envMapMaxLod:Q?Qt.length-1:null,envMapSize:Q?Qt[0].width:null,aoMap:ht,lightMap:ot,bumpMap:Et,normalMap:_t,displacementMap:Jt,emissiveMap:Nt,normalMapObjectSpace:_t&&p.normalMapType===Sf,normalMapTangentSpace:_t&&p.normalMapType===jl,packedNormalMap:_t&&p.normalMapType===jl&&My(p.normalMap.format),metalnessMap:ie,roughnessMap:le,anisotropy:xe,anisotropyMap:$t,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:z,diffuseRoughness:Ge,diffuseRoughnessMap:et,dispersion:se,retroreflection:Ae,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:Oe,sheenColorMap:pt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ut,specularIntensityMap:Ct,transmission:zt,transmissionMap:P,thicknessMap:$,gradientMap:nt,opaque:p.transparent===!1&&p.blending===vr&&p.alphaToCoverage===!1,alphaMap:st,alphaTest:xt,alphaHash:Mt,combine:p.combine,mapUv:Bt&&f(p.map.channel),aoMapUv:ht&&f(p.aoMap.channel),lightMapUv:ot&&f(p.lightMap.channel),bumpMapUv:Et&&f(p.bumpMap.channel),normalMapUv:_t&&f(p.normalMap.channel),displacementMapUv:Jt&&f(p.displacementMap.channel),emissiveMapUv:Nt&&f(p.emissiveMap.channel),metalnessMapUv:ie&&f(p.metalnessMap.channel),roughnessMapUv:le&&f(p.roughnessMap.channel),anisotropyMapUv:$t&&f(p.anisotropyMap.channel),clearcoatMapUv:R&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(p.sheenRoughnessMap.channel),specularMapUv:J&&f(p.specularMap.channel),specularColorMapUv:ut&&f(p.specularColorMap.channel),specularIntensityMapUv:Ct&&f(p.specularIntensityMap.channel),transmissionMapUv:P&&f(p.transmissionMap.channel),thicknessMapUv:$&&f(p.thicknessMap.channel),alphaMapUv:st&&f(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_t||xe),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Bt||st),fog:!!F,useFog:p.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&_t===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:At,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Bt&&p.map.isVideoTexture===!0&&he.getTransfer(p.map.colorSpace)===be,decodeVideoTextureEmissive:Nt&&p.emissiveMap.isVideoTexture===!0&&he.getTransfer(p.emissiveMap.colorSpace)===be,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Sn,flipSided:p.side===gn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Vt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&p.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function y(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)b.push(I),b.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(g(b,p),_(b,p)),b.push(p.customProgramCacheKey),b.join()}function g(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function _(p,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function x(p){let b=u[p.type],I;if(b){let C=mi[b];I=zf.clone(C.uniforms)}else I=p.uniforms;return I}function S(p,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new vy(i,b,p,s),c.push(I),h.set(b,I)),I}function M(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function v(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:v}}function by(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ap(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,y,g,_){let x=i[t];return x===void 0?(x={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:_},i[t]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=m,x.materialVariant=a(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=g,x.group=_),t++,x}function l(u,f,m,y,g,_,x){x.reversedDepth===!0&&(g=-g);let S=o(u,f,m,y,g,_);m.transmission>0?n.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(u,f,m,y,g,_){let x=o(u,f,m,y,g,_);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,f){e.length>1&&e.sort(u||wy),n.length>1&&n.sort(f||rp),s.length>1&&s.sort(f||rp)}function d(){for(let u=t,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Ty(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ap,i.set(n,[a])):s>=r.length?(a=new ap,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ay(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new qt};break;case"SpotLight":e={position:new L,direction:new L,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Ey(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ry=0;function Cy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Iy(i){let t=new Ay,e=Ey(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ge,a=new ge;function o(c){let h=0,d=0,u=0,f=0,m=0,y=0,g=0,_=0,x=0,S=0,M=0,A=0,v=0,p=0,b=0,I=0;c.sort(Cy);for(let D=0,O=c.length;D<O;D++){let F=c[D],B=F.color,H=F.intensity,q=F.distance,V=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ns?V=F.shadow.map.texture:V=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=B.r*H,d+=B.g*H,u+=B.b*H;else if(F.isSunLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,tt=e.get(F);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[m]=tt,n.sunShadowMap[m]=V;let ft=X.getViewportCount();for(let At=0;At<ft;At++)n.sunShadowMatrix[y+At]=X.getMatrix(At),n.sunShadowCascade[y+At]=X._cascadeData[At];y+=ft,m++}n.sun[f]=K,f++}else if(F.isDirectionalLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let X=F.shadow,tt=e.get(F);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=F.shadow.matrix,A++}n.directional[g]=K,g++}else if(F.isSpotLight){let K=t.get(F);K.position.setFromMatrixPosition(F.matrixWorld),K.color.copy(B).multiplyScalar(H),K.distance=q,K.coneCos=Math.cos(F.angle),K.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),K.decay=F.decay,n.spot[x]=K;let X=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,X.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[x]=X.matrix,F.castShadow){let tt=e.get(F);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=V,p++}x++}else if(F.isRectAreaLight){let K=t.get(F);K.color.copy(B).multiplyScalar(H),K.halfWidth.set(F.width*.5,0,0),K.halfHeight.set(0,F.height*.5,0),n.rectArea[S]=K,S++}else if(F.isPointLight){let K=t.get(F);if(K.color.copy(F.color).multiplyScalar(F.intensity),K.distance=F.distance,K.decay=F.decay,F.castShadow){let X=F.shadow,tt=e.get(F);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[_]=tt,n.pointShadowMap[_]=V,n.pointShadowMatrix[_]=F.shadow.matrix,v++}n.point[_]=K,_++}else if(F.isHemisphereLight){let K=t.get(F);K.skyColor.copy(F.color).multiplyScalar(H),K.groundColor.copy(F.groundColor).multiplyScalar(H),n.hemi[M]=K,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==_||C.spotLength!==x||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==v||C.numSpotShadows!==p||C.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=S,n.point.length=_,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=g,C.pointLength=_,C.spotLength=x,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=v,C.numSpotShadows=p,C.numSpotMaps=b,n.version=Ry++)}function l(c,h){let d=0,u=0,f=0,m=0,y=0,g=0,_=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let M=c[x];if(M.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(_),d++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),u++}else if(M.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(_),m++}else if(M.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),a.identity(),r.copy(M.matrixWorld),r.premultiply(_),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),f++}else if(M.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function op(i){let t=new Iy(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Py(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new op(i),t.set(s,[o])):r>=a.length?(o=new op(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`,Ny=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Uy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],lp=new ge,Pa=new L,lu=new L;function Fy(i,t,e){let n=new Yi,s=new rt,r=new rt,a=new Ce,o=new Ko,l=new tl,c={},h=e.maxTextureSize,d={[ts]:gn,[gn]:ts,[Sn]:Sn},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Ly,fragmentShader:Dy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Ne;m.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Me(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let _=this.type;this.render=function(v,p,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Qd&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(As),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=_!==this.type;F&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=v.length;B<H;B++){let q=v[B],V=q.shadow;if(V===void 0){Ht("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===xr){if(q.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Cn(s.x,s.y,{format:ns,type:Qn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new Ri(s.x,s.y,zn),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=li,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fe,V.map.depthTexture.magFilter=Fe}else q.isPointLight?(V.map=new Da(s.x),V.map.depthTexture=new sa(s.x,jn)):(V.map=new Cn(s.x,s.y),V.map.depthTexture=new Ri(s.x,s.y,jn)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=li,this.type===Ts?(V.map.depthTexture.compareFunction=X?$h:Xh,V.map.depthTexture.minFilter=fn,V.map.depthTexture.magFilter=fn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Fe,V.map.depthTexture.magFilter=Fe);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,b);let ft=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let At=0;At<tt;At++){let Zt=V.getCamera(At);if(q.isPointLight){let Y=V.camera,vt=V.matrix,Rt=q.distance||Y.far;Rt!==Y.far&&(Y.far=Rt,Y.updateProjectionMatrix()),Pa.setFromMatrixPosition(q.matrixWorld),Y.position.copy(Pa),lu.copy(Y.position),lu.add(Ny[At]),Y.up.copy(Uy[At]),Y.lookAt(lu),Y.updateMatrixWorld(),vt.makeTranslation(-Pa.x,-Pa.y,-Pa.z),lp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(lp,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,At),i.clear();else{At===0&&(i.setRenderTarget(V.map),i.clear());let Y=V.getViewport(At);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=V.getFrustum(At),M(p,b,Zt,q,ft,this.type)}V.isPointLightShadow!==!0&&this.type===xr&&x(V,b),V.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(I,C,D)};function x(v,p){let b=t.update(y);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new Cn(s.x,s.y,{format:ns,type:Qn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(p,null,b,u,y,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(p,null,b,f,y,null)}function S(v,p,b,I){let C=null,D=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=C.uuid,F=p.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let H=B[F];H===void 0&&(H=C.clone(),B[F]=H,p.addEventListener("dispose",A)),C=H}if(C.visible=p.visible,C.wireframe=p.wireframe,I===xr?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:d[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=i.properties.get(C);O.light=b}return C}function M(v,p,b,I,C,D){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&D===xr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);let B=t.update(v),H=v.material;if(Array.isArray(H)){let q=B.groups;for(let V=0,K=q.length;V<K;V++){let X=q[V],tt=H[X.materialIndex];if(tt&&tt.visible){let ft=S(v,tt,I,D);v.onBeforeShadow(i,v,p,b,B,ft,X),i.renderBufferDirect(b,null,B,ft,v,X),v.onAfterShadow(i,v,p,b,B,ft,X)}}}else if(H.visible){let q=S(v,H,I,D);v.onBeforeShadow(i,v,p,b,B,q,null),i.renderBufferDirect(b,null,B,q,v,null),v.onAfterShadow(i,v,p,b,B,q,null)}}let F=v.children;for(let B=0,H=F.length;B<H;B++)M(F[B],p,b,I,C,D)}function A(v){v.target.removeEventListener("dispose",A);for(let b in c){let I=c[b],C=v.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Oy(i,t){function e(){let P=!1,$=new Ce,nt=null,st=new Ce(0,0,0,0);return{setMask:function(xt){nt!==xt&&!P&&(i.colorMask(xt,xt,xt,xt),nt=xt)},setLocked:function(xt){P=xt},setClear:function(xt,Mt,Vt,it,Qt){Qt===!0&&(xt*=it,Mt*=it,Vt*=it),$.set(xt,Mt,Vt,it),st.equals($)===!1&&(i.clearColor(xt,Mt,Vt,it),st.copy($))},reset:function(){P=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let P=!1,$=!1,nt=null,st=null,xt=null;return{setReversed:function(Mt){if($!==Mt){let Vt=t.get("EXT_clip_control");Mt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),$=Mt;let it=xt;xt=null,this.setClear(it)}},getReversed:function(){return $},setTest:function(Mt){Mt?yt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(Mt){nt!==Mt&&!P&&(i.depthMask(Mt),nt=Mt)},setFunc:function(Mt){if($&&(Mt=Df[Mt]),st!==Mt){switch(Mt){case Io:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=Mt}},setLocked:function(Mt){P=Mt},setClear:function(Mt){xt!==Mt&&(xt=Mt,$&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){P=!1,nt=null,st=null,xt=null,$=!1}}}function s(){let P=!1,$=null,nt=null,st=null,xt=null,Mt=null,Vt=null,it=null,Qt=null;return{setTest:function(Dt){P||(Dt?yt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Dt){$!==Dt&&!P&&(i.stencilMask(Dt),$=Dt)},setFunc:function(Dt,St,Kt){(nt!==Dt||st!==St||xt!==Kt)&&(i.stencilFunc(Dt,St,Kt),nt=Dt,st=St,xt=Kt)},setOp:function(Dt,St,Kt){(Mt!==Dt||Vt!==St||it!==Kt)&&(i.stencilOp(Dt,St,Kt),Mt=Dt,Vt=St,it=Kt)},setLocked:function(Dt){P=Dt},setClear:function(Dt){Qt!==Dt&&(i.clearStencil(Dt),Qt=Dt)},reset:function(){P=!1,$=null,nt=null,st=null,xt=null,Mt=null,Vt=null,it=null,Qt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],y=null,g=!1,_=null,x=null,S=null,M=null,A=null,v=null,p=null,b=new qt(0,0,0),I=0,C=!1,D=null,O=null,F=null,B=null,H=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=K>=2);let tt=null,ft={},At=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),Y=new Ce().fromArray(At),vt=new Ce().fromArray(Zt);function Rt(P,$,nt,st){let xt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(P,Mt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<nt;Vt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D($+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Mt}let Ft={};Ft[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(rr),_t(!1),Jt(bh),yt(i.CULL_FACE),ot(As);function yt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ot(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Pe(P,$){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===$&&u[i.READ_FRAMEBUFFER]===$?!1:(i.bindFramebuffer(i.FRAMEBUFFER,$),u[i.DRAW_FRAMEBUFFER]=$,u[i.READ_FRAMEBUFFER]=$,!0):u[P]===$?!1:(i.bindFramebuffer(P,$),u[P]=$,!0)}function Bt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function ne(P,$){let nt=m,st=!1;if(P){nt=f.get($),nt===void 0&&(nt=[],f.set($,nt));let xt=P.textures;if(nt.length!==xt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Vt=xt.length;Mt<Vt;Mt++)nt[Mt]=i.COLOR_ATTACHMENT0+Mt;nt.length=xt.length,st=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,st=!0);st&&i.drawBuffers(nt)}function fe(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let Q={[Es]:i.FUNC_ADD,[tf]:i.FUNC_SUBTRACT,[ef]:i.FUNC_REVERSE_SUBTRACT};Q[nf]=i.MIN,Q[sf]=i.MAX;let ht={[rf]:i.ZERO,[af]:i.ONE,[of]:i.SRC_COLOR,[Eh]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[Rh]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[pf]:i.CONSTANT_COLOR,[mf]:i.ONE_MINUS_CONSTANT_COLOR,[gf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(P,$,nt,st,xt,Mt,Vt,it,Qt,Dt){if(P===As){g===!0&&(Ot(i.BLEND),g=!1);return}if(g===!1&&(yt(i.BLEND),g=!0),P!==Kd){if(P!==_||Dt!==C){if((x!==Es||A!==Es)&&(i.blendEquation(i.FUNC_ADD),x=Es,A=Es),Dt)switch(P){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFunc(i.ONE,i.ONE);break;case Th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",P);break}else switch(P){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Th:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",P);break}S=null,M=null,v=null,p=null,b.set(0,0,0),I=0,_=P,C=Dt}return}xt=xt||$,Mt=Mt||nt,Vt=Vt||st,($!==x||xt!==A)&&(i.blendEquationSeparate(Q[$],Q[xt]),x=$,A=xt),(nt!==S||st!==M||Mt!==v||Vt!==p)&&(i.blendFuncSeparate(ht[nt],ht[st],ht[Mt],ht[Vt]),S=nt,M=st,v=Mt,p=Vt),(it.equals(b)===!1||Qt!==I)&&(i.blendColor(it.r,it.g,it.b,Qt),b.copy(it),I=Qt),_=P,C=!1}function Et(P,$){P.side===Sn?Ot(i.CULL_FACE):yt(i.CULL_FACE);let nt=P.side===gn;$&&(nt=!nt),_t(nt),P.blending===vr&&P.transparent===!1?ot(As):ot(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let st=P.stencilWrite;o.setTest(st),st&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ie(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function Jt(P){P!==Jd?(yt(i.CULL_FACE),P!==O&&(P===bh?i.cullFace(i.BACK):P===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),O=P}function Nt(P){P!==F&&(V&&i.lineWidth(P),F=P)}function ie(P,$,nt){P?(yt(i.POLYGON_OFFSET_FILL),(B!==$||H!==nt)&&(B=$,H=nt,a.getReversed()&&($=-$,nt=-nt),i.polygonOffset($,nt))):Ot(i.POLYGON_OFFSET_FILL)}function le(P){P?yt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function xe(P){P===void 0&&(P=i.TEXTURE0+q-1),tt!==P&&(i.activeTexture(P),tt=P)}function U(P,$,nt){nt===void 0&&(tt===null?nt=i.TEXTURE0+q-1:nt=tt);let st=ft[nt];st===void 0&&(st={type:void 0,texture:void 0},ft[nt]=st),(st.type!==P||st.texture!==$)&&(tt!==nt&&(i.activeTexture(nt),tt=nt),i.bindTexture(P,$||Ft[P]),st.type=P,st.texture=$)}function Ge(){let P=ft[tt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function se(){try{i.compressedTexImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function Ae(){try{i.compressedTexImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function lt(){try{i.texSubImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function R(){try{i.texStorage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function z(){try{i.texImage2D(...arguments)}catch(P){kt("WebGLState:",P)}}function et(){try{i.texImage3D(...arguments)}catch(P){kt("WebGLState:",P)}}function j(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function ct(P,$){d[P]!==$&&(i.pixelStorei(P,$),d[P]=$)}function pt(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function Z(P){vt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),vt.copy(P))}function J(P,$){let nt=c.get($);nt===void 0&&(nt=new WeakMap,c.set($,nt));let st=nt.get(P);st===void 0&&(st=i.getUniformBlockIndex($,P.name),i.uniformBlockBinding($,st,st),nt.set(P,st))}function ut(P,$,nt){let xt=c.get($).get(P);l[xt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,nt),l[xt]=nt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,ft={},u={},l={},f=new WeakMap,m=[],y=null,g=!1,_=null,x=null,S=null,M=null,A=null,v=null,p=null,b=new qt(0,0,0),I=0,C=!1,D=null,O=null,F=null,B=null,H=null,Y.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Ot,bindFramebuffer:Pe,getBoundFramebuffer:Bt,drawBuffers:ne,useProgram:fe,setBlending:ot,setMaterial:Et,setFlipSided:_t,setCullFace:Jt,setLineWidth:Nt,setPolygonOffset:ie,setScissorTest:le,activeTexture:xe,bindTexture:U,unbindTexture:Ge,compressedTexImage2D:se,compressedTexImage3D:Ae,texImage2D:z,texImage3D:et,pixelStorei:ct,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ut,texStorage2D:R,texStorage3D:w,texSubImage2D:lt,texSubImage3D:Oe,compressedTexSubImage2D:zt,compressedTexSubImage3D:$t,scissor:pt,viewport:Z,reset:Ct}}function By(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,w){return g?new OffscreenCanvas(R,w):jr("canvas")}function x(R,w,z){let et=1,j=$t(R);if((j.width>z||j.height>z)&&(et=z/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ct=Math.floor(et*j.width),pt=Math.floor(et*j.height);u===void 0&&(u=_(ct,pt));let Z=w?_(ct,pt):u;return Z.width=ct,Z.height=pt,Z.getContext("2d").drawImage(R,0,0,ct,pt),Ht("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+pt+")."),Z}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function S(R){return R.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(R,w,z,et,j,ct=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;et&&(pt=t.get("EXT_texture_norm16"),pt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=w;if(w===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&pt&&(Z=pt.R16_EXT),z===i.SHORT&&pt&&(Z=pt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),w===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&pt&&(Z=pt.RG16_EXT),z===i.SHORT&&pt&&(Z=pt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(z===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGB16_EXT),z===i.SHORT&&pt&&(Z=pt.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){let J=ct?Jr:he.getTransfer(j);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=J===be?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&pt&&(Z=pt.RGBA16_EXT),z===i.SHORT&&pt&&(Z=pt.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function p(R,w){let z;return R?w===null||w===jn||w===Cs?z=i.DEPTH24_STENCIL8:w===zn?z=i.DEPTH32F_STENCIL8:w===Mr&&(z=i.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===jn||w===Cs?z=i.DEPTH_COMPONENT24:w===zn?z=i.DEPTH_COMPONENT32F:w===Mr&&(z=i.DEPTH_COMPONENT16),z}function b(R,w){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function I(R){let w=new WeakRef(R);n.get(R).__ref=w,m.add(w),y.register(R,w,w)}function C(R){let w=n.get(R).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function D(R){F(R.target)}function O(R){B(R.target)}function F(R){R.removeEventListener("dispose",D),C(R),q(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function B(R){R.removeEventListener("dispose",O),C(R),K(R)}function H(){for(let R of m){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):F(w))}m.clear(),d.clear()}function q(R){let w=n.get(R);if(w.__webglInit===void 0)return;let z=R.source,et=f.get(z);if(et){let j=et[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(R),Object.keys(et).length===0&&f.delete(z)}n.remove(R)}function V(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let z=R.source,et=f.get(z);delete et[w.__cacheKey],a.memory.textures--}function K(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&F(z),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let ct=0;ct<w.__webglFramebuffer[j].length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[j][ct]);else i.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)i.deleteFramebuffer(w.__webglFramebuffer[j]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let et=R.textures;for(let j=0,ct=et.length;j<ct;j++){let pt=n.get(et[j]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(R)}let X=0;function tt(){X=0}function ft(){return X}function At(R){X=R}function Zt(){let R=X;return R>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function Y(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function vt(R,w){let z=n.get(R);if(R.isVideoTexture&&Oe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let et=R.image;if(et===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(z,R,w);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+w)}function Rt(R,w){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ot(z,R,w);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+w)}function Ft(R,w){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ot(z,R,w);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+w)}function yt(R,w){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Et(z,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+w)}let Ot={[Oo]:i.REPEAT,[ai]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},Pe={[Fe]:i.NEAREST,[pl]:i.NEAREST_MIPMAP_NEAREST,[Oh]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[yf]:i.LINEAR_MIPMAP_NEAREST,[Rs]:i.LINEAR_MIPMAP_LINEAR},Bt={[wf]:i.NEVER,[qh]:i.ALWAYS,[Tf]:i.LESS,[Xh]:i.LEQUAL,[Af]:i.EQUAL,[$h]:i.GEQUAL,[Ef]:i.GREATER,[Rf]:i.NOTEQUAL};function ne(R,w){let z=w.magFilter,et=w.minFilter;if(w.type===zn&&w.format!==li&&w.format!==fi&&t.has("OES_texture_float_linear")===!1&&((z!==Fe||et!==Fe&&et!==pl)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Fe,et=et!==Fe&&et!==fn&&w.mipmaps.length>0?pl:Fe),i.texParameteri(R,i.TEXTURE_WRAP_S,Ot[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ot[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ot[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Pe[z]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Pe[et]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Bt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fe||w.minFilter!==Oh&&w.minFilter!==Rs||w.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function fe(R,w){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",D),I(w));let et=w.source,j=f.get(et);j===void 0&&(j={},f.set(et,j));let ct=Y(w);if(ct!==R.__cacheKey){j[ct]===void 0&&(j[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[ct].usedTimes++;let pt=j[R.__cacheKey];pt!==void 0&&(j[R.__cacheKey].usedTimes--,pt.usedTimes===0&&V(w)),R.__cacheKey=ct,R.__webglTexture=j[ct].texture}return z}function Q(R,w,z){return Math.floor(Math.floor(R/z)/w)}function ht(R,w,z,et){let ct=R.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,z,et,w.data);else{ct.sort((Ct,P)=>Ct.start-P.start);let pt=0;for(let Ct=1;Ct<ct.length;Ct++){let P=ct[pt],$=ct[Ct],nt=P.start+P.count,st=Q($.start,w.width,4),xt=Q(P.start,w.width,4);$.start<=nt+1&&st===xt&&Q($.start+$.count-1,w.width,4)===st?P.count=Math.max(P.count,$.start+$.count-P.start):(++pt,ct[pt]=$)}ct.length=pt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),J=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ct=0,P=ct.length;Ct<P;Ct++){let $=ct[Ct],nt=Math.floor($.start/4),st=Math.ceil($.count/4),xt=nt%w.width,Mt=Math.floor(nt/w.width),Vt=st,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,xt,Mt,Vt,it,z,et,w.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,J),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function ot(R,w,z){let et=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=i.TEXTURE_3D);let j=fe(R,w),ct=w.source;e.bindTexture(et,R.__webglTexture,i.TEXTURE0+z);let pt=n.get(ct);if(ct.version!==pt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let it=he.getPrimaries(he.workingColorSpace),Qt=w.colorSpace===Ii?null:he.getPrimaries(w.colorSpace),Dt=w.colorSpace===Ii||it===Qt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let J=x(w.image,!1,s.maxTextureSize);J=zt(w,J);let ut=r.convert(w.format,w.colorSpace),Ct=r.convert(w.type),P=v(w.internalFormat,ut,Ct,w.normalized,w.colorSpace,w.isVideoTexture);ne(et,w);let $,nt=w.mipmaps,st=w.isVideoTexture!==!0,xt=pt.__version===void 0||j===!0,Mt=ct.dataReady,Vt=b(w,J);if(w.isDepthTexture)P=p(w.format===fi,w.type),xt&&(st?e.texStorage2D(i.TEXTURE_2D,1,P,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ut,Ct,null));else if(w.isDataTexture)if(nt.length>0){st&&xt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,nt[0].width,nt[0].height);for(let it=0,Qt=nt.length;it<Qt;it++)$=nt[it],st?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ut,Ct,$.data):e.texImage2D(i.TEXTURE_2D,it,P,$.width,$.height,0,ut,Ct,$.data);w.generateMipmaps=!1}else st?(xt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,J.width,J.height),Mt&&ht(w,J,ut,Ct)):e.texImage2D(i.TEXTURE_2D,0,P,J.width,J.height,0,ut,Ct,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){st&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,P,nt[0].width,nt[0].height,J.depth);for(let it=0,Qt=nt.length;it<Qt;it++)if($=nt[it],w.format!==Kn)if(ut!==null)if(st){if(Mt)if(w.layerUpdates.size>0){let Dt=eu($.width,$.height,w.format,w.type);for(let St of w.layerUpdates){let Kt=$.data.subarray(St*Dt/$.data.BYTES_PER_ELEMENT,(St+1)*Dt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,St,$.width,$.height,1,ut,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,J.depth,ut,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,P,$.width,$.height,J.depth,0,$.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,$.width,$.height,J.depth,ut,Ct,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,P,$.width,$.height,J.depth,0,ut,Ct,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{st&&xt&&e.texStorage2D(i.TEXTURE_2D,Vt,P,nt[0].width,nt[0].height);for(let it=0,Qt=nt.length;it<Qt;it++)$=nt[it],w.format!==Kn?ut!==null?st?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ut,$.data):e.compressedTexImage2D(i.TEXTURE_2D,it,P,$.width,$.height,0,$.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,$.width,$.height,ut,Ct,$.data):e.texImage2D(i.TEXTURE_2D,it,P,$.width,$.height,0,ut,Ct,$.data)}else if(w.isDataArrayTexture)if(st){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,P,J.width,J.height,J.depth),Mt)if(w.layerUpdates.size>0){let it=eu(J.width,J.height,w.format,w.type);for(let Qt of w.layerUpdates){let Dt=J.data.subarray(Qt*it/J.data.BYTES_PER_ELEMENT,(Qt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qt,J.width,J.height,1,ut,Ct,Dt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ut,Ct,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,ut,Ct,J.data);else if(w.isData3DTexture)st?(xt&&e.texStorage3D(i.TEXTURE_3D,Vt,P,J.width,J.height,J.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ut,Ct,J.data)):e.texImage3D(i.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,ut,Ct,J.data);else if(w.isFramebufferTexture){if(xt)if(st)e.texStorage2D(i.TEXTURE_2D,Vt,P,J.width,J.height);else{let it=J.width,Qt=J.height;for(let Dt=0;Dt<Vt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,P,it,Qt,0,ut,Ct,null),it>>=1,Qt>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),d.add(w),it.onpaint=Kt=>{let Ve=Kt.changedElements;for(let Hn of d)Ve.includes(Hn.image)&&(Hn.needsUpdate=!0)},it.requestPaint();return}let Qt;try{Qt=it.getElementImageDefaultSize(J)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;it.requestPaint();return}let Dt=Math.ceil(Qt.width),St=Math.ceil(Qt.height);if(Dt===0||St===0)return;(xt||R.__width!==Dt||R.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Dt,R.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Dt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&xt){let it=$t(nt[0]);e.texStorage2D(i.TEXTURE_2D,Vt,P,it.width,it.height)}for(let it=0,Qt=nt.length;it<Qt;it++)$=nt[it],st?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ut,Ct,$):e.texImage2D(i.TEXTURE_2D,it,P,ut,Ct,$);w.generateMipmaps=!1}else if(st){if(xt){let it=$t(J);e.texStorage2D(i.TEXTURE_2D,Vt,P,it.width,it.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,Ct,J)}else e.texImage2D(i.TEXTURE_2D,0,P,ut,Ct,J);S(w)&&w.mipmapsAutoUpdate===!0&&M(et),pt.__version=ct.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Et(R,w,z){if(w.image.length!==6)return;let et=fe(R,w),j=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let ct=n.get(j);if(j.version!==ct.__version||et===!0){e.activeTexture(i.TEXTURE0+z);let pt=he.getPrimaries(he.workingColorSpace),Z=w.colorSpace===Ii?null:he.getPrimaries(w.colorSpace),J=w.colorSpace===Ii||pt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ut=w.isCompressedTexture||w.image[0].isCompressedTexture,Ct=w.image[0]&&w.image[0].isDataTexture,P=[];for(let St=0;St<6;St++)!ut&&!Ct?P[St]=x(w.image[St],!0,s.maxCubemapSize):P[St]=Ct?w.image[St].image:w.image[St],P[St]=zt(w,P[St]);let $=P[0],nt=r.convert(w.format,w.colorSpace),st=r.convert(w.type),xt=v(w.internalFormat,nt,st,w.normalized,w.colorSpace),Mt=w.isVideoTexture!==!0,Vt=ct.__version===void 0||et===!0,it=j.dataReady,Qt=b(w,$);ne(i.TEXTURE_CUBE_MAP,w);let Dt;if(w.isDepthTexture){if(xt=p(w.format===fi,w.type),Vt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,$.width,$.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,$.width,$.height,0,nt,st,null)}else if(ut){Mt&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,xt,$.width,$.height);for(let St=0;St<6;St++){Dt=P[St].mipmaps;for(let Kt=0;Kt<Dt.length;Kt++){let Ve=Dt[Kt];w.format!==Kn?nt!==null?Mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Ve.width,Ve.height,nt,Ve.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,xt,Ve.width,Ve.height,0,Ve.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,0,0,Ve.width,Ve.height,nt,st,Ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt,xt,Ve.width,Ve.height,0,nt,st,Ve.data)}}}else{if(Dt=w.mipmaps,Mt&&Vt){Dt.length>0&&Qt++;let St=$t(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Qt,xt,St.width,St.height)}for(let St=0;St<6;St++)if(Ct){Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,P[St].width,P[St].height,nt,st,P[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,P[St].width,P[St].height,0,nt,st,P[St].data);for(let Kt=0;Kt<Dt.length;Kt++){let Hn=Dt[Kt].image[St].image;Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,Hn.width,Hn.height,nt,st,Hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,xt,Hn.width,Hn.height,0,nt,st,Hn.data)}}else{Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt,st,P[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,nt,st,P[St]);for(let Kt=0;Kt<Dt.length;Kt++){let Ve=Dt[Kt];Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,0,0,nt,st,Ve.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Kt+1,xt,nt,st,Ve.image[St])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ct.__version=j.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function _t(R,w,z,et,j,ct){let pt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),J=v(z.internalFormat,pt,Z,z.normalized,z.colorSpace),ut=n.get(w),Ct=n.get(z);if(Ct.__renderTarget=w,!ut.__hasExternalTextures){let P=Math.max(1,w.width>>ct),$=Math.max(1,w.height>>ct);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,J,P,$,w.depth,0,pt,Z,null):e.texImage2D(j,ct,J,P,$,0,pt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,Ct.__webglTexture,0,Ae(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,Ct.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(R,w,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let et=w.depthTexture,j=et&&et.isDepthTexture?et.type:null,ct=p(w.stencilBuffer,j),pt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(w),ct,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(w),ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,R)}else{let et=w.textures;for(let j=0;j<et.length;j++){let ct=et[j],pt=r.convert(ct.format,ct.colorSpace),Z=r.convert(ct.type),J=v(ct.internalFormat,pt,Z,ct.normalized,ct.colorSpace);lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(w),J,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(w),J,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,J,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(R,w,z){let et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(w.depthTexture);j.__renderTarget=w;let ct=et?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||ct.width!==w.width||ct.height!==w.height)&&(ct.width=w.width,ct.height=w.height,w.depthTexture.needsUpdate=!0),et?yt(w.depthTexture,0):vt(w.depthTexture,0);let pt=j.__webglTexture,Z=Ae(w),J=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ut=w.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===li)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,J,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ut,J,pt,0);else if(w.depthTexture.format===fi)lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,J,pt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ut,J,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(R){let w=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=et}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(z)for(let et=0;et<6;et++)Nt(w.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?Nt(w.__webglFramebuffer[0],R,0):Nt(w.__webglFramebuffer,R,0);else if(z){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=i.createRenderbuffer(),Jt(w.__webglDepthbuffer[et],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Jt(w.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(R,w,z){let et=n.get(R);w!==void 0&&_t(et.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&ie(R)}function xe(R){let w=R.texture,z=n.get(R),et=n.get(w);R.addEventListener("dispose",O),I(R);let j=R.textures,ct=R.isWebGLCubeRenderTarget===!0,pt=j.length>1;if(pt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=w.version,a.memory.textures++),ct){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<w.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(w.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<w.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(pt)for(let Z=0,J=j.length;Z<J;Z++){let ut=n.get(j[Z]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&lt(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let ut=r.convert(J.format,J.colorSpace),Ct=r.convert(J.type),P=v(J.internalFormat,ut,Ct,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),$=Ae(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,P,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),ne(i.TEXTURE_CUBE_MAP,w);for(let Z=0;Z<6;Z++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)_t(z.__webglFramebuffer[Z][J],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else _t(z.__webglFramebuffer[Z],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let Z=0,J=j.length;Z<J;Z++){let ut=j[Z],Ct=n.get(ut),P=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Ct.__webglTexture),ne(P,ut),_t(z.__webglFramebuffer,R,ut,i.COLOR_ATTACHMENT0+Z,P,0),S(ut)&&M(P)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,et.__webglTexture),ne(Z,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)_t(z.__webglFramebuffer[J],R,w,i.COLOR_ATTACHMENT0,Z,J);else _t(z.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,Z,0);S(w)?M(Z):w.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ie(R)}function U(R){let w=R.textures;for(let z=0,et=w.length;z<et;z++){let j=w[z];if(S(j)&&j.mipmapsAutoUpdate===!0){let ct=A(R),pt=n.get(j).__webglTexture;e.bindTexture(ct,pt),M(ct),e.unbindTexture()}}}let Ge=[];function se(R){if(R.samples>0){if(lt(R)===!1){let w=R.textures,z=R.width,et=R.height,j=i.COLOR_BUFFER_BIT,ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=n.get(R),Z=w.length>1;if(Z)for(let ut=0;ut<w.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let ut=0;ut<w.length;ut++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);let Ct=n.get(w[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,z,et,0,0,z,et,j,i.NEAREST),l===!0&&(Ge.length=0,Ge.push(i.COLOR_ATTACHMENT0+ut),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ge.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ut=0;ut<w.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ut]);let Ct=n.get(w[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ae(R){return Math.min(s.maxSamples,R.samples)}function lt(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Oe(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function zt(R,w){let z=R.colorSpace,et=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Zr&&z!==Ii&&(he.getTransfer(z)===be?(et!==Kn||j!==bn)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",z)),w}function $t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=tt,this.getTextureUnits=ft,this.setTextureUnits=At,this.setTexture2D=vt,this.setTexture2DArray=Rt,this.setTexture3D=Ft,this.setTextureCube=yt,this.rebindTextures=le,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=lt,this.dispose=H}function zy(i,t){function e(n,s=Ii){let r,a=he.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===gl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===zh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===ml)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===Kn)return i.RGBA;if(n===li)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===Wh)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===yl)return i.RGBA_INTEGER;if(n===Ta||n===Aa||n===Ea||n===Ra)if(a===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===Sl||n===bl||n===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===Al||n===El||n===Rl||n===Cl||n===Ca||n===Il)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tl||n===Al)return a===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return r.COMPRESSED_R11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ca)return r.COMPRESSED_RG11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Gl||n===Vl||n===Hl||n===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return a===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===$l||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return a===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===Ia||n===Jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ky=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ui({vertexShader:ky,fragmentShader:Gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new _a(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_u=class extends ci{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new gu,_={},x=e.getContextAttributes(),S=null,M=null,A=[],v=[],p=new rt,b=null,I=null,C=new sn;C.viewport=new Ce;let D=new sn;D.viewport=new Ce;let O=[C,D],F=new dl,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let vt=A[Y];return vt===void 0&&(vt=new hr,A[Y]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(Y){let vt=A[Y];return vt===void 0&&(vt=new hr,A[Y]=vt),vt.getGripSpace()},this.getHand=function(Y){let vt=A[Y];return vt===void 0&&(vt=new hr,A[Y]=vt),vt.getHandSpace()};function q(Y){let vt=v.indexOf(Y.inputSource);if(vt===-1)return;let Rt=A[vt];Rt!==void 0&&(Rt.update(Y.inputSource,Y.frame,c||a),Rt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<A.length;Y++){let vt=v[Y];vt!==null&&(v[Y]=null,A[Y].disconnect(vt))}B=null,H=null,g.reset();for(let Y in _)delete _[Y];if(t.setRenderTarget(S),f=null,u=null,d=null,s=null,M=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Ft=null,yt=null;x.depth&&(yt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=x.stencil?fi:li,Ft=x.stencil?Cs:jn);let Ot={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ot),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Cn(u.textureWidth,u.textureHeight,{format:Kn,type:bn,depthTexture:new Ri(u.textureWidth,u.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Cn(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Y){for(let vt=0;vt<Y.removed.length;vt++){let Rt=Y.removed[vt],Ft=v.indexOf(Rt);Ft>=0&&(v[Ft]=null,A[Ft].disconnect(Rt))}for(let vt=0;vt<Y.added.length;vt++){let Rt=Y.added[vt],Ft=v.indexOf(Rt);if(Ft===-1){for(let Ot=0;Ot<A.length;Ot++)if(Ot>=v.length){v.push(Rt),Ft=Ot;break}else if(v[Ot]===null){v[Ot]=Rt,Ft=Ot;break}if(Ft===-1)break}let yt=A[Ft];yt&&yt.connect(Rt)}}function X(Y,vt){vt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(vt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let vt=Y.near,Rt=Y.far;g.texture!==null&&(g.depthNear>0&&(vt=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),F.near=D.near=C.near=vt,F.far=D.far=C.far=Rt,(B!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,H=F.far),F.layers.mask=Y.layers.mask|6,C.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let Ft=Y.parent,yt=F.cameras;X(F,Ft);for(let Ot=0;Ot<yt.length;Ot++)X(yt[Ot],Ft);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),tt(Y,F,Ft)};function tt(Y,vt,Rt){Rt===null?Y.matrix.copy(vt.matrixWorld):(Y.matrix.copy(Rt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(vt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(vt.projectionMatrix),Y.projectionMatrixInverse.copy(vt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ko*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Y){return _[Y]};let ft=null;function At(Y,vt){if(h=vt.getViewerPose(c||a),m=vt,h!==null){let Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ft=!1;Rt.length!==F.cameras.length&&(F.cameras.length=0,Ft=!0);for(let Bt=0;Bt<Rt.length;Bt++){let ne=Rt[Bt],fe=null;if(f!==null)fe=f.getViewport(ne);else{let ht=d.getViewSubImage(u,ne);fe=ht.viewport,Bt===0&&(t.setRenderTargetTextures(M,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(M))}let Q=O[Bt];Q===void 0&&(Q=new sn,Q.layers.enable(Bt),Q.viewport=new Ce,O[Bt]=Q),Q.matrix.fromArray(ne.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ne.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(fe.x,fe.y,fe.width,fe.height),Bt===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ft===!0&&F.cameras.push(Q)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Bt=d.getDepthInformation(Rt[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(yt&&yt.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Bt=0;Bt<Rt.length;Bt++){let ne=Rt[Bt].camera;if(ne){let fe=_[ne];fe||(fe=new ra,_[ne]=fe);let Q=d.getCameraImage(ne);fe.sourceTexture=Q}}}}for(let Rt=0;Rt<A.length;Rt++){let Ft=v[Rt],yt=A[Rt];Ft!==null&&yt!==void 0&&yt.update(Ft,vt,c||a)}ft&&ft(Y,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),m=null}let Zt=new cp;Zt.setAnimationLoop(At),this.setAnimationLoop=function(Y){ft=Y},this.dispose=function(){}}},Vy=new ge,vp=new Xt;vp.set(-1,0,0,0,1,0,0,0,1);function Hy(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,Qh(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,x,S,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),d(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),u(g,_),_.isMeshPhysicalMaterial&&f(g,_,M)):_.isMeshMatcapMaterial?(r(g,_),m(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),y(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,x,S):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===gn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===gn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let x=t.get(_),S=x.envMap,M=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vp),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,x,S){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*x,g.scale.value=S*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function d(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function u(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function f(g,_,x){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===gn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,_){_.matcap&&(g.matcap.value=_.matcap)}function y(g,_){let x=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wy(i,t,e,n){let s={},r={};function a(x,S){let M=S.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,S){let M=s[x.id];M===void 0&&(m(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",g));let A=S.program;n.updateUBOMapping(x,A);let v=t.render.frame;r[x.id]!==v&&(c(x),r[x.id]=v)}function l(x){let S=i.createBuffer(),M=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],M=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,p=M.length;v<p;v++){let b=M[v];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],v,I,A);else h(b,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,M,A){if(u(x,S,M,A)===!0){let v=x.__offset,p=x.value;if(Array.isArray(p)){let b=0;for(let I=0;I<p.length;I++){let C=p[I],D=y(C,!0);d(C,x.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,x.__data)}}function d(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function u(x,S,M,A){let v=x.value,p=S+"_"+M;if(Array.isArray(v)){A[p]===void 0&&(A[p]=[]);let b=A[p],I=!1;for(let C=0;C<v.length;C++)f(v[C],b,C)===!0&&(I=!0);return I}return f(v,A,p)}function f(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{let A=S[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function m(x){let S=x.uniforms,M=0,A=16;for(let p=0,b=S.length;p<b;p++){let I=Array.isArray(S[p])?S[p]:[S[p]];for(let C=0,D=I.length;C<D;C++){let O=I[C],F=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(S[p])||Array.isArray(O.value),H=M;for(let V=0,K=F.length;V<K;V++){let X=F[V],tt=y(X,B),ft=M%A,At=ft%tt.boundary,Zt=ft+At;M+=At,Zt!==0&&A-Zt<tt.storage&&(M+=A-Zt),V===0&&(H=M),M+=tt.storage}let q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new q((M-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let v=M%A;return v>0&&(M+=A-v),x.__size=M,x.__cache={},this}function y(x,S){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(x){let S=x.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function _(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:_}}var Xy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function $y(){return pi===null&&(pi=new Wo(Xy,16,16,ns,Qn),pi.name="DFG_LUT",pi.minFilter=fn,pi.magFilter=fn,pi.wrapS=ai,pi.wrapT=ai,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Na=class{constructor(t={}){let{canvas:e=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=bn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=f,g=new Set([yl,vl,xl]),_=new Set([bn,jn,Mr,Cs,gl,_l]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,v=null,p=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,O=null,F=null,B=null,H=null;this._outputColorSpace=nn;let q=0,V=0,K=null,X=-1,tt=null,ft=new Ce,At=new Ce,Zt=null,Y=new qt(0),vt=0,Rt=e.width,Ft=e.height,yt=1,Ot=null,Pe=null,Bt=new Ce(0,0,Rt,Ft),ne=new Ce(0,0,Rt,Ft),fe=!1,Q=new Yi,ht=new Xo,ot=!1,Et=!1,_t=new ge,Jt=new L,Nt=new Ce,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function xe(){return K===null?yt:1}let U=n;function Ge(T,N){return e.getContext(T,N)}let se,Ae,lt,Oe,zt,$t,R,w,z,et,j,ct,pt,Z,J,ut,Ct,P,$,nt,st,xt,Mt;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Qt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",St,!1),U===null){let N="webgl2";if(U=Ge(N,T),U===null)throw Ge(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),kt("WebGLRenderer: "+T.message),T}function Vt(){se=new iv(U),se.init(),st=new zy(U,se),Ae=new $x(U,se,t,st),lt=new Oy(U,se),Ae.reversedDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),F=U.createFramebuffer(),B=U.createFramebuffer(),H=U.createFramebuffer(),Oe=new av(U),zt=new by,$t=new By(U,se,lt,zt,Ae,st,Oe),R=new nv(C),w=new rg(U),xt=new Wx(U,w),z=new sv(U,w,Oe,xt),et=new lv(U,z,w,xt,Oe),P=new ov(U,Ae,$t),J=new qx(zt),j=new Sy(C,R,se,Ae,xt,J),ct=new Hy(C,zt),pt=new Ty,Z=new Py(se),Ct=new Hx(C,R,lt,et,m,l),ut=new Fy(C,et,Ae),Mt=new Wy(U,Oe,Ae,lt),$=new Xx(U,se,Oe),nt=new rv(U,se,Oe),Oe.programs=j.programs,C.capabilities=Ae,C.extensions=se,C.properties=zt,C.renderLists=pt,C.shadowMap=ut,C.state=lt,C.info=Oe}y!==bn&&(I=new hv(y,e.width,e.height,o,s,r));let it=new _u(C,U);this.xr=it,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=se.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=se.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(T){T===void 0||T===yt||(yt=T,this.setSize(Rt,Ft,!1))},this.getSize=function(T){return T.set(Rt,Ft)},this.setSize=function(T,N,W=!0){if(it.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=T,Ft=N,e.width=Math.floor(T*yt),e.height=Math.floor(N*yt),W===!0&&(e.style.width=T+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Rt*yt,Ft*yt).floor()},this.setDrawingBufferSize=function(T,N,W){Rt=T,Ft=N,yt=W,e.width=Math.floor(T*W),e.height=Math.floor(N*W),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(y===bn){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ft)},this.getViewport=function(T){return T.copy(Bt)},this.setViewport=function(T,N,W,k){T.isVector4?Bt.set(T.x,T.y,T.z,T.w):Bt.set(T,N,W,k),lt.viewport(ft.copy(Bt).multiplyScalar(xe()).round())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,N,W,k){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,N,W,k),lt.scissor(At.copy(ne).multiplyScalar(xe()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(T){lt.setScissorTest(fe=T)},this.setOpaqueSort=function(T){Ot=T},this.setTransparentSort=function(T){Pe=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,W=!0){let k=0;if(T){let G=!1;if(K!==null){let mt=K.texture.format;G=g.has(mt)}if(G){let mt=K.texture.type,It=_.has(mt),gt=Ct.getClearColor(),wt=Ct.getClearAlpha(),Ut=gt.r,Wt=gt.g,ce=gt.b;It?(x[0]=Ut,x[1]=Wt,x[2]=ce,x[3]=wt,U.clearBufferuiv(U.COLOR,0,x)):(S[0]=Ut,S[1]=Wt,S[2]=ce,S[3]=wt,U.clearBufferiv(U.COLOR,0,S))}else k|=U.COLOR_BUFFER_BIT}N&&(k|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&U.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Qt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),I!==null&&I.dispose(),Ct.dispose(),pt.dispose(),Z.dispose(),$t.dispose(),zt.dispose(),R.dispose(),et.dispose(),z.dispose(),xt.dispose(),Mt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",sd),it.removeEventListener("sessionend",rd),ls.stop()};function Qt(T){T.preventDefault(),Zh("WebGLRenderer: Context Lost."),D=!0}function Dt(){Zh("WebGLRenderer: Context Restored."),D=!1;let T=Oe.autoReset,N=ut.enabled,W=ut.autoUpdate,k=ut.needsUpdate,G=ut.type;Vt(),Oe.autoReset=T,ut.enabled=N,ut.autoUpdate=W,ut.needsUpdate=k,ut.type=G}function St(T){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Kt(T){let N=T.target;N.removeEventListener("dispose",Kt),Ve(N)}function Ve(T){Hn(T),zt.remove(T)}function Hn(T){let N=zt.get(T).programs;N!==void 0&&(N.forEach(function(W){j.releaseProgram(W)}),(T.isShaderMaterial||T.isNodeMaterial)&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,W,k,G,mt){N===null&&(N=ie);let It=G.isMesh&&G.matrixWorld.determinantAffine()<0,gt=Wm(T,N,W,k,G);lt.setMaterial(k,It);let wt=W.index,Ut=1;if(k.wireframe===!0){if(wt=z.getWireframeAttribute(W),wt===void 0)return;Ut=2}let Wt=W.drawRange,ce=W.attributes.position,Lt=Wt.start*Ut,re=(Wt.start+Wt.count)*Ut;mt!==null&&(Lt=Math.max(Lt,mt.start*Ut),re=Math.min(re,(mt.start+mt.count)*Ut)),wt!==null?(Lt=Math.max(Lt,0),re=Math.min(re,wt.count)):ce!=null&&(Lt=Math.max(Lt,0),re=Math.min(re,ce.count));let Be=re-Lt;if(Be<0||Be===1/0)return;xt.setup(G,k,gt,W,wt);let Re,Ee=$;if(wt!==null&&(Re=w.get(wt),Ee=nt,Ee.setIndex(Re)),G.isMesh)k.wireframe===!0?(lt.setLineWidth(k.wireframeLinewidth*xe()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(G.isLine){let Qe=k.linewidth;Qe===void 0&&(Qe=1),lt.setLineWidth(Qe*xe()),G.isLineSegments?Ee.setMode(U.LINES):G.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else G.isPoints?Ee.setMode(U.POINTS):G.isSprite&&Ee.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(se.get("WEBGL_multi_draw"))Ee.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Qe=G._multiDrawStarts,Pt=G._multiDrawCounts,un=G._multiDrawCount,ye=wt?w.get(wt).bytesPerElement:1,cs=zt.get(k).currentProgram.getUniforms();for(let Ke=0;Ke<un;Ke++)cs.setValue(U,"_gl_DrawID",Ke),Ee.render(Qe[Ke]/ye,Pt[Ke])}else if(G.isInstancedMesh)Ee.renderInstances(Lt,Be,G.count);else if(W.isInstancedBufferGeometry){let Qe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Pt=Math.min(W.instanceCount,Qe);Ee.renderInstances(Lt,Be,Pt)}else Ee.render(Lt,Be)};function id(T,N,W,k){O!==null&&T.isNodeMaterial&&O.setObject(k,T),ot===!0&&J.setState(T,W,!1),T.transparent===!0&&T.side===Sn&&T.forceSinglePass===!1?(T.side=gn,T.needsUpdate=!0,kr(T,N,k),T.side=ts,T.needsUpdate=!0,kr(T,N,k),T.side=Sn):kr(T,N,k)}this.compile=function(T,N,W=null){W===null&&(W=T),O!==null&&O.renderStart(T,N,W),v=Z.get(W),v.init(N),b.push(v),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),T!==W&&T.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(v.pushLight(G),G.castShadow&&v.pushShadow(G))}),v.setupLights(),O!==null&&O.updateLights(v.state.lightsArray),Et=this.localClippingEnabled,ot=J.init(this.clippingPlanes,Et),ot===!0&&J.setGlobalState(this.clippingPlanes,N),O!==null&&ut.render(v.state.shadowsArray,W,N);let k=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let It=0;It<mt.length;It++){let gt=mt[It];id(gt,W,N,G),k.add(gt)}else id(mt,W,N,G),k.add(mt)}),v=b.pop(),O!==null&&O.renderEnd(),k},this.compileAsync=function(T,N,W=null){let k=this.compile(T,N,W);return new Promise(G=>{function mt(){if(k.forEach(function(It){let wt=zt.get(It).currentProgram;(wt===void 0||wt.isReady())&&k.delete(It)}),k.size===0){G(T);return}setTimeout(mt,10)}se.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Uc=null;function Vm(T){Uc&&Uc(T)}function sd(){ls.stop()}function rd(){ls.start()}let ls=new cp;ls.setAnimationLoop(Vm),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(T){Uc=T,it.setAnimationLoop(T),T===null?ls.stop():ls.start()},it.addEventListener("sessionstart",sd),it.addEventListener("sessionend",rd),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(T,N);let W=it.enabled===!0&&it.isPresenting===!0,k=I!==null&&(K===null||W)&&I.begin(C,K);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,N,K),v=Z.get(T,b.length),v.init(N),v.state.textureUnits=$t.getTextureUnits(),b.push(v),_t.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ht.setFromArrayCamera(N):Q.setFromProjectionMatrix(_t,Bn,N.reversedDepth),Et=this.localClippingEnabled,ot=J.init(this.clippingPlanes,Et),A=pt.get(T,p.length),A.init(),p.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let It=C.xr.getDepthSensingMesh();It!==null&&Fc(It,N,-1/0,C.sortObjects)}Fc(T,N,0,C.sortObjects),A.finish(),O!==null&&O.updateLights(v.state.lightsArray),C.sortObjects===!0&&A.sort(Ot,Pe),le=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,le&&Ct.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ot===!0&&J.beginShadows();let G=v.state.shadowsArray;if(ut.render(G,T,N),ot===!0&&J.endShadows(),(k&&I.hasRenderPass())===!1){let It=A.opaque,gt=A.transmissive;if(v.setupLights(),N.isArrayCamera){let wt=N.cameras;if(gt.length>0)for(let Ut=0,Wt=wt.length;Ut<Wt;Ut++){let ce=wt[Ut];od(It,gt,T,ce)}le&&Ct.render(T);for(let Ut=0,Wt=wt.length;Ut<Wt;Ut++){let ce=wt[Ut];ad(A,T,ce,ce.viewport)}}else gt.length>0&&od(It,gt,T,N),le&&Ct.render(T),ad(A,T,N)}K!==null&&V===0&&($t.updateMultisampleRenderTarget(K),$t.updateRenderTargetMipmap(K)),k&&I.end(C),T.isScene===!0&&T.onAfterRender(C,T,N),xt.resetDefaultState(),X=-1,tt=null,b.pop(),b.length>0?(v=b[b.length-1],$t.setTextureUnits(v.state.textureUnits),ot===!0&&J.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,O!==null&&O.renderEnd()};function Fc(T,N,W,k){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)v.pushLight(T),T.castShadow&&v.pushShadow(T);else if(T.isSprite){let It=N.isArrayCamera?ht:Q;if(!T.frustumCulled||T.intersectsFrustum(It)){k&&Nt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_t);let gt=et.update(T),wt=T.material;wt.visible&&A.push(T,gt,wt,W,Nt.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let It=N.isArrayCamera?ht:Q;if(!T.frustumCulled||T.intersectsFrustum(It)){let gt=et.update(T),wt=T.material;if(k&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Nt.copy(T.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Nt.copy(gt.boundingSphere.center)),Nt.applyMatrix4(T.matrixWorld).applyMatrix4(_t)),Array.isArray(wt)){let Ut=gt.groups;for(let Wt=0,ce=Ut.length;Wt<ce;Wt++){let Lt=Ut[Wt],re=wt[Lt.materialIndex];re&&re.visible&&A.push(T,gt,re,W,Nt.z,Lt,N)}}else wt.visible&&A.push(T,gt,wt,W,Nt.z,null,N)}}}let mt=T.children;for(let It=0,gt=mt.length;It<gt;It++)Fc(mt[It],N,W,k)}function ad(T,N,W,k){let{opaque:G,transmissive:mt,transparent:It}=T;v.setupLightsView(W),ot===!0&&J.setGlobalState(C.clippingPlanes,W),k&&lt.viewport(ft.copy(k)),G.length>0&&Ja(G,N,W),mt.length>0&&Ja(mt,N,W),It.length>0&&Ja(It,N,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function od(T,N,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[k.id]===void 0){let Lt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[k.id]=new Cn(1,1,{generateMipmaps:!0,type:Lt?Qn:bn,minFilter:Rs,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let mt=v.state.transmissionRenderTarget[k.id],It=k.viewport||ft;mt.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);let gt=C.getRenderTarget(),wt=C.getActiveCubeFace(),Ut=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(Y),vt=C.getClearAlpha(),vt<1&&C.setClearColor(16777215,.5),C.clear(),le&&Ct.render(W);let Wt=C.toneMapping;C.toneMapping=di;let ce=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),v.setupLightsView(k),ot===!0&&J.setGlobalState(C.clippingPlanes,k),Ja(T,W,k),$t.updateMultisampleRenderTarget(mt),$t.updateRenderTargetMipmap(mt),se.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let re=0,Be=N.length;re<Be;re++){let Re=N[re],{object:Ee,geometry:Qe,material:Pt,group:un}=Re;if(Pt.side===Sn&&Ee.layers.test(k.layers)){let ye=Pt.side;Pt.side=gn,Pt.needsUpdate=!0,ld(Ee,W,k,Qe,Pt,un),Pt.side=ye,Pt.needsUpdate=!0,Lt=!0}}Lt===!0&&($t.updateMultisampleRenderTarget(mt),$t.updateRenderTargetMipmap(mt))}C.setRenderTarget(gt,wt,Ut),C.setClearColor(Y,vt),ce!==void 0&&(k.viewport=ce),C.toneMapping=Wt}function Ja(T,N,W){let k=N.isScene===!0?N.overrideMaterial:null;for(let G=0,mt=T.length;G<mt;G++){let It=T[G],{object:gt,geometry:wt,group:Ut}=It,Wt=It.material;Wt.allowOverride===!0&&k!==null&&(Wt=k),gt.layers.test(W.layers)&&ld(gt,N,W,wt,Wt,Ut)}}function ld(T,N,W,k,G,mt){O!==null&&G.isNodeMaterial&&O.setObject(T,G),T.onBeforeRender(C,N,W,k,G,mt),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(C,N,W,k,T,mt),G.transparent===!0&&G.side===Sn&&G.forceSinglePass===!1?(G.side=gn,G.needsUpdate=!0,C.renderBufferDirect(W,N,k,G,T,mt),G.side=ts,G.needsUpdate=!0,C.renderBufferDirect(W,N,k,G,T,mt),G.side=Sn):C.renderBufferDirect(W,N,k,G,T,mt),T.onAfterRender(C,N,W,k,G,mt)}function cd(T){let N=0;for(let W of T)W.texture!==null&&N++;return N}function kr(T,N,W){N.isScene!==!0&&(N=ie);let k=zt.get(T),G=v.state.lights,mt=v.state.shadowsArray,It=G.state.version,gt=j.getParameters(T,G.state,mt,N,W,v.state.lightProbeGridArray),wt=j.getProgramCacheKey(gt),Ut=k.programs;k.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Wt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;k.envMap=R.get(T.envMap||k.environment,Wt),k.envMapRotation=k.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",Kt),Ut=new Map,k.programs=Ut,k.programVariants=new Map);let ce=Ut.get(wt);if(ce!==void 0){if(k.currentProgram===ce&&k.lightsStateVersion===It)return ud(T,gt),ce}else gt.uniforms=j.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,W,gt),T.onBeforeCompile(gt,C),ce=j.acquireProgram(gt,wt),Ut.set(wt,ce),k.uniforms=gt.uniforms;let Lt=k.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Lt.clippingPlanes=J.uniform),ud(T,gt),k.needsLights=$m(T),k.lightsStateVersion=It,k.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.sunLights.value=G.state.sun,Lt.sunLightShadows.value=G.state.sunShadow,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.sunShadowMatrix.value=G.state.sunShadowMatrix,Lt.sunShadowCascade.value=G.state.sunShadowCascade,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=cd(v.state.lightProbeGridArray),k.currentProgram=ce,k.uniformsList=null,ce}function Hm(T,N,W,k,G){let mt=zt.get(T),It=mt.currentProgram.id+","+k+","+G,gt=mt.programVariants.get(It);return gt===void 0?(gt=kr(T,N,W),mt.programVariants.set(It,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=k,mt.toneMapping=G),gt}function hd(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=br.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function ud(T,N){let W=zt.get(T);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Wm(T,N,W,k,G){N.isScene!==!0&&(N=ie),$t.resetTextureUnits();let mt=N.fog,It=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,gt=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:he.workingColorSpace,wt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ut=R.get(k.envMap||It,wt),Wt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ce=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Lt=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,Be=!!W.morphAttributes.color,Re=di;k.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Re=C.toneMapping);let Ee=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Qe=Ee!==void 0?Ee.length:0,Pt=zt.get(k),un=v.state.lights;if(ot===!0&&(Et===!0||T!==tt)){let Le=T===tt&&k.id===X;J.setState(k,T,Le)}let ye=!1,cs=!1;k.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==un.state.version||G.isBatchedMesh&&Pt.batching===!1||!G.isBatchedMesh&&Pt.batching===!0||G.isBatchedMesh&&Pt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Pt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Pt.instancing===!1||!G.isInstancedMesh&&Pt.instancing===!0||G.isSkinnedMesh&&Pt.skinning===!1||!G.isSkinnedMesh&&Pt.skinning===!0||G.isInstancedMesh&&Pt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Pt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Pt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Pt.instancingMorph===!1&&G.morphTexture!==null||Pt.envMap!==Ut||k.fog===!0&&Pt.fog!==mt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==J.numPlanes||Pt.numIntersection!==J.numIntersection)||Pt.vertexAlphas!==Wt||Pt.vertexTangents!==ce||Pt.morphTargets!==Lt||Pt.morphNormals!==re||Pt.morphColors!==Be||Pt.morphTargetsCount!==Qe||Pt.numLightProbeGrids!==cd(v.state.lightProbeGridArray)?ye=!0:(Pt.outputColorSpace!==gt||Pt.toneMapping!==Re)&&(cs=!0):(ye=!0,Pt.__version=k.version);let Ke=Pt.currentProgram;(ye===!0||cs===!0)&&(Ke=cs===!0?Hm(k,N,G,gt,Re):kr(k,N,G),O&&k.isNodeMaterial&&O.onUpdateProgram(k,Ke,Pt));let ja=!1,Gi=!1,hs=!1,me=Ke.getUniforms(),Je=Pt.uniforms;if(lt.useProgram(Ke.program)&&(ja=!0,Gi=!0,hs=!0),k.id!==X&&(X=k.id,Gi=!0),ja||tt!==T){lt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),me.setValue(U,"projectionMatrix",T.projectionMatrix),me.setValue(U,"viewMatrix",T.matrixWorldInverse);let $e=me.map.cameraPosition;$e!==void 0&&$e.setValue(U,Jt.setFromMatrixPosition(T.matrixWorld)),Ae.logarithmicDepthBuffer&&me.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&me.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),tt!==T&&(tt=T,Gi=!0,hs=!0)}if(Pt.needsLights&&(un.state.sunShadowMap.length>0&&me.setValue(U,"sunShadowMap",un.state.sunShadowMap,$t),un.state.directionalShadowMap.length>0&&me.setValue(U,"directionalShadowMap",un.state.directionalShadowMap,$t),un.state.spotShadowMap.length>0&&me.setValue(U,"spotShadowMap",un.state.spotShadowMap,$t),un.state.pointShadowMap.length>0&&me.setValue(U,"pointShadowMap",un.state.pointShadowMap,$t)),G.isSkinnedMesh){me.setOptional(U,G,"bindMatrix"),me.setOptional(U,G,"bindMatrixInverse");let Le=G.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),me.setValue(U,"boneTexture",Le.boneTexture,$t))}G.isBatchedMesh&&(me.setOptional(U,G,"batchingTexture"),me.setValue(U,"batchingTexture",G._matricesTexture,$t),me.setOptional(U,G,"batchingIdTexture"),me.setValue(U,"batchingIdTexture",G._indirectTexture,$t),me.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&me.setValue(U,"batchingColorTexture",G._colorsTexture,$t));let Wn=W.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&P.update(G,W,Ke),(Gi||Pt.receiveShadow!==G.receiveShadow)&&(Pt.receiveShadow=G.receiveShadow,me.setValue(U,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&(Je.envMapIntensity.value=N.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=$y()),Gi){if(me.setValue(U,"toneMappingExposure",C.toneMappingExposure),Pt.needsLights&&Xm(Je,hs),mt&&k.fog===!0&&ct.refreshFogUniforms(Je,mt),ct.refreshMaterialUniforms(Je,k,yt,Ft,v.state.transmissionRenderTarget[T.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Le=M,$e=0;for(let ii of v.state.lightProbeGridArray)ii.texture!==null&&(Le.textures[$e]=ii.texture,Le.min[$e]=ii.boundingBox.min,Le.max[$e]=ii.boundingBox.max,Le.resolution[$e]=ii.resolution,Le.intensity[$e]=ii.intensity,$e++);for(let ii in Le)Le[ii].length=$e;Je.probesSH.value=Le.textures,Je.probesMin.value=Le.min,Je.probesMax.value=Le.max,Je.probesResolution.value=Le.resolution,Je.probesIntensity.value=Le.intensity}br.upload(U,hd(Pt),Je,$t)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(br.upload(U,hd(Pt),Je,$t),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&me.setValue(U,"center",G.center),me.setValue(U,"modelViewMatrix",G.modelViewMatrix),me.setValue(U,"normalMatrix",G.normalMatrix),me.setValue(U,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let Le=k.uniformsGroups;for(let $e=0,ii=Le.length;$e<ii;$e++){let fd=Le[$e];Mt.update(fd,Ke),Mt.bind(fd,Ke)}}return Ke}function Xm(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function $m(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(T,N,W){let k=zt.get(T);k.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),zt.get(T.texture).__webglTexture=N,zt.get(T.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let W=zt.get(T);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,W=0){K=T,q=N,V=W;let k=null,G=!1,mt=!1;if(T){let gt=zt.get(T);if(gt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(U.FRAMEBUFFER,gt.__webglFramebuffer),ft.copy(T.viewport),At.copy(T.scissor),Zt=T.scissorTest,lt.viewport(ft),lt.scissor(At),lt.setScissorTest(Zt),X=-1;return}else if(gt.__webglFramebuffer===void 0)$t.setupRenderTarget(T);else if(gt.__hasExternalTextures)$t.rebindTextures(T,zt.get(T.texture).__webglTexture,zt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Wt=T.depthTexture;if(gt.__boundDepthTexture!==Wt){if(Wt!==null&&zt.has(Wt)&&(T.width!==Wt.image.width||T.height!==Wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(T)}}let wt=T.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(mt=!0);let Ut=zt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[N])?k=Ut[N][W]:k=Ut[N],G=!0):T.samples>0&&$t.useMultisampledRTT(T)===!1?k=zt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?k=Ut[W]:k=Ut,ft.copy(T.viewport),At.copy(T.scissor),Zt=T.scissorTest}else ft.copy(Bt).multiplyScalar(yt).round(),At.copy(ne).multiplyScalar(yt).round(),Zt=fe;if(W!==0&&(k=F),lt.bindFramebuffer(U.FRAMEBUFFER,k)&&lt.drawBuffers(T,k),lt.viewport(ft),lt.scissor(At),lt.setScissorTest(Zt),G){let gt=zt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,gt.__webglTexture,W)}else if(mt){let gt=N;for(let wt=0;wt<T.textures.length;wt++){let Ut=zt.get(T.textures[wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+wt,Ut.__webglTexture,W,gt)}}else if(T!==null&&W!==0){let gt=zt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gt.__webglTexture,W)}X=-1};function dd(T){let N=zt.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Ae.textureFormatReadable(T.format),N.__typeReadable=Ae.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,W,k,G,mt,It,gt=0){if(!(T&&T.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt){let Ut=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,wt);try{let Wt=T.textures[gt],ce=Wt.format,Lt=Wt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let re=dd(Wt);if(re.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-k&&W>=0&&W<=T.height-G&&U.readPixels(N,W,k,G,st.convert(ce),st.convert(Lt),mt)}finally{lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,N,W,k,G,mt,It,gt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=zt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(wt=wt[It]),Array.isArray(wt)&&(wt=wt[0]),wt)if(N>=0&&N<=T.width-k&&W>=0&&W<=T.height-G){let Ut=lt.getBoundFramebuffer(U.READ_FRAMEBUFFER);lt.bindFramebuffer(U.READ_FRAMEBUFFER,wt);let Wt=T.textures[gt],ce=Wt.format,Lt=Wt.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+gt);let re=dd(Wt);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.bufferData(U.PIXEL_PACK_BUFFER,mt.byteLength,U.STREAM_READ),U.readPixels(N,W,k,G,st.convert(ce),st.convert(Lt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(U.READ_FRAMEBUFFER,Ut);let Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Lf(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Be),U.deleteSync(Re),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,W=0){let k=Math.pow(2,-W),G=Math.floor(T.image.width*k),mt=Math.floor(T.image.height*k),It=N!==null?N.x:0,gt=N!==null?N.y:0;$t.setTexture2D(T,0),lt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,It,gt,G,mt),lt.unbindTexture()},this.copyTextureToTexture=function(T,N,W=null,k=null,G=0,mt=0){let It,gt,wt,Ut,Wt,ce,Lt,re,Be,Re=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(W!==null)It=W.max.x-W.min.x,gt=W.max.y-W.min.y,wt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,Wt=W.min.y,ce=W.isBox3?W.min.z:0;else{let me=Math.pow(2,-G);It=Math.floor(T.width*me),gt=Math.floor(T.height*me),T.isDataArrayTexture?wt=Re.depth:T.isData3DTexture?wt=Math.floor(Re.depth*me):wt=1,Ut=0,Wt=0,ce=0}k!==null?(Lt=k.x,re=k.y,Be=k.z):(Lt=0,re=0,Be=0);let Ee=st.convert(N.format),Qe=st.convert(N.type),Pt;N.isData3DTexture?($t.setTexture3D(N,0),Pt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($t.setTexture2DArray(N,0),Pt=U.TEXTURE_2D_ARRAY):($t.setTexture2D(N,0),Pt=U.TEXTURE_2D),lt.activeTexture(U.TEXTURE0),lt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),lt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),lt.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let un=lt.getParameter(U.UNPACK_ROW_LENGTH),ye=lt.getParameter(U.UNPACK_IMAGE_HEIGHT),cs=lt.getParameter(U.UNPACK_SKIP_PIXELS),Ke=lt.getParameter(U.UNPACK_SKIP_ROWS),ja=lt.getParameter(U.UNPACK_SKIP_IMAGES);lt.pixelStorei(U.UNPACK_ROW_LENGTH,Re.width),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Re.height),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ut),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,ce);let Gi=T.isDataArrayTexture||T.isData3DTexture,hs=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let me=zt.get(T),Je=zt.get(N),Wn=zt.get(me.__renderTarget),Le=zt.get(Je.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,Wn.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let $e=0;$e<wt;$e++)Gi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(T).__webglTexture,G,ce+$e),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zt.get(N).__webglTexture,mt,Be+$e)),U.blitFramebuffer(Ut,Wt,Ut+It,Wt+gt,Lt,re,Lt+It,re+gt,U.DEPTH_BUFFER_BIT,U.NEAREST);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||zt.has(T)){let me=zt.get(T),Je=zt.get(N);lt.bindFramebuffer(U.READ_FRAMEBUFFER,B),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Wn=0;Wn<wt;Wn++)Gi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.__webglTexture,G,ce+Wn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,G),hs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Je.__webglTexture,mt,Be+Wn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Je.__webglTexture,mt),G!==0?U.blitFramebuffer(Ut,Wt,Ut+It,Wt+gt,Lt,re,Lt+It,re+gt,U.COLOR_BUFFER_BIT,U.NEAREST):hs?U.copyTexSubImage3D(Pt,mt,Lt,re,Be+Wn,Ut,Wt,It,gt):U.copyTexSubImage2D(Pt,mt,Lt,re,Ut,Wt,It,gt);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else hs?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Pt,mt,Lt,re,Be,It,gt,wt,Ee,Qe,Re.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Pt,mt,Lt,re,Be,Re.width,Re.height,wt,Ee,Re.data):U.texSubImage3D(Pt,mt,Lt,re,Be,It,gt,wt,Ee,Qe,Re):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,mt,Lt,re,It,gt,Ee,Qe,Re.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,mt,Lt,re,Re.width,Re.height,Ee,Re.data):U.texSubImage2D(U.TEXTURE_2D,mt,Lt,re,It,gt,Ee,Qe,Re);lt.pixelStorei(U.UNPACK_ROW_LENGTH,un),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,cs),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Ke),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,ja),mt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(Pt),lt.unbindTexture()},this.initRenderTarget=function(T){zt.get(T).__webglFramebuffer===void 0&&$t.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?$t.setTextureCube(T,0):T.isData3DTexture?$t.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?$t.setTexture2DArray(T,0):$t.setTexture2D(T,0),lt.unbindTexture()},this.resetState=function(){q=0,V=0,K=null,lt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Ua=new qt,yp=new ge,Mp=new rn,oc=new In,Sp=new L,xu=new L,we=class{constructor(){this.g=[]}add(t,e,n=[0,0,0],s=[0,0,0],r=1){return oc.set(s[0],s[1],s[2]),Mp.setFromEuler(oc),Sp.set(...n),Array.isArray(r)?xu.set(...r):xu.set(r,r,r),yp.compose(Sp,Mp,xu),this.addM(t,e,yp)}addM(t,e,n){return this.g.push([t,e,n.clone()]),this}kit(t,e=[0,0,0],n=[0,0,0],s=1){oc.set(n[0],n[1],n[2]);let r=new rn().setFromEuler(oc),a=new ge().compose(new L(...e),r,Array.isArray(s)?new L(...s):new L(s,s,s));for(let[o,l,c]of t.g)this.g.push([o,l,new ge().multiplyMatrices(a,c)]);return this}build(){let t=0,e=0;for(let[u]of this.g)t+=u.attributes.position.count,e+=u.index?u.index.count:u.attributes.position.count;let n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t*3),a=new Uint32Array(e),o=0,l=0,c=new L,h=new Xt;for(let[u,f,m]of this.g){let y=u.attributes.position,g=u.attributes.normal;h.getNormalMatrix(m);let _=typeof f=="function";_||Ua.set(f);let x=m.determinant()<0;for(let M=0;M<y.count;M++){let A=(o+M)*3;c.fromBufferAttribute(y,M).applyMatrix4(m),n[A]=c.x,n[A+1]=c.y,n[A+2]=c.z,_&&Ua.set(f(c.x,c.y,c.z)),c.fromBufferAttribute(g,M).applyMatrix3(h).normalize(),s[A]=c.x,s[A+1]=c.y,s[A+2]=c.z,r[A]=Ua.r,r[A+1]=Ua.g,r[A+2]=Ua.b}let S=u.index?u.index.count:y.count;for(let M=0;M<S;M++){let A=x?M-M%3+[0,2,1][M%3]:M;a[l+M]=o+(u.index?u.index.getX(A):A)}o+=y.count,l+=S}let d=new Ne;return d.setAttribute("position",new je(n,3)),d.setAttribute("normal",new je(s,3)),d.setAttribute("color",new je(r,3)),d.setIndex(new je(a,1)),d}},E={s:new Ss(1,20,14),sl:new Ss(1,10,8),ico:new ma(1,1),half:new Ss(1,20,10,0,Math.PI*2,0,Math.PI/2),b:new Zi(1,1,1),c:new Pn(1,1,1,20),c6:new Pn(1,1,1,6),k:new hi(1,1,16),k4:new hi(1,1,4),tap:new Pn(.7,1,1,20),t:new Jn(1,.16,10,32),tt:new Jn(1,.07,8,40),sq:new Jn(1.15,.15,8,4).rotateZ(Math.PI/4),arcT:new Jn(1,.08,8,24,Math.PI),arc:new Jn(1,.2,8,18,Math.PI),oct:new ga(1,0),d:new Zn(1,24)},bp=(i,t=.3,e=.08)=>{let n=new vs(i.map(r=>new rt(...r))),s=new gr(n,{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2,steps:1});return s.translate(0,0,-t/2),s},qy=(i=5,t=.45)=>{let e=[];for(let n=0;n<i*2;n++){let s=n*Math.PI/i,r=n%2?t:1;e.push([Math.sin(s)*r,Math.cos(s)*r])}return e};E.star=bp(qy());var Yy=()=>{let i=[];for(let t=0;t<32;t++){let e=t/32*Math.PI*2;i.push([Math.pow(Math.sin(e),3),(13*Math.cos(e)-5*Math.cos(2*e)-2*Math.cos(3*e)-Math.cos(4*e))/16])}return i.reverse()};E.heart=bp(Yy());function _e(i,t,e,n=.08){let s=new vs,r=i/2-n,a=t/2-n;s.absarc(r,a,n,0,Math.PI/2),s.absarc(-r,a,n,Math.PI/2,Math.PI),s.absarc(-r,-a,n,Math.PI,Math.PI*1.5),s.absarc(r,-a,n,Math.PI*1.5,Math.PI*2);let o=Math.min(n,e/2-.001)*.8,l=new gr(s,{depth:e-2*o,bevelEnabled:!0,bevelSize:.001,bevelThickness:o,bevelSegments:3,curveSegments:5});return l.translate(0,0,-(e-2*o)/2),l}var gi=new Ji({vertexColors:!0,roughness:.62,metalness:0}),vu=new Mn({vertexColors:!0});function Pi(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var _n=["#ff6b6b","#ff9a3d","#ffcf4a","#a5d94f","#3fb872","#2fc4b2","#4aa8ff","#4b6bff","#8a63f2","#c77dff","#ff7ac2","#b07a4f","#f4efe6","#8d97a8","#33384d"],ze="#ffffff",on="#232338",wn=(i,t,e)=>"#"+new qt(i).lerp(new qt(t),e).getHexString(),Er={b:{n:6},p:{n:7,c:"pc"},e:{n:6},m:{n:6},t:{n:9,c:"tc"},w:{n:8,c:"wc"},h:{n:9,c:"hc"},g:{n:5,c:"gc"},n:{n:5,c:"nc"},k:{n:6,c:"kc"},d:{n:8,c:"dc"}},Mu=["b","c","p","pc","e","m","t","tc","w","wc","h","hc","g","gc","n","nc","k","kc","d","dc"],Ap=i=>Er[i]?Er[i].n:_n.length,cc=i=>Mu.map(t=>i[t]|0).join("."),Cr=i=>{let t=String(i||"").split("."),e={};return Mu.forEach((n,s)=>{let r=parseInt(t[s])||0;e[n]=Math.min(Math.max(r,0),Ap(n)-1)}),e};function hc(i=Math.random){let t=n=>Math.floor(i()*n),e={};Mu.forEach(n=>e[n]=t(Ap(n)));for(let n of["g","n","k","d","p"])i()<.68&&(e[n]=0);return i()<.55&&(e.h=0),e.h&&(e.t=0),e.w===7&&(e.w=0),e}var Zy=[{H:1.2,lo:.56,hi:.36,p:2.4,q:2,sq:2},{H:1.08,lo:.56,hi:.56,p:2,q:2,sq:2},{H:1.12,lo:.5,hi:.5,p:7,q:3,sq:5},{H:1.25,lo:.34,hi:.58,p:2.3,q:2,sq:2},{H:1.5,lo:.5,hi:.27,p:3,q:2,sq:2},{H:1,lo:.64,hi:.5,p:3,q:2.4,sq:2.6}],Ls=.13;function Ar(i,t){let e=Math.abs(2*t-1);return(i.lo+(i.hi-i.lo)*t)*Math.pow(Math.max(0,1-Math.pow(e,i.p)),1/i.q)}function Ps(i,t,e,n=0){let s=Ar(i,t)+n,r=Math.sin(e),a=Math.cos(e),o=Math.pow(Math.pow(Math.abs(a),i.sq)+Math.pow(Math.abs(r),i.sq),-1/i.sq);return new L(s*o*r,Ls+i.H*t,s*o*a)}function Jy(i,t,e,n){let r=Ps(t,e,n+.01).sub(Ps(t,e,n-.01)),a=Ps(t,Math.min(e+.01,.995),n).sub(Ps(t,Math.max(e-.01,.005),n)),o=new L().crossVectors(r,a).normalize(),l=Ps(t,e,n);return o.x*l.x+o.z*l.z+o.y*(e-.5)*.2<0&&o.negate(),o}function Ze(i,t,e,n,s={}){let r=s.rows||10,a=s.seg||28,o=s.a0??0,l=s.a1??Math.PI*2,c=l-o>6.28,h=[],d=[];for(let m=0;m<=r;m++){let y=t+(e-t)*m/r,g=(s.flare||0)*Math.pow(1-m/r,1.5);for(let _=0;_<(c?a:a+1);_++){let x=o+(l-o)*_/a,S=Ps(i,Math.min(Math.max(y,.001),.999),x,n+g+(s.wave?Math.sin(x*s.wave)*g*.25:0));h.push(S.x,S.y-(s.drop||0)*(1-m/r),S.z)}}let u=c?a:a+1;for(let m=0;m<r;m++)for(let y=0;y<a;y++){let g=m*u+y,_=m*u+(y+1)%u,x=g+u,S=_+u;d.push(g,_,x,_,S,x)}if(s.cap){let m=u*(r+1);h.push(0,h[1],0,0,h[h.length-2],0);for(let y=0;y<a;y++){let g=(y+1)%u;d.push(m,g,y,m+1,r*u+y,r*u+g)}}let f=new Ne;if(f.setAttribute("position",new oe(h,3)),f.setIndex(d),f.computeVertexNormals(),s.two){let m=d.length;for(let y=0;y<m;y+=3)d.push(d[y],d[y+2],d[y+1]);f.setIndex(d)}return f}var wp=new L(0,0,1);function jt(i,t,e,n,s,r,a,o=0,l=0){let c=Jy(null,t,s,r),h=Ps(t,s,r).addScaledVector(c,o),d=new rn().setFromUnitVectors(wp,c);l&&d.multiply(new rn().setFromAxisAngle(wp,l)),i.addM(e,n,new ge().compose(h,d,Array.isArray(a)?new L(...a):new L(a,a,a)))}function jy(i,t,e){let s=t.hi<.3?.5:.38,r=t.hi<.3?.105:.13,a=(o,l,c)=>{jt(i,t,E.s,ze,l,o,[c,c*1.12,c*.55],0),jt(i,t,E.s,on,l-.004,o*.94,[c*.58,c*.66,c*.3],c*.38),jt(i,t,E.sl,ze,l+c*.28,o*.94+.05,c*.2,c*.66)};if(e===0)a(s,.67,r),a(-s,.67,r);else if(e===1)for(let o of[s,-s])jt(i,t,E.s,on,.67,o,[r*.62,r*.85,r*.35],0),jt(i,t,E.sl,ze,.67+.035,o+.05,r*.24,r*.3);else if(e===2)for(let o of[s,-s])jt(i,t,E.arc,on,.67,o,[r*.75,r*.8,r*.6],.01);else if(e===3)a(s*1.35,.67,r*.85),a(-s*1.35,.67,r*.85),a(0,.67+.07,r*.9);else if(e===4)for(let o of[s,-s])jt(i,t,E.s,ze,.67,o,[r*1.1,r*1.2,r*.5],0),jt(i,t,E.star,"#6a4bff",.67,o,r*.72,r*.5);else for(let o of[s,-s])a(o,.67,r),jt(i,t,E.b,on,.67+.13,o,[r*1.5,r*.3,r*.3],.02,o>0?-.25:.25)}function Qy(i,t,e){e===0?jt(i,t,E.arc,on,.5+.02,0,[.12,.09,.09],.005,Math.PI):e===1?(jt(i,t,E.s,"#7a1f3a",.5,0,[.13,.1,.04],0),jt(i,t,E.s,"#ff8fa3",.5-.035,0,[.08,.045,.05],.005)):e===2?(jt(i,t,E.arc,on,.5+.02,0,[.13,.08,.09],.005,Math.PI),jt(i,t,E.b,ze,.5-.05,.03,[.07,.08,.04],.02)):e===3?(jt(i,t,E.arc,on,.5+.01,.16,[.075,.06,.07],.005,Math.PI),jt(i,t,E.arc,on,.5+.01,-.16,[.075,.06,.07],.005,Math.PI),jt(i,t,E.s,"#ff7a9a",.5+.045,0,[.045,.035,.03],.01)):e===4?jt(i,t,E.t,on,.5,0,[.055,.065,.1],0):(jt(i,t,E.arc,on,.5+.03,0,[.13,.08,.09],.005,Math.PI),jt(i,t,E.s,"#ff6f91",.5-.06,.09,[.05,.075,.03],.01));for(let s of[.62,-.62])jt(i,t,E.s,"#ff9bb0",.5+.05,t.hi<.3?s*1.2:s,[.07,.045,.015],0)}function Ky(i,t,e,n,s){let r=Ls+t.H,a=t.hi,o=wn(n,"#000000",.15);if(e===1)for(let l of[1,-1])i.add(E.s,s,[l*a*.42,r+.22,0],[0,0,-l*.18],[.1,.34,.07]),i.add(E.s,n,[l*a*.42,r+.22,.045],[0,0,-l*.18],[.055,.24,.04]);if(e===2)for(let l of[1,-1])i.add(E.k,s,[l*a*.62,r-.02,0],[0,0,-l*.35],[.16,.3,.1]),i.add(E.k,n,[l*a*.62,r-.03,.05],[0,0,-l*.35],[.09,.2,.07]);if(e===3)for(let l of[1,-1])i.add(E.c,on,[l*.16,r+.12,0],[0,0,-l*.4],[.02,.34,.02]),i.add(E.s,n,[l*.24,r+.32,0],[0,0,0],.085);if(e===4)for(let l of[1,-1])i.add(E.k,n,[l*a*.6,r+.03,0],[0,0,-l*.5],[.1,.3,.1]);if(e===5)for(let l=0;l<5;l++)i.add(E.s,l%2?o:n,[(l-2)*.11,r+.04-Math.abs(l-2)*.035,.05],[0,0,(2-l)*.3],[.1,.14,.13]);if(e===6)for(let l=0;l<6;l++)i.add(E.k,l%2?o:n,[0,r+.1-Math.pow(l-1.5,2)*.018,.2-l*.11],[-.15*l+.2,0,0],[.06,.34,.1]);if(e===7){for(let l of[1,-1])i.add(E.s,n,[l*(a+.2),r-.28,-.02],[0,0,l*.3],[.13,.24,.13]),i.add(E.s,o,[l*(a*.95),r-.16,0],[0,0,0],.07);i.add(E.half,n,[0,r-.26,-.03],[0,0,0],[a*.98,.33,a*.98])}if(e===8){i.add(E.c,"#3b8f4c",[0,r+.09,0],[0,0,.1],[.022,.22,.022]);for(let l of[1,-1])i.add(E.s,wn(n,"#4fc06a",.35),[l*.12,r+.22,0],[0,0,l*.5],[.15,.06,.09])}}function tM(i,t,e,n){let s=wn(n,"#000000",.18),r=wn(n,"#ffffff",.55);if(e===1&&i.add(Ze(t,.1,.42,.028),n).add(Ze(t,.1,.13,.036,{rows:2}),s),e===2)for(let a=0;a<5;a++)i.add(Ze(t,.1+a*.064,.1+(a+1)*.064,.028,{rows:2}),a%2?ze:n);if(e===3&&i.add(Ze(t,.1,.42,.03,{flare:.26,two:1,wave:6,seg:48}),n),e===4&&(i.add(Ze(t,.1,.42,.028),n),jt(i,t,E.star,"#ffd34d",.3,0,.11,.05)),e===5&&(i.add(Ze(t,.2,.3,.03,{flare:.34,two:1,wave:8,seg:56}),r),i.add(Ze(t,.22,.3,.04,{flare:.24,two:1,wave:7,seg:56}),n),i.add(Ze(t,.29,.33,.03,{rows:2}),s)),e===6&&(i.add(Ze(t,.03,.24,.028),n),i.add(Ze(t,.22,.26,.036,{rows:2}),s)),e===7){i.add(Ze(t,.1,.44,.03),n),i.add(Ze(t,.1,.44,.034,{a0:-.07,a1:.07,seg:3}),ze);for(let a of[.18,.27,.36])jt(i,t,E.s,s,a,0,.028,.045);i.add(Ze(t,.4,.46,.06,{rows:3}),r)}}function eM(i,t,e,n){let s=Ls+t.H*.86,r=Math.max(Ar(t,.86)*1.06,.27),a=wn(n,"#000000",.2),o=wn(n,"#ffffff",.5);if(e===1&&(i.add(E.half,n,[0,s,0],[0,0,0],[r,r*.85,r]),i.add(E.s,a,[0,s+.02,r*.95],[.12,0,0],[r*.75,.03,r*.6]),i.add(E.s,a,[0,s+r*.85,0],[0,0,0],.045)),e===2){for(let l=0;l<7;l++){let c=l/7*Math.PI*2;i.add(E.k4,"#ffc933",[Math.sin(c)*r*.72,s+.26,Math.cos(c)*r*.72],[0,c,0],[.09,.22,.05]),i.add(E.sl,n,[Math.sin(c)*r*.77,s+.38,Math.cos(c)*r*.77],[0,0,0],.045)}i.add(new Pn(r*.78,r*.78,.16,24,1,!1),"#ffc933",[0,s+.14,0])}if(e===3&&(i.add(E.half,n,[0,s,0],[0,0,0],[r*1.05,r*.95,r*1.05]),i.add(E.t,o,[0,s+.02,0],[Math.PI/2,0,0],[r*1,r*1,.5]),i.add(E.s,ze,[0,s+r*.98,0],[0,0,0],.12)),e===4){i.add(E.k,n,[0,s+.36,0],[0,0,0],[r*.68,.6,r*.68]),i.add(E.s,ze,[0,s+.68,0],[0,0,0],.08);for(let l=0;l<6;l++){let c=l*2.1;i.add(E.sl,o,[Math.sin(c)*r*(.55-l*.07),s+.16+l*.07,Math.cos(c)*r*(.55-l*.07)],[0,0,0],.045)}}if(e===5)for(let l=0;l<9;l++){let c=l/9*Math.PI*2,h=Math.sin(c)*r*.95,d=Math.cos(c)*r*.95;i.add(E.s,l%3?n:ze,[h,s+.1,d],[0,0,0],.09),i.add(E.sl,"#ffd34d",[h*1.16,s+.11,d*1.16],[0,0,0],.045)}if(e===6){i.add(E.arcT,a,[0,s-.1,0],[0,0,0],[r*1.1,r*1.28,r*.3]);for(let l of[1,-1])i.add(E.c,n,[l*r*1.14,s-.14,0],[0,0,Math.PI/2],[.15,.13,.15]),i.add(E.c,o,[l*r*1.14+l*.07,s-.14,0],[0,0,Math.PI/2],[.09,.03,.09])}if(e===7&&(i.add(E.c,a,[0,s+.06,0],[0,0,0],[r*1.5,.045,r*1.5]),i.add(E.tap,n,[0,s+.28,0],[0,0,0],[r*.85,.42,r*.85]),i.add(E.c,o,[0,s+.13,0],[0,0,0],[r*.85,.08,r*.85])),e===8)for(let l of[1,-1])i.add(E.s,n,[r*.5+l*.13,s+.16,r*.45],[0,0,l*.45],[.14,.1,.06]),i.add(E.s,a,[r*.5,s+.16,r*.48],[0,0,0],.05)}function nM(i,t,e,n){let r=t.hi<.3?.5:.38,a=t.hi<.3?.13:.16;if(!(e<1)){for(let o of[r,-r])e===1&&jt(i,t,E.sq,n,.67,o,[a*1.12,a*.95,a],.09),e===2&&(jt(i,t,E.s,on,.67,o,[a*1.05,a*.85,.05],.08),jt(i,t,E.t,n,.67,o,[a,a*.82,a*.9],.09)),e===3&&(jt(i,t,E.star,n,.67,o,[a*1.25,a*1.25,a*.5],.1),jt(i,t,E.s,on,.67,o,[a*.5,a*.5,.05],.13)),e===4&&(jt(i,t,E.heart,n,.67,o,[a*1.1,a*1.1,a*.5],.1),jt(i,t,E.s,on,.67,o,[a*.5,a*.45,.05],.13));jt(i,t,E.b,n,.67+.01,0,[.12,.03,.03],.12)}}function iM(i,t,e,n){let s=wn(n,"#000000",.2);if(e===1&&(i.add(Ze(t,.4,.47,.05,{rows:4}),n),jt(i,t,_e(.15,.34,.06,.04),n,.33,.35,1,.07),jt(i,t,_e(.15,.06,.065,.02),ze,.26,.35,1,.075)),e===2){for(let r of[1,-1])jt(i,t,E.k,n,.43,r*.17,[.09,.16,.05],.06,r*Math.PI/2);jt(i,t,E.s,s,.43,0,.045,.07)}if(e===3)for(let r=-5;r<=5;r++)jt(i,t,E.sl,r%2?n:ze,.44-.05*Math.cos(r*.3),r*.24,.05,.045);e===4&&(jt(i,t,E.c,"#ffc933",.36,0,[.11,.04,.11],.05),i.add(Ze(t,.43,.45,.03,{rows:2,a0:-1.5,a1:1.5}),n),jt(i,t,E.star,ze,.36,0,.07,.07))}function sM(i,t,e,n){let s=wn(n,"#000000",.2),r=wn(n,"#ffffff",.5),a=-Ar(t,.4),o=Ls+t.H*.4;if(e===1&&(i.add(_e(.5,.54,.26,.1),n,[0,o,a-.1]),i.add(_e(.34,.22,.1,.05),s,[0,o-.1,a-.26]),i.add(E.s,r,[0,o-.02,a-.32],[0,0,0],.035)),e===2&&i.add(Ze(t,.02,.46,.07,{a0:Math.PI*.55,a1:Math.PI*1.45,flare:.3,two:1,seg:16}),(l,c)=>c<o-.28?r:n),e===3)for(let l of[1,-1])i.add(E.s,n,[l*.38,o+.2,a-.1],[0,l*.5,l*-.6],[.16,.4,.05]),i.add(E.s,r,[l*.32,o-.14,a-.1],[0,l*.5,l*-1.1],[.12,.27,.045]);if(e===4)for(let l of[1,-1])i.add(E.c,n,[l*.15,o,a-.14],[0,0,0],[.12,.44,.12]),i.add(E.k,s,[l*.15,o+.3,a-.14],[0,0,0],[.12,.18,.12]),i.add(E.k,"#ff9a3d",[l*.15,o-.32,a-.14],[Math.PI,0,0],[.09,.22,.09]);if(e===5){i.add(E.s,n,[0,o,a-.04],[0,0,0],[.44,.46,.22]);for(let l=0;l<6;l++){let c=l/6*6.28;i.add(E.s,s,[Math.sin(c)*.25,o+Math.cos(c)*.26,a-.16],[0,0,0],[.1,.1,.08])}i.add(E.s,s,[0,o,a-.21],[0,0,0],[.12,.12,.08])}}function rM(i,t,e){let n=wn(e,"#ffffff",.5);if(t===1&&(i.add(E.c,"#9aa3b5",[0,.42,.05],[0,0,0],[.01,.8,.01]),i.add(E.s,e,[0,1.02,.05],[0,0,0],[.25,.3,.25]),i.add(E.sl,ze,[.1,1.14,.2],[0,0,0],.05)),t===2&&(i.add(E.c,"#fff2c9",[0,.16,.08],[.3,0,0],[.022,.46,.022]),i.add(E.star,e,[0,.44,.17],[.3,0,0],.15)),t===3&&(i.add(E.c,"#8a5a3a",[0,.3,.05],[0,0,0],[.02,.8,.02]),i.add(_e(.36,.24,.03,.03),e,[.2,.56,.05]),i.add(E.heart,ze,[.2,.56,.07],[0,0,0],.07)),t===4&&(i.add(E.k,"#e0a566",[0,.06,.08],[Math.PI,0,0],[.09,.26,.09]),i.add(E.s,e,[0,.22,.08],[0,0,0],.11),i.add(E.s,n,[0,.34,.08],[0,0,0],.085),i.add(E.sl,"#ff4d5e",[0,.43,.08],[0,0,0],.04)),t===5&&(i.add(E.s,e,[0,.03,.16],[0,0,0],.17),i.add(E.t,ze,[0,.03,.16],[.6,0,0],[.165,.165,.12])),t===6){i.add(E.c,"#3b8f4c",[0,.14,.06],[0,0,0],[.018,.4,.018]);for(let s=0;s<6;s++){let r=s/6*6.28;i.add(E.s,e,[Math.sin(r)*.1,.38+Math.cos(r)*.1,.08],[0,0,0],[.065,.065,.04])}i.add(E.s,"#ffd34d",[0,.38,.1],[0,0,0],.06)}t===7&&(i.add(_e(.3,.36,.08,.03),e,[0,.08,.14]),i.add(_e(.27,.33,.085,.01),ze,[.015,.08,.14]),i.add(_e(.3,.36,.03,.03),e,[0,.08,.19]),i.add(E.star,"#ffd34d",[0,.1,.21],[0,0,0],.08))}var Tp=E.s,Ep=(i,t)=>{E.s=i?E.sl:Tp;try{return t()}finally{E.s=Tp}},aM=(i,t)=>Ep(t,()=>oM(i,t));function oM(i,t){let e=Zy[i.b],n=_n[i.c],s=_n[i.pc],r=wn(n,"#ffffff",.55),a=wn(n,"#000000",.14),o=new we;if(o.add(Ze(e,.001,.999,0,t?{rows:14,seg:24,cap:1}:{rows:22,seg:36,cap:1}),n),[1,2,3,4,7].includes(i.w)||jt(o,e,E.s,r,.3,0,[Ar(e,.3)*.62,e.H*.24,.05],-.02),i.p===1)for(let[y,g,_]of[[.25,1.3,.11],[.45,2,.13],[.7,1.5,.09],[.3,2.9,.12],[.62,2.9,.14],[.35,-1.4,.12],[.58,-1.9,.1],[.78,-1.3,.07],[.85,2.6,.08],[.22,-2.3,.1]])jt(o,e,E.s,s,y,g,[_,_,.02],0);if(i.p===2)for(let y of[.14,.3,.46,.78,.9])o.add(Ze(e,y,y+.065,.008,{rows:2,a0:y>.1&&y<.5?.62:.01,a1:y>.1&&y<.5?5.66:6.27,seg:30}),s);if(i.p===3&&jt(o,e,E.heart,s,.3,0,.15,.02),i.p===4&&jt(o,e,E.star,s,.3,0,.17,.02),i.p===5&&["#ff6b6b","#ffb13d","#ffe14a","#4fc06a","#4aa8ff","#a06bff"].forEach((y,g)=>o.add(Ze(e,.14+g*.05,.19+g*.05,.009,{rows:2}),y)),i.p===6)for(let y=0;y<16;y++)jt(o,e,E.star,s,.2+y*37%70/100,.9+y*53%100/100*4.5,.05,.005,y);Ky(o,e,i.h&&i.h!==8&&[5,6].includes(i.t)?0:i.t,_n[i.tc],n),tM(o,e,i.w,_n[i.wc]),eM(o,e,i.h,_n[i.hc]),nM(o,e,i.g,_n[i.gc]),iM(o,e,i.n,_n[i.nc]),sM(o,e,i.k,_n[i.kc]),Qy(o,e,i.m);let l=new we;jy(l,e,i.e);let c=[1,2,3,4,7].includes(i.w)?_n[i.wc]:null,h=Ar(e,.42),d=(y,g)=>{let _=new we;if(_.add(E.s,n,[y*.06,-.14,0],[0,0,y*.35],[.075,.21,.085]),_.add(E.s,n,[y*.13,-.31,0],[0,0,0],.085),c&&_.add(E.s,c,[y*.03,-.06,0],[0,0,y*.35],[.1,.14,.11]),g){let x=new we;rM(x,g,_n[i.dc]),_.kit(x,[y*.16,-.3,.06])}return _.build()},u=i.w===6?_n[i.wc]:a,f=()=>new we().add(E.s,u,[0,0,.05],[0,0,0],[.15,.1,.2]).build(),m=Math.max(Ar(e,.14)*.55,.15);return{body:o.build(),eyes:l.build(),eyeY:Ls+e.H*.67,armL:d(-1,0),armR:d(1,i.d),foot:f(),ax:h*.94,ay:Ls+e.H*.43,fx:m,H:Ls+e.H+(i.h||i.t?.35:.05)}}var uc=["","כלב","חתול","ארנב","אוגר","תוכי","צב","דרקון קטן","חד־קרן"],Oa=["","🐶","🐱","🐰","🐹","🦜","🐢","🐲","🦄"],Fa=["#c98b55","#8a5a3a","#f6f1e7","#3a3a46","#a9b0bd","#ffb35c","#8ed16f","#6fb8ff","#ff9ccb","#a98bff"],lM=(i,t,e)=>Ep(e,()=>cM(i,t));function cM(i,t){let e=Fa[t]||Fa[0],n=wn(e,"#ffffff",.6),s=wn(e,"#000000",.3),r=new we,a=new we,o=new we,l=new we,c=(u,f,m,y=.05)=>{for(let g of[1,-1])r.add(E.s,on,[g*m,u,f],[0,0,0],[y,y*1.2,y*.7]),r.add(E.sl,ze,[g*m+y*.3,u+y*.45,f+y*.5],[0,0,0],y*.3)},h=(u,f,m,y,g=e)=>{a.add(E.s,g,[u,m/2-.01,f],[0,0,0],[y,m*.6,y]).add(E.s,g,[-u,m/2-.01,-f],[0,0,0],[y,m*.6,y]),o.add(E.s,g,[-u,m/2-.01,f],[0,0,0],[y,m*.6,y]).add(E.s,g,[u,m/2-.01,-f],[0,0,0],[y,m*.6,y])};if(i===1){r.add(E.s,e,[0,.34,-.06],[0,0,0],[.2,.2,.32]).add(E.s,e,[0,.58,.28],[0,0,0],[.21,.2,.2]).add(E.s,n,[0,.52,.44],[0,0,0],[.11,.09,.12]).add(E.s,on,[0,.56,.55],[0,0,0],[.045,.035,.03]).add(E.s,n,[0,.27,.1],[0,0,0],[.14,.14,.16]);for(let u of[1,-1])r.add(E.s,s,[u*.2,.56,.25],[0,0,u*.25],[.06,.17,.1]);r.add(E.t,"#ff5a5f",[0,.45,.17],[1.1,0,0],[.15,.15,.15]).add(E.s,"#ff7a9a",[0,.45,.5],[.5,0,0],[.04,.06,.02]),c(.63,.44,.09),h(.12,.14,.24,.07),l.add(E.s,e,[0,.12,-.08],[-.6,0,0],[.05,.17,.05])}if(i===2){r.add(E.s,e,[0,.32,-.04],[0,0,0],[.17,.18,.3]).add(E.s,e,[0,.56,.26],[0,0,0],[.21,.18,.18]).add(E.s,n,[0,.5,.4],[0,0,0],[.09,.06,.06]).add(E.s,"#ff7a9a",[0,.53,.45],[0,0,0],.022);for(let u of[1,-1]){r.add(E.k,e,[u*.13,.74,.24],[0,0,-u*.2],[.08,.16,.05]).add(E.k,"#ffb3c6",[u*.13,.73,.27],[0,0,-u*.2],[.045,.1,.03]);for(let f of[0,1])r.add(E.c,ze,[u*.17,.5+f*.04,.4],[0,0,Math.PI/2+u*(f?.15:-.1)],[.006,.2,.006])}for(let u of[-.18,-.05,.08])r.add(E.s,s,[0,.47,u],[0,0,0],[.1,.04,.035]);c(.6,.41,.09,.048),h(.1,.15,.24,.055),l.add(E.s,e,[0,.2,-.06],[-.3,0,0],[.04,.26,.04]).add(E.s,s,[0,.43,-.13],[0,0,0],.05)}if(i===3){r.add(E.s,e,[0,.27,-.06],[0,0,0],[.2,.22,.26]).add(E.s,e,[0,.5,.17],[0,0,0],[.18,.17,.17]).add(E.s,"#ff8fab",[0,.49,.34],[0,0,0],.025).add(E.b,ze,[0,.41,.33],[0,0,0],[.05,.06,.02]);for(let u of[1,-1])r.add(E.s,e,[u*.08,.82,.12],[-.15,0,-u*.12],[.055,.24,.045]).add(E.s,"#ffb3c6",[u*.08,.82,.155],[-.15,0,-u*.12],[.03,.17,.03]);c(.54,.31,.08),h(.1,.12,.16,.075),l.add(E.s,ze,[0,.02,-.02],[0,0,0],.09)}if(i===4){r.add(E.s,e,[0,.28,0],[0,0,0],[.24,.25,.26]).add(E.s,n,[0,.22,.1],[0,0,0],[.17,.17,.18]).add(E.s,"#ff8fab",[0,.34,.27],[0,0,0],.025);for(let u of[1,-1])r.add(E.s,e,[u*.16,.5,.03],[0,0,0],[.07,.07,.04]).add(E.s,"#ffb3c6",[u*.16,.5,.06],[0,0,0],[.04,.04,.02]).add(E.s,n,[u*.13,.28,.22],[0,0,0],.08);c(.39,.23,.09,.042),h(.1,.09,.1,.055,"#ffb3c6"),l.add(E.s,e,[0,0,0],[0,0,0],.05)}if(i===5){r.add(E.s,e,[0,.36,0],[.25,0,0],[.17,.25,.17]).add(E.s,e,[0,.64,.06],[0,0,0],.15).add(E.k,"#ffb13d",[0,.62,.25],[1.9,0,0],[.05,.14,.05]).add(E.s,n,[0,.34,.1],[.2,0,0],[.12,.18,.1]);for(let u=0;u<3;u++)r.add(E.s,["#ff6b6b","#ffcf4a","#4aa8ff"][u],[0,.82-u*.03,-u*.06],[-.4-u*.3,0,0],[.03,.1,.03]);c(.67,.18,.08,.035),a.add(E.s,s,[.18,.42,-.03],[0,0,.2],[.04,.17,.11]),o.add(E.s,s,[-.18,.42,-.03],[0,0,-.2],[.04,.17,.11]),r.add(E.c,"#ffb13d",[.06,.06,0],[0,0,0],[.018,.14,.018]).add(E.c,"#ffb13d",[-.06,.06,0],[0,0,0],[.018,.14,.018]),l.add(E.s,"#4aa8ff",[0,-.05,-.12],[.8,0,0],[.07,.03,.2])}if(i===6){r.add(E.half,s,[0,.16,-.03],[0,0,0],[.3,.28,.34]).add(E.c,e,[0,.15,-.03],[0,0,0],[.31,.06,.35]);for(let u=0;u<5;u++){let f=u/5*6.28;r.add(E.s,e,[Math.sin(f)*.17,.34,-.03+Math.cos(f)*.19],[0,0,0],[.07,.04,.07])}r.add(E.s,e,[0,.43,-.03],[0,0,0],[.08,.03,.08]).add(E.s,e,[0,.3,.38],[0,0,0],[.13,.12,.13]),c(.34,.48,.06,.032),h(.2,.2,.13,.075),l.add(E.k,e,[0,-.05,-.05],[-1.8,0,0],[.04,.13,.04])}if(i===7){r.add(E.s,e,[0,.34,-.03],[0,0,0],[.2,.22,.28]).add(E.s,e,[0,.64,.2],[0,0,0],[.19,.17,.19]).add(E.s,e,[0,.58,.36],[0,0,0],[.12,.09,.1]).add(E.s,n,[0,.3,.1],[0,0,0],[.14,.17,.18]);for(let u of[1,-1])r.add(E.k,"#ffcf4a",[u*.1,.84,.14],[-.3,0,-u*.2],[.04,.15,.04]);for(let u=0;u<4;u++)r.add(E.k4,"#ff8a5c",[0,.62-u*.05,-0-u*.1],[-.5,0,0],[.05,.13,.05]);c(.69,.34,.09,.045),h(.12,.12,.2,.08),a.add(E.s,"#ff8a5c",[.3,.5,-.08],[0,-.3,-.7],[.05,.22,.14]),o.add(E.s,"#ff8a5c",[-.3,.5,-.08],[0,.3,.7],[.05,.22,.14]),l.add(E.k,e,[0,-.04,-.14],[-1.7,0,0],[.08,.34,.08])}if(i===8){r.add(E.s,e,[0,.46,-.06],[0,0,0],[.19,.2,.31]).add(E.s,e,[0,.66,.2],[.5,0,0],[.11,.24,.12]).add(E.s,e,[0,.84,.32],[.4,0,0],[.14,.14,.2]).add(E.s,n,[0,.78,.47],[0,0,0],[.1,.08,.08]).add(E.k,"#ffd34d",[0,1.08,.34],[.25,0,0],[.035,.24,.035]),["#ff7ac2","#ffb13d","#7bd66f","#4aa8ff","#a06bff"].forEach((u,f)=>{r.add(E.s,u,[0,.98-f*.1,.2-f*.06],[0,0,0],[.06,.09,.09])});for(let u of[1,-1])r.add(E.k,e,[u*.09,1,.27],[0,0,-u*.2],[.04,.11,.03]);c(.87,.44,.11,.042),h(.1,.16,.34,.058),["#ff7ac2","#a06bff","#4aa8ff"].forEach((u,f)=>l.add(E.s,u,[(f-1)*.05,0,-.06],[-.5,0,(f-1)*.2],[.045,.2,.06]))}let d={1:[.42,-.34],2:[.36,-.3],3:[.28,-.32],4:[.2,-.26],5:[.24,-.1],6:[.14,-.36],7:[.3,-.28],8:[.5,-.36]}[i]||[0,0];return{body:r.build(),la:a.build(),lb:o.build(),tail:l.build(),tp:d,H:{1:.85,2:.9,3:1.1,4:.6,5:.95,6:.5,7:1,8:1.3}[i]||.8}}var hM=new Mn({color:"#1a0f3a",transparent:!0,opacity:.2,depthWrite:!1}),uM=new Zn(1,20).rotateX(-Math.PI/2),Rp=i=>{let t=new Me(uM,hM);return t.scale.setScalar(i),t.position.y=.045,t.renderOrder=1,t},Li=(i,t=!0)=>{let e=new Me(i,gi);return e.castShadow=t,e},yu=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Cp=(i,t,e,n)=>{let s=(t-i+Math.PI*3)%(Math.PI*2)-Math.PI;return i+s*(1-Math.exp(-e*n))},lc=class{constructor(t,e,n="",s){this.type=t,this.name=n,this.g=new dn;let r=lM(t,e,s);this.H=r.H,this.in=new dn;let a=Rp(.36);a.position.y=.04,this.g.add(this.in,a),this.body=Li(r.body),this.la=Li(r.la,!1),this.lb=Li(r.lb,!1),this.tail=Li(r.tail,!1),this.tail.position.set(0,r.tp[0],r.tp[1]),this.in.add(this.body,this.la,this.lb,this.tail),this.t=Math.random()*9,this.yaw=0,this.sp=0}update(t,e,n,s=1.15){this.t+=t;let r=this.g.position,a=e.x-r.x,o=e.z-r.z,l=Math.hypot(a,o);l>9&&r.set(e.x-.8,0,e.z-.5);let c=l>s?Math.min((l-s+.15)*4.5,6.5):0;this.sp=yu(this.sp,c,9,t),l>.02&&this.sp>.05&&(r.x+=a/l*this.sp*t,r.z+=o/l*this.sp*t,this.yaw=Cp(this.yaw,Math.atan2(a,o),10,t)),r.y=yu(r.y,n?n(r.x,r.z):0,14,t),this.g.rotation.y=this.yaw;let h=Math.min(this.sp/3,1),d=this.t*13,u=this.type===3||this.type===4?Math.abs(Math.sin(d*.5))*.16*h:Math.abs(Math.sin(d))*.04*h;if(this.in.position.y=u+(this.type===5?h*(.35+Math.sin(d)*.06):0),this.type===5){let m=.25+Math.sin(this.t*(h>.2?26:2))*(h>.2?.7:.08);this.la.rotation.z=m*.5,this.lb.rotation.z=-m*.5}else this.type===7?(this.la.rotation.x=Math.sin(d)*.35*h,this.lb.rotation.x=-this.la.rotation.x):(this.la.rotation.x=Math.sin(d)*.5*h,this.lb.rotation.x=-Math.sin(d)*.5*h);this.tail.rotation.y=Math.sin(this.t*(h>.2?14:6))*.45;let f=1+Math.sin(this.t*2.4)*.018*(1-h);this.body.scale.set(1,f,1)}dispose(){this.g.removeFromParent();for(let t of[this.body,this.la,this.lb,this.tail])t.geometry.dispose()}},Rr=class{constructor(t,e){this.low=e,this.g=new dn,this.in=new dn,this.g.add(this.in,Rp(.6)),this.t=Math.random()*9,this.yaw=0,this.wantYaw=null,this.sp=0,this.em=null,this.emT=0,this.y=0,this.set(t)}set(t){if(this.P)for(let n of this.in.children.slice())n.removeFromParent(),n.geometry.dispose();let e=this.P=aM(t,this.low);this.look=t,this.H=e.H,this.body=Li(e.body),this.eyes=Li(e.eyes,!1),e.eyes.translate(0,-e.eyeY,0),this.eyes.position.y=e.eyeY,this.aL=Li(e.armL,!1),this.aR=Li(e.armR,t.d>0),this.aL.position.set(-e.ax,e.ay,0),this.aR.position.set(e.ax,e.ay,0),this.fL=Li(e.foot,!1),this.fR=new Me(e.foot,gi),this.fL.position.set(-e.fx,.1,.05),this.fR.position.set(e.fx,.1,.05),this.in.add(this.body,this.eyes,this.aL,this.aR,this.fL,this.fR)}emote(t){this.em=t,this.emT=0}update(t,e=0,n=0){this.t+=t,this.sp=yu(this.sp,e,12,t);let s=Math.min(this.sp/3.2,1),r=this.t*11,a=Math.sin(r),o=this.in,l=Math.abs(a)*.09*s,c=a*.07*s,h=0,d=1+Math.sin(this.t*2.3)*.016*(1-s),u=a*.8*s,f=this.look.d?-.35:-a*.8*s,m=-.12-.06*Math.sin(this.t*2.3),y=-m,g=a,_=-a,x=s;if(this.em){this.emT+=t;let M=this.emT;if(this.em==="wave")f=0,y=2.3+Math.sin(M*13)*.4,c+=Math.sin(M*6)*.05,M>1.7&&(this.em=null);else if(this.em==="jump"){let A=M/.55%1;l+=Math.sin(A*Math.PI)*.75,d*=1+.14*Math.sin(A*Math.PI*2),m=-1.5,y=1.5,M>1.1&&(this.em=null)}else if(this.em==="dance"){let A=M*7;l+=Math.abs(Math.sin(A))*.16,c+=Math.sin(A)*.2,h=Math.sin(A*.5)*.9,m=-1.3-Math.sin(A)*.8,y=1.3-Math.sin(A)*.8,M>3.6&&(this.em=null)}else this.em==="spin"?(h=M*9,l+=Math.sin(Math.min(M/1.4,1)*Math.PI)*.4,m=-1.4,y=1.4,M>1.4&&(this.em=null)):this.em==="sad"&&(d*=.93,c+=Math.sin(M*3)*.06,u=-.2,M>2&&(this.em=null))}l+=n,n>.05&&(m=-1.7,y=1.7),o.position.y=l,o.rotation.set(0,h,c),o.scale.set(2-d,d,2-d),this.aL.rotation.set(u,0,m),this.aR.rotation.set(f,0,y),this.fL.position.y=.1+Math.max(0,g)*.13*x,this.fL.position.z=.05+Math.cos(r)*.13*x,this.fR.position.y=.1+Math.max(0,_)*.13*x,this.fR.position.z=.05-Math.cos(r)*.13*x;let S=this.t*.31%1;this.eyes.scale.y=S>.965?.12:1,this.wantYaw!=null&&(this.yaw=Cp(this.yaw,this.wantYaw,11,t)),this.g.rotation.y=this.yaw}dispose(){this.g.removeFromParent();for(let t of this.in.children)t.geometry.dispose()}};var ln=(i,t,e)=>"#"+new qt(i).lerp(new qt(t),e).getHexString(),Su=23,We=[{id:3,n:3,g:"odd",x:-9.5,z:3.5,r:2.5},{id:4,n:4,g:"odd",x:9.5,z:3.5,r:2.9}],Ip=[[-4.6,8.4],[4.6,8.4],[-11.6,10.4],[11.6,10.4],[-6,14.4],[6,14.4]];function Lp(i){We.length===2&&i.forEach((t,e)=>We.push({id:11+e,n:2,g:t,x:Ip[e][0],z:Ip[e][1],r:1.75}))}function dM(i,t,e){let n=e==="h3"?["#4ee6cf","#ffd34d","#ff8fd0","#8fb0ff","#ff9a5c","#a5f07a"]:["#ff7b6b","#4aa8e8","#ef6fa5","#5fb35a","#ffb13d","#9b7bff"];We.filter(s=>s.n===2).forEach((s,r)=>{let a=n[r%6],o=e==="h3"?"#3b2a80":"#fffbe8";i.add(E.c,a,[s.x,.05,s.z],[0,0,0],[s.r,.1,s.r]).add(E.c,o,[s.x,.07,s.z],[0,0,0],[s.r*.86,.1,s.r*.86]),(e==="h3"?t:i).add(E.tt,a,[s.x,.13,s.z],[Math.PI/2,0,0],[s.r*.6,s.r*.6,.6]);for(let l of[1,-1])(e==="h3"?t:i).add(E.d,a,[s.x+l*.85,.135,s.z],[-Math.PI/2,0,0],.42);for(let l of[1,-1])i.add(E.c,ln(a,"#000000",.2),[s.x+l*.95,.85,s.z-s.r-.1],[0,0,0],[.07,1.7,.07]).add(E.s,"#ffd34d",[s.x+l*.95,1.75,s.z-s.r-.1],[0,0,0],.14);i.add(_e(2.1,.62,.14,.16),a,[s.x,1.38,s.z-s.r-.1])})}var Di=[{x:-8,z:-6.5,r:1.5},{x:8,z:-6.5,r:1.5}],Pp={x:0,z:-15.2};function Dp(i,t){return Math.abs(i)<2&&t<-10.4&&t>-17?t<-13?1.5:Math.ceil((-10.4-t)/.52)*.3:0}var Ds={h3:[[0,1,1.75]],hadar:[[0,1,1.65]]};function Np(i){let t=document.createElement("canvas");t.width=4,t.height=256;let e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,256);i.forEach(([r,a])=>n.addColorStop(r,a)),e.fillStyle=n,e.fillRect(0,0,4,256);let s=new fr(t);return s.colorSpace=nn,s}function fM(i){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=e.createRadialGradient(128,128,4,128,128,128);n.addColorStop(0,"#fff"),n.addColorStop(.3,i[0]),n.addColorStop(1,i[1]),e.fillStyle=n,e.fillRect(0,0,256,256),e.translate(128,128),e.lineCap="round";for(let r=0;r<5;r++){e.rotate(Math.PI*2/5),e.beginPath();for(let a=6;a<128;a+=3){let o=a*.03;e.lineTo(Math.cos(o)*a,Math.sin(o)*a)}e.strokeStyle="rgba(255,255,255,.55)",e.lineWidth=9,e.stroke()}let s=new fr(t);return s.colorSpace=nn,s}function Up(i){let t=new dn,e=new we;e.add(E.t,i.ring,[0,1.75,0],[0,0,0],[1.5,1.7,1.3]);for(let r=0;r<10;r++){let a=r/10*6.283;e.add(i.id==="hadar"?E.s:E.oct,i.gems[r%i.gems.length],[Math.sin(a)*1.5,1.75+Math.cos(a)*1.7,.1],[0,0,a],i.id==="hadar"?.21:[.16,.26,.16])}let n=new Me(e.build(),gi);n.castShadow=!0;let s=new Me(new Zn(1.42,40),new Mn({map:fM(i.swirl),side:Sn}));return s.position.y=1.75,s.scale.y=1.13,t.add(n,s),t.userData.spin=s,t}var Fp={h3:{id:"h3",ring:"#6b56ff",gems:["#5ef2d6","#ff7ac2","#ffd34d"],swirl:["#7df5e3","#5a2bd6"],sky:[[0,"#120a3a"],[.45,"#3b1f86"],[.75,"#b04fb0"],[1,"#ff9e8a"]],fog:"#7a3fa3",hemi:["#cfc4ff","#54308a",1.75],sun:["#ffe3c4",2.3],wall:"#8f7bff",stairs:"#7d69e8"},hadar:{id:"hadar",ring:"#ff9a2e",gems:["#ffd23e","#ff7b2e","#8fd14f"],swirl:["#fff0a0","#ff8a1e"],sky:[[0,"#4fb7f5"],[.55,"#a9e2fb"],[1,"#fff3cf"]],fog:"#cdeefb",hemi:["#ffffff","#9bc76a",1.9],sun:["#fff0cf",2.5],wall:"#ffc46b",stairs:"#f0b873"}};function Op(i,t,e){let n=new bs(t.hemi[0],t.hemi[1],t.hemi[2]),s=new ws(t.sun[0],t.sun[1]);s.position.set(7,14,8),s.castShadow=!0,s.shadow.mapSize.set(1024,1024);let r=s.shadow.camera;r.left=r.bottom=-e,r.right=r.top=e,r.near=1,r.far=44,s.shadow.bias=-.0012,s.shadow.normalBias=.03,i.add(n,s,s.target),i.userData.sun=s}function Bp(i,t,e,n,s){let r=new Zn(s,72,0,Math.PI*2);i.add(r,t,[0,0,0],[-Math.PI/2,0,0]);let a=72,o=[],l=[],c=[[s,0],[s+.35,-.35],[s,-1],[s*.86,-3],[s*.55,-7],[s*.2,-11],[0,-12.5]],h=Pi(5),d=[];for(let f=0;f<a;f++)d.push(.9+h()*.2);c.forEach(([f,m],y)=>{for(let g=0;g<a;g++){let _=g/a*6.2832,x=y>2?d[g*(y+3)%a]:1;o.push(Math.sin(_)*f*x,m*(y>2?d[g*y%a]:1),Math.cos(_)*f*x)}});for(let f=0;f<c.length-1;f++)for(let m=0;m<a;m++){let y=f*a+m,g=f*a+(m+1)%a;l.push(y,y+a,g,g,y+a,g+a)}let u=new Ne;u.setAttribute("position",new oe(o,3)),u.setIndex(l),u.computeVertexNormals(),i.add(u,(f,m)=>m>-1.2?e:ln(n,"#000000",Math.min(-m/26,.45)))}function pM(i,t,e){for(let n=0;n<5;n++)i.add(_e(4,.3,.54,.05),n%2?e:t,[0,.15+n*.3,-10.66-n*.52]);for(let n=1;n<5;n++)i.add(E.b,ln(t,"#000000",.15),[0,n*.3/2,-10.66-n*.52],[0,0,0],[3.9,n*.3,.5]);i.add(_e(4.6,1.5,4.2,.1),t,[0,.749,-15.1]);for(let n of[1,-1]){i.add(E.c,e,[n*2.1,.9,-10.5],[0,0,0],[.13,1.8,.13]).add(E.s,"#ffd34d",[n*2.1,1.9,-10.5],[0,0,0],.2).add(E.c,e,[n*2.1,2.1,-13.1],[0,0,0],[.13,1.6,.13]).add(E.s,"#ffd34d",[n*2.1,3,-13.1],[0,0,0],.2).add(E.c,e,[n*2.1,2.15,-11.8],[.5,0,0],[.07,.07,.07]);let s=Math.hypot(2.6,1.1);i.add(E.c,e,[n*2.1,2.2,-11.8],[-(Math.PI/2-Math.atan2(1.1,2.6)),0,0],[.07,s,.07])}}var zp=(i,t,e,n,s,r=.06,a=1)=>{let o={3:[[-.35,.8,.35,.8],[.35,.8,.35,0],[-.15,0,.35,0],[.35,0,.35,-.8],[-.35,-.8,.35,-.8]],4:[[-.4,.8,-.4,0],[-.4,0,.4,0],[.4,.8,.4,-.8]]}[t];for(let[l,c,h,d]of o){let u=Math.hypot(h-l,d-c);i.add(_e(.22,u+.22,.1,.09),e,[n+(l+h)/2*a,r,s-(c+d)/2*a],[-Math.PI/2,0,-Math.atan2(h-l,d-c)],a)}};function mM(i,t,e,n){let s="#8fd46a",r="#7cc65c",a="#f6dfa4";Bp(i,s,"#6fbb51","#b98552",Su);for(let x=0;x<26;x++){let S=n()*6.3,M=4+n()*17;i.add(E.d,n()<.5?r:"#9bdc76",[Math.sin(S)*M,.006+x*3e-4,Math.cos(S)*M],[-Math.PI/2,0,n()*6],[1.4+n()*2.4,1+n()*1.7,1])}i.add(new Ms(4.2,5.7,60),a,[0,.02,1],[-Math.PI/2,0,0]),i.add(E.b,a,[0,.001,-7.4],[0,0,0],[2.6,.045,6.4]);for(let x of[1,-1])i.add(E.b,a,[x*6.6,.001,2.3],[0,-x*.18,0],[3.4,.042,1.5]);let o=new we;o.add(E.half,"#ff9326",[0,1.7,1],[Math.PI,0,0],[2.25,1.75,2.25]).add(E.c,"#fff1cf",[0,1.69,1],[0,0,0],[2.25,.07,2.25]).add(E.c,"#ffb13d",[0,1.72,1],[0,0,0],[2,.08,2]);for(let x=0;x<9;x++){let S=x/9*6.283;o.add(E.s,"#ffc65c",[Math.sin(S)*1.22,1.74,1+Math.cos(S)*1.22],[0,S,0],[.34,.07,.72])}o.add(E.c,"#ff5d73",[.75,2.9,.7],[0,0,-.28],[.13,3.1,.13]);for(let x=0;x<5;x++)o.add(E.c,"#ffffff",[.75-0+(-1.1+x*.55)*.28,2.9+(-1.1+x*.55),.7],[0,0,-.28],[.137,.2,.137]);o.add(E.c,"#ff5d73",[1.45,4.45,.7],[0,0,-1.3],[.13,.8,.13]);let l=new Me(new we().kit(o,[0,0,.3],[0,0,0],.7).build(),gi);l.castShadow=l.receiveShadow=!0,l.userData.mid=1;for(let x of We.filter(S=>S.n>2)){let S=x.id===3?["#ff9326","#fff1cf","#ffb547"]:["#f2cf1d","#fffbe0","#ffe867"];i.add(E.c,S[0],[x.x,.05,x.z],[0,0,0],[x.r,.1,x.r]).add(E.c,S[1],[x.x,.06,x.z],[0,0,0],[x.r*.93,.1,x.r*.93]);for(let M=0;M<10;M++){let A=M/10*6.283,v=new Pn(1,1,1,8,1,!1,-.27,.54);i.add(v,S[2],[x.x+Math.sin(A)*.18,.075,x.z+Math.cos(A)*.18],[0,A,0],[x.r*.78,.1,x.r*.78])}zp(i,x.id,"#3c7a3a",x.x,x.z,.17,1.15)}for(let x of Di){i.add(E.t,"#3aa7e8",[x.x,.3,x.z],[Math.PI/2,0,0],[x.r,x.r,1.1]).add(E.c,"#2b3a67",[x.x,.28,x.z],[0,0,0],[x.r*.97,.08,x.r*.97]).add(E.d,"#ffffff",[x.x,.33,x.z],[-Math.PI/2,0,0],.5);for(let S=0;S<6;S++){let M=S/6*6.28;i.add(E.c,"#ffffff",[x.x+Math.sin(M)*x.r,.13,x.z+Math.cos(M)*x.r],[0,0,0],[.07,.28,.07])}}let c=(x,S,M,A)=>{let v=new we;v.add(E.tap,"#9a6a3e",[0,.9,0],[0,0,0],[.24,1.9,.24]);let p=["#3f9d4a","#4fb257","#38913f"];[[0,2.6,0,1.25],[.75,2.2,.3,.85],[-.75,2.25,.2,.9],[.1,2.2,.8,.8],[0,3.35,-.05,.8]].forEach(([b,I,C,D],O)=>v.add(E.ico,p[O%3],[b,I,C],[O,O*2,0],D));for(let b=0;b<9;b++){let I=b*2.4,C=1.9+b*7%10/7;v.add(E.sl,A,[Math.sin(I)*1.62*(1-(C-1.9)*.26),C,Math.cos(I)*1.45*(1-(C-1.9)*.26)+.15],[0,0,0],.19)}i.kit(v,[x,0,S],[0,n()*6,0],M)},h=["#ff8c1a","#ffe23b","#ff8c1a","#b8e04a"],d=0;for(let x=-2.25;x<=2.25;x+=.3){let S=Math.PI+x;if(Math.abs(x)<.22)continue;let M=20.6+n()*1.2;c(Math.sin(S)*M,Math.cos(S)*M,1+n()*.35,h[d++%4])}for(let[x,S]of[[-15,-3],[15,-3],[-5.5,-12.5],[5.5,-12.5]])c(x,S,1,h[d++%4]),Ds.hadar.push([x,S,.7]);for(let x=-.9;x<=.9;x+=.16)i.add(E.ico,n()<.5?"#4fb257":"#3f9d4a",[Math.sin(x)*21.6,.25,Math.cos(x)*21.6],[x,x,0],[.9,.6,.8]),i.add(E.sl,h[d++%4],[Math.sin(x)*(21.6-.6),.55,Math.cos(x)*(21.6-.6)],[0,0,0],.14);[[-15.5,-10.5,"#ffe2b8","#ff7d5c"],[15.5,-10.5,"#d9f0ff","#4aa8e8"],[-18,3,"#ffe0ec","#ef6fa5"],[18,3,"#e9f7d2","#5fb35a"]].forEach(([x,S,M,A])=>{let v=new we;v.add(_e(3,2.3,2.6,.18),M,[0,1.15,0]).add(E.k4,A,[0,3,0],[0,Math.PI/4,0],[2.6,1.7,2.4]).add(_e(.8,1.35,.1,.3),ln(A,"#000000",.25),[0,.68,1.31]).add(E.sl,"#ffd34d",[.25,.7,1.4],[0,0,0],.06);for(let p of[1,-1])v.add(E.c,"#ffffff",[p*.95,1.4,1.3],[Math.PI/2,0,0],[.36,.06,.36]).add(E.c,"#8fdcff",[p*.95,1.4,1.32],[Math.PI/2,0,0],[.27,.06,.27]);v.add(E.b,ln(A,"#ffffff",.3),[.9,3.2,-.3],[0,0,0],[.4,1.2,.4]),i.kit(v,[x,0,S],[0,Math.atan2(-x,2-S),0],1.15),Ds.hadar.push([x,S,2.1])});let u=0,f=12.2;i.add(E.b,"#ffffff",[u,.03,f],[0,.3,0],[3.4,.05,2.6]);for(let x=0;x<4;x++)for(let S=0;S<3;S++)if((x+S)%2){let M=-1.27+x*.85,A=-.87+S*.87,v=Math.cos(.3),p=Math.sin(.3);i.add(E.b,"#ff7b7b",[u+M*v+A*p,.045,f-M*p+A*v],[0,.3,0],[.85,.05,.87])}i.add(E.half,"#e8546a",[u-.5,.07,f-.2],[0,0,0],[.55,.4,.38]).add(E.s,"#ffb13d",[u+.6,.25,f+.3],[0,0,0],.2).add(E.s,"#ffe23b",[u+1,.22,f-.1],[0,0,.4],[.24,.17,.17]);for(let[x,S,M]of[[-1,17.6,.3],[1,17.9,-.4]]){i.add(_e(1.1,.6,.8,.05),"#c98b4f",[x,.32,S],[0,M,0]);for(let A=0;A<7;A++)i.add(E.sl,h[A%2],[x-.33+A%4*.22,.66+(A>3?.13:0),S-.16+A%3*.16],[0,0,0],.16);Ds.hadar.push([x,S,.75])}for(let x=0;x<70;x++){let S=n()*6.3,M=6.5+n()*14,A=Math.sin(S)*M,v=Math.cos(S)*M;if(Math.abs(A)<2.4&&v<-8||We.some(b=>Math.hypot(A-b.x,v-b.z)<b.r+.3)||Di.some(b=>Math.hypot(A-b.x,v-b.z)<2))continue;let p=["#ffffff","#ff8fc0","#ffe14a","#b690ff"][x%4];i.add(E.c6,"#4fa64a",[A,.11,v],[0,0,0],[.02,.22,.02]);for(let b=0;b<5;b++){let I=b/5*6.28;i.add(E.sl,p,[A+Math.sin(I)*.09,.24,v+Math.cos(I)*.09],[0,0,0],[.065,.035,.065])}i.add(E.sl,"#ffb13d",[A,.26,v],[0,0,0],.045)}["#ff7b7b","#ffb35c","#ffe56b","#8fdc7a","#74c6ff","#b690ff"].forEach((x,S)=>t.add(new Jn(30-S*1.1,.56,6,60,Math.PI),x,[4,-8,-42]));let m=new we;for(let x=0;x<11;x++){let S=n()*6.3,M=30+n()*16,A=Math.sin(S)*M,v=-Math.abs(Math.cos(S)*M)-4,p=5+n()*9;for(let b=0;b<4;b++)m.add(E.sl,"#ffffff",[A+(b-1.5)*1.7,p+b%2*.7,v],[0,0,0],[1.9,1.15,1.2])}let y=new Me(m.build(),new Mn({vertexColors:!0,transparent:!0,opacity:.93,fog:!1}));e.push(x=>{y.position.x=Math.sin(x*.05)*4});let g=[];for(let x=0;x<14;x++){let S=new Me(E.sl,gM);S.userData.p=x/14,g.push(S)}e.push(x=>{for(let S of g){let M=(S.userData.p+x*.42)%1,A=S.userData.p*44;S.position.set(Math.sin(A)*M*1.15,1.3+Math.sin(M*Math.PI)*1.5-M*.1,1+Math.cos(A)*M*1.15),S.scale.setScalar(.12*(1-M*.5))}});let _=[];for(let x=0;x<7;x++){let S=new dn,M=new Mn({color:["#ff8fc0","#ffe14a","#8fd0ff","#c9a2ff"][x%4],side:Sn}),A=new Me(dc,M),v=new Me(dc,M);v.rotation.y=Math.PI,S.add(A,v),S.userData={a:x*1.7,r:4+x*1.9,w1:A,w2:v},_.push(S)}return e.push(x=>{for(let S of _){let M=S.userData,A=x*.25+M.a;S.position.set(Math.sin(A)*M.r,1.3+Math.sin(x*1.3+M.a)*.5,Math.cos(A*1.3)*M.r+1),S.rotation.y=A;let v=Math.sin(x*14+M.a)*.9;M.w1.rotation.z=v,M.w2.rotation.z=v}}),g.forEach(x=>x.userData.mid=1),[l,y,...g,..._]}var gM=new Ji({color:"#ffb02e",roughness:.2,emissive:"#ff8a00",emissiveIntensity:.35}),dc=new Zn(.16,10);dc.rotateX(-Math.PI/2);dc.translate(.15,0,0);function _M(i,t,e,n){Bp(i,"#6a51c9","#8b6cf0","#5a3a8f",Su);for(let v=0;v<30;v++){let p=n()*6.3,b=3+n()*18;i.add(E.d,n()<.5?"#614ac0":"#7760d8",[Math.sin(p)*b,.006+v*3e-4,Math.cos(p)*b],[-Math.PI/2,0,n()*6],[1.2+n()*2.2,1+n()*1.8,1])}let s=(v,p,b,I)=>i.add(E.c6,I,[v,.03,p],[0,n()*.3,0],[b,.07,b]);for(let v=0;v<30;v++){let p=v/30*6.283;s(Math.sin(p)*5,1+Math.cos(p)*5,.5,v%2?"#a996ff":"#9480f5")}for(let v=0;v<6;v++)s(.5,-5-v*.92,.5,"#a996ff"),s(-.5,-5.4-v*.92,.5,"#9480f5");for(let v of[1,-1])for(let p=0;p<3;p++)s(v*(5.9+p*0+p*.4),2+p*.5,.42,"#a996ff");let r=new we;r.add(E.tap,"#4a358f",[0,.35,1],[0,0,0],[2.5,.7,2.5]).add(E.tap,"#7b62e0",[0,.85,1],[0,0,0],[1.8,.35,1.8]);let a=(v,p,b,I,C,D,O,F=0,B=0)=>{v.add(new Pn(D*.9,D,C*.7,6),(q,V)=>ln(O,"#ffffff",Math.min(Math.max((V-b)/C,0),1)*.45),[p,b+C*.35,I],[F,0,B]);let H=new L(0,C*.35+C*.15,0).applyEuler(new In(F,0,B));v.add(new hi(D*.9,C*.3,6),ln(O,"#ffffff",.5),[p+H.x,b+C*.35+H.y,I+H.z],[F,0,B])};a(r,0,1,1,3.4,.7,"#4ee6cf"),a(r,.8,.9,1.3,1.9,.42,"#ff7ac2",.15,-.35),a(r,-.8,.9,1.2,2.1,.42,"#8fb0ff",.1,.35),a(r,.1,.9,1.9,1.5,.34,"#ffd34d",.45,0);let o=new Me(new we().kit(r,[0,0,.3],[0,0,0],.7).build(),gi);o.castShadow=o.receiveShadow=!0,o.userData.mid=1;let l=new Me(E.tt,new Mn({color:"#9ffcec"})),c=new Me(E.tt,new Mn({color:"#ffb3e0"}));l.scale.set(1,1,.5),c.scale.set(1.25,1.25,.5);for(let v of[l,c])v.position.set(0,2.5,1);e.push(v=>{l.rotation.set(1.3+Math.sin(v*.6)*.25,v*.5,0),c.rotation.set(1.7+Math.cos(v*.5)*.3,-v*.4,.3)});for(let v of We.filter(p=>p.n>2)){let p=v.id===3?"#4ee6cf":"#ff8fd0";i.add(E.c,"#3b2a80",[v.x,.05,v.z],[0,0,0],[v.r,.1,v.r]).add(E.c,"#4c38a0",[v.x,.07,v.z],[0,0,0],[v.r*.86,.1,v.r*.86]),t.add(E.tt,p,[v.x,.13,v.z],[Math.PI/2,0,0],[v.r*.95,v.r*.95,1]);for(let b=0;b<v.id;b++){let I=b/v.id*6.283+Math.PI/v.id;t.add(E.d,p,[v.x+Math.sin(I)*v.r*.66,.125,v.z+Math.cos(I)*v.r*.66],[-Math.PI/2,0,0],.28)}zp(t,v.id,p,v.x,v.z,.14,.9)}for(let v of Di){i.add(E.t,"#ffd34d",[v.x,.28,v.z],[Math.PI/2,0,0],[v.r,v.r,1.1]).add(E.c,"#2a1c66",[v.x,.25,v.z],[0,0,0],[v.r*.97,.08,v.r*.97]),t.add(E.tt,"#ffe89a",[v.x,.31,v.z],[Math.PI/2,0,0],.9).add(E.star,"#ffe89a",[v.x,.31,v.z],[-Math.PI/2,0,0],[.42,.42,.1]);for(let p=0;p<6;p++){let b=p/6*6.28;i.add(E.c,"#8b6cf0",[v.x+Math.sin(b)*v.r,.12,v.z+Math.cos(b)*v.r],[0,0,0],[.08,.26,.08])}}let h=(v,p,b,I)=>{i.add(E.tap,"#e9defc",[v,.7*b,p],[0,0,0],[.2*b,1.4*b,.2*b]).add(E.half,I,[v,1.3*b,p],[0,0,0],[.95*b,.75*b,.95*b]).add(E.c,ln(I,"#ffffff",.6),[v,1.3*b,p],[0,0,0],[.93*b,.05*b,.93*b]);for(let C=0;C<6;C++){let D=C*1.05+.3;t.add(E.sl,"#fff3c4",[v+Math.sin(D)*.62*b,1.78*b,p+Math.cos(D)*.62*b],[0,0,0],.11*b)}t.add(E.sl,"#fff3c4",[v,2.04*b,p],[0,0,0],.15*b)},d=["#ff6fae","#4aa8ff","#ff9a5c","#3ecfb0"],u=0;for(let v=-2.25;v<=2.25;v+=.27){let p=Math.PI+v;if(Math.abs(v)<.2)continue;let b=20.4+n()*1.4,I=Math.sin(p)*b,C=Math.cos(p)*b;if(u%2)h(I,C,1.5+n()*.9,d[u%4]);else{let D=["#4ee6cf","#8fb0ff","#ff7ac2","#ffd34d"][u/2%4|0];a(i,I,-.1,C,2.6+n()*2,.5,D,(n()-.5)*.3,(n()-.5)*.4),a(i,I+.7,-.1,C+.4,1.4,.3,D,.1,-.4),a(i,I-.6,-.1,C+.3,1.7,.32,D,.1,.35)}u++}for(let[v,p]of[[-15,-3],[15,-3],[-5.6,-12.3],[5.6,-12.3]])h(v,p,1.35,d[u++%4]),Ds.h3.push([v,p,.6]);for(let v=-.9;v<=.9;v+=.17)i.add(E.ico,n()<.5?"#8b6cf0":"#5a3fb8",[Math.sin(v)*21.8,.15,Math.cos(v)*21.8],[v*3,v,0],[.8,.5,.6]);[[-15.5,-10.5,"#ff8fd0"],[-18,3,"#ffd34d"],[18,3,"#4ee6cf"]].forEach(([v,p,b])=>{let I=new we;I.add(E.c,"#e8e2ff",[0,.55,0],[0,0,0],[2,1.1,2]).add(E.half,b,[0,1.1,0],[0,0,0],[2,1.8,2]).add(E.t,"#ffffff",[0,1.1,0],[Math.PI/2,0,0],[2,2,1]).add(_e(1,1.4,.3,.45),"#3b2a80",[0,.7,1.95]).add(E.c,"#9aa3b5",[0,3.2,0],[0,0,0],[.04,.8,.04]).add(E.s,"#ff5a7a",[0,3.65,0],[0,0,0],.15);for(let C of[1,-1])I.add(E.s,"#fff3c4",[C*1.15,1.75,1.22],[0,0,0],.34);i.kit(I,[v,0,p],[0,Math.atan2(-v,2-p),0],1.1),Ds.h3.push([v,p,2.3])});{let v=new we;v.add(E.s,"#f4f0ff",[0,2.5,0],[0,0,0],[1,2.4,1]).add(E.k,"#ff5a7a",[0,4.55,0],[0,0,0],[.62,1,.62]).add(E.c,"#4aa8ff",[0,3.1,.75],[Math.PI/2,0,0],[.36,.4,.36]).add(E.t,"#ffd34d",[0,3.1,.95],[0,0,0],[.38,.38,.5]);for(let p=0;p<4;p++){let b=p/4*6.283+.78;v.add(E.s,"#ff5a7a",[Math.sin(b)*1,.85,Math.cos(b)*1],[0,b,0],[.1,.95,.42])}i.kit(v,[15.5,0,-10.5],[0,-.6,0],1.25),Ds.h3.push([15.5,-10.5,1.8])}let f=new we;f.add(E.s,(v,p)=>["#ff9d7a","#ffb98a","#ff8a80","#ffc79a"][Math.abs(Math.floor(p*1.3+Math.sin(v)*.2))%4],[0,0,0],[0,0,.3],5.6).add(new Ms(7,10,70),"#ffd9b0",[0,0,0],[-1.25,.25,0]).add(new Ms(10.3,11,70),"#ffb3d6",[0,0,0],[-1.25,.25,0]);let m=new Me(f.build(),new Ji({vertexColors:!0,side:Sn,roughness:1,fog:!1}));m.position.set(-17,13,-46);let y=[];for(let v=0;v<420;v++){let p=n()*6.3,b=n()*1.3,I=80;y.push(Math.sin(p)*Math.cos(b)*I,Math.sin(b)*I-6,Math.cos(p)*Math.cos(b)*I)}let g=new Ne;g.setAttribute("position",new oe(y,3));let _=new dr(g,new xs({color:"#fff6df",size:2.6,sizeAttenuation:!1,fog:!1}));e.push(v=>{_.rotation.y=v*.006});let x=[];for(let v=0;v<6;v++){let p=new we,b=1+n()*1.3;p.add(E.ico,"#5a3fb8",[0,-.6,0],[0,0,0],[1.5*b,1.1*b,1.3*b]).add(E.c,"#8b6cf0",[0,0,0],[0,0,0],[1.45*b,.35,1.3*b]),a(p,0,.1,0,1.3*b,.25*b,["#4ee6cf","#ff7ac2","#ffd34d"][v%3]);let I=new Me(p.build(),gi),C=Math.PI+(v-2.5)*.42;I.position.set(Math.sin(C)*(31+n()*6),2+n()*6,Math.cos(C)*(31+n()*6));let D=I.position.y;e.push(O=>{I.position.y=D+Math.sin(O*.5+v*2)*.6,I.rotation.y=O*.06+v}),x.push(I)}let S=new Ne,M=new Float32Array(180);for(let v=0;v<60;v++){let p=n()*6.3,b=n()*20;M[v*3]=Math.sin(p)*b,M[v*3+1]=.4+n()*3.4,M[v*3+2]=Math.cos(p)*b}S.setAttribute("position",new je(M,3));let A=new dr(S,new xs({color:"#b8fff0",size:.11,transparent:!0,opacity:.9}));return e.push(v=>{A.position.y=Math.sin(v*.7)*.35,A.rotation.y=v*.02}),l.userData.mid=c.userData.mid=1,[o,l,c,m,_,A,...x]}function kp(i){let t=Fp[i],e=new $i;e.background=Np(t.sky),e.fog=new Kr(t.fog,34,80),Op(e,t,15);let n=new we,s=new we,r=[],a=Pi(i==="h3"?11:7),o=(i==="h3"?_M:mM)(n,s,r,a);pM(n,t.stairs,ln(t.stairs,"#ffffff",.35)),dM(n,s,i);let l=new Me(n.build(),gi);l.receiveShadow=!0,l.castShadow=!0;let c=new Me(s.build(),vu);e.add(l,c,...o);let h=Up(t);h.position.set(Pp.x,1.5,Pp.z-.6),e.add(h),r.push(f=>{h.userData.spin.rotation.z=-f*1.1});let d=Ds[i],u=o.filter(f=>f.userData.mid);return{scene:e,update:f=>{for(let m of r)m(f)},mid(f){for(let m of u)m.visible=f},fix(f){for(let[g,_,x]of d){let S=f.x-g,M=f.z-_,A=Math.hypot(S,M),v=x+.45;if(A<v){let p=v/(A||.01);f.x=g+S*p,f.z=_+M*p}}f.z<-10.2&&Math.abs(f.x)<2.6&&(Math.abs(f.x)>1.75&&(f.x=Math.sign(f.x)*(Math.abs(f.x)<2.1?1.75:2.65)),f.z<-15.3&&(f.z=-15.3));let m=Math.hypot(f.x,f.z),y=Su-3.2;return m>y&&(f.x*=y/m,f.z*=y/m),f}}}var Ir={wall:["#8f7bff","#ffb38a","#8fd6c0","#8fc4ff","#ff9fc6","#ffe08a","#b9a3ff","#c9d3e0"],floor:["#e0b17c","#c98d5c","#f1e6d6","#9fb7d9","#d9a5c9","#a9cf9a"],items:["בלונים","דגל","אוהל","כדורסל","פסל כוכב","צמח"]};function bu(i,t){let e=Fp[i],n=new $i;n.background=Np(e.sky),n.fog=null,Op(n,e,9);let s=new we,r=new we,a=Ir.wall[t.w]||e.wall,o=Ir.floor[t.f]||"#e0b17c",l=ln(a,"#000000",.12),c=ln(a,"#ffffff",.65),h=x=>t.i>>x&1;s.add(_e(6.4,.5,5.4,.08),ln(o,"#000000",.25),[0,-.27,0]);for(let x=0;x<8;x++)s.add(E.b,x%2?o:ln(o,"#ffffff",.12),[-2.8+x*.8,-.01,0],[0,0,0],[.78,.05,5.36]);s.add(_e(6.4,3.9,.3,.08),a,[0,1.9,-2.7]).add(E.b,c,[0,.16,-2.52],[0,0,0],[6.3,.3,.06]),s.add(_e(5.4,3.9,.3,.08),l,[-3.2,1.9,0],[0,Math.PI/2,0]).add(E.b,c,[-3.02,.16,0],[0,0,0],[.06,.3,5.3]),s.add(_e(1.7,1.5,.16,.3),"#ffffff",[1.5,2.3,-2.55]),r.add(_e(1.42,1.22,.04,.22),i==="h3"?"#4a2aa0":"#9fdcff",[1.5,2.3,-2.45]),i==="h3"?r.add(E.s,"#ffb08a",[1.25,2.5,-2.43],[0,0,0],[.26,.26,.02]).add(E.sl,"#fff",[1.8,2.55,-2.42],[0,0,0],.035).add(E.sl,"#fff",[1.95,2.1,-2.42],[0,0,0],.03):r.add(E.s,"#ffe14a",[1.2,2.55,-2.43],[0,0,0],[.2,.2,.02]).add(E.s,"#7ccf5c",[1.55,1.85,-2.43],[0,0,0],[.6,.16,.02]),s.add(E.b,"#ffffff",[1.5,2.3,-2.42],[0,0,0],[.06,1.3,.05]).add(E.b,"#ffffff",[1.5,2.3,-2.42],[0,0,0],[1.5,.06,.05]);let d=i==="h3"?"#4bc8c0":"#ff9a3d";s.add(_e(1.7,.45,2.6,.1),"#fff6e6",[-2.1,.3,-1.2]).add(_e(1.66,.34,1.75,.16),d,[-2.1,.6,-.75]).add(_e(1.2,.3,.6,.14),"#ffffff",[-2.1,.68,-2.05]).add(_e(1.8,1.3,.2,.3),ln(d,"#000000",.15),[-2.1,.65,-2.5]),s.add(_e(1.5,.1,.4,.03),"#fff6e6",[-.35,2.45,-2.4]),["#ff6b6b","#ffcf4a","#4aa8ff","#5fbf6a","#c77dff"].forEach((x,S)=>s.add(_e(.13,.5-S%3*.06,.3,.02),x,[-.85+S*.155,2.74-S%3*.03,-2.4])),s.add(E.s,"#ffb13d",[.15,2.66,-2.38],[0,0,0],.17),s.add(E.c,"#ffffff",[2.7,.03,-2.1],[0,0,0],[.28,.06,.28]).add(E.c,"#ffffff",[2.7,.8,-2.1],[0,0,0],[.04,1.6,.04]),r.add(E.tap,"#ffeeb0",[2.7,1.75,-2.1],[0,0,0],[.38,.5,.38]);let u=i==="h3"?["#4b3aa8","#7f6af0","#5ef2d6"]:["#ff9326","#fff1cf","#ffb547"];if([1.45,1.25,.95].forEach((x,S)=>s.add(E.c,u[S],[.3,.03+S*.012,.55],[0,0,0],[x,.03,x])),h(0)&&[["#ff6b8a",0,0],["#ffd34d",.3,.25],["#5ec8ff",-.25,.35]].forEach(([x,S,M])=>{s.add(E.c,"#ffffff",[-2.9+.35+S*.5,1.9+M*.4,.9],[0,0,S*.3],[.008,1.4,.008]).add(E.s,x,[-2.55+S,2.9+M*.6,.9],[0,0,0],[.26,.31,.26])}),h(1)){s.add(E.b,"#ffffff",[-3.01,3.2,1.1],[0,0,0],[.02,.02,2.6]);for(let x=0;x<6;x++)s.add(E.k4,["#ff6b6b","#ffd34d","#4aa8ff","#5fbf6a"][x%4],[-2.99,3,0+x*.44],[Math.PI,0,0],[.02,.4,.2])}if(h(2)&&s.add(new hi(.95,1.7,6,1,!0),(x,S,M)=>"#fff3da",[-2.1,.85,1.55],[0,.5,0]).add(new hi(.97,1.72,6,1,!0,0,1.05),"#ff8f6b",[-2.1,.86,1.55],[0,.55,0]).add(E.c,"#b07a4f",[-2.1,1.8,1.55],[0,0,0],[.03,.5,.03]),h(3)&&s.add(_e(.95,.7,.06,.06),"#ffffff",[.2,3.35,-2.5]).add(E.t,"#ff6a2b",[.2,3.1,-2.2],[Math.PI/2,0,0],[.25,.25,.5]).add(E.s,"#ff8a3c",[1.35,.24,-1.7],[0,0,0],.24).add(E.t,"#3a2a2a",[1.35,.24,-1.7],[.4,.6,0],[.236,.236,.1]),h(4)&&s.add(_e(.6,.5,.6,.06),"#ffffff",[.5,.25,-2.1]).add(E.star,"#ffcf3d",[.5,.98,-2.1],[0,.2,0],.45),h(5)){s.add(E.tap,"#e07a4f",[1.95,.28,-2.15],[Math.PI,0,0],[.3,.55,.3]);for(let x=0;x<7;x++){let S=x*.9;s.add(E.s,x%2?"#3fa552":"#57bf63",[1.95+Math.sin(S)*.22,.95+x%3*.14,-2.15+Math.cos(S)*.18],[Math.cos(S)*.5,0,-Math.sin(S)*.6],[.1,.42,.05])}}let f=e.stairs,m=ln(f,"#ffffff",.35);for(let x=0;x<7;x++)s.add(_e(.62,.3+0,2.2,.05),x%2?f:m,[3.5+x*.6,-.18-x*.36,.9]).add(E.b,ln(f,"#000000",.2),[3.5+x*.6,-.6-x*.36,.9],[0,0,0],[.58,.7,2.1]);s.add(_e(3.2,.5,3.4,.1),f,[8.9,-2.95,.9]);for(let x of[-.25,2.05])for(let S=0;S<4;S++)s.add(E.c,m,[3.4+S*1.35,.35-S*.81,x],[0,0,0],[.05,1,.05]).add(E.sl,"#ffd34d",[3.4+S*1.35,.9-S*.81,x],[0,0,0],.1);let y=new Me(s.build(),gi);y.castShadow=y.receiveShadow=!0;let g=new Me(r.build(),vu),_=Up(e);return _.position.set(9.6,-2.75,.9),_.rotation.y=-.95,n.add(y,g,_),{scene:n,update:x=>{_.userData.spin.rotation.z=-x*1.1,_.userData.spin.scale.x=1+Math.sin(x*2)*.02},dispose(){y.geometry.dispose(),g.geometry.dispose()}}}function Gp(i,t){if(i<3.2)return .02;let e=Math.min(Math.floor((i-3.2)/.6),7);return e>=7?-2.7:-.03-e*.36}var Vp="10.12.2",fc={},Hp=i=>fc[i]??(fc[i]=new Promise((t,e)=>{let n=document.createElement("script");n.src=i,n.onload=t,n.onerror=()=>{delete fc[i],n.remove(),e(new Error("script"))},document.head.append(n)})),Wp=(i,t)=>Promise.race([i,new Promise((e,n)=>setTimeout(()=>n(new Error("timeout")),t))]),wu;async function xM(i,t){await Wp((async()=>{await Hp("../lib/firebase-app-compat.js?"+Vp),await Hp("../lib/firebase-database-compat.js?"+Vp)})(),12e3),wu??(wu=firebase.initializeApp(i,"memad"));let e=wu.database(),n=r=>e.ref(t+"/"+r),s=()=>{};return{set:(r,a)=>n(r).set(a),update:(r,a)=>n(r).update(a),remove:r=>n(r).remove().catch(s),once:r=>n(r).once("value").then(a=>a.val()),child(r,a,o,l){let c=n(r),h=f=>a(f.key,f.val()),d=f=>o(f.key,f.val()),u=f=>l(f.key);return c.on("child_added",h),c.on("child_changed",d),c.on("child_removed",u),()=>{c.off("child_added",h),c.off("child_changed",d),c.off("child_removed",u)}},val(r,a){let o=n(r),l=c=>a(c.val());return o.on("value",l),()=>o.off("value",l)},disc:(r,a)=>{try{n(r).onDisconnect().set(a===void 0?null:a)}catch{}},undisc:r=>{try{n(r).onDisconnect().cancel()}catch{}},conn(r){let a=e.ref(".info/connected"),o=l=>r(!!l.val());return a.on("value",o),()=>a.off("value",o)}}}function vM(i){let t="memad-net",e=()=>{try{return JSON.parse(localStorage.getItem(t)||"{}")}catch{return{}}},n=new Set,s=(c,h)=>h.split("/").reduce((d,u)=>d&&d[u],c),r=c=>i+"/"+c,a=()=>{let c=e();n.forEach(h=>h(c))};addEventListener("storage",c=>{c.key===t&&a()});let o=(c,h)=>{let d=e(),u=r(c).split("/"),f=d,m=[];for(let g of u.slice(0,-1))m.push([f,g]),f=f[g]=f[g]&&typeof f[g]=="object"?f[g]:{};let y=u.at(-1);h==null?delete f[y]:f[y]=h;for(let[g,_]of m.reverse())Object.keys(g[_]).length||delete g[_];localStorage.setItem(t,JSON.stringify(d)),setTimeout(a)},l={};return addEventListener("pagehide",()=>{for(let c in l)o(c,l[c])}),{set:async(c,h)=>o(c,h),update:async(c,h)=>{for(let d in h)o(c+"/"+d,h[d])},remove:async c=>o(c,null),once:async c=>s(e(),r(c))??null,child(c,h,d,u){let f={},m=y=>{let g=s(y,r(c))||{};for(let _ in f)_ in g||u(_);for(let _ in g){let x=JSON.stringify(g[_]);_ in f?f[_]!==x&&d(_,g[_]):h(_,g[_])}f=Object.fromEntries(Object.entries(g).map(([_,x])=>[_,JSON.stringify(x)]))};return n.add(m),m(e()),()=>n.delete(m)},val(c,h){let d,u=f=>{let m=s(f,r(c))??null,y=JSON.stringify(m);y!==d&&(d=y,h(m))};return n.add(u),u(e()),()=>n.delete(u)},disc(c,h){l[c]=h===void 0?null:h},undisc(c){delete l[c]},conn(c){c(!0)}}}async function Xp(i,t,e){let n="worlds/"+t,s=e?vM(n):await xM(i,n);return await Wp(s.once("players"),9e3),s}var Ba=i=>/permission[_ ]denied/i.test(i&&i.code+" "+i.message||"");var ti={0:["👋","היי!",[0,1,2]],1:["😊","מה שלומך?",[27,28,13]],2:["🤝","שנהיה חברים?",[20,26,23]],3:["🎉","איזה כיף שבאת!",[24,26]],4:["🏠","אני בדרך הביתה, ביי!",[5]],5:["🌟","ביי, נתראה!",[5]],10:["🎨","מה הצבע האהוב עליך?",[40,41,42,43,44,45]],11:["🐾","יש לך חיה בבית?",[50,51,52,53,21]],12:["😋","מה הכי טעים?",[60,61,62,63,64]],13:["🎒","איך היה היום?",[29,28,65]],14:["🎮","משחקים משהו?",[20,23,37]],15:["📚","יש שיעורי בית?",[20,21,22]],16:["⚽","מה עושים בהפסקה?",[66,67,68]],17:["🚀","איזה כוח־על הכי שווה?",[70,71,72,73]],20:["👍","כן!",[31,26]],21:["🙅","לא",[26,27]],22:["🤷","אין לי מושג",[30]],23:["⏳","עוד מעט",[26]],24:["🙏","תודה!",[26]],25:["💙","סליחה",[27,26]],26:["💛","בכיף!",[24]],27:["😄","הכול טוב!",[31]],28:["😐","ככה ככה",[74,14]],29:["🥳","היה כיף!",[31]],30:["😂","חחחח",[30]],31:["🤩","וואו!",[24]],32:["😎","איזה עיצוב מגניב!",[24,32]],33:["🥰","איזו חיה חמודה!",[24,33]],34:["🏆","כל הכבוד!",[24]],35:["🏃","בואו אחריי!",[20,23]],36:["🤸","בואו לקפוץ בטרמפולינה!",[20,23]],37:["✋","בואו ל״מ־3 יוצא 1״!",[20,23]],38:["🖐️","בואו ל״מ־4 יוצא 1״!",[20,23]],40:["❤️","אדום",[31]],41:["💙","כחול",[31]],42:["💜","סגול",[31]],43:["💚","ירוק",[31]],44:["🩷","ורוד",[31]],45:["🧡","כתום",[31]],50:["🐶","יש לי כלב",[33,31]],51:["🐱","יש לי חתול",[33,31]],52:["🐹","יש לי חיה קטנה",[33,31]],53:["💭","אין לי, אבל בא לי",[31]],60:["🍕","פיצה",[75]],61:["🍦","גלידה",[75]],62:["🍝","פסטה",[75]],63:["🍉","אבטיח",[75]],64:["🍫","שוקולד",[75]],65:["🥱","קצת משעמם",[14]],66:["⚽","כדור",[75]],67:["🏃","תופסת",[75]],68:["💬","סתם מדברים",[75]],70:["🦅","לעוף",[31,75]],71:["👻","להיות שקוף",[31,75]],72:["⏰","לעצור את הזמן",[31,75]],73:["🐾","לדבר עם חיות",[31,75]],74:["🤗","שולחים לך חיבוק",[24]],75:["✨","גם אצלי!",[31]],80:["✌️","בואו לאבן נייר ומספריים!",[26,20,23]],81:["🔢","בואו לחשבון זריז!",[26,20,23]],82:["🔲","בואו לנקודות וריבועים!",[26,20,23]],83:["🔵","בואו לארבע בשורה!",[26,20,23]],84:["💪","בואו למשיכת חבל!",[26,20,23]],85:["🔍","בואו למצוא את השונה!",[26,20,23]],86:["🎲","בואו לסולמות ומגלשות!",[26,20,23]],87:["🙈","בואו למחבואים!",[26,20,23]],88:["🃏","בואו לזיכרון!",[26,20,23]]},Tu={80:"rps",81:"math",82:"dots",83:"four",84:"tug",85:"find",86:"ladder",87:"hide",88:"mem"},$p={h3:[["שלום",[0,1,3,2,5,4]],["בואו",[35,36,80,81,82,83,84,85,37,38]],["שאלות",[14,10,11,12,13,15,16,17]],["תשובות",[20,21,23,22,24,26,25,27,28]],["כיף",[30,31,32,33,34,74]]],hadar:[["שלום",[0,1,2,5]],["בואו",[35,36,80,86,87,85,83,88,37,38]],["שאלות",[14,10,11,12]],["תשובות",[20,21,24,26]],["כיף",[30,31,33,74]]]},qp={h3:{name:"ממד ה׳3",who:"של כיתה ה׳3",bots:["נובה","פיקסל","קוסמו","זיגי","טופי","ברק"]},hadar:{name:"ממד גן הדר",who:"של גן הדר",voice:!0,bots:["קלמנטינה","לימונצ׳יק","פומלה","תפוזי","אשכול","ליים"]}},yM=["זונה","שרמוט","כוס","זין","חרא","מניאק","מטומט","מפגר","בןזונה","טיז","fuck","shit","bitch","sex","סקס","תחת","הומו","נאצי","היטלר"];function pc(i){i=String(i||"").replace(/[^\u0590-\u05ffA-Za-z׳״'\- ]/g,"").replace(/\s+/g," ").replace(/^[\s-]+|-+\s*$/g,"").trim().slice(0,12);let t=i.toLowerCase().replace(/[^a-zא-ת]/g,"");return yM.some(e=>t===e||e.length>3&&t.includes(e))?"":i}var MM=["זונה","זונות","שרמוט","כוסאמק","כוסעמק","כוסאמא","זיון","זיונ","חרא","מניאק","מטומט","מפגר","אידיוט","דביל","טמבל","סתומ","מכוער","בןזונה","מזדיין","מזדין","שמנה","נאצי","היטלר","התאבד","תתאבד","להתאבד","פורנו","סקס","קקי","fuck","shit","bitch","porn","sex","idiot","stupid"],SM=["זין","הומו","תמות","תמותי","תמותו","טיז","מת","ass","kys"],bM=["כוס אמק","כוס אמא","בן זונה","בת זונה","שונא אותך","שונאת אותך","שונאים אותך","לך תמות","לכי תמותי","סתום ת","סתמי ת","תסתום","תסתמי"],wM={ך:"כ",ם:"מ",ן:"נ",ף:"פ",ץ:"צ"},mc=i=>i.toLowerCase().replace(/[\u0591-\u05c7]/g,"").replace(/[ךםןףץ]/g,t=>wM[t]).replace(/(.)\1{2,}/g,"$1"),TM=MM.map(mc),AM=new Set(SM.filter(i=>i!=="מת").map(mc)),EM=bM.map(mc);function Au(i){let t=String(i||"").replace(/[\u0000-\u001f\u200e\u200f\u202a-\u202e\u2066-\u2069<>]/g," ").replace(/\s+/g," ").trim().slice(0,60);if(!t)return{t:"",why:"empty"};if(/\d(?:[\s\-.\/()]*\d){4,}/.test(t)||/@|https?:|www\.|\.(com|co|net|org|il|me)\b/i.test(t))return{t:"",why:"info"};let e=mc(t),n=e.replace(/[^a-z\u05d0-\u05ea ]/g,""),s=n.split(" ").filter(Boolean),r=s.filter(o=>o.length===1).join(""),a=o=>{for(let l=0;l<3&&l<o.length-1;l++){let c=o.slice(l);if(TM.some(h=>c.startsWith(h))||AM.has(c))return!0;if(!"והבלשכמ".includes(o[l]))break}return!1};return s.some(a)||EM.some(o=>(" "+n).includes(" "+o))||r.length>2&&a(r)?{t:"",why:"bad"}:{t,why:""}}function Eu(i){let t=e=>e.some(n=>i.includes(n));return t(["אבן","נייר","מספרי"])?80:t(["חשבון"])?81:t(["ריבוע","נקודות"])?82:t(["ארבע בשורה","4 בשורה"])?83:t(["חבל"])?84:t(["שונה"])?85:t(["סולמות","מגלש"])?86:t(["מחבוא"])?87:t(["זיכרון","זכרון"])?88:t(["טרמפולינ","לקפוץ"])?36:t(["יוצא"])&&t(["4","ארבע"])?38:t(["יוצא"])?37:t(["בוא","תבוא","לבוא","אחרי","אליי","אלי","איתי"])?35:t(["לשחק","משחק"])?14:null}var gc=["✊","✋","✌️"],Yp=["אבן","נייר","מספריים"];function Ns(i,t,e,n=1900){let s=0;for(;e(s).every(a=>i.mv(s)[a]!=null)&&(s++,!(s>90)););t.seen??(t.seen=0);let r=s>t.seen;return r&&!t.tm&&(t.tm=setTimeout(()=>{t.tm=null,t.seen++,i.draw()},n)),{r:t.seen,rev:r}}var Pr=()=>[0,1],Ru=(i,t)=>{let e=[22,37,52,67],n=[38,44,40,30],s=t?"#9a6bff":"#ffc78f",r=t?"#c9adff":"#ffe3c4",a=t?"#6d3fd6":"#e59a58",o=l=>l<Math.min(i,4);return`<svg viewBox="2 0 106 100" class="fg" aria-hidden="true"><g stroke="${a}" stroke-width="3" stroke-linejoin="round">${i>4?`<rect x="76" y="46" width="14" height="32" rx="7" fill="${s}" transform="rotate(38 83 74)"/>`:""}${e.map((l,c)=>o(c)?`<rect x="${l-7}" y="${52-n[c]}" width="14" height="${n[c]+12}" rx="7" fill="${s}"/>`:`<rect x="${l-7}" y="44" width="14" height="16" rx="7" fill="${s}"/>`).join("")}<rect x="14" y="50" width="62" height="44" rx="18" fill="${s}"/></g>${t?e.map((l,c)=>`<rect x="${l-4}" y="${56-n[c]}" width="8" height="9" rx="4" fill="${r}"/>`).join(""):`<path d="M26 66q18 10 38-2M30 80q14 5 24-2" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round"/>`}</svg>`},Lr=(i,t,e,n=3)=>{let s=[0,0],r=null;for(let a=0;a<t&&r===null;a++){let o=e(i.mv(a),a);o>=0&&(s[o]++,s[o]>=n&&(r=o))}return{s,end:r}},Ni=(i,t,e)=>`<div class="vs"><div class="hand me">${t}</div><div class="hand ot">${e}</div></div>`,Dr=(i,t)=>{let e=0;for(;i.mv(e)[t]!=null;)e++;if(e>0){for(let n=0;n<i.n;n++)if(i.mv(e-1)[n]==null&&!i.left[n])return null}return e},Cu=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],RM=["🍊","🚀","🐶","🌈","🍕","⚽","🦄","🎸","🍉","⭐"],Zp=i=>{let t=Pi(i),e=s=>{for(let r=s.length-1;r>0;r--){let a=Math.floor(t()*(r+1));[s[r],s[a]]=[s[a],s[r]]}return s},n=e(RM.slice()).slice(0,6);return e([...n,...n])},_i=i=>{let t=[];for(let e=0;e<200;e++){let n=i.mv(e),s=Object.keys(n);if(!s.length)break;t.push([+s[0],n[s[0]]])}return t};function Iu(i){for(let t=0;t<6;t++)for(let e=0;e<7;e++){let n=i[t*7+e];if(n!=null)for(let[s,r]of[[1,0],[0,1],[1,1],[1,-1]]){let a=[];for(let o=0;o<4;o++){let l=e+s*o,c=t+r*o;if(l<0||l>6||c<0||c>5||i[c*7+l]!==n)break;a.push(c*7+l)}if(a.length===4)return{p:n,q:a}}}return null}var xn={rps:{name:"אבן נייר ומספריים",icon:"✌️",how:"בוחרים יחד. ראשון ל־3 מנצח.",view(i,t){let{r:e,rev:n}=Ns(i,t,Pr),s=1-i.me,r=c=>c[0]===c[1]?-1:(c[0]-c[1]+3)%3===1?0:1,{s:a,end:o}=Lr(i,e+(n?1:0),r);if(n){let c=i.mv(e),h=r(c);return{score:a,html:Ni(i,gc[c[i.me]],gc[c[s]]),msg:h<0?"תיקו, עוד פעם!":h===i.me?`${Yp[c[i.me]]} מנצח! נקודה לך`:`נקודה ל${i.names[s]}`,pop:h===i.me}}if(o!==null)return{score:a,over:o,html:""};let l=i.mv(e)[i.me];return{score:a,key:e,msg:l==null?"מה בוחרים?":`מחכים ל${i.names[s]}…`,html:l==null?`<div class="row3">${gc.map((c,h)=>`<button class="tok" data-v="${h}"><b>${c}</b><span>${Yp[h]}</span></button>`).join("")}</div>`:Ni(i,gc[l],'<i class="dots"></i>')}},bot:(i,t)=>{let e=Dr(i,t);return e==null?null:[e,Math.random()*3|0]}},ttt:{name:"איקס עיגול",icon:"❌",how:"שלושה ברצף מנצחים.",view(i){let t=Array(9).fill(null),e=_i(i);e.forEach(([a,o])=>t[o]??(t[o]=a));let n=(i.g+e.length)%2,s=Cu.find(a=>t[a[0]]!=null&&a.every(o=>t[o]===t[a[0]])),r=t.every(a=>a!=null);return{key:e.length,turn:s||r?null:n,over:s?t[s[0]]:r?-1:void 0,msg:n===i.me?"התור שלך":`התור של ${i.names[n]}`,html:`<div class="ttt">${t.map((a,o)=>`<button ${a==null&&n===i.me&&!s?`data-v="${o}"`:"disabled"} class="${s&&s.includes(o)?"win":""}">${a==null?"":a===0?'<i class="x"></i>':'<i class="o"></i>'}</button>`).join("")}</div>`}},bot(i,t){let e=_i(i),n=Array(9).fill(null);if(e.forEach(([r,a])=>n[a]=r),(i.g+e.length)%2!==t)return null;let s=n.map((r,a)=>r==null?a:-1).filter(r=>r>=0);if(!s.length||Cu.some(r=>n[r[0]]!=null&&r.every(a=>n[a]===n[r[0]])))return null;for(let r of[t,1-t])if(Math.random()<.75)for(let a of s){n[a]=r;let o=Cu.some(l=>l.every(c=>n[c]===r));if(n[a]=null,o)return[e.length,a]}return[e.length,s[Math.random()*s.length|0]]}},mem:{name:"זיכרון",icon:"🃏",how:"מצאתם זוג? עוד תור!",view(i,t){let e=Zp(i.seed),n=_i(i),s=Array(12).fill(null),r=i.g%2,a=[],o=[0,0],l=null;for(let[,h]of n)a.push(h),l=null,a.length===2&&(e[a[0]]===e[a[1]]&&a[0]!==a[1]?(s[a[0]]=s[a[1]]=r,o[r]++):(l=a,r=1-r),a=[]);l&&t.hid!==n.length?(t.w!==n.length&&(t.w=n.length,setTimeout(()=>{t.hid=n.length,i.draw()},1300)),a=l):l=null;let c=o[0]+o[1]===6;return{score:o,key:n.length,turn:c?null:r,over:c?o[0]===o[1]?-1:o[0]>o[1]?0:1:void 0,msg:r===i.me?"התור שלך, הופכים שני קלפים":`התור של ${i.names[r]}`,html:`<div class="mem">${e.map((h,d)=>{let u=s[d]!=null||a.includes(d);return`<button class="${u?"up":""} ${s[d]!=null?"got"+(s[d]===i.me?" mine":""):""}" ${!u&&!l&&r===i.me?`data-v="${d}"`:"disabled"}><span>${u?h:""}</span></button>`}).join("")}</div>`}},bot(i,t,e){let n=Zp(i.seed),s=_i(i),r=new Set,a=i.g%2,o=[];for(let[,c]of s)o.push(c),o.length===2&&(n[o[0]]===n[o[1]]?(r.add(o[0]),r.add(o[1])):a=1-a,o=[]);if(a!==t||r.size===12)return null;let l=n.map((c,h)=>h).filter(c=>!r.has(c)&&!o.includes(c));if(o.length&&Math.random()<.35){let c=l.find(h=>n[h]===n[o[0]]);if(c!=null)return[s.length,c]}return[s.length,l[Math.random()*l.length|0]]}},fast:{name:"מי יותר זריז",icon:"⚡",how:"לוחצים ברגע שהכוכב מופיע.",view(i,t){let{r:e,rev:n}=Ns(i,t,Pr,2100),s=1-i.me,r=h=>h[0]===h[1]?-1:h[0]<h[1]?0:1,{s:a,end:o}=Lr(i,e+(n?1:0),r),l=h=>h>=5e3?"🙈":(h/1e3).toFixed(2);if(n){let h=i.mv(e),d=r(h);return{score:a,html:Ni(i,`<em>${l(h[i.me])}</em>`,`<em>${l(h[s])}</em>`),msg:d<0?"תיקו!":d===i.me?"הכי זריז! נקודה לך":`נקודה ל${i.names[s]}`,pop:d===i.me}}if(o!==null)return{score:a,over:o,html:""};let c=i.mv(e)[i.me];if(c!=null)return{score:a,msg:c>=5e3?"מוקדם מדי! ננסה בסיבוב הבא":`מחכים ל${i.names[s]}…`,html:Ni(i,`<em>${l(c)}</em>`,'<i class="dots"></i>')};if(t.r!==e){t.r=e,t.on=0,clearTimeout(t.a),clearTimeout(t.z);let h=1600+Pi(i.seed+e*77)()*3200;t.a=setTimeout(()=>{t.on=performance.now(),i.draw(),t.z=setTimeout(()=>{i.mv(e)[i.me]==null&&i.send(e,4999)},4e3)},h)}return{score:a,msg:t.on?"עכשיו!":"מחכים לכוכב…",html:`<button class="fast ${t.on?"on":""}" data-fast>${t.on?"⭐":"✋"}</button>`,fast:()=>i.send(e,t.on?Math.min(Math.round(performance.now()-t.on),4998):5e3)}},bot:(i,t)=>{let e=Dr(i,t);return e==null?null:[e,380+Math.random()*520|0,3200]}},four:{name:"ארבע בשורה",icon:"🔵",how:"ארבעה ברצף מנצחים.",view(i){let t=Array(42).fill(null),e=_i(i),n=null;for(let[o,l]of e)for(let c=5;c>=0;c--)if(t[c*7+l]==null){t[c*7+l]=o,n=c*7+l;break}let s=(i.g+e.length)%2,r=Iu(t),a=e.length>=42;return{key:e.length,turn:r||a?null:s,over:r?r.p:a?-1:void 0,msg:s===i.me?"התור שלך, בוחרים טור":`התור של ${i.names[s]}`,html:`<div class="c4">${t.map((o,l)=>`<button ${!r&&s===i.me&&t[l%7]==null?`data-v="${l%7}"`:"disabled"} class="${o==null?"":o===0?"a":"b"} ${l===n?"new":""} ${r&&r.q.includes(l)?"win":""}"></button>`).join("")}</div>`}},bot(i,t){let e=_i(i);if((i.g+e.length)%2!==t||e.length>=42)return null;let n=Array(42).fill(null),s=(a,o)=>{for(let l=5;l>=0;l--)if(n[l*7+a]==null)return n[l*7+a]=o,l*7+a;return-1};if(e.forEach(([a,o])=>s(o,a)),Iu(n))return null;let r=[0,1,2,3,4,5,6].filter(a=>n[a]==null);for(let a of[t,1-t])for(let o of r){let l=s(o,a),c=Iu(n);if(n[l]=null,c&&Math.random()<.85)return[e.length,o]}return r.sort((a,o)=>Math.abs(a-3)-Math.abs(o-3)+(Math.random()-.5)*4),[e.length,r[0]]}},pair:{name:"זוג או פרט",icon:"🖐️",how:"מראים אצבעות וסופרים יחד.",view(i,t){let{r:e,rev:n}=Ns(i,t,Pr,2600),s=1-i.me,r=i.g%2,a=f=>(f[0]+f[1])%2===0?r:1-r,{s:o,end:l}=Lr(i,e+(n?1:0),a),c=[0,1,2,3,4,5].map(f=>Ru(f)),h=i.me===r?"זוג":"פרט",d=f=>`${c[f]}<u>${f}</u>`;if(n){let f=i.mv(e),m=a(f),y=f[0]+f[1];return{score:o,html:Ni(i,d(f[i.me]),d(f[s])),msg:`${f[i.me]} ועוד ${f[s]} הם ${y}, ${y%2?"פרט":"זוג"}! ${m===i.me?"נקודה לך":`נקודה ל${i.names[s]}`}`,pop:m===i.me}}if(l!==null)return{score:o,over:l,html:""};let u=i.mv(e)[i.me];return{score:o,key:e,msg:u==null?`יש לך ${h}. כמה אצבעות?`:`מחכים ל${i.names[s]}…`,html:u==null?`<div class="row5">${[1,2,3,4,5].map(f=>`<button class="tok" data-v="${f}"><b>${c[f]}</b><span>${f}</span></button>`).join("")}</div>`:Ni(i,d(u),'<i class="dots"></i>')}},bot:(i,t)=>{let e=Dr(i,t);return e==null?null:[e,1+Math.random()*5|0]}},odd:{name:"יוצא 1",icon:"✋",group:1,how:"כף או גב? מי שלבד – יוצא.",calc(i,t){let e=[...Array(i.n).keys()],n=[];for(let s=0;s<t;s++){let r=i.mv(s),a=e.filter(h=>r[h]!=null||!i.left[h]),o=a.filter(h=>r[h]===0),l=a.filter(h=>r[h]===1),c=null;if(e=a,e.length>2&&(o.length===1?c=o[0]:l.length===1&&(c=l[0])),c!=null&&(e=e.filter(h=>h!==c)),n.push({out:c,pl:a,m:r}),e.length<=2)break}return{al:e,log:n}},view(i,t){let e=d=>{let{al:u}=this.calc(i,d);return u.length<=2?[-1]:u.filter(f=>i.mv(d)[f]!=null||!i.left[f])},{r:n,rev:s}=Ns(i,t,e,2500),r=[Ru(5),Ru(5,1)],a=["כף","גב"],o=this.calc(i,n),l=(d,u,f)=>`<div class="crew">${d.map(m=>`<div class="${m===f?"out":""} ${m===i.me?"self":""}"><img src="${i.faces[m]}" alt=""><b>${u&&u[m]!=null?r[u[m]]:u?"":'<i class="dots"></i>'}</b><span>${i.names[m]}</span></div>`).join("")}</div>`;if(s){let d=this.calc(i,n+1).log.at(-1);return{html:l(d.pl,d.m,d.out),msg:d.out==null?"אף אחד לא לבד, עוד פעם!":d.out===i.me?`מ־${d.pl.length} יצא 1, וזה הפעם התור שלך לצאת`:`מ־${d.pl.length} יוצא 1: ${i.names[d.out]} בחוץ!`}}if(o.al.length<=2)return{over:o.al,html:l(o.al,{})};let c=i.mv(n)[i.me],h=o.al.includes(i.me);return{key:n,msg:h?c==null?`מ־${o.al.length} יוצא 1! כף או גב?`:"מחכים לכולם…":`עכשיו מ־${o.al.length} יוצא 1. מי ייצא?`,html:h&&c==null?`<div class="row2">${r.map((d,u)=>`<button class="tok" data-v="${u}"><b>${d}</b><span>${a[u]}</span></button>`).join("")}</div>`:l(o.al,null)}},bot(i,t){let e=0;for(;i.mv(e)[t]!=null;)e++;let{al:n}=this.calc(i,e);return n.length<=2||!n.includes(t)||e>0&&this.calc(i,e-1).al.some(r=>i.mv(e-1)[r]==null&&!i.left[r])?null:[e,Math.random()*2|0,e?3200:900]}}},Jp=[["🐶","🐻"],["🍎","🍅"],["⭐","🌟"],["🍊","🍑"],["🚗","🚕"],["🐱","🦊"],["🌷","🌹"],["😀","😁"],["🐸","🐢"],["🎈","🍓"],["🐰","🐭"],["🌝","🌞"]],Pu=i=>i>=1e4?"✗":(i/1e3).toFixed(1),jp=i=>i[0]>=1e4&&i[1]>=1e4||i[0]===i[1]?-1:i[0]<i[1]?0:1;function Qp(i,t,e,n,s){let{r,rev:a}=Ns(i,t,Pr,2600),o=1-i.me,{s:l,end:c}=Lr(i,r+(a?1:0),jp,e);if(!a&&c!==null)return{score:l,over:c,html:""};let h=n(r);if(a){let u=i.mv(r),f=jp(u);return{score:l,html:Ni(i,`<em>${Pu(u[i.me])}</em>`,`<em>${Pu(u[o])}</em>`),msg:`${h.sol} ${f<0?"אין נקודה הפעם":f===i.me?"נקודה לך!":`נקודה ל${i.names[o]}`}`,pop:f===i.me}}let d=i.mv(r)[i.me];return d!=null?{score:l,msg:d>=1e4?`לא בדיוק. ${h.sol}`:`נכון! מחכים ל${i.names[o]}…`,html:Ni(i,`<em>${Pu(d)}</em>`,'<i class="dots"></i>')}:(t.q!==r&&(t.q=r,t.t=performance.now(),clearTimeout(t.z),t.z=setTimeout(()=>{i.mv(r)[i.me]==null&&i.send(r,10099)},25e3)),{score:l,key:r,msg:h.msg,html:h.html,val:u=>u===h.ok?Math.min(Math.round(performance.now()-t.t),9999):1e4+u})}var CM=(i,t)=>{let e=Pi(i.seed+t*313+7),n=(u,f)=>u+Math.floor(e()*(f-u+1)),s,r,a,o,l="";if(i.kid)o=n(2,7),l=`<div class="cnte">${["🍊","🍋","🐥","🌸","🍓"][n(0,4)].repeat(o)}</div>`,a="כמה יש פה?";else{let u=n(0,2);u===0?(s=n(3,9),r=n(3,9),o=s*r,a=`${s} × ${r}`):u===1?(s=n(12,58),r=n(7,39),o=s+r,a=`${s} + ${r}`):(s=n(31,90),r=n(6,29),o=s-r,a=`${s} − ${r}`)}let c=new Set([o]),h=0;for(;c.size<(i.kid?3:4)&&h++<60;){let u=o+(i.kid?n(-2,2):[1,-1,2,-2,10,-10,3][n(0,6)]);u>0&&c.add(u)}let d=[...c].map(u=>[e(),u]).sort((u,f)=>u[0]-f[0]).map(u=>u[1]);return{ok:o,msg:i.kid?a:`<bdi dir="ltr">${a}</bdi>`,sol:i.kid?`יש ${o}.`:`<bdi dir="ltr">${a} = ${o}</bdi>.`,html:l+`<div class="${i.kid?"row3":"row4"}">${d.map(u=>`<button class="tok num" data-v="${u}"><b>${u}</b></button>`).join("")}</div>`}},IM=(i,t)=>{let e=Pi(i.seed+t*101+3),n=i.kid?9:20,s=Jp[Math.floor(e()*Jp.length)],r=e()<.5,a=Math.floor(e()*n);return{ok:a,msg:"איפה זה ששונה מכולם?",sol:`השונה היה ${s[r?1:0]}.`,html:`<div class="fnd ${i.kid?"k":""}">${Array.from({length:n},(o,l)=>`<button data-v="${l}">${s[l===a===r?1:0]}</button>`).join("")}</div>`}},Kp=(i,t,e)=>(n,s)=>{let r=Dr(n,s);return r==null?null:[r,Math.random()<e?10001:Math.round(i+Math.random()*(t-i)),n.kid?3200:2600]},_c={3:8,6:13,11:16},xc={10:4,15:9,18:12},is=20,tm=i=>{let t=[0,0],e=_i(i),n=null;for(let s=0;s<e.length;s++){let r=e[s][0],a=1+Math.floor(Pi(i.seed+s*977+5)()*6),o=Math.min(is,t[r]+a),l=_c[o]||xc[o]||o;if(t[r]=l,n={s:r,d:a,a:o,b:l},l>=is)break}return{p:t,n:e.length,last:n,t:(i.g+e.length)%2}},Du=Array.from({length:9},(i,t)=>{let e=t/3|0,n=t%3;return[e*3+n,(e+1)*3+n,12+e*4+n,12+e*4+n+1]}),em=i=>{let t={},e=Array(9).fill(null),n=[0,0],s=i.g%2,r=-1;for(let[,a]of _i(i)){if(t[a]!=null)continue;t[a]=s,r=a;let o=0;Du.forEach((l,c)=>{e[c]==null&&l.every(h=>t[h]!=null)&&(e[c]=s,n[s]++,o=1)}),o||(s=1-s)}return{L:t,own:e,s:n,t:s,last:r,n:Object.keys(t).length}},Lu=["🌳","⛺","📦","🪨"];Object.assign(xn,{math:{name:"חשבון זריז",icon:"🔢",how:"מי שעונה נכון ומהר מקבל נקודה.",view:(i,t)=>Qp(i,t,4,e=>CM(i,e)),bot:Kp(2600,7500,.18)},find:{name:"מצאו את השונה",icon:"🔍",how:"לוחצים על מה ששונה מכולם.",view:(i,t)=>Qp(i,t,3,e=>IM(i,e)),bot:Kp(1900,5200,.1)},ladder:{name:"סולמות ומגלשות",icon:"🎲",how:"זורקים קובייה. מי מגיע ראשון לסוף?",view(i){let{p:t,n:e,last:n,t:s}=tm(i),r=t[0]>=is?0:t[1]>=is?1:null,a=[];for(let c=3;c>=0;c--)for(let h=0;h<5;h++)a.push(c*5+(c%2?4-h:h)+1);let o=["","⚀","⚁","⚂","⚃","⚄","⚅"],l=n?`${n.s===i.me?"יצא לך":`ל${i.names[n.s]} יצא`} ${n.d}${n.b>n.a?", ועולים בסולם!":n.b<n.a?", אופס, מגלשה!":""}`:"";return{key:e,turn:r==null?s:null,over:r??void 0,msg:l||(s===i.me?"התור שלך לזרוק":`התור של ${i.names[s]}`),html:`<div class="ldr" dir="ltr">${a.map(c=>`<div class="${_c[c]?"up":xc[c]?"dn":""} ${c===is?"end":""}"><small>${c===is?"🏁":c}</small>${_c[c]?`<s>🪜${_c[c]}</s>`:xc[c]?`<s>🛝${xc[c]}</s>`:""}<span>${[0,1].filter(h=>t[h]===c).map(h=>`<img src="${i.faces[h]}" alt="">`).join("")}</span></div>`).join("")}</div>${r==null?`<button class="btn dice ${s===i.me?"hot":"pale"}" ${s===i.me?'data-v="1"':"disabled"}><b>${n?o[n.d]:"🎲"}</b> ${s===i.me?"לזרוק!":`התור של ${i.names[s]}`}</button>`:""}`}},bot(i,t){let{p:e,n,t:s}=tm(i);return s!==t||e[0]>=is||e[1]>=is?null:[n,1,900]}},dots:{name:"נקודות וריבועים",icon:"🔲",how:"מי שסוגר ריבוע מקבל אותו, ועוד תור.",view(i){let{L:t,own:e,s:n,t:s,last:r,n:a}=em(i),o=a>=24,l=d=>d===0?"var(--hot)":"var(--mint)",c=d=>24+d*84,h=Array.from({length:24},(d,u)=>{let f=u<12,m=f?u/3|0:(u-12)/4|0,y=f?u%3:(u-12)%4,g=c(y),_=c(m),x=f?[g,_,g+84,_]:[g,_,g,_+84],S=t[u]!=null,M=!S&&s===i.me&&!o;return`<line x1="${x[0]}" y1="${x[1]}" x2="${x[2]}" y2="${x[3]}" stroke="${S?l(t[u]):"var(--line)"}" stroke-width="${S?11:7}" stroke-linecap="round" ${u===r?'class="nw"':""}/>${M?`<rect data-v="${u}" role="button" aria-label="קו ${u+1}" x="${f?g+14:g-21}" y="${f?_-21:_+14}" width="${f?56:42}" height="${f?42:56}" fill="transparent"/>`:""}`}).join("");return{score:n,key:_i(i).length,turn:o?null:s,over:o?n[0]>n[1]?0:1:void 0,msg:s===i.me?"התור שלך, מציירים קו":`התור של ${i.names[s]}`,html:`<svg class="dts" viewBox="0 0 300 300">${e.map((d,u)=>d==null?"":`<rect x="${c(u%3)+6}" y="${c(u/3|0)+6}" width="72" height="72" rx="12" fill="${l(d)}" opacity=".3"/><image href="${i.faces[d]}" x="${c(u%3)+14}" y="${c(u/3|0)+14}" width="56" height="56"/>`).join("")}${h}${Array.from({length:16},(d,u)=>`<circle cx="${c(u%4)}" cy="${c(u/4|0)}" r="9" fill="var(--ink)"/>`).join("")}</svg>`}},bot(i,t){let{L:e,own:n,t:s,n:r}=em(i);if(s!==t||r>=24)return null;let a=Array.from({length:24},(d,u)=>u).filter(d=>e[d]==null),o=d=>d.filter(u=>e[u]!=null).length,l=a.find(d=>Du.some(u=>u.includes(d)&&o(u)===3)),c=a.filter(d=>!Du.some(u=>u.includes(d)&&o(u)===2)),h=l!=null&&Math.random()<.85?[l]:c.length?c:a;return[_i(i).length,h[Math.random()*h.length|0]]}},hide:{name:"מחבואים",icon:"🙈",how:"אחד מתחבא ואחד מחפש. אחר כך מתחלפים.",view(i,t){let{r:e,rev:n}=Ns(i,t,Pr,2700),s=1-i.me,r=u=>(u+i.g)%2,a=i.kid?3:4,o=(u,f)=>u[0]===u[1]?1-r(f):-1,{s:l,end:c}=Lr(i,e+(n?1:0),o,2),h=r(e)===i.me;if(n){let u=i.mv(e),f=u[r(e)],m=u[1-r(e)],y=f===m;return{score:l,pop:y&&!h,msg:y?h?`מצאו אותך! נקודה ל${i.names[s]}`:"מצאת! נקודה לך":h?"לא מצאו אותך!":`לא שם! ${i.names[s]} מאחורי ${Lu[f]}`,html:`<div class="row${a}">${Lu.slice(0,a).map((g,_)=>`<div class="tok spot ${_===f?"hit":""}"><b>${_===f?`<img src="${i.faces[r(e)]}" alt="">`:g}</b><span>${_===m?"🔦":"&nbsp;"}</span></div>`).join("")}</div>`}}if(c!==null)return{score:l,over:c,html:""};let d=i.mv(e)[i.me];return{score:l,key:e,msg:d!=null?h?"שקט… מחפשים אותך":`מחכים ל${i.names[s]}…`:h?"איפה להתחבא?":`איפה ${i.names[s]}? מחפשים!`,html:`<div class="row${a}">${Lu.slice(0,a).map((u,f)=>`<button class="tok spot ${d===f?"sel":""}" ${d==null?`data-v="${f}"`:"disabled"}><b>${u}</b></button>`).join("")}</div>`}},bot:(i,t)=>{let e=Dr(i,t);return e==null?null:[e,Math.random()*(i.kid?3:4)|0,e?3200:1200]}},tug:{name:"משיכת חבל",icon:"💪",how:"לוחצים הכי מהר שאפשר, 5 שניות.",view(i,t){let{r:e,rev:n}=Ns(i,t,Pr,2800),s=1-i.me,r=h=>h[0]===h[1]?-1:h[0]>h[1]?0:1,{s:a,end:o}=Lr(i,e+(n?1:0),r,2),l=h=>`<div class="rope" dir="ltr"><img src="${i.faces[s]}" alt=""><div><i style="left:${50+Math.max(-42,Math.min(42,h*4))}%">🚩</i></div><img src="${i.faces[i.me]}" alt=""></div>`;if(n){let h=i.mv(e),d=r(h);return{score:a,pop:d===i.me,html:l(h[i.me]-h[s])+Ni(i,`<em>${h[i.me]}</em>`,`<em>${h[s]}</em>`),msg:d<0?"תיקו! איזה כוח":d===i.me?"החבל אצלך! נקודה":`החבל אצל ${i.names[s]}`}}if(o!==null)return{score:a,over:o,html:""};let c=i.mv(e)[i.me];return c!=null?{score:a,msg:`${c} משיכות! מחכים ל${i.names[s]}…`,html:l(0)}:(t.k!==e&&(t.k=e,t.c=0,t.go=0),{score:a,msg:"לוחצים מהר על הכפתור!",html:l(0)+'<button class="fast tug">💪</button>',bind(h){let d=h.querySelector(".tug"),u=h.querySelector(".msg");t.go&&(d.textContent=t.c),d.onpointerdown=f=>{f.preventDefault(),!(i.mv(e)[i.me]!=null||t.end===e)&&(t.go||(t.go=performance.now(),t.z=setTimeout(()=>{t.end=e,i.send(e,t.c)},5e3)),t.c++,d.textContent=t.c,d.style.transform=`scale(${.94+t.c%2*.05})`,u&&(u.textContent="מושכים!"))}}})},bot:(i,t)=>{let e=Dr(i,t);return e==null?null:[e,(i.kid?14:22)+Math.random()*16|0,5200]}}});var nm={h3:["rps","math","dots","four","tug","find","ttt","hide","pair","fast","mem","ladder"],hadar:["rps","ladder","hide","find","four","mem","math","tug","ttt","fast","pair"]},im={h3:["rps","math","dots","four","tug","find"],hadar:["rps","ladder","hide","find","four","mem"]};var PM=window.MEMAD_FB||{apiKey:"AIzaSyD7sKuUAYOaeJZ2M5Ks--g-6fIpmHuo49Y",authDomain:"nba-quiz-edushow.firebaseapp.com",databaseURL:"https://nba-quiz-edushow-default-rtdb.europe-west1.firebasedatabase.app",projectId:"nba-quiz-edushow",appId:"1:611165713148:web:17052baac7c11c6e789d79"},hn=window.MEMAD_DIM,qu=qp[hn],vm=new URLSearchParams(location.search),LM=vm.get("net")==="local";Lp(im[hn]);var Gt=(i,t=document)=>t.querySelector(i),Gs=(i,t=document)=>[...t.querySelectorAll(i)],Se=Gt("#ui"),ym=Gt("#labels"),yn=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Xe={get(i,t){try{return JSON.parse(localStorage.getItem("memad-"+hn+"-"+i))??t}catch{return t}},set(i,t){try{localStorage.setItem("memad-"+hn+"-"+i,JSON.stringify(t))}catch{}}},Ya=vm.has("practice"),DM=i=>/^\d{6}$/.test(i),Vn=Xe.get("code","");DM(Vn)||(Vn="");location.hash&&history.replaceState(null,"",location.pathname+location.search);var Pc=i=>Xp(PM,hn+"-"+i,LM),dt={name:Xe.get("name",""),look:Cr(Xe.get("look","")),pet:Xe.get("pet",{t:0,c:0,n:"",w:1}),room:Xe.get("room",{w:hn==="h3"?0:5,f:0,i:hn==="h3"?24:33}),friends:Xe.get("friends",[]),snd:Xe.get("snd",1)};Xe.get("look","")||(dt.look=hc());var ei=()=>{Xe.set("name",dt.name),Xe.set("look",cc(dt.look)),Xe.set("pet",dt.pet),Xe.set("room",dt.room),Xe.set("friends",dt.friends.slice(-60)),Xe.set("snd",dt.snd)},ve="u"+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-3),Fi,NM=()=>{try{Fi??(Fi=new(window.AudioContext||window.webkitAudioContext)),Fi.state==="suspended"&&Fi.resume()}catch{}};addEventListener("pointerdown",NM,{passive:!0});function ss(i,t="sine",e=.12,n=.13){!dt.snd||!Fi||i.forEach((s,r)=>{let a=Fi.createOscillator(),o=Fi.createGain(),l=Fi.currentTime+r*.085;a.type=t,a.frequency.setValueAtTime(s,l),o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(e,l+.012),o.gain.exponentialRampToValueAtTime(8e-4,l+n),a.connect(o).connect(Fi.destination),a.start(l),a.stop(l+n+.02)})}var pe={tap:()=>ss([620],"triangle",.07,.07),pop:()=>ss([520,780],"sine",.1),msg:()=>ss([880,1174],"sine",.09),win:()=>ss([523,659,784,1046],"triangle",.13,.22),pt:()=>ss([784,1046],"triangle",.11),lose:()=>ss([440,370],"sine",.07,.2),go:()=>ss([392,523,659,784,1046,1318],"sine",.09,.25),boing:()=>ss([300,520],"sine",.06,.1)};function ni(i){if(!(!dt.snd||!qu.voice||!window.speechSynthesis))try{speechSynthesis.cancel();let t=new SpeechSynthesisUtterance(i.replace(/״/g,"").replace(/מ־/g,"מ "));t.lang="he-IL",t.rate=.92;let e=speechSynthesis.getVoices().find(n=>/^(he|iw)/i.test(n.lang));e&&(t.voice=e),speechSynthesis.speak(t)}catch{}}{let i=!1;try{i=!!document.createElement("canvas").getContext("webgl2")}catch{}if(!i)throw Se.innerHTML='<div class="sheet"><h2>הממד הוא בתלת ממד, והדפדפן הזה לא מצליח להציג אותו</h2><p class="sm">אפשר לנסות דפדפן אחר או מכשיר אחר.</p></div>',new Error("no webgl2")}var yi=new Na({canvas:Gt("#c"),antialias:!0,powerPreference:"high-performance"});yi.toneMapping=yr;yi.toneMappingExposure=1.06;yi.shadowMap.enabled=!0;yi.shadowMap.type=Ts;var vn=new sn(42,1,.1,160),cn=1,ke=1,Mc=Math.min(devicePixelRatio||1,2),Yu=()=>{cn=innerWidth,ke=innerHeight,yi.setPixelRatio(Mc),yi.setSize(cn,ke,!1),vn.aspect=cn/ke,vn.updateProjectionMatrix()};addEventListener("resize",Yu);Yu();var Tt={look:new L(0,1,0),d:9,pitch:.5,yaw:0,ox:0,oy:0,tl:new L(0,1,0),td:9,tp:.5,ty:0,snap:1};function UM(i){let t=Tt.snap?1:1-Math.exp(-4.5*i);Tt.snap=0,Tt.look.lerp(Tt.tl,t),Tt.d+=(Tt.td-Tt.d)*t,Tt.pitch+=(Tt.tp-Tt.pitch)*t,Tt.yaw+=(Tt.ty-Tt.yaw)*t;let e=Gt(".sheet",Se),n=0,s=0;if(e){let a=e.getBoundingClientRect();cn>=820&&cn>ke||ke<=480?n=a.right/2:s=(ke-e.offsetHeight>0?e.offsetHeight:0)/2}Tt.ox+=(n-Tt.ox)*t,Tt.oy+=(s-Tt.oy)*t,vn.setViewOffset(cn,ke,-Tt.ox,Tt.oy,cn,ke);let r=Math.cos(Tt.pitch);vn.position.set(Tt.look.x+Math.sin(Tt.yaw)*r*Tt.d,Tt.look.y+Math.sin(Tt.pitch)*Tt.d,Tt.look.z+Math.cos(Tt.yaw)*r*Tt.d),vn.lookAt(Tt.look)}var Tc=new Na({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Tc.setSize(144,144,!1);Tc.toneMapping=yr;var Ac=new $i,Nu=new sn(26,1,.1,30);Ac.add(new bs("#ffffff","#a99ad6",2.1));{let i=new ws("#fff",2.1);i.position.set(2,4,5),Ac.add(i)}function Mm(i,t,e,n=0){return Ac.add(i),Nu.position.set(Math.sin(n)*e,t+e*.12,Math.cos(n)*e),Nu.lookAt(0,t,0),Tc.render(Ac,Nu),i.removeFromParent(),Tc.domElement}var Uu={};function Br(i){if(Uu[i])return Uu[i];let t=new Rr(Cr(i),1);t.update(.016);let e=Mm(t.g,1,4.1,.22).toDataURL();return t.dispose(),Uu[i]=e}var de="",Oi=null,Bi=null,as=null,ee=null,Un=!1,at=null;var Te=0,ue=null,Ie=null,sm=null,Ou=0,Yt=new Map,zr=new Set,rm=0,Nn=new L;function Bu(i,t){let e=document.createElement("div");return e.className="lb "+i,e.innerHTML=`<b>${yn(t)}</b>`,ym.append(e),e}function zu(i,t,e,n,s=1){Nn.set(t,e,n).project(vn);let r=Nn.z<1&&Math.abs(Nn.x)<1.3&&Math.abs(Nn.y)<1.3;if(i.style.display=r?"":"none",r){let a=(Nn.x+1)/2*cn,o=(1-Nn.y)/2*ke;i.style.transform=`translate(${a.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,-100%) scale(${s.toFixed(2)})`,i.style.zIndex=Math.round((1-Nn.z)*1e5)}}var Os=class{constructor(t,e,n={}){this.id=t,this.bot=n.bot,this.me=n.me,this.r=e,this.mini=new Rr(Cr(e.l),!n.me),this.pos=this.mini.g.position,this.pos.set(e.x||0,0,e.z||0),this.tg=new L(e.tx??e.x??0,0,e.tz??e.z??0),this.sp=0,this.air=0,this.lb=Bu(n.me?"me":"",e.n),this.petSet(e),this.sk=e.s&&e.s.k,this.ek=e.e&&e.e.k,this.seen=performance.now(),Oi.add(this.mini.g)}petSet(t){let e=`${t.pt||0}.${t.pc||0}.${t.pn||""}`;e!==this.pk&&(this.pk=e,this.pet&&(this.pet.dispose(),this.pl?.remove(),this.pet=null),t.pt&&(this.pet=new lc(t.pt,t.pc,t.pn,!this.me),this.pet.g.position.set(this.pos.x-.9,0,this.pos.z-.4),Oi.add(this.pet.g),this.pl=t.pn?Bu("pet",t.pn):null,this.v=void 0))}upd(t){let e=this.r;this.r=t,this.seen=performance.now(),t.l!==e.l&&this.mini.set(Cr(t.l)),t.n!==e.n&&(this.lb.firstChild.textContent=t.n),this.petSet(t),t.tx!=null&&(t.x!==e.x||t.z!==e.z||t.tx!==e.tx||t.tz!==e.tz)&&(this.tg.set(t.tx,0,t.tz),Math.hypot(t.x-this.pos.x,t.z-this.pos.z)>3.5&&this.pos.set(t.x,0,t.z)),t.s&&t.s.k!==this.sk&&(this.sk=t.s.k,Um(this,t.s)),t.e&&t.e.k!==this.ek&&(this.ek=t.e.k,t.e.i&&this.mini.emote(t.e.i)),this.lb.classList.toggle("busy",!!t.b)}bubble(t,e){let n=e?["✏️",e]:ti[t];if(!n)return;this.lb.querySelector("p")?.remove();let s=document.createElement("p");s.textContent=e||n[0]+" "+n[1],this.lb.prepend(s),clearTimeout(this.bt),this.bt=setTimeout(()=>s.remove(),5200)}tick(t){let e=this.tg.x-this.pos.x,n=this.tg.z-this.pos.z,s=Math.hypot(e,n),r=0;if(s>.07){r=Math.min(de==="home"?3.1:4.6,s*5+.6);let l=Math.min(r*t,s);this.pos.x+=e/s*l,this.pos.z+=n/s*l,this.mini.wantYaw=Math.atan2(e,n)}else this.mv&&this.me&&de==="world"&&setTimeout(()=>Or(1),60),this.faceTo!=null&&(this.mini.wantYaw=this.faceTo);this.mv=s>.07,Bi&&de==="world"&&Bi.fix(this.pos),this.me&&s>.07&&(this.stuck=Math.hypot(this.pos.x-(this.lx??0),this.pos.z-(this.lz??0))<.006?(this.stuck||0)+t:0,this.lx=this.pos.x,this.lz=this.pos.z,this.stuck>.35&&(this.tg.copy(this.pos),this.stuck=0,Or(1)));let a=de==="world"?Dp:Gp;this.pos.y+=(a(this.pos.x,this.pos.z)-this.pos.y)*(1-Math.exp(-16*t));let o=0;if(de==="world")if(Di.find(c=>Math.hypot(this.pos.x-c.x,this.pos.z-c.z)<c.r)){this.tt=(this.tt||0)+t;let c=Math.abs(Math.sin(this.tt*3.6));o=.3+c*2.1,this.me&&c<.12&&this.tt-(this.tb||0)>.4&&(this.tb=this.tt,pe.boing())}else this.tt=this.tb=0;this.mini.update(t,r,o),this.pet&&this.petStep(t,a)}petStep(t,e){let n=this.pet.g.position,s=this.pos,r=1.15;if(de==="world"){let a=Di.find(o=>Math.hypot(this.pos.x-o.x,this.pos.z-o.z)<o.r+.5);if(a){let o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l)||1,h=a.r+.95;c>9&&n.set(a.x+h,0,a.z+.4),s={x:a.x+o/c*h,z:a.z+l/c*h},r=.25}}if(this.pet.update(t,s,e,r),de==="world")for(let a of Di){let o=n.x-a.x,l=n.z-a.z,c=Math.hypot(o,l),h=a.r+.7;c<h&&(n.x=a.x+(c?o/c:1)*h,n.z=a.z+(c?l/c:0)*h)}}tags(){let t=vn.position.distanceTo(this.pos),e=Math.min(1.1,Math.max(.8,13/t)),n=this.pos.y+this.mini.H+this.mini.in.position.y+.22;if(this.top=n,zu(this.lb,this.pos.x,n,this.pos.z,e),this.pl)if(t<15&&(this.me||de==="home"||t<13)){let s=this.pet.g.position;zu(this.pl,s.x,s.y+this.pet.H+.12+this.pet.in.position.y,s.z,e)}else this.pl.style.display="none"}vis(t){t!==this.v&&(this.v=t,this.mini.g.visible=t,this.pet&&(this.pet.g.visible=t),this.lb.style.visibility=t?"":"hidden",this.pl&&(this.pl.style.visibility=t?"":"hidden"))}drop(){this.mini.dispose(),this.pet?.dispose(),this.lb.remove(),this.pl?.remove(),clearTimeout(this.bt)}},Zu=()=>({n:dt.name,l:cc(dt.look),pt:dt.pet.w?dt.pet.t:0,pc:dt.pet.c,pn:dt.pet.w&&dt.pet.t?dt.pet.n:""});function Sm(){for(let i of Yt.values())i.drop();Yt.clear(),Gs(".lb",ym).forEach(i=>i.remove())}var ku=performance.now(),Sc=0,am=0;function bm(i){requestAnimationFrame(bm);let t=(i-ku)/1e3;ku=i;let e=Math.min(t,.05);if(Te+=e,t<.5&&(Sc+=(t-Sc)*.03,Te-am>4&&(am=Te,Sc>.034&&(Mc>1?(Mc=Math.max(1,Mc-.5),Yu()):yi.shadowMap.enabled&&(yi.shadowMap.enabled=!1,Oi?.traverse(n=>{n.material&&(n.material.needsUpdate=!0)}))))),!!Oi){de==="world"?Pm(e):FM(e);for(let n of Yt.values())n.tick(e);if((de==="world"?Bi:as).update(Te),de==="world"){let n=Oi.userData.sun;n.target.position.copy(Tt.look),n.position.set(Tt.look.x+7,14,Tt.look.z+8)}UM(e),yi.render(Oi,vn);for(let n of Yt.values())n.tags();if(de==="world")for(let n of We)n.lb&&(ue&&ue.pl.includes(ve)&&Xa(at,n)?n.lb.style.display="none":zu(n.lb,n.x,n.n>2?.9:2.05,n.n>2?n.z-n.r*.6:n.z-n.r,Math.min(1,15/vn.position.distanceTo(Nn.set(n.x,0,n.z)))))}}var Bs=[],Va=null;function Ju(i){Fn(),kM(),de="home",Sm(),as?.dispose(),as=bu(hn,dt.room),Oi=as.scene,at=new Os("me",{...Zu(),pt:dt.pet.t,pn:dt.pet.t?dt.pet.n:"",x:.3,z:.6},{me:1}),at.mini.yaw=.15,at.faceTo=.15,Yt.set("me",at),Tt.snap=1,i?Ur():ju(),Tm()}function om(){let i=bu(hn,dt.room);for(let t of Yt.values())i.scene.add(t.mini.g),t.pet&&i.scene.add(t.pet.g);as.dispose(),as=i,Oi=i.scene}function FM(){let i=Gt(".design",Se);if(Bs.length){let t=Bs[0];if(at.tg.set(t[0],0,t[1]),Math.hypot(at.pos.x-t[0],at.pos.z-t[1])<.25&&(Bs.shift(),!Bs.length&&Va)){let e=Va;Va=null,e()}Tt.tl.set(at.pos.x,at.pos.y+1,at.pos.z*.5+.4),Tt.td=Nr(6),Tt.tp=.32,Tt.ty=.15}else if(i){let t=i.dataset.tab==="room",e=i.dataset.tab==="pet";t?(Tt.tl.set(-.1,1.6,-.4),Tt.td=Nr(6.6),Tt.tp=.34,Tt.ty=.2):(Tt.tl.set(at.pos.x-(e?.35:0),.92,at.pos.z),Tt.td=Nr(e?3.3:2.5,3.1),Tt.tp=.13,Tt.ty=0),at.faceTo=i.dataset.tab==="k"?Math.PI-.55:Math.sin(Te*.7)*.35}else Tt.tl.set(.35,1.35,0),Tt.td=Nr(6.9),Tt.tp=.34,Tt.ty=.16,at.faceTo=.15}function Nr(i,t=0){let e=Gt(".sheet",Se),n=e&&(cn>=820&&cn>ke||ke<=480),s=n?cn-e.getBoundingClientRect().right:cn,r=e&&!n?ke-e.offsetHeight:ke,a=Math.tan(vn.fov*Math.PI/360);return Math.max(i/2/(a*s/ke),i*.62/2/(a*r/ke),t)}function Za(i=""){return`<div class="top"><h1>${qu.name}</h1><span class="sp"></span>${i}<button class="ic" data-a="snd" aria-label="צלילים">${dt.snd?"🔊":"🔇"}</button></div>`}function ju(){if(Se.innerHTML=Za('<span class="cnt" hidden></span>')+`<div class="homeb"><p class="here" role="status" hidden></p><button class="btn hot big" data-a="enter">להיכנס לממד ✨</button><div class="r"><button class="btn pale" data-a="design">🎨 לעצב</button><button class="btn pale" data-a="pet">${dt.pet.t?Oa[dt.pet.t]+" "+(dt.pet.w?"באה איתי":"נשארת בבית"):"🐾 להביא חיה"}</button><button class="btn pale" data-a="room">🛋️ החדר</button></div></div>`,zs(),dt.pet.t){let i=Gt("[data-a=pet]",Se);i.textContent=`${Oa[dt.pet.t]} ${dt.pet.n||uc[dt.pet.t]}`}}var wm=[["b","🫧","גוף",["b","p"]],["e","👀","פנים",["e","m"]],["t","🐰","אוזניים ושיער",["t"]],["w","👕","בגדים",["w"]],["h","🧢","כובעים",["h"]],["g","🕶️","משקפיים",["g"]],["n","🎀","צוואר",["n"]],["k","🎒","על הגב",["k"]],["d","🎈","ביד",["d"]],["pet","🐾","חיה",[]],["room","🛋️","החדר",[]]],zi="b",Ec=0;function Ur(i){i&&(zi=i);let t=!dt.name;Se.innerHTML=Za('<span class="cnt" hidden></span><button class="ic" data-a="dice" aria-label="הפתעה">🎲</button>')+`<div class="sheet design" data-tab="${zi}"><div class="field"><input id="nm" maxlength="12" autocomplete="off" placeholder="השם שלך (רק שם פרטי)" value="${yn(dt.name)}" aria-label="שם פרטי"><button class="btn mint" data-a="done">${t?"זה אני!":"סיימתי"}</button></div><div class="tabs">${wm.map(e=>`<button data-tab="${e[0]}" class="${e[0]===zi?"on":""}">${e[1]} ${e[2]}</button>`).join("")}</div><div class="opts"></div></div>`,Gt("#nm").oninput=e=>{dt.name=pc(e.target.value),at.lb.firstChild.textContent=dt.name||"?",Gt(".field").classList.remove("bad"),ei()},zs(),Gt("#nm").onkeydown=e=>{e.key==="Enter"&&e.target.blur()},Us()}var za=(i,t,e=_n)=>`<div class="strip">${e.map((n,s)=>`<button class="sw ${s===t?"on":""}" style="background:${n}" data-f="${i}" data-i="${s}" aria-label="צבע ${s+1}"></button>`).join("")}</div>`;function Us(i){let t=Gt(".opts",Se);if(!t)return;let e=i?Gs(".strip",t).map(c=>c.scrollLeft):[],n=i?t.scrollTop:0,s=wm.find(c=>c[0]===zi),r="";if(zi==="pet")r=`<div class="strip">${uc.map((c,h)=>`<button class="op ${h===dt.pet.t?"on":""}" data-pet="${h}"><div>${h?Oa[h]:"✖️"}<span>${h?c:"בלי חיה"}</span></div></button>`).join("")}</div>`,dt.pet.t&&(r+=za("petc",dt.pet.c,Fa)+`<div class="field"><input id="pn" maxlength="10" autocomplete="off" placeholder="איך קוראים לחיה?" value="${yn(dt.pet.n)}" aria-label="שם החיה"></div><button class="btn ${dt.pet.w?"mint":"pale"}" data-a="petgo">${dt.pet.w?"✓ באים יחד לממד":"החיה מחכה בבית"}</button>`);else if(zi==="room")r=`<p class="sm">קירות</p>${za("rw",dt.room.w,Ir.wall)}<p class="sm">רצפה</p>${za("rf",dt.room.f,Ir.floor)}<div class="strip">${Ir.items.map((c,h)=>`<button class="op ${dt.room.i>>h&1?"on":""}" data-ri="${h}"><div>${["🎈","🚩","⛺","🏀","🏆","🪴"][h]}<span>${c}</span></div></button>`).join("")}</div>`;else for(let c of s[3]){r+=`<div class="strip">${Array.from({length:Er[c].n},(d,u)=>`<button class="op ${dt.look[c]===u?"on":""}" data-f="${c}" data-i="${u}" aria-label="אפשרות ${u+1}"><canvas width="144" height="144"></canvas></button>`).join("")}</div>`,c==="b"&&(r+=za("c",dt.look.c));let h=Er[c].c;h&&dt.look[c]&&(r+=za(h,dt.look[h]))}t.innerHTML=r,Gs(".strip",t).forEach((c,h)=>c.scrollLeft=e[h]||0),t.scrollTop=n;let a=Gt("#pn");a&&(a.oninput=()=>{dt.pet.n=pc(a.value).slice(0,10),ei(),Gu()});let o=++Ec,l=Gs("canvas",t).map(c=>[c,c.parentNode.dataset]);(function c(){if(o!==Ec||!l.length)return;let[h,d]=l.shift(),u={...dt.look,[d.f]:+d.i};d.f==="t"&&(u.h=0),d.f==="e"&&(u.g=0);let f=new Rr(u,1);f.update(.016);let m={e:[1,2.5],m:[.85,2.3],g:[1,2.7],h:[1.15,3.5],t:[1.1,3.6],n:[.8,2.9],k:[.85,3.8,2.6],d:[.95,4]}[d.f]||[.85,3.7];h.getContext("2d").drawImage(Mm(f.g,...m),0,0),f.dispose(),requestAnimationFrame(c)})()}function Gu(){at.petSet({pt:dt.pet.t,pc:dt.pet.c,pn:dt.pet.t?dt.pet.n:""})}function lm(){at.mini.set(dt.look),ei()}var xi=new Map,Qu={},Hs=null,ka=0;async function Tm(){if(!(Hs||ka||!Vn||Ya)){ka=1;try{let i=await Pc(Vn);if(de!=="home"){ka=0;return}xi.clear();let t=1;setTimeout(()=>{t=0},1500),Hs=i.child("players",(e,n)=>{e===ve||!n||!n.n||(xi.set(e,{n:n.n,l:n.l,s:performance.now()}),zs(),t||Am(n))},(e,n)=>{let s=xi.get(e);s&&n?(s.s=performance.now(),n.n&&(s.n=n.n)):n&&n.n&&e!==ve&&(xi.set(e,{n:n.n,l:n.l,s:performance.now()}),zs())},e=>{let n=xi.get(e);n&&(Qu[n.n]=performance.now()),xi.delete(e),zs()}),zs()}catch(i){if(Ba(i)&&(Vn="",Xe.set("code",""),de==="home"))return ka=0,Lc("הקוד התחלף. מה הקוד החדש?")}ka=0}}function OM(){Hs?.(),Hs=null}setInterval(()=>{if(de!=="home"||!Hs||document.hidden)return;let i=performance.now(),t=0;for(let[e,n]of xi)i-n.s>8e4&&(xi.delete(e),t=1);t&&zs()},1e4);function zs(){if(de!=="home")return;let i=xi.size,t=Gt(".cnt",Se),e=Gt(".here",Se);if(t&&(t.hidden=!Hs,t.textContent="👥 "+i),e){e.hidden=!Hs;let n=[...xi.values()].map(s=>yn(s.n));e.innerHTML=i?`<b>${i===1?"ילד אחד בממד עכשיו":i+" ילדים בממד עכשיו"}</b><br>${n.slice(0,4).join(", ")}${i>4?` ועוד ${i-4}`:""}`:"אין כרגע ילדים בממד. אפשר להיכנס ראשונים!"}}function Am(i){performance.now()-(Qu[i.n]||-1e9)<2e4||ue||Ie||Gt(".gate",Se)||Gt(".inv",Se)||(pe.msg(),ki(`<img src="${Br(i.l)}" alt=""><div><b>${yn(i.n)}</b> בממד עכשיו!</div>`,3e3))}var Tn="",vc=0,yc=0;function Lc(i){Ju(),Tn="",Ga(i)}function Ga(i,t){let e=hn==="h3"?"הכיתה":"הגן";Se.innerHTML=Za()+`<div class="sheet gate"><h2>${i||`מה הקוד של ${e}?`}</h2><div class="pin ${t?"bad":""}" dir="ltr" role="status" aria-label="הוקלדו ${Tn.length} ספרות מתוך 6">${[0,1,2,3,4,5].map(n=>`<i class="${n<Tn.length?"f":""}">${Tn[n]||""}</i>`).join("")}</div><div class="pad" dir="ltr">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join("")}<span></span><button data-k="0">0</button><button data-k="x" aria-label="מחיקה">⌫</button></div></div>`}async function Vu(i){if(vc||!Gt(".gate",Se)||(i==="x"?Tn=Tn.slice(0,-1):Tn.length<6&&(Tn+=i),pe.tap(),Ga(),Tn.length<6))return;vc=1,Ga("בודקים…");let t=null;try{await Pc(Tn)}catch(s){t=s}if(!t){Vn=Tn,Xe.set("code",Tn),yc=0,vc=0,Tn="",pe.win(),at.mini.emote("dance"),dt.name?ju():Ur(),Tm();return}let e=Ba(t);e||console.warn("memad: gate",t.message),e&&yc++,Tn="",pe.lose(),at.mini.emote("sad");let n=e?"הקוד לא נכון. ננסה שוב?":"אין חיבור. בודקים את האינטרנט ומנסים שוב.";Ga(n,1),ni(n),e&&yc>=5&&(await Wa(15e3),yc=3,Gt(".gate",Se)&&Ga()),vc=0}addEventListener("keydown",i=>{Gt(".gate",Se)&&(/^\d$/.test(i.key)?Vu(i.key):i.key==="Backspace"&&Vu("x"))});var Ui=Gt("#fade"),Wa=i=>new Promise(t=>setTimeout(t,i));async function BM(){if(!dt.name)return zM();Se.innerHTML=Za(),pe.go(),at.petSet(Zu());let i=Em();Bs=[[2.7,.95],[7.7,.95],[9.35,.95]],await new Promise(t=>{Va=t,setTimeout(t,6500)}),Ui.textContent="",Ui.style.background=hn==="h3"?"#d9ccff":"#ffe9b8",Ui.classList.add("on"),await Wa(430),Ui.textContent="נכנסים…",await i,Bs=[],Va=null,!ee&&!Un?Lc("הקוד התחלף. מה הקוד החדש?"):Ku(),await Wa(200),Ui.textContent="",Ui.classList.remove("on")}function zM(){Ur("b"),Gt(".field").classList.add("bad"),Gt("#nm").focus(),ni("איך קוראים לך?")}async function Em(){if(Un=!1,ee=null,Ya){Un=!0;return}try{ee=await Pc(Vn)}catch(i){if(Ba(i)){Vn="",Xe.set("code","");return}console.warn("memad: offline",i&&i.message),Un=!0}}var bc=[];function Ku(){Fn(),de="world",Sm(),as?.dispose(),as=null,Bi??(Bi=kp(hn)),Oi=Bi.scene;let i={...Zu(),x:0,z:-15,tx:(Math.random()-.5)*4,tz:-6.2+Math.random(),b:0,pad:0};at=new Os(ve,i,{me:1}),at.mini.yaw=0,Yt.set(ve,at),Ou=Te;for(let e of We)e.lb=Bu("pad",""),e.txt="";if(Tt.snap=1,Tt.zoom=Tt.zoom||1,Tt.tl.set(0,1,-9),Pm(0),GM(),pe.pop(),ee){vi=0;let e=Rm=()=>{if(!ee)return;let n=Xe.get("mine",[]);for(let s of n)s!==ve&&ee.remove("players/"+s);Xe.set("mine",[ve]),ee.disc("players/"+ve),ee.set("players/"+ve,{...at.r,x:+at.pos.x.toFixed(2),z:+at.pos.z.toFixed(2)}).then(()=>Wu||ee?.set("players/"+ve+"/s",{i:-1,k:"0",t:"·"}).then(()=>{Wu=!0})).catch(()=>{})};bc.push(ee.conn(n=>{for(let s of Yt.values())s.seen=performance.now();n&&de==="world"&&!vi&&e()})),bc.push(ee.child("players",(n,s)=>{n!==ve&&s&&s.n&&!Yt.has(n)&&de==="world"&&Yt.size<48&&(Yt.set(n,new Os(n,s)),wc(),Te-Ou>3&&Am(s))},(n,s)=>{if(n!==ve&&s&&s.n){let r=Yt.get(n);r?r.upd(s):Yt.set(n,new Os(n,s))}},n=>{if(n!==ve&&Yt.get(n)&&(Qu[Yt.get(n).r.n]=performance.now()),n===ve){!vi&&!document.hidden&&setTimeout(()=>{de==="world"&&!vi&&e()},600);return}let s=Yt.get(n);s&&(s.drop(),Yt.delete(n),wc(),Ie===n&&Fn())})),bc.push(ee.child("inv/"+ve,(n,s)=>$M(n,s),()=>{},()=>{sm&&(sm=null,Gt(".inv")?.remove())})),ee.disc("inv/"+ve),ee.once("games").then(n=>{for(let s in n||{})n[s].c>Date.now()-36e5||ee.remove("games/"+s)}).catch(()=>{})}OM(),(Un?[...dm,...qu.bots.slice(0,3).map(e=>({n:e}))]:dm).forEach((e,n)=>{let s=e.l?{...Cr(""),...e.l}:hc(),r=n*2.3+1,a=e.l?0:1+n%8,o=new Os("z"+n,{n:e.n,l:cc(s),x:Math.sin(r)*5,z:Math.cos(r)*4+2,pt:a,pc:n%Fa.length,pn:""},{bot:1});o.nx=Te+1+n,Yt.set("z"+n,o)}),wc(),Un&&ki(`<p class="sm">${Ya?"זה ממד לאימון.":"אין כרגע חיבור לחברים."} בינתיים משחקים עם ממדונים של המחשב.</p>`,7e3)}function kM(){de==="world"&&(ue&&Vs(!0),bc.splice(0).forEach(i=>i&&i()),ee&&(ee.undisc("players/"+ve),ee.remove("players/"+ve),ee.remove("inv/"+ve)),ee=null,Ie=null,We.forEach(i=>i.lb=null))}var vi=0,Rm=null,Hu=null,cm=0;function Cm(){de!=="world"||!ee||vi||(ue&&Vs(!0),vi=1,ee.remove("players/"+ve),ee.remove("inv/"+ve))}function Im(){clearTimeout(Hu);for(let i of Yt.values())i.seen=performance.now();vi&&(vi=0,de==="world"&&ee&&Rm?.())}addEventListener("pagehide",Cm);addEventListener("pageshow",i=>{i.persisted&&Im()});document.addEventListener("visibilitychange",()=>{clearTimeout(Hu),document.hidden?Hu=setTimeout(Cm,12e3):Im()});setInterval(()=>{let i=performance.now(),t=i-cm;if(cm=i,!(de!=="world"||!ee||vi||document.hidden)){Ws({e:{i:"",k:Math.random().toString(36).slice(2,6)}});for(let e of[...Yt.values()])e.me||e.bot||(t>32e3?e.seen=i:i-(e.seen||i)>75e3&&ee.remove("players/"+e.id))}},2e4);async function Dc(){de!=="world"||Ui.classList.contains("on")||(Ui.classList.add("on"),await Wa(400),Ju(),await Wa(120),Ui.classList.remove("on"))}var Ws=i=>{Object.assign(at.r,i),vi||ee?.update("players/"+ve,i).catch(()=>{})},hm=0,um=null;function Or(i){let t=performance.now();if(clearTimeout(um),!i&&t-hm<330){um=setTimeout(()=>Or(1),340);return}hm=t,de==="world"&&Ws({x:+at.pos.x.toFixed(2),z:+at.pos.z.toFixed(2),tx:+at.tg.x.toFixed(2),tz:+at.tg.z.toFixed(2)})}function os(i,t){if(ue&&ue.st==="play")return;let e={x:i,z:t};Bi.fix(e),at.tg.set(e.x,0,e.z),at.faceTo=null,Or()}var Nc=()=>[...Yt.values()].filter(i=>!zr.has(i.id));function wc(){let i=Gt(".cnt");i&&(i.textContent=Un?"🤖 אימון":"👥 "+[...Yt.values()].filter(t=>!t.bot).length)}var Fu=0;setInterval(async()=>{if(!(!Un||Ya||!Vn||de!=="world"||ue||Ie||Fu||document.hidden)){Fu=1;try{let i=await Pc(Vn);Un&&de==="world"&&!ue&&!Ie&&(Un=!1,ee=i,Ku(),ki('<p class="sm">התחברנו! עכשיו רואים את כולם.</p>'))}catch(i){Ba(i)&&(Vn="",Xe.set("code",""),Dc().then(()=>Lc("הקוד התחלף. מה הקוד החדש?")))}Fu=0}},15e3);function GM(){Se.innerHTML=Za('<span class="cnt"></span>').replace("<h1>",'<button class="ic" data-a="home" aria-label="הביתה">🏠</button><h1>')+'<div class="dock"><button class="ic" data-em="wave" aria-label="נפנוף">👋</button><button class="ic" data-em="jump" aria-label="קפיצה">🦘</button><button class="ic" data-a="sayall" aria-label="לדבר">💬</button><button class="ic" data-em="dance" aria-label="ריקוד">🕺</button><button class="ic" data-em="spin" aria-label="סיבוב">🌀</button></div>',wc()}var kn={};addEventListener("keydown",i=>{i.target.tagName!=="INPUT"&&(kn[i.key]=1)});addEventListener("keyup",i=>{delete kn[i.key]});addEventListener("blur",()=>{for(let i in kn)delete kn[i]});var Gn=null;function Pm(i){let t=(kn.ArrowRight||kn.d?1:0)-(kn.ArrowLeft||kn.a?1:0),e=(kn.ArrowDown||kn.s?1:0)-(kn.ArrowUp||kn.w?1:0);if((t||e)&&!Ie){let a=Math.hypot(t,e);os(at.pos.x+t/a*1.6,at.pos.z+e/a*1.6)}else if(Gn&&Gn.move){let a=$u(Gn.x,Gn.y);a&&os(a.x,a.z)}let n=Nr(cn<ke?8.2:13,10.5),s=!1,r=ue?Nc().filter(a=>ue.pl.includes(a.id)):Ie&&Yt.get(Ie)?[at,Yt.get(Ie)]:null;if(r&&r.length>1){let a=0,o=0;r.forEach(l=>{a+=l.pos.x/r.length,o+=l.pos.z/r.length}),Tt.tl.set(a,1.3,o),Tt.td=Nr(r.length>2?6.6:4.6,6),s=o<1&&Math.abs(a)<5,Tt.tp=.3;for(let l of r)l.faceTo=r.length>2?Math.atan2(a-l.pos.x,o-l.pos.z)*.5:Math.atan2(a-l.pos.x,o-l.pos.z+.9)}else Tt.tl.set(at.pos.x*.94,1+at.pos.y*.6,at.pos.z-.6),Tt.td=n*Tt.zoom,Tt.tp=.62;Bi.mid(!s);for(let a of Yt.values()){let o=r&&r.length>1&&!r.includes(a)&&a.pos.z>Tt.tl.z+.6&&a.pos.z<Tt.tl.z+Tt.td&&Math.abs(a.pos.x-Tt.tl.x)<4;a.vis(!o&&!zr.has(a.id))}at.pos.z<-14.5&&at.tg.z<-14.5&&Math.abs(at.pos.x)<1.4&&Te-Ou>4&&Dc(),VM(i),Te-rm>.3&&(rm=Te,HM())}var dm=[{n:"רובי 🤖",l:{b:2,c:13,t:3,tc:0,e:0,m:0,p:4,pc:2}},{n:"רובינה 🤖",l:{b:0,c:13,e:0,m:0,h:8,hc:10,w:5,wc:10,n:3,nc:9}},{n:"גיזמו 🤖",l:{b:4,c:13,t:3,tc:5,e:3,m:2,n:2,nc:6}}];function td(i,t,e){if(!i||i.busy)return;let n=s=>{let r=[...Yt.values()].filter(o=>o.bot&&o.goal&&o.goal.p===s).length,a=r*2.1+.6;i.goal={p:s,x:s.x+Math.sin(a)*s.r*.45,z:s.z+Math.cos(a)*s.r*.45,t:Te+30},i.follow=0,e&&os(s.x-s.r*.4,s.z+.2)};if(t===35)i.goal=null,i.follow=Te+40;else if(t===36){let s=Di.slice().sort((r,a)=>Math.hypot(r.x-at.pos.x,r.z-at.pos.z)-Math.hypot(a.x-at.pos.x,a.z-at.pos.z))[0];i.follow=0,i.goal={x:s.x+.5,z:s.z,t:Te+14},e&&os(s.x-.5,s.z)}else if(t===37||t===38)n(We.find(s=>s.id===t-34));else if(Tu[t]){let s=We.find(r=>r.g===Tu[t]);if(s)n(s);else return!1}else if(t===14)n(We.filter(s=>s.n===2).sort((s,r)=>Math.hypot(s.x-at.pos.x,s.z-at.pos.z)-Math.hypot(r.x-at.pos.x,r.z-at.pos.z))[0]);else return!1;return!0}function Rc(i,t,e){i.r.s={i:t,to:e,k:Math.random()},Um(i,i.r.s)}function VM(){let i=[...Yt.values()].filter(n=>n.bot),t=i.filter(n=>!n.busy&&Ie!==n.id),e=We.find(n=>n.id===at.r.pad);if(!e||ue)at.pt0=Te;else if(Te-(at.pt0??Te)>(Un?.6:3)){let n=Nc().filter(r=>r.me||(r.bot?r.goal&&r.goal.p===e:r.r.pad===e.id&&!r.r.b)).length,s=e.n-n;for(let r of t)if(s>0&&!(r.goal&&r.goal.p===e)){td(r,0);let a=e.n-s;r.goal={p:e,x:e.x+Math.cos(a*2.1)*e.r*.5,z:e.z+Math.sin(a*2.1)*e.r*.4,t:Te+20},r.follow=0,s--}}for(let n of i){if(n.busy)continue;if(n.goal&&Te>n.goal.t&&(n.goal=null),n.follow&&Te>n.follow&&(n.follow=0),n.goal){n.tg.set(n.goal.x,0,n.goal.z),n.faceTo=null,n.nx=Te+2;continue}if(n.follow){let r=n.pos.x-at.pos.x,a=n.pos.z-at.pos.z,o=Math.hypot(r,a)||1;o>1.7&&n.tg.set(at.pos.x+r/o*1.45,0,at.pos.z+a/o*1.45),n.nx=Te+2;continue}if(Te<n.nx||Ie===n.id)continue;n.nx=Te+3.5+Math.random()*6,n.faceTo=null;let s=Math.random();if(s<.16)n.mini.emote(["wave","jump","dance","spin"][Math.random()*4|0]);else if(s<.27)Rc(n,[0,30,31,14,3][Math.random()*5|0]);else if(s<.36){let r=Di[Math.random()*2|0];n.tg.set(r.x,0,r.z)}else{let r={x:(Math.random()-.5)*20,z:(Math.random()-.4)*12};Bi.fix(r),We.some(a=>Math.hypot(r.x-a.x,r.z-a.z)<a.r+.4)||n.tg.set(r.x,0,r.z)}}}var Xa=(i,t)=>Math.hypot(i.pos.x-t.x,i.pos.z-t.z)<t.r*.95;function HM(){let i=We.find(e=>Xa(at,e)),t=i&&!ue?i.id:0;at.r.pad!==t&&Ws({pad:t});for(let e of We){let n=Nc().filter(o=>!o.r.b&&!o.busy&&Xa(o,e)&&(o.me?!ue:o.bot?o.goal&&o.goal.p===e:o.r.pad===e.id)).sort((o,l)=>o.id<l.id?-1:1),s=n.filter(o=>!o.bot).length,r=e.n>2?`מ־${e.n} יוצא 1`:`${xn[e.g].icon} ${xn[e.g].name}`,a=r+(n.length?`  ${Math.min(n.length,e.n)}/${e.n}`:"");e.txt!==a&&e.lb&&(e.txt=a,e.lb.firstChild.textContent=a),s&&n.length>=e.n&&n[0]===at&&!ue?(e.w=(e.w||0)+1,e.w>(e.n>2?4:2)&&(e.w=0,nd(e.g,n.slice(0,e.n),!0))):e.w=0}}var Fs={},Wu=!1,$a="",fm=0,Lm=(i,t)=>t?yn(t):`${ti[i][0]} ${ti[i][1]}`,Dm=[20,21,30,31,26,14];function Nm(i,t,e,n){(Fs[i]??(Fs[i]=[])).push([t,e,n||""]),Fs[i]=Fs[i].slice(-12)}function Um(i,t){if(zr.has(i.id))return;let e="";if(t.t){if(t.t==="·"||(e=Au(t.t).t,!e))return}else if(!ti[t.i])return;i.bubble(t.i,e),t.to===ve&&(Nm(i.id,0,t.i,e),pe.msg(),ni(e||ti[t.i][1]),Ie===i.id?ks(i.id):ue||ki(`<img src="${Br(i.r.l)}" alt=""><div><b>${yn(i.r.n)}</b><br>${Lm(t.i,e)}</div><button class="btn mint" data-t="${i.id}">לענות</button>`,7e3))}function Fm(i,t,e){let n={i,k:Math.random().toString(36).slice(2,7)};if(t&&(n.to=t),e&&(n.t=e),Ws({s:n}),at.bubble(i,e),pe.pop(),ni(e||ti[i][1]),t){Nm(t,1,i,e);let s=Yt.get(t);if(s&&s.bot){let r=e?Eu(e):i;if(r!=null&&td(s,r,r!==35)){Fn(),s.faceTo=null,setTimeout(()=>{Yt.get(t)===s&&Rc(s,26,ve)},700);return}let a=e?Dm:ti[i][2];setTimeout(()=>{Yt.get(t)===s&&Rc(s,a[Math.random()*a.length|0]??30,ve)},1300+Math.random()*900)}}}function Om(i,t){let e=t?Eu(t):i;if(e==null)return;let n=[...Yt.values()].filter(a=>a.bot&&!a.busy),s=e===37?2:e===38?3:1,r=0;for(let a of n)if(r<s&&td(a,e)){let o=500+r++*350;setTimeout(()=>Rc(a,26),o)}}function Bm(){let i=Gt("#tx");if(!i)return;let t=performance.now(),e=Au(i.value);if(e.why==="empty")return i.focus();if(t-fm<1200)return;if(e.why){pe.lose();let s=e.why==="info"?"בלי מספרי טלפון, כתובות וקישורים. שומרים על עצמנו.":"אי אפשר לשלוח את זה. ננסה במילים נעימות?";Gt(".wr").classList.remove("bad"),i.offsetWidth,Gt(".wr").classList.add("bad"),Gt(".wn").textContent=s,ni(s);return}fm=t,$a="",i.value="";let n=Ie;Fm(-1,n,e.t),n?Ie&&ks(n):(i.blur(),Fn(),Om(-1,e.t))}var Fr="play",Xu=0;function ed(i){let t=Yt.get(i);if(!t||ue)return;Ie!==i&&($a=""),Ie=i,Fr=(Fs[i]||[]).some(r=>!r[0])?"say":"play";let e=at.pos.x-t.pos.x,n=at.pos.z-t.pos.z,s=Math.hypot(e,n)||1;if(s>2||s<1.2){let r=at.pos.x>=t.pos.x?1:-1;os(t.pos.x+r*1.75,t.pos.z+.25)}t.bot&&(t.tg.copy(t.pos),t.nx=Te+30),pe.tap(),ks(i)}var WM=()=>Wu||Un?'<div class="field wr"><input id="tx" maxlength="60" autocomplete="off" enterkeyhint="send" placeholder="לכתוב משהו…" aria-label="לכתוב הודעה"><button class="btn mint" data-a="send">שליחה</button></div><p class="wn sm" role="status"></p>':"",pm=(i,t="")=>`<div class="say ${t}">${i.map(e=>`<button data-s="${e}"><i>${ti[e][0]}</i>${ti[e][1]}</button>`).join("")}</div>`;function ks(i){let t=Yt.get(i),e=document.activeElement?.id==="tx";Gt(".sheet",Se)?.remove(),Gt(".dock")?.style.setProperty("display","none");let n=i?Fs[i]||[]:[],s=n.at(-1),r=document.createElement("div");r.className="sheet talk";let a=$p[hn],o=i&&Fr==="play"?`<div class="gl">${nm[hn].map(c=>`<button data-g="${c}"><b>${xn[c].icon}</b>${xn[c].name}</button>`).join("")}</div>`:`${n.length?`<div class="log">${n.slice(-3).map(([c,h,d])=>`<p class="${c?"m":""}">${Lm(h,d)}</p>`).join("")}</div>`:""}${WM()}${s&&!s[0]?pm(s[2]?Dm:ti[s[1]][2],"rep"):""}<div class="tabs">${a.map((c,h)=>`<button data-c="${h}" class="${h===Xu?"on":""}">${c[0]}</button>`).join("")}</div>${pm(a[Xu][1])}`;r.innerHTML=(i?`<div class="hd"><img src="${Br(t.r.l)}" alt=""><div><h2>${yn(t.r.n)}</h2>${t.r.pt?`<p class="sm">${Oa[t.r.pt]} ${yn(t.r.pn||uc[t.r.pt])}</p>`:""}</div>${t.bot?"":'<button class="x" data-a="hide" aria-label="להסתיר את הממדון הזה">🙈</button>'}<button class="x" data-a="close" aria-label="סגירה">✕</button></div><div class="seg"><button data-seg="play" class="${Fr==="play"?"on":""}">🎮 לשחק</button><button data-seg="say" class="${Fr==="say"?"on":""}">💬 לדבר</button></div>`:'<div class="hd"><div><h2>להגיד לכולם</h2></div><button class="x" data-a="close" aria-label="סגירה">✕</button></div>')+`<div class="opts">${o}</div>`,Se.append(r);let l=Gt("#tx",r);l&&(l.value=$a,l.oninput=()=>{$a=l.value,Gt(".wn",r).textContent=""},l.onkeydown=c=>{c.key==="Enter"&&(c.preventDefault(),Bm())},e&&l.focus())}function Fn(){Ie=null,Ec++,Gt(".sheet",Se)?.remove(),Gt(".dock")?.style.removeProperty("display"),de==="world"&&at&&(at.faceTo=null)}var mm;function ki(i,t=4e3,e=""){Gt(".toast:not(.inv)",Se)?.remove();let n=document.createElement("div");return n.className="toast "+e,n.innerHTML=i,Se.append(n),t&&(clearTimeout(mm),mm=setTimeout(()=>n.remove(),t)),n}function XM(){let i={},t=new Set;return{set(e,n){let s=e.split("/"),r=i;for(let a of s.slice(0,-1))r=r[a]??(r[a]={});r[s.at(-1)]=n,setTimeout(()=>t.forEach(a=>a(i)))},on(e){return t.add(e),setTimeout(()=>e(i)),()=>t.delete(e)}}}function zm(i){let t=ee;return{set:(e,n)=>t.set(`games/${i}/${e}`,n).catch(()=>{}),on:e=>t.val(`games/${i}`,e)}}function nd(i,t,e){if(ue||i!=="odd"&&t.length<2)return;let n=t.map(l=>l.id),s=t.every(l=>l.me||l.bot),r="g"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);Fn();let a={t:i,pl:n,nm:t.map(l=>l.r.n),fc:t.map(l=>l.r.l),st:s||e?"play":"wait",c:Date.now()};for(let l of t)l.bot&&(l.busy=1);if(s){let l=XM();if(Cc(r,l,a,t),!e){let c=t[1];at.tg.copy(at.pos),Math.hypot(c.pos.x-at.pos.x,c.pos.z-at.pos.z)>2.4&&c.tg.set(at.pos.x+1.75,0,at.pos.z)}for(let c in a)l.set(c,a[c]);return}let o=zm(r);ee.set("games/"+r,a).then(()=>{}).catch(()=>{}),Cc(r,o,a,t);for(let l of t)!l.me&&!l.bot&&ee.set(`inv/${l.id}/${ve}`,{g:r,t:i,n:dt.name,a:e?1:0}).catch(()=>{});if(!e){let l=t[1];km(`<div class="hd"><img src="${Br(l.r.l)}" alt=""><div><h2>מחכים לתשובה של ${yn(l.r.n)}</h2><p class="sm">${xn[i].icon} ${xn[i].name}</p></div></div><button class="btn pale" data-a="cancel">ביטול</button>`),ue.to=setTimeout(()=>{ue&&ue.st==="wait"&&(ki(`<p class="sm">${yn(l.r.n)} עוד לא כאן. אפשר להזמין מישהו אחר.</p>`),Vs(!0))},25e3)}}function $M(i,t){if(!t||!t.g||!xn[t.t]||zr.has(i)){ee.remove(`inv/${ve}/${i}`);return}let e=Yt.get(i);ee.remove(`inv/${ve}/${i}`);let n=zm(t.g);if(ue){n.set("st","busy");return}if(t.a){Fn(),Cc(t.g,n,null,[]);return}pe.msg(),ni(`${t.n} רוצה לשחק איתך ${xn[t.t].name}`),Gt(".inv")?.remove();let s=ki(`${e?`<img src="${Br(e.r.l)}" alt="">`:""}<div><b>${yn(e?e.r.n:t.n)}</b><br>${xn[t.t].icon} ${xn[t.t].name}?</div><button class="btn mint" data-y>כן!</button><button class="btn pale" data-n>לא</button>`,0,"inv"),r=()=>{clearTimeout(a),o(),s.remove()},a=setTimeout(r,24e3),o=n.on(l=>{(l===null||l&&(l.left||l.st==="no"))&&r()});Gt("[data-y]",s).onclick=()=>{r(),Fn();let l=Yt.get(i);l&&(at.tg.set(l.pos.x+(at.pos.x>=l.pos.x?1.75:-1.75),0,l.pos.z),Or(1)),n.set("st","play"),Cc(t.g,n,null,[])},Gt("[data-n]",s).onclick=()=>{r(),n.set("st","no")}}function Cc(i,t,e){ue={gid:i,store:t,g:0,sts:{},pl:e?e.pl:[],st:e?e.st:"",t0:Te},Ws({b:1,pad:0}),at.r.b=1,ue.off=t.on(n=>qM(n))}function qM(i){let t=ue;if(!t)return;if(!i||!i.pl){t.seen&&Vs();return}t.seen=1,t.d=i;let e=t.st;if(t.st=i.st,t.pl=Object.values(i.pl),t.me=t.pl.indexOf(ve),t.me<0)return Vs();if(i.st==="no"||i.st==="busy")return ki(`<p class="sm">${yn(i.nm[1-t.me])} ${i.st==="busy"?"באמצע משחק אחר":"לא כרגע"}. אפשר לנסות שוב אחר כך.</p>`),Vs();if(i.st==="play"){if(!t.on){t.on=1,clearTimeout(t.to),ee&&t.pl.some(n=>n[0]==="u"&&n!==ve)&&ee.disc(`games/${t.gid}/left/${t.me}`,1);for(let n of t.pl){let s=Yt.get(n);s?.bot&&(s.busy=1,s.goal=null,s.follow=0)}YM(t),pe.pop(),ni(xn[i.t].name+". "+xn[i.t].how),t.names=Object.values(i.nm).map((n,s)=>s===t.me?"אני":n),t.fc=Object.values(i.fc).map(Br);for(let n of t.pl)if(n!==ve){let s=Yt.get(n)?.r.n;s&&!dt.friends.includes(n[0]==="z"?"":s)&&n[0]!=="z"&&(dt.friends.push(s),ei())}}Gm()}}function YM(i){let t=i.pl.length,e=We.find(n=>Xa(at,n));e&&(i.spot=e,i.pl.forEach((n,s)=>{let r=Yt.get(n);if(!(!r||!(r.me||r.bot)))if(t>2){let a=(s-(t-1)/2)*(t>3?.78:.95);r.tg.set(e.x+Math.sin(a)*1.9,0,e.z-Math.cos(a)*1.5+.5)}else r.tg.set(e.x+(s?.9:-.9),0,e.z)}),Or(1))}function ZM(i){let t=i.d,e=i.g;return{me:i.me,kid:hn==="hadar",n:i.pl.length,g:e,seed:t.c%1e9+e*131,names:i.names.map(yn),faces:i.fc,left:t.left||{},mv:n=>{let s={},r=t.mv?.[e+"_"+n];for(let a in r||{})r[a]!=null&&(s[a]=r[a]);return s},send:(n,s)=>i.store.set(`mv/${e}_${n}/${i.me}`,s),draw:()=>{ue===i&&Gm()}}}function km(i){Gt(".sheet",Se)?.remove(),Gt(".dock")?.style.setProperty("display","none");let t=document.createElement("div");return t.className="sheet play",t.innerHTML=i,Se.append(t),t}function Gm(){var _,x;let i=ue,t=i.d,e=xn[t.t];for(;t.again&&t.again[i.g]&&i.pl.every((S,M)=>t.again[i.g][M]);)i.g++,i.ov=0;let n=ZM(i),s=(_=i.sts)[x=i.g]??(_[x]={}),r=i.pl.map((S,M)=>M).filter(S=>S!==i.me&&n.left[S]),a=e.view(n,s),o=a.over!==void 0,l=i.pl.length===2,c=r.length&&(l||i.pl.length-r.length<2),h=a.score,d=a.msg||"";if(o){let S=a.over,M=Array.isArray(S)?S.includes(i.me):S===i.me;if(d=S===-1?"תיקו! שניכם אלופים":Array.isArray(S)?M?"נשארת בפנים! ניצחון! 🎉":`הניצחון של ${S.map(A=>n.names[A]).join(" ושל ")}!`:M?"ניצחת! 🎉":`הניצחון של ${n.names[S]}!`,!i.ov){i.ov=1,M||S===-1?(pe.win(),JM(),Ic("dance")):pe.lose();for(let A of i.pl){let v=Yt.get(A);v&&v.bot&&v.mini.emote((Array.isArray(S)?S.includes(i.pl.indexOf(A)):S===i.pl.indexOf(A))?"dance":"sad")}ni(d.replace("🎉",""))}}else c&&(d=`${n.names[r[0]]} כבר לא כאן. המשחק נגמר`);a.pop&&i.pk!==i.g+"."+s.seen&&(i.pk=i.g+"."+s.seen,pe.pt(),Ic("jump"));let u=t.again?.[i.g]?.[i.me],f=`<div class="hd"><div><h2>${e.icon} ${e.group?`מ־${i.pl.length} יוצא 1`:e.name}</h2></div><button class="x" data-a="quit" aria-label="יציאה מהמשחק">✕</button></div>${l?`<div class="sc">${[i.me,1-i.me].map(S=>`<div class="${a.turn===S?"t":""}"><img src="${i.fc[S]}" alt=""><span>${n.names[S]}</span>${h?`<u>${h[S]}</u>`:""}</div>`).join("")}</div>`:""}<p class="msg">${d}</p>${a.html}${o||c?`<div class="endr">${c?"":u?'<p class="msg">מחכים לתשובה…</p>':'<button class="btn mint" data-a="again">עוד פעם!</button>'}<button class="btn pale" data-a="quit">לפגוש עוד ממדונים</button></div>`:""}`,m=Gt(".sheet.play",Se);if((!m||!i.sh)&&(m=km(""),i.sh=1),m._h!==f){let S=m.scrollTop;m._h=f,m.innerHTML=f,m.scrollTop=S}Gs("[data-v]",m).forEach(S=>S.onclick=()=>{pe.tap(),Gs("[data-v]",m).forEach(M=>{M.onclick=null}),n.send(a.key,a.val?a.val(+S.dataset.v):+S.dataset.v)});let y=Gt("[data-fast]",m);y&&(y.onpointerdown=S=>{S.preventDefault(),y.onpointerdown=null,a.fast()}),a.bind?.(m);let g=i.pl.findIndex((S,M)=>S[0]==="u"&&!n.left[M])===i.me;!o&&g?i.pl.forEach((S,M)=>{let A=Yt.get(S);if(!A||!A.bot||i["b"+M])return;let v=e.bot(n,M);v&&(i["b"+M]=1,setTimeout(()=>{i["b"+M]=0,ue===i&&i.store.set(`mv/${i.g}_${v[0]}/${M}`,v[1])},(v[2]||700)+Math.random()*700))}):o&&g&&i.pl.forEach((S,M)=>{Yt.get(S)?.bot&&u&&!t.again[i.g][M]&&i.store.set(`again/${i.g}/${M}`,1)})}function Vs(i){let t=ue;if(t){ue=null,clearTimeout(t.to),t.off&&t.off();for(let e of Object.values(t.sts))clearTimeout(e.tm),clearTimeout(e.a),clearTimeout(e.z);for(let e of t.pl){let n=Yt.get(e);n&&(n.faceTo=null,n.bot&&(n.busy=0,n.nx=Te+1+Math.random()*3))}if(ee&&t.pl.some(e=>e[0]==="u"&&e!==ve)){let e=t.gid,n=t.d?.left||{};ee.undisc(`games/${e}/left/${t.me}`),t.pl.every((s,r)=>r===t.me||n[r]||s[0]==="z")||t.st==="no"||t.st==="busy"?ee.remove("games/"+e):t.me>=0&&t.me!=null?ee.set(`games/${e}/left/${t.me}`,1).catch(()=>{}):ee.remove("games/"+e)}if(de==="world"){Ws({b:0,pad:0}),Fn();let e=We.find(n=>Xa(at,n));if(e){let n=-e.x,s=2.5-e.z,r=Math.hypot(n,s)||1;os(e.x+n/r*(e.r+1.1),e.z+s/r*(e.r+1.1))}}}}function Ic(i){at.mini.emote(i),Ws({e:{i,k:Math.random().toString(36).slice(2,6)}})}function JM(){if(!matchMedia("(prefers-reduced-motion:reduce)").matches)for(let i=0;i<46;i++){let t=document.createElement("i");t.className="conf",t.style.cssText=`left:${cn/2}px;top:${ke*.38}px;background:${_n[i%11]}`,document.body.append(t);let e=Math.random()*6.3,n=120+Math.random()*260;t.animate([{transform:"none",opacity:1},{transform:`translate(${Math.cos(e)*n}px,${Math.sin(e)*n-120}px) rotate(${n}deg)`,opacity:1,offset:.45,easing:"ease-in"},{transform:`translate(${Math.cos(e)*n*1.25}px,${ke*.7}px) rotate(${n*4}deg)`,opacity:0}],{duration:1500+Math.random()*700,easing:"ease-out"}).onfinish=()=>t.remove()}}var gm=new Sa,jM=new Rn(new L(0,1,0),0),_m=new rt;function $u(i,t){_m.set(i/cn*2-1,1-t/ke*2),gm.setFromCamera(_m,vn);let e=new L;return gm.ray.intersectPlane(jM,e)}function xm(i,t){let e=null,n=1e9;for(let s of Nc())for(let[r,a]of[[.35,.5],[1,.6],[1.5,.45]]){Nn.set(s.pos.x,s.pos.y+r+s.mini.in.position.y,s.pos.z);let o=vn.position.distanceTo(Nn);Nn.project(vn);let l=(Nn.x+1)/2*cn,c=(1-Nn.y)/2*ke,h=Math.max(a*ke/(2*Math.tan(vn.fov*Math.PI/360)*o),24);Math.hypot(l-i,c-t)<h&&o-.5<n&&(n=o,e=s)}return e}var qa=Gt("#c"),rs=new Map,Ha=0;qa.addEventListener("pointerdown",i=>{if(document.activeElement?.blur?.(),qa.setPointerCapture?.(i.pointerId),rs.set(i.pointerId,[i.clientX,i.clientY]),rs.size===2){let[n,s]=[...rs.values()];Ha=Math.hypot(n[0]-s[0],n[1]-s[1]),Gn=null;return}if(de==="home"){if(Bs.length)return;if(xm(i.clientX,i.clientY))at.mini.emote(["jump","wave","dance","spin"][Math.random()*4|0]),pe.pop();else if(!Gt(".sheet",Se)){let n=$u(i.clientX,i.clientY);n&&n.x>-1.1&&n.x<2.7&&n.z>-1.9&&n.z<2.3&&at.tg.set(n.x,0,n.z)}return}if(de!=="world"||ue)return;let t=xm(i.clientX,i.clientY);if(t&&t!==at)return ed(t.id);if((Ie||Gt(".talk"))&&Fn(),t===at){Ic("jump"),pe.pop();return}Gn={x:i.clientX,y:i.clientY,t:Te};let e=$u(i.clientX,i.clientY);e&&os(e.x,e.z),setTimeout(()=>{Gn&&(Gn.move=1)},220)});qa.addEventListener("pointermove",i=>{if(rs.has(i.pointerId))if(rs.set(i.pointerId,[i.clientX,i.clientY]),rs.size===2){let[t,e]=[...rs.values()],n=Math.hypot(t[0]-e[0],t[1]-e[1]);Ha&&(Tt.zoom=Math.min(1.7,Math.max(.6,(Tt.zoom||1)*Ha/n))),Ha=n}else Gn&&(Gn.x=i.clientX,Gn.y=i.clientY)});for(let i of["pointerup","pointercancel"])qa.addEventListener(i,t=>{rs.delete(t.pointerId),Gn=null,Ha=0});qa.addEventListener("wheel",i=>{Tt.zoom=Math.min(1.7,Math.max(.6,(Tt.zoom||1)*(1+Math.sign(i.deltaY)*.08)))},{passive:!0});document.addEventListener("gesturestart",i=>i.preventDefault());Se.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;if(e.k!==void 0)return void Vu(e.k);if(e.tab)return zi=e.tab,pe.tap(),Gt(".design").dataset.tab=zi,Gs(".design .tabs button").forEach(n=>n.classList.toggle("on",n===t)),t.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),Us();if(e.f!==void 0){let n=+e.i;pe.tap(),e.f==="petc"?(dt.pet.c=n,Gu(),ei()):e.f==="rw"||e.f==="rf"?(dt.room[e.f[1]]=n,om(),ei()):(dt.look[e.f]=n,e.f==="t"&&n&&[5,6].includes(n)&&dt.look.h!==8&&(dt.look.h=0),e.f==="h"&&n&&n!==8&&[5,6].includes(dt.look.t)&&(dt.look.t=0),lm(),/c$/.test(e.f)||at.mini.emote("jump")),(!/c$/.test(e.f)||e.f==="c"||Er[zi])&&Us(1);return}if(e.pet!==void 0)return dt.pet.t=+e.pet,dt.pet.w=1,ei(),Gu(),pe.pop(),Us(1);if(e.ri!==void 0)return dt.room.i^=1<<+e.ri,ei(),om(),pe.pop(),Us(1);if(e.em)return pe.pop(),Ic(e.em);if(e.t)return Gt(".toast",Se)?.remove(),ed(e.t);if(e.s!==void 0){let n=Ie;return Fm(+e.s,n),n?Ie?ks(n):0:(Fn(),Om(+e.s))}if(e.c!==void 0)return Xu=+e.c,pe.tap(),ks(Ie);if(e.seg)return Fr=e.seg,pe.tap(),ks(Ie);if(e.g){let n=Yt.get(Ie);if(n){if(n.r.b||n.busy){ki(`<p class="sm">${yn(n.r.n)} באמצע משחק. עוד רגע אפשר לנסות שוב.</p>`);return}nd(e.g,[at,n])}return}switch(e.a){case"snd":dt.snd=dt.snd?0:1,ei(),t.textContent=dt.snd?"🔊":"🔇",dt.snd||window.speechSynthesis?.cancel();break;case"enter":BM();break;case"design":pe.tap(),Ur("b");break;case"pet":pe.tap(),Ur("pet");break;case"room":pe.tap(),Ur("room");break;case"dice":{let n=hc();dt.look=n,lm(),at.mini.emote("spin"),pe.pop(),Us(1);break}case"petgo":dt.pet.w=dt.pet.w?0:1,ei(),pe.tap(),Us(1);break;case"done":if(dt.name=pc(Gt("#nm").value),!dt.name){Gt(".field").classList.remove("bad"),t.offsetWidth,Gt(".field").classList.add("bad"),Gt("#nm").focus(),ni("איך קוראים לך?");break}ei(),pe.win(),Ec++,at.mini.emote("dance"),at.lb.firstChild.textContent=dt.name,ju();break;case"home":Dc();break;case"close":$a="",Fn();break;case"send":Bm();break;case"sayall":pe.tap(),Ie=null,Fr="say",ks(null);break;case"hide":{let n=Yt.get(Ie);n&&(zr.add(n.id),ki('<p class="sm">הממדון הזה מוסתר אצלך עד היציאה מהממד.</p>')),Fn();break}case"cancel":case"quit":Vs(!0);break;case"again":ue&&(pe.tap(),ue.store.set(`again/${ue.g}/${ue.me}`,1));break}});if(window.visualViewport){let i=()=>{let t=visualViewport,e=Math.max(0,innerHeight-t.height-t.offsetTop),n=e>90;Se.style.bottom=n?e+"px":"",Se.style.top=n?t.offsetTop+"px":"",document.body.classList.toggle("kb",n)};visualViewport.addEventListener("resize",i),visualViewport.addEventListener("scroll",i)}document.addEventListener("visibilitychange",()=>{if(ku=performance.now(),!document.hidden&&de==="world")for(let i of Yt.values())i.bot||i.pos.set(i.tg.x,i.pos.y,i.tg.z)});window.__M={PADS:We,get s(){return{mode:de,practice:Un,ents:Yt,me:at,play:ue,talk:Ie,C:Tt,slow:Sc,info:yi.info.render,hidden:zr}},begin:nd,openTalk:ed,go:os,startWorld:Ku,startNet:Em,ST:dt,goHome:Dc,cam:vn};requestAnimationFrame(bm);!Vn&&!Ya?(Lc(),ni(hn==="h3"?"מה הקוד?":"מה הקוד של הגן?")):(Ju(!dt.name),dt.name||ni("בואו נעצב ממדון!"));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
